/**
 * POST /api/v1/checkout/create-session
 *
 * Body: { arrangement_id: string, quantity?: number, card_message?: string,
 *         delivery_date?: string }
 *
 * Creates a Stripe Checkout Session for the requested arrangement and
 * returns { url, session_id } for the browser to redirect to.
 *
 * — Stripe Checkout collects shipping address, tax (if Stripe Tax enabled),
 *   and payment. We just pass the arrangement + mileage-based shipping
 *   options. Custom fields capture card_message + delivery_date so Sarah
 *   has the info she needs when fulfilling.
 */

import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { getArrangement, SHIPPING_OPTIONS } from '@/lib/arrangement-catalog';
import { getOccasionCard } from '@/lib/occasion-cards';
import {
  processingFeeCents,
  PROCESSING_FEE_LABEL,
  PROCESSING_FEE_PERCENT,
} from '@/lib/pricing';
import { zoneForZip, normalizeZip } from '@/lib/delivery-zones';
import { TERMS_SUMMARY, INVOICE_FOOTER } from '@/lib/order-terms';
import {
  getDeliveryWindow,
  getValentineCard,
  isValentine,
  valentineDelivers,
  valentineStatus,
  VALENTINE_DELIVERY_CENTS,
  VALENTINE_TERMS,
} from '@/lib/valentine';
import { isSpring, springIsHidden } from '@/lib/spring';

