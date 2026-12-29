/**
 * The Valentine Edit: everything about it that is NOT an ordinary shop order.
 *
 * It differs from the rest of the shop in five ways, and each one is a promise
 * made to the customer, so each one is enforced on the server:
 *
 *   1. It opens and closes at fixed moments (New Jersey time).
 *   2. It is delivered on two days only, in windows the customer picks.
 *   3. Delivery is a flat $25, not priced by distance.
 *   4. It goes to Bergen County and the towns just beyond it, nowhere further.
 *   5. It ships with one of five cards printed for the occasion.
 *
 * There is deliberately no stock limit. Pieces are made to order and the
 * flowers are bought after orders close. To stop early, bring CLOSES_AT
 * forward; the page, the menu link and the checkout all follow it.
 */

import type { OccasionCard } from './occasion-cards'
import { normalizeZip, zoneForZip } from './delivery-zones'

/** Midnight at the start of Thursday 7 January 2027, New Jersey time. */
export const OPENS_AT = '2027-01-07T00:00:00-05:00'
/**
 * 1 PM on Friday 5 February 2027, New Jersey time. The studio places its own
 * flower orders that afternoon, by 3 PM and 5 PM at the latest.
 */
export const CLOSES_AT = '2027-02-05T13:00:00-05:00'

/** Flat, whatever the distance inside the delivery area. In cents. */
export const VALENTINE_DELIVERY_CENTS = 2500

const PREFIX = 'valentine-'

export function isValentine(arrangementId: string): boolean {
  return arrangementId.startsWith(PREFIX)
}

export type ValentineStatus = 'before' | 'open' | 'closed'

export function valentineStatus(now: number = Date.now()): ValentineStatus {
  if (now < Date.parse(OPENS_AT)) return 'before'
  if (now >= Date.parse(CLOSES_AT)) return 'closed'
  return 'open'
}

export type DeliveryWindow = { id: string; day: string; time: string }

export const DELIVERY_WINDOWS: DeliveryWindow[] = [
  { id: 'sat-am', day: 'Saturday, February 13', time: '10 AM to 1 PM' },
  { id: 'sat-pm', day: 'Saturday, February 13', time: '2 to 5 PM' },
  { id: 'sun-am', day: 'Sunday, February 14', time: '10 AM to 1 PM' },
  { id: 'sun-pm', day: 'Sunday, February 14', time: '2 to 5 PM' },
]

export function getDeliveryWindow(id: string | null | undefined): DeliveryWindow | null {
  return DELIVERY_WINDOWS.find((w) => w.id === id) ?? null
}

/** The five cards printed for this collection. Nothing else is in the box. */
export const VALENTINE_CARDS: OccasionCard[] = [
  { id: 'happy-valentines', label: "Happy Valentine's Day" },
  { id: 'i-love-you', label: 'I Love You' },
  { id: 'xoxo', label: 'XOXO' },
  { id: 'thinking-of-you', label: 'Thinking of You' },
  { id: 'i-appreciate-you', label: 'I Appreciate You' },
]

export function getValentineCard(id: string | null | undefined): OccasionCard | null {
  return VALENTINE_CARDS.find((c) => c.id === id) ?? null
}

/**
 * Bergen County postcodes the everyday zone table does not list. There, an
 * unknown postcode falls through and is settled by email. Here the answer has
 * to be yes or no before payment, so the county needs to be complete.
 */
const OTHER_BERGEN_ZIPS = new Set([
  '07026', // Garfield
  '07031', // North Arlington
  '07057', // Wallington
  '07070', // Rutherford
  '07071', // Lyndhurst
  '07072', // Carlstadt
  '07073', // East Rutherford
  '07074', // Moonachie
  '07075', // Wood-Ridge
  '07603', // Bogota
  '07604', // Hasbrouck Heights
  '07606', // South Hackensack
  '07608', // Teterboro
  '07620', // Alpine
  '07624', // Closter
  '07626', // Cresskill
  '07627', // Demarest
  '07640', // Harrington Park
  '07641', // Haworth
  '07643', // Little Ferry
  '07644', // Lodi
  '07647', // Northvale
  '07648', // Norwood
  '07657', // Ridgefield
  '07660', // Ridgefield Park
  '07663', // Saddle Brook
  '07676', // Township of Washington
  '07495', // Mahwah
])

/**
 * Passaic, north Essex and east Morris towns no farther out than Wayne,
 * Clifton or Montclair. The studio delivers to these without being asked;
 * only New York City, Hoboken, Newark and beyond are settled by email.
 */
const NEIGHBOUR_ZIPS = new Set([
  '07501', '07502', '07503', '07504', '07505', '07513', '07514', '07522', '07524', // Paterson
  '07508', // Haledon, North Haledon, Prospect Park
  '07055', // Passaic
  '07403', // Bloomingdale
  '07420', // Haskell
  '07456', // Ringwood
  '07035', // Lincoln Park
  '07440', // Pequannock
  '07444', // Pompton Plains
  '07457', // Riverdale
  '07003', // Bloomfield
  '07004', // Fairfield
  '07006', // Caldwell, West Caldwell
  '07009', // Cedar Grove
  '07021', // Essex Fells
  '07028', // Glen Ridge
  '07068', // Roseland
  '07110', // Nutley
])

/** Bergen County, plus the neighbouring towns the studio drives to. */
export function valentineDelivers(rawZip: string | null | undefined): boolean {
  const zip = normalizeZip(rawZip)
  if (!zip) return false
  const zone = zoneForZip(zip)
  return (
    zone === 'local' ||
    zone === 'nearby' ||
    OTHER_BERGEN_ZIPS.has(zip) ||
    NEIGHBOUR_ZIPS.has(zip)
  )
}

/** Shown above the Pay button and in the invoice, alongside the usual terms. */
export const VALENTINE_TERMS =
  'Valentine orders can be changed or cancelled free of charge until orders ' +
  'close on Friday, February 5 at 1 PM. After that every order is final: the flowers ' +
  'are bought for your piece and we are not able to refund it.'
