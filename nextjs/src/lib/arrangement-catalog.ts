/**
 * DreamersJoy Floral Studio — Arrangement Catalog
 *
 * Maps every arrangement SKU (as used across shop.html, mothers-day.html,
 * and the /order page) to its canonical name + price in cents.
 *
 * Prices here are the FINAL checkout price — the "+" suffixes shown on the
 * marketing pages (e.g. "$85+") are dropped to a fixed base price.
 *
 * To change a price: edit here (single source of truth). The marketing HTML
 * only DISPLAYS prices -- it does not charge them. Change both, or the site
 * will quote one number and Stripe will take another.
 *
 * SETTING A PRICE, THE RULE:
 *
 *     (flower cost x 3) + (vessel cost x 2)
 *
 * Never below 3x what the stems cost. That multiple is not greed, it is what
 * covers the hours, the van, the stems that arrive broken and the ones that
 * open too early.
 *
 * AND BEFORE ANY SEASON THAT MATTERS TO WEDDINGS OR GIFTING, RE-COST IT.
 * Christmas, Valentine's, Mother's Day and the May-to-October wedding months
 * all lift wholesale sharply -- December alone runs 15-25% over base, and
 * Valentine's week can be worse. Garden roses, amaryllis, ranunculus, anemone
 * and peony move the most. A price set in a quiet month quietly loses money
 * in a busy one. Buy first, price second.
 */

export interface Arrangement {
  id: string;
  name: string;
  /** Price in USD cents */
  amount: number;
  description: string;
  collection: string;
  size: string;
  /** Image path used in Stripe Checkout line item (relative to /cinematic/assets/images/) */
  image: string;
}

const BASE = '/cinematic/assets/images/';