/** Refuse, with words the shop can put straight in front of the customer. */
function refuse(message: string) {
  return NextResponse.json({ error: message, show: true }, { status: 422 });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      arrangement_id,
      quantity = 1,
      card_message,
      card_occasion,
      delivery_date,
      delivery_zip,
      delivery_window,
    } = body as {
      arrangement_id?: string;
      quantity?: number;
      card_message?: string;
      card_occasion?: string;
      delivery_date?: string;
      delivery_zip?: string;
      delivery_window?: string;
    };

    if (!arrangement_id) {
      return NextResponse.json(
        { error: 'arrangement_id is required' },
        { status: 400 },
      );
    }

    // Every arrangement goes out with a handwritten card, so the card is not
    // optional — and it has to be chosen BEFORE payment, not chased up
    // afterwards. The browser disables its own button, but that is a
    // courtesy; this is the check that actually holds.
    // The Valentine Edit has its own five printed cards.
    const valentine = isValentine(arrangement_id);
    const card = valentine
      ? getValentineCard(card_occasion)
      : getOccasionCard(card_occasion);
    if (!card) {
      return NextResponse.json(
        { error: 'Choose a card before checking out.' },
        { status: 422 },
      );
    }

    const arrangement = getArrangement(arrangement_id);
    if (!arrangement) {
      return NextResponse.json(
        { error: `Unknown arrangement: ${arrangement_id}` },
        { status: 404 },
      );
    }

    if (isSpring(arrangement_id) && springIsHidden()) {
      return refuse('Spring Edit orders open Monday, March 15.');
    }

    // The Valentine Edit keeps dates and an area that no other order has.
    // Checked here because the page can be left open in a tab past the close.
    const slot = valentine ? getDeliveryWindow(delivery_window) : null;
    if (valentine) {
      const status = valentineStatus();
      if (status === 'before' && process.env.VERCEL_ENV === 'production') {
        return refuse('Valentine orders open Thursday, January 7.');
      }
      if (status === 'closed') {
        return refuse('Valentine orders are now closed. Thank you for thinking of us.');
      }
      if (!slot) return refuse('Choose a delivery day and time to continue.');
      if (!normalizeZip(delivery_zip)) {
        return refuse('Enter the ZIP code we are delivering to.');
      }
      if (!valentineDelivers(delivery_zip)) {
        return refuse(
          'We hand deliver the Valentine Edit in and around Bergen County, and that ZIP is outside our area. Email hello@dreamersjoystudio.com and we will see what we can do.',
        );
      }
    }
    const slotLabel = slot ? `${slot.day}, ${slot.time}` : '';

    // Safety: clamp quantity
    const qty = Math.min(Math.max(1, Number(quantity) || 1), 10);
    const subtotalCents = arrangement.amount * qty;
    const feeCents = processingFeeCents(subtotalCents);

    const origin = new URL(request.url).origin;

    // Build shipping options. Local zone gets free-over-$125 treatment by
    // swapping the $18 line item for $0 when subtotal clears the threshold.
    // The customer gave a postcode rather than guessing at a mileage band, so
    // show them the one rate that applies. An unrecognised postcode falls
    // through to all three and the studio confirms by email — better a short
    // conversation than a refused order.
    const zip = normalizeZip(delivery_zip);
    const zone = zoneForZip(zip);
    const offered = zone
      ? SHIPPING_OPTIONS.filter((o) => o.id === zone)
      : SHIPPING_OPTIONS;

    const shippingOptions = slot
      ? [
          {
            shipping_rate_data: {
              type: 'fixed_amount' as const,
              display_name: `Hand delivery: ${slotLabel}`,
              fixed_amount: { amount: VALENTINE_DELIVERY_CENTS, currency: 'usd' },
              metadata: { zone_id: 'valentine', window_id: slot.id },
            },
          },
        ]
      : offered.map((opt) => {
      // Every delivery is charged at its zone's rate. There is no waiver: a
      // round trip costs the studio the same whatever the order is worth.
      const amount = opt.amount;
      return {
        shipping_rate_data: {
          type: 'fixed_amount' as const,
          display_name: opt.label,
          fixed_amount: { amount, currency: 'usd' },
          delivery_estimate: {
            minimum: { unit: 'business_day' as const, value: 1 },
            maximum: { unit: 'business_day' as const, value: 3 },
          },
          metadata: {
            zone_id: opt.id,
            detail: opt.detail,
          },
        },
      };
    });

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      // Stripe Tax: set automatic_tax.enabled=true once Sarah activates
      // Stripe Tax in the dashboard. Until then, this remains false so
      // checkout doesn't error on unregistered jurisdictions.
      automatic_tax: {
        enabled: process.env.STRIPE_TAX_ENABLED === 'true',
      },
      line_items: [
        {
          quantity: qty,
          price_data: {
            currency: 'usd',
            product_data: {
              name: arrangement.name,
              description: arrangement.description,
              images: [origin + arrangement.image],
              metadata: {
                arrangement_id: arrangement.id,
                collection: arrangement.collection,
                size: arrangement.size,
              },
              tax_code: 'txcd_99999999', // General tangible goods
            },
            unit_amount: arrangement.amount,
            tax_behavior: 'exclusive',
          },
        },
        // What Stripe takes, put back on the bill rather than absorbed. Its
        // own line so the customer can see exactly what it is — the same way
        // the studio's other shop presents it.
        ...(feeCents > 0
          ? [
              {
                quantity: 1,
                price_data: {
                  currency: 'usd' as const,
                  product_data: {
                    name: PROCESSING_FEE_LABEL,
                    description:
                      'Covers card processing and secure handling of your order.',
                    tax_code: 'txcd_99999999',
                  },
                  unit_amount: feeCents,
                  tax_behavior: 'exclusive' as const,
                },
              },
            ]
          : []),
      ],
      shipping_address_collection: {
        allowed_countries: ['US'],
      },
      shipping_options: shippingOptions,
      phone_number_collection: { enabled: true },
      // Stripe allows at most three custom fields, and the card occasion is
      // already chosen on the site before we get here — so these three are
      // the ones that still need asking.
      custom_fields: [
        {
          key: 'card_message',
          label: { type: 'custom', custom: `Message for your ${card.label} card` },
          type: 'text',
          optional: true,
          text: { maximum_length: 240 },
        },
        // Not asked when a Valentine window is already chosen: a second,
        // free-text date could only contradict it.
        ...(slot
          ? []
          : [
              {
                key: 'delivery_date',
                label: { type: 'custom' as const, custom: 'Requested delivery date' },
                type: 'text' as const,
                optional: true,
                text: { maximum_length: 24 },
              },
            ]),
        {
          key: 'recipient_name',
          label: { type: 'custom', custom: 'Recipient name (if a gift)' },
          type: 'text',
          optional: true,
          text: { maximum_length: 120 },
        },
      ],
      // A real itemised invoice, emailed the moment the payment succeeds. The
      // terms ride in its footer, so the customer keeps them with the receipt
      // rather than having to remember a page they clicked past.
      invoice_creation: {
        enabled: true,
        invoice_data: {
          description: `${arrangement.name} — DreamersJoy Floral Studio`,
          footer: valentine ? `${VALENTINE_TERMS}\n\n${INVOICE_FOOTER}` : INVOICE_FOOTER,
          metadata: { arrangement_id: arrangement.id, card_occasion: card.id },
        },
      },
      // Shown directly above the Pay button — the last moment at which a term
      // can actually set an expectation.
      custom_text: {
        submit: {
          message: valentine
            ? // The usual summary says the date is confirmed by email. Here the
              // customer has just chosen it, so that sentence would be wrong.
              `${VALENTINE_TERMS} ${TERMS_SUMMARY.replace('Your delivery date is confirmed by email. ', '')}`
            : TERMS_SUMMARY,
        },
      },
      metadata: {
        arrangement_id: arrangement.id,
        delivery_zip: zip ?? '',
        delivery_zone: slot ? 'valentine' : (zone ?? 'unresolved'),
        arrangement_name: arrangement.name,
        collection: arrangement.collection,
        size: arrangement.size,
        card_message: card_message?.slice(0, 240) || '',
        card_occasion: card.label,
        card_occasion_id: card.id,
        delivery_date: slotLabel || delivery_date?.slice(0, 24) || '',
        processing_fee_percent: String(PROCESSING_FEE_PERCENT),
        processing_fee_cents: String(feeCents),
        source: 'dreamersjoy_web_checkout',
      },
      success_url: `${origin}/order/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/order/cancel`,
      // 30 minute cart expiration
      expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
    });

    return NextResponse.json({
      url: session.url,
      session_id: session.id,
    });
  } catch (err) {
    console.error('[checkout.create-session] Failed:', err);
    const message = err instanceof Error ? err.message : 'unknown error';
    return NextResponse.json(
      { error: 'Failed to create checkout session', detail: message },
      { status: 500 },
    );
  }
}