export const CATALOG: Record<string, Arrangement> = {
  // ═══ THE VALENTINE EDIT ═══
  // Ordered Jan 7 to Feb 5, 2027, delivered Feb 13 and 14. One price per size,
  // whatever the palette. The rules that make these different from every other
  // order (dates, windows, flat delivery, its own cards) are in ./valentine.
  'valentine-paper-heart-petite': {
    id: 'valentine-paper-heart-petite',
    name: 'The Valentine Edit — Paper Heart (Petite)',
    amount: 20000,
    description: 'White footed bowl, about 6" wide, or similar. About 12" across finished. Quicksand garden roses, cream ranunculus, white sweet pea, dark and pale hellebore, nigella pods, dusty miller.',
    collection: 'The Valentine Edit',
    size: 'Petite',
    image: BASE + 'valentine-paper-heart.webp',
  },
  'valentine-paper-heart-bouquet': {
    id: 'valentine-paper-heart-bouquet',
    name: 'The Valentine Edit — Paper Heart (Bouquet)',
    amount: 22500,
    description: 'Hand-tied, wrapped in tissue with an ivory satin ribbon, about 14" across. Quicksand garden roses, cream ranunculus, white sweet pea, dark and pale hellebore, nigella pods, dusty miller.',
    collection: 'The Valentine Edit',
    size: 'Bouquet',
    image: BASE + 'valentine-paper-heart.webp',
  },
  'valentine-paper-heart-signature': {
    id: 'valentine-paper-heart-signature',
    name: 'The Valentine Edit — Paper Heart (Signature)',
    amount: 45000,
    description: '9¾" white porcelain pedestal bowl or similar, about 18" across finished. Quicksand garden roses, cream ranunculus, white sweet pea, dark and pale hellebore, nigella pods, dusty miller.',
    collection: 'The Valentine Edit',
    size: 'Signature',
    image: BASE + 'valentine-paper-heart.webp',
  },
  'valentine-velvet-hour-petite': {
    id: 'valentine-velvet-hour-petite',
    name: 'The Valentine Edit — Velvet Hour (Petite)',
    amount: 20000,
    description: "White footed bowl, about 6\" wide, or similar. About 12\" across finished. Mayra's Rouge garden roses, burgundy ranunculus, cream amaryllis, white anemone, hellebore, cream lisianthus, plum stock, powder blue tweedia.",
    collection: 'The Valentine Edit',
    size: 'Petite',
    image: BASE + 'valentine-velvet-hour.webp',
  },
  'valentine-velvet-hour-bouquet': {
    id: 'valentine-velvet-hour-bouquet',
    name: 'The Valentine Edit — Velvet Hour (Bouquet)',
    amount: 22500,
    description: "Hand-tied, wrapped in tissue with an ivory satin ribbon, about 14\" across. Mayra's Rouge garden roses, burgundy ranunculus, cream amaryllis, white anemone, hellebore, cream lisianthus, plum stock, powder blue tweedia.",
    collection: 'The Valentine Edit',
    size: 'Bouquet',
    image: BASE + 'valentine-velvet-hour.webp',
  },
  'valentine-velvet-hour-signature': {
    id: 'valentine-velvet-hour-signature',
    name: 'The Valentine Edit — Velvet Hour (Signature)',
    amount: 45000,
    description: "9¾\" white porcelain pedestal bowl or similar, about 18\" across finished. Mayra's Rouge garden roses, burgundy ranunculus, cream amaryllis, white anemone, hellebore, cream lisianthus, plum stock, powder blue tweedia.",
    collection: 'The Valentine Edit',
    size: 'Signature',
    image: BASE + 'valentine-velvet-hour.webp',
  },
  'valentine-red-thread-petite': {
    id: 'valentine-red-thread-petite',
    name: 'The Valentine Edit — Red Thread (Petite)',
    amount: 20000,
    description: "White footed bowl, about 6\" wide, or similar. About 12\" across finished. Mayra's Rouge and Quicksand garden roses, garnet to blush ranunculus, white anemone, sweet pea, green-streaked parrot tulips, white lisianthus.",
    collection: 'The Valentine Edit',
    size: 'Petite',
    image: BASE + 'valentine-red-thread.webp',
  },
  'valentine-red-thread-bouquet': {
    id: 'valentine-red-thread-bouquet',
    name: 'The Valentine Edit — Red Thread (Bouquet)',
    amount: 22500,
    description: "Hand-tied, wrapped in tissue with an ivory satin ribbon, about 14\" across. Mayra's Rouge and Quicksand garden roses, garnet to blush ranunculus, white anemone, sweet pea, green-streaked parrot tulips, white lisianthus.",
    collection: 'The Valentine Edit',
    size: 'Bouquet',
    image: BASE + 'valentine-red-thread.webp',
  },
  'valentine-red-thread-signature': {
    id: 'valentine-red-thread-signature',
    name: 'The Valentine Edit — Red Thread (Signature)',
    amount: 45000,
    description: "9¾\" white porcelain pedestal bowl or similar, about 18\" across finished. Mayra's Rouge and Quicksand garden roses, garnet to blush ranunculus, white anemone, sweet pea, green-streaked parrot tulips, white lisianthus.",
    collection: 'The Valentine Edit',
    size: 'Signature',
    image: BASE + 'valentine-red-thread.webp',
  },

  // ═══ THE SPRING EDIT — CENTERPIECES & BOUQUETS ═══
  // Mar 15 – Jun 20, 2027. Not for sale before the date in ./spring. Palettes
  // drawn from Pantone's Spring/Summer 2027 report; color names are our own.
  // Prices carry over from The Winter Edit. Re-cost before Mother's Day.
  'spring-ivory-air-petite': {
    id: 'spring-ivory-air-petite',
    name: 'Spring Edit — Ivory Air (Petite Centerpiece)',
    amount: 15500,
    description: '6¼" white footed bowl or similar, about 12" across finished. White ranunculus, ivory garden rose, cream lisianthus, pale green hellebore, white spirea, green viburnum, jasmine.',
    collection: 'The Spring Edit — Centerpieces',
    size: 'Petite',
    image: BASE + 'spring-ivory-air.webp',
  },
  'spring-ivory-air-signature': {
    id: 'spring-ivory-air-signature',
    name: 'Spring Edit — Ivory Air (Signature Centerpiece)',
    amount: 34500,
    description: '9¾" white porcelain pedestal bowl or similar, about 18" across finished. White ranunculus, ivory garden roses, cream lisianthus, pale green hellebore, white spirea, green viburnum, jasmine.',
    collection: 'The Spring Edit — Centerpieces',
    size: 'Signature',
    image: BASE + 'spring-ivory-air.webp',
  },
  'spring-ivory-air-statement': {
    id: 'spring-ivory-air-statement',
    name: 'Spring Edit — Ivory Air (Statement Centerpiece)',
    amount: 57500,
    description: '12" neutral ceramic bowl or similar, about 24" across finished. White ranunculus, ivory garden roses, cream lisianthus, pale green hellebore, white spirea, green viburnum, jasmine.',
    collection: 'The Spring Edit — Centerpieces',
    size: 'Statement',
    image: BASE + 'spring-ivory-air.webp',
  },
  'spring-ivory-air-bouquet': {
    id: 'spring-ivory-air-bouquet',
    name: 'Spring Edit — Ivory Air (Hand-Tied Bouquet)',
    amount: 19500,
    description: 'Hand-tied, wrapped in unbleached paper with ivory satin ribbon. White ranunculus, ivory garden roses, cream lisianthus, pale green hellebore, white spirea, green viburnum, jasmine.',
    collection: 'The Spring Edit — Hand-Tied Bouquets',
    size: 'Hand-Tied',
    image: BASE + 'spring-bouquet-ivory-air.webp',
  },
  'spring-lemon-linen-petite': {
    id: 'spring-lemon-linen-petite',
    name: 'Spring Edit — Lemon Linen (Petite Centerpiece)',
    amount: 15500,
    description: '6¼" white footed bowl or similar, about 12" across finished. Butter and white ranunculus, butter French tulip, Icelandic poppy, chamomile, jasmine, coral butterfly ranunculus.',
    collection: 'The Spring Edit — Centerpieces',
    size: 'Petite',
    image: BASE + 'spring-lemon-linen.webp',
  },
  'spring-lemon-linen-signature': {
    id: 'spring-lemon-linen-signature',
    name: 'Spring Edit — Lemon Linen (Signature Centerpiece)',
    amount: 34500,
    description: '9¾" white porcelain pedestal bowl or similar, about 18" across finished. Butter and white ranunculus, butter garden roses, French tulips, Icelandic poppies, chamomile, jasmine, coral butterfly ranunculus, green viburnum.',
    collection: 'The Spring Edit — Centerpieces',
    size: 'Signature',
    image: BASE + 'spring-lemon-linen.webp',
  },
  'spring-lemon-linen-statement': {
    id: 'spring-lemon-linen-statement',
    name: 'Spring Edit — Lemon Linen (Statement Centerpiece)',
    amount: 57500,
    description: '12" neutral ceramic bowl or similar, about 24" across finished. Butter and white ranunculus, butter garden roses, French tulips, Icelandic poppies, chamomile, jasmine, coral butterfly ranunculus, green viburnum.',
    collection: 'The Spring Edit — Centerpieces',
    size: 'Statement',
    image: BASE + 'spring-lemon-linen.webp',
  },
  'spring-lemon-linen-bouquet': {
    id: 'spring-lemon-linen-bouquet',
    name: 'Spring Edit — Lemon Linen (Hand-Tied Bouquet)',
    amount: 19500,
    description: 'Hand-tied, wrapped in unbleached paper with ivory satin ribbon. Butter and white ranunculus, butter garden rose, French tulips, Icelandic poppies, chamomile, jasmine, coral butterfly ranunculus, green viburnum.',
    collection: 'The Spring Edit — Hand-Tied Bouquets',
    size: 'Hand-Tied',
    image: BASE + 'spring-bouquet-lemon-linen.webp',
  },
  'spring-sugar-petal-petite': {
    id: 'spring-sugar-petal-petite',
    name: 'Spring Edit — Sugar Petal (Petite Centerpiece)',
    amount: 15500,
    description: '6¼" white footed bowl or similar, about 12" across finished. Blush garden roses, pale blush ranunculus, sweet pea, white butterfly ranunculus, palest pink tulip, light blue tweedia or delphinium.',
    collection: 'The Spring Edit — Centerpieces',
    size: 'Petite',
    image: BASE + 'spring-sugar-petal.webp',
  },
  'spring-sugar-petal-signature': {
    id: 'spring-sugar-petal-signature',
    name: 'Spring Edit — Sugar Petal (Signature Centerpiece)',
    amount: 34500,
    description: '9¾" white porcelain pedestal bowl or similar, about 18" across finished. Blush garden roses, pale blush ranunculus, sweet pea, white butterfly ranunculus, palest pink tulips, white spirea, green viburnum, light blue tweedia or delphinium.',
    collection: 'The Spring Edit — Centerpieces',
    size: 'Signature',
    image: BASE + 'spring-sugar-petal.webp',
  },
  'spring-sugar-petal-statement': {
    id: 'spring-sugar-petal-statement',
    name: 'Spring Edit — Sugar Petal (Statement Centerpiece)',
    amount: 57500,
    description: '12" neutral ceramic bowl or similar, about 24" across finished. Blush garden roses, pale blush ranunculus, sweet pea, white butterfly ranunculus, palest pink tulips, white spirea, green viburnum, light blue tweedia or delphinium.',
    collection: 'The Spring Edit — Centerpieces',
    size: 'Statement',
    image: BASE + 'spring-sugar-petal.webp',
  },
  'spring-sugar-petal-bouquet': {
    id: 'spring-sugar-petal-bouquet',
    name: 'Spring Edit — Sugar Petal (Hand-Tied Bouquet)',
    amount: 19500,
    description: 'Hand-tied, wrapped in unbleached paper with ivory satin ribbon. Blush garden roses, pale blush ranunculus, sweet pea, white butterfly ranunculus, palest pink tulips, white spirea, green viburnum, light blue tweedia or delphinium.',
    collection: 'The Spring Edit — Hand-Tied Bouquets',
    size: 'Hand-Tied',
    image: BASE + 'spring-bouquet-sugar-petal.webp',
  },

  // ═══ THE WINTER EDIT — CENTERPIECES & BOUQUETS (current season) ═══
  // Dec 21, 2026 – Mar 20, 2027. Palettes drawn from the Pantone AW 26/27
  // forecast and the 2027 Colour of the Year; colour names are our own. Prices
  // carry over from The Fall Edit unchanged.
  'winter-spiced-cream-petite': {
    id: 'winter-spiced-cream-petite',
    name: 'Winter Edit — Spiced Cream (Petite Centerpiece)',
    amount: 15500,
    description: '6" compote, about 12" across finished. Toffee garden roses, cappuccino ranunculus, cream lisianthus, dusty miller.',
    collection: 'The Winter Edit — Centerpieces',
    size: 'Petite',
    image: BASE + 'winter-spiced-cream.webp',
  },
  'winter-spiced-cream-signature': {
    id: 'winter-spiced-cream-signature',
    name: 'Winter Edit — Spiced Cream (Signature Centerpiece)',
    amount: 34500,
    description: '10" vessel, about 18" across finished. Cream amaryllis, toffee garden roses, cappuccino ranunculus, cream lisianthus, nigella pods, dusty miller.',
    collection: 'The Winter Edit — Centerpieces',
    size: 'Signature',
    image: BASE + 'winter-spiced-cream.webp',
  },
  'winter-spiced-cream-statement': {
    id: 'winter-spiced-cream-statement',
    name: 'Winter Edit — Spiced Cream (Statement Centerpiece)',
    amount: 57500,
    description: '12" vessel, about 24" across finished. Cream amaryllis, toffee garden roses, cappuccino ranunculus, cream lisianthus, white hellebore, nigella pods, bleached birch, dusty miller.',
    collection: 'The Winter Edit — Centerpieces',
    size: 'Statement',
    image: BASE + 'winter-spiced-cream.webp',
  },
  'winter-spiced-cream-bouquet': {
    id: 'winter-spiced-cream-bouquet',
    name: 'Winter Edit — Spiced Cream (Hand-Tied Bouquet)',
    amount: 19500,
    description: 'Hand-tied and wrapped in unbleached paper. Cream amaryllis, toffee garden roses, cappuccino ranunculus, cream lisianthus, nigella pods.',
    collection: 'The Winter Edit — Hand-Tied Bouquets',
    size: 'Hand-Tied',
    image: BASE + 'winter-bouquet-spiced-cream.webp',
  },
  'winter-silver-thaw-petite': {
    id: 'winter-silver-thaw-petite',
    name: 'Winter Edit — Silver Thaw (Petite Centerpiece)',
    amount: 15500,
    description: '6" compote, about 12" across finished. White anemone, white ranunculus, pale tweedia, steel-blue eryngium, baby blue eucalyptus, dusty miller.',
    collection: 'The Winter Edit — Centerpieces',
    size: 'Petite',
    image: BASE + 'winter-silver-thaw.webp',
  },
  'winter-silver-thaw-signature': {
    id: 'winter-silver-thaw-signature',
    name: 'Winter Edit — Silver Thaw (Signature Centerpiece)',
    amount: 34500,
    description: '10" vessel, about 18" across finished. White anemone, white ranunculus, pale tweedia, steel-blue eryngium, silver brunia, baby blue eucalyptus.',
    collection: 'The Winter Edit — Centerpieces',
    size: 'Signature',
    image: BASE + 'winter-silver-thaw.webp',
  },
  'winter-silver-thaw-statement': {
    id: 'winter-silver-thaw-statement',
    name: 'Winter Edit — Silver Thaw (Statement Centerpiece)',
    amount: 57500,
    description: '12" vessel, about 24" across finished. White anemone, white ranunculus, pale tweedia, steel-blue eryngium, silver brunia, white hellebore, baby blue eucalyptus.',
    collection: 'The Winter Edit — Centerpieces',
    size: 'Statement',
    image: BASE + 'winter-silver-thaw.webp',
  },
  'winter-silver-thaw-bouquet': {
    id: 'winter-silver-thaw-bouquet',
    name: 'Winter Edit — Silver Thaw (Hand-Tied Bouquet)',
    amount: 19500,
    description: 'Hand-tied and wrapped in unbleached paper. White anemone, white ranunculus, pale tweedia, steel-blue eryngium, silver brunia.',
    collection: 'The Winter Edit — Hand-Tied Bouquets',
    size: 'Hand-Tied',
    image: BASE + 'winter-bouquet-silver-thaw.webp',
  },
  'winter-juniper-smoke-petite': {
    id: 'winter-juniper-smoke-petite',
    name: 'Winter Edit — Juniper Smoke (Petite Centerpiece)',
    amount: 15500,
    description: '6" compote, about 12" across finished. White amaryllis, paperwhite narcissus, cream lisianthus, berried juniper, cedar.',
    collection: 'The Winter Edit — Centerpieces',
    size: 'Petite',
    image: BASE + 'winter-juniper-smoke.webp',
  },
  'winter-juniper-smoke-signature': {
    id: 'winter-juniper-smoke-signature',
    name: 'Winter Edit — Juniper Smoke (Signature Centerpiece)',
    amount: 34500,
    description: '10" vessel, about 18" across finished. White amaryllis, paperwhite narcissus, white hellebore, cream lisianthus, berried juniper, cedar, blue spruce.',
    collection: 'The Winter Edit — Centerpieces',
    size: 'Signature',
    image: BASE + 'winter-juniper-smoke.webp',
  },
  'winter-juniper-smoke-statement': {
    id: 'winter-juniper-smoke-statement',
    name: 'Winter Edit — Juniper Smoke (Statement Centerpiece)',
    amount: 57500,
    description: '12" vessel, about 24" across finished. Two white amaryllis, paperwhite narcissus, white hellebore, cream lisianthus, berried juniper, cedar, blue spruce.',
    collection: 'The Winter Edit — Centerpieces',
    size: 'Statement',
    image: BASE + 'winter-juniper-smoke.webp',
  },
  'winter-juniper-smoke-bouquet': {
    id: 'winter-juniper-smoke-bouquet',
    name: 'Winter Edit — Juniper Smoke (Hand-Tied Bouquet)',
    amount: 19500,
    description: 'Hand-tied and wrapped in unbleached paper. White amaryllis, paperwhite narcissus, white hellebore, berried juniper, cedar.',
    collection: 'The Winter Edit — Hand-Tied Bouquets',
    size: 'Hand-Tied',
    image: BASE + 'winter-bouquet-juniper-smoke.webp',
  },
  'winter-garnet-hour-petite': {
    id: 'winter-garnet-hour-petite',
    name: 'Winter Edit — Garnet Hour (Petite Centerpiece)',
    amount: 15500,
    description: '6" compote, about 12" across finished. Burgundy amaryllis, plum anemone, oxblood ranunculus, burgundy hypericum, dusty miller.',
    collection: 'The Winter Edit — Centerpieces',
    size: 'Petite',
    image: BASE + 'winter-garnet-hour.webp',
  },
  'winter-garnet-hour-signature': {
    id: 'winter-garnet-hour-signature',
    name: 'Winter Edit — Garnet Hour (Signature Centerpiece)',
    amount: 34500,
    description: '10" vessel, about 18" across finished. Burgundy amaryllis, plum anemone, oxblood ranunculus, black-plum hellebore, burgundy hypericum, steel-blue eryngium.',
    collection: 'The Winter Edit — Centerpieces',
    size: 'Signature',
    image: BASE + 'winter-garnet-hour.webp',
  },
  'winter-garnet-hour-statement': {
    id: 'winter-garnet-hour-statement',
    name: 'Winter Edit — Garnet Hour (Statement Centerpiece)',
    amount: 57500,
    description: '12" vessel, about 24" across finished. Two burgundy amaryllis, plum anemone, oxblood ranunculus, black-plum hellebore, burgundy garden rose, steel-blue eryngium.',
    collection: 'The Winter Edit — Centerpieces',
    size: 'Statement',
    image: BASE + 'winter-garnet-hour.webp',
  },
  'winter-garnet-hour-bouquet': {
    id: 'winter-garnet-hour-bouquet',
    name: 'Winter Edit — Garnet Hour (Hand-Tied Bouquet)',
    amount: 19500,
    description: 'Hand-tied and wrapped in unbleached paper. Burgundy amaryllis, plum anemone, oxblood ranunculus, black-plum hellebore, burgundy hypericum.',
    collection: 'The Winter Edit — Hand-Tied Bouquets',
    size: 'Hand-Tied',
    image: BASE + 'winter-bouquet-garnet-hour.webp',
  },

  // ═══ THE FALL EDIT — CENTERPIECES & BOUQUETS (archived — season ended Nov 2026) ═══
  // Kept so that any order placed or linked during the fall season still
  // resolves to a name and price.
  'fall-burnt-ember-petite': {
    id: 'fall-burnt-ember-petite',
    name: 'Fall Edit — Burnt Ember (Petite Centerpiece)',
    amount: 9500,
    description: '4–6" vessel. Rust and café au lait dahlias, terracotta butterfly ranunculus, trailing amaranthus, copper beech, chocolate cosmos.',
    collection: 'The Fall Edit — Centerpieces',
    size: 'Petite',
    image: BASE + 'fall-burnt-ember.webp',
  },
  'fall-burnt-ember-signature': {
    id: 'fall-burnt-ember-signature',
    name: 'Fall Edit — Burnt Ember (Signature Centerpiece)',
    amount: 15500,
    description: '7–9" vessel. Rust and café au lait dahlias, terracotta butterfly ranunculus, trailing amaranthus, copper beech, chocolate cosmos.',
    collection: 'The Fall Edit — Centerpieces',
    size: 'Signature',
    image: BASE + 'fall-burnt-ember.webp',
  },
  'fall-burnt-ember-statement': {
    id: 'fall-burnt-ember-statement',
    name: 'Fall Edit — Burnt Ember (Statement Centerpiece)',
    amount: 24500,
    description: '12–16" vessel. Rust and café au lait dahlias, terracotta butterfly ranunculus, trailing amaranthus, copper beech, chocolate cosmos.',
    collection: 'The Fall Edit — Centerpieces',
    size: 'Statement',
    image: BASE + 'fall-burnt-ember.webp',
  },
  'fall-burnt-ember-bouquet': {
    id: 'fall-burnt-ember-bouquet',
    name: 'Fall Edit — Burnt Ember (Hand-Tied Bouquet)',
    amount: 11500,
    description: 'Hand-tied and wrapped in unbleached paper. Rust and café au lait dahlias, terracotta butterfly ranunculus, trailing amaranthus, copper beech, chocolate cosmos.',
    collection: 'The Fall Edit — Hand-Tied Bouquets',
    size: 'Hand-Tied',
    image: BASE + 'fall-bouquet-burnt-ember.webp',
  },
  'fall-olive-smoke-petite': {
    id: 'fall-olive-smoke-petite',
    name: 'Fall Edit — Olive Smoke (Petite Centerpiece)',
    amount: 9500,
    description: '4–6" vessel. Olive branch, smokebush, green hellebore, white spider chrysanthemum, nigella and scabiosa pods.',
    collection: 'The Fall Edit — Centerpieces',
    size: 'Petite',
    image: BASE + 'fall-olive-smoke.webp',
  },
  'fall-olive-smoke-signature': {
    id: 'fall-olive-smoke-signature',
    name: 'Fall Edit — Olive Smoke (Signature Centerpiece)',
    amount: 15500,
    description: '7–9" vessel. Olive branch, smokebush, green hellebore, white spider chrysanthemum, nigella and scabiosa pods.',
    collection: 'The Fall Edit — Centerpieces',
    size: 'Signature',
    image: BASE + 'fall-olive-smoke.webp',
  },
  'fall-olive-smoke-statement': {
    id: 'fall-olive-smoke-statement',
    name: 'Fall Edit — Olive Smoke (Statement Centerpiece)',
    amount: 24500,
    description: '12–16" vessel. Olive branch, smokebush, green hellebore, white spider chrysanthemum, nigella and scabiosa pods.',
    collection: 'The Fall Edit — Centerpieces',
    size: 'Statement',
    image: BASE + 'fall-olive-smoke.webp',
  },
  'fall-olive-smoke-bouquet': {
    id: 'fall-olive-smoke-bouquet',
    name: 'Fall Edit — Olive Smoke (Hand-Tied Bouquet)',
    amount: 11500,
    description: 'Hand-tied and wrapped in unbleached paper. Olive branch, smokebush, green hellebore, white spider chrysanthemum, nigella and scabiosa pods.',
    collection: 'The Fall Edit — Hand-Tied Bouquets',
    size: 'Hand-Tied',
    image: BASE + 'fall-bouquet-olive-smoke.webp',
  },
  'fall-mahogany-dusk-petite': {
    id: 'fall-mahogany-dusk-petite',
    name: 'Fall Edit — Mahogany Dusk (Petite Centerpiece)',
    amount: 9500,
    description: '4–6" vessel. Burgundy dahlias, antique dusty-rose garden roses, chocolate cosmos, plum scabiosa, astilbe, clematis vine.',
    collection: 'The Fall Edit — Centerpieces',
    size: 'Petite',
    image: BASE + 'fall-mahogany-dusk.webp',
  },
  'fall-mahogany-dusk-signature': {
    id: 'fall-mahogany-dusk-signature',
    name: 'Fall Edit — Mahogany Dusk (Signature Centerpiece)',
    amount: 15500,
    description: '7–9" vessel. Burgundy dahlias, antique dusty-rose garden roses, chocolate cosmos, plum scabiosa, astilbe, clematis vine.',
    collection: 'The Fall Edit — Centerpieces',
    size: 'Signature',
    image: BASE + 'fall-mahogany-dusk.webp',
  },
  'fall-mahogany-dusk-statement': {
    id: 'fall-mahogany-dusk-statement',
    name: 'Fall Edit — Mahogany Dusk (Statement Centerpiece)',
    amount: 24500,
    description: '12–16" vessel. Burgundy dahlias, antique dusty-rose garden roses, chocolate cosmos, plum scabiosa, astilbe, clematis vine.',
    collection: 'The Fall Edit — Centerpieces',
    size: 'Statement',
    image: BASE + 'fall-mahogany-dusk.webp',
  },
  'fall-mahogany-dusk-bouquet': {
    id: 'fall-mahogany-dusk-bouquet',
    name: 'Fall Edit — Mahogany Dusk (Hand-Tied Bouquet)',
    amount: 11500,
    description: 'Hand-tied and wrapped in unbleached paper. Burgundy dahlias, antique dusty-rose garden roses, chocolate cosmos, plum scabiosa, astilbe, clematis vine.',
    collection: 'The Fall Edit — Hand-Tied Bouquets',
    size: 'Hand-Tied',
    image: BASE + 'fall-bouquet-mahogany-dusk.webp',
  },

  // ═══ MOTHER'S DAY — THE SPRING EDIT (archived — season ended May 2026) ═══
  'md-veiled-citrus-petite': {
    id: 'md-veiled-citrus-petite',
    name: "Mother's Day — Veiled Citrus (Petite)",
    amount: 9500, // $95
    description: 'Soft yellow, cream, fresh green. Ranunculus, sweet pea, jasmine vine.',
    collection: "Mother's Day — The Spring Edit",
    size: 'Petite',
    image: BASE + 'mothersday-veiled-citrus.webp',
  },
  'md-veiled-citrus-signature': {
    id: 'md-veiled-citrus-signature',
    name: "Mother's Day — Veiled Citrus (Signature)",
    amount: 14500,
    description: 'Garden roses, ranunculus, butter-yellow tulips.',
    collection: "Mother's Day — The Spring Edit",
    size: 'Signature',
    image: BASE + 'mothersday-veiled-citrus.webp',
  },
  'md-olive-air-petite': {
    id: 'md-olive-air-petite',
    name: "Mother's Day — Olive Air (Petite)",
    amount: 9500,
    description: 'Muted olive, ivory, soft white. Hellebore, white ranunculus, olive branch.',
    collection: "Mother's Day — The Spring Edit",
    size: 'Petite',
    image: BASE + 'mothersday-olive-air.webp',
  },
  'md-olive-air-signature': {
    id: 'md-olive-air-signature',
    name: "Mother's Day — Olive Air (Signature)",
    amount: 14500,
    description: 'Tonal greens, ivory blooms, refined negative space.',
    collection: "Mother's Day — The Spring Edit",
    size: 'Signature',
    image: BASE + 'mothersday-olive-air.webp',
  },
  'md-quiet-bloom-petite': {
    id: 'md-quiet-bloom-petite',
    name: "Mother's Day — Quiet Bloom (Petite)",
    amount: 9500,
    description: 'Blush, dusty rose, soft neutrals. Garden roses, lisianthus, scabiosa.',
    collection: "Mother's Day — The Spring Edit",
    size: 'Petite',
    image: BASE + 'mothersday-quiet-bloom.webp',
  },
  'md-quiet-bloom-signature': {
    id: 'md-quiet-bloom-signature',
    name: "Mother's Day — Quiet Bloom (Signature)",
    amount: 14500,
    description: 'Full, romantic, composed with airy movement.',
    collection: "Mother's Day — The Spring Edit",
    size: 'Signature',
    image: BASE + 'mothersday-quiet-bloom.webp',
  },
  'md-quiet-bloom-statement': {
    id: 'md-quiet-bloom-statement',
    name: "Mother's Day — Quiet Bloom (Statement)",
    amount: 19500,
    description: 'A sculptural, anchor piece in the Quiet Bloom palette.',
    collection: "Mother's Day — The Spring Edit",
    size: 'Statement',
    image: BASE + 'mothersday-quiet-bloom.webp',
  },

  // ═══ COLLECTION I · SOFT GARDEN ═══
  'softgarden-petite': {
    id: 'softgarden-petite',
    name: 'Soft Garden — Petite',
    amount: 8500,
    description: 'Garden roses, ranunculus, white anemone. Ivory, blush, pale blue, soft green.',
    collection: 'Collection I — Soft Garden',
    size: 'Petite',
    image: BASE + 'winter-softgarden-petite.webp',
  },
  'softgarden-signature': {
    id: 'softgarden-signature',
    name: 'Soft Garden — Signature',
    amount: 12500,
    description: 'Garden roses, lisianthus, hellebore. Fuller presence, airy feel.',
    collection: 'Collection I — Soft Garden',
    size: 'Signature',
    image: BASE + 'winter-softgarden-signature.webp',
  },
  'softgarden-statement': {
    id: 'softgarden-statement',
    name: 'Soft Garden — Statement',
    amount: 17500,
    description: 'Ranunculus, anemone, paperwhite, bare winter branches. Sculptural presence.',
    collection: 'Collection I — Soft Garden',
    size: 'Statement',
    image: BASE + 'winter-softgarden-statement.webp',
  },

  // ═══ COLLECTION II · DUSTY ROMANTIC ═══
  'dustyromantic-petite': {
    id: 'dustyromantic-petite',
    name: 'Dusty Romantic — Petite',
    amount: 8500,
    description: 'Garden roses in deeper tones, plum anemone, hellebore. Mauve, antique rose, dusty blush.',
    collection: 'Collection II — Dusty Romantic',
    size: 'Petite',
    image: BASE + 'winter-dustyromantic-petite.webp',
  },
  'dustyromantic-signature': {
    id: 'dustyromantic-signature',
    name: 'Dusty Romantic — Signature',
    amount: 12500,
    description: 'Garden roses, hellebore, plum anemone, hypericum berry. Rich and textured.',
    collection: 'Collection II — Dusty Romantic',
    size: 'Signature',
    image: BASE + 'winter-dustyromantic-signature.webp',
  },
  'dustyromantic-statement': {
    id: 'dustyromantic-statement',
    name: 'Dusty Romantic — Statement',
    amount: 17500,
    description: 'Burgundy amaryllis, garden roses, hellebore, dark branches. Softly dramatic.',
    collection: 'Collection II — Dusty Romantic',
    size: 'Statement',
    image: BASE + 'winter-dustyromantic-statement.webp',
  },

  // ═══ COLLECTION III · CITRUS SCULPTURAL ═══
  'citrussculptural-petite': {
    id: 'citrussculptural-petite',
    name: 'Citrus Sculptural — Petite',
    amount: 8500,
    description: 'Apricot ranunculus, coral anemone, forced tulips. Apricot, coral, butter yellow.',
    collection: 'Collection III — Citrus Sculptural',
    size: 'Petite',
    image: BASE + 'winter-citrussculptural-petite.webp',
  },
  'citrussculptural-signature': {
    id: 'citrussculptural-signature',
    name: 'Citrus Sculptural — Signature',
    amount: 12500,
    description: 'Ranunculus, mimosa, forced tulips, orchid accents. Warm and structural.',
    collection: 'Collection III — Citrus Sculptural',
    size: 'Signature',
    image: BASE + 'winter-citrussculptural-signature.webp',
  },
  'citrussculptural-statement': {
    id: 'citrussculptural-statement',
    name: 'Citrus Sculptural — Statement',
    amount: 17500,
    description: 'Mimosa, forced tulips, kumquat branches, orchids. Modern and elevated.',
    collection: 'Collection III — Citrus Sculptural',
    size: 'Statement',
    image: BASE + 'winter-citrussculptural-statement.webp',
  },

  // ═══ HAND-TIED BOUQUETS (Giftable) ═══
  'small-bouquet': {
    id: 'small-bouquet',
    name: 'The Small Bouquet',
    amount: 7500,
    description: 'A delicate, thoughtfully composed bouquet. Perfect for simple gestures.',
    collection: 'Giftable — Hand-Tied Bouquets',
    size: 'Small',
    image: BASE + 'bouquet-small.webp',
  },
  'medium-bouquet': {
    id: 'medium-bouquet',
    name: 'The Medium Bouquet',
    amount: 9500,
    description: 'A balanced, fuller bouquet with a curated mix of seasonal florals.',
    collection: 'Giftable — Hand-Tied Bouquets',
    size: 'Medium',
    image: BASE + 'bouquet-medium.webp',
  },
  'large-bouquet': {
    id: 'large-bouquet',
    name: 'The Large Bouquet',
    amount: 12500,
    description: 'An abundant, expressive bouquet with layered blooms and natural movement.',
    collection: 'Giftable — Hand-Tied Bouquets',
    size: 'Large',
    image: BASE + 'bouquet-large.webp',
  },
  'signature-bouquet': {
    id: 'signature-bouquet',
    name: 'The Signature Bouquet',
    amount: 16500,
    description: 'A luxurious hand-tied bouquet featuring carefully selected stems.',
    collection: 'Giftable — Hand-Tied Bouquets',
    size: 'Signature',
    image: BASE + 'bouquet-signature.webp',
  },
};

export function getArrangement(id: string): Arrangement | null {
  return CATALOG[id] || null;
}

/**
 * Mileage-based shipping options. The /delivery page lists these same three
 * bands and must be kept in step with them:
 *   Local (0–9 mi):     $12
 *   Nearby (10–15 mi):  $18
 *   Extended (15+ mi):  $55
 *   Concierge (30+ mi): contact us (not offered in self-serve checkout)
 *
 * Delivery is always charged. There is no free band and no threshold that
 * waives one: a delivery costs the studio a round trip and somebody's time
 * whatever the order is worth, so the customer pays for it.
 */
export const SHIPPING_OPTIONS = [
  {
    id: 'local',
    label: 'Local Delivery (0–9 miles)',
    amount: 1200, // $12
    detail: 'Within about 9 miles of the studio. Bergen County inner ring.',
  },
  {
    id: 'nearby',
    label: 'Nearby Delivery (10–15 miles)',
    amount: 1800, // $18
    detail:
      'Roughly 10–15 miles. The run east toward the river — Englewood, Fort Lee ' +
      'and the Palisades — where the traffic, not the distance, is the cost.',
  },
  {
    id: 'extended',
    label: 'Extended Delivery (15+ miles)',
    amount: 5500, // $55
    detail: 'Beyond 15 miles. Newark, Jersey City, Hoboken, Manhattan.',
  },
];
