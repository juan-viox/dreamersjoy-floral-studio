/**
 * The Spring Edit: when it opens, and when it takes over from the Winter Edit.
 *
 * Everything else about it is an ordinary shop order: ordinary cards, ordinary
 * delivery zones. Only the dates are special, and the page, the menu link, the
 * home page and the checkout all follow the ones below.
 */

/** Midnight at the start of Monday 15 March 2027, New Jersey time. */
export const OPENS_AT = '2027-03-15T00:00:00-04:00'
/** The Winter Edit runs through Saturday 20 March, so the two overlap a week. */
export const WINTER_ENDS_AT = '2027-03-21T00:00:00-04:00'

export function isSpring(arrangementId: string): boolean {
  return arrangementId.startsWith('spring-')
}

export type SpringStatus = 'before' | 'open'

export function springStatus(now: number = Date.now()): SpringStatus {
  return now < Date.parse(OPENS_AT) ? 'before' : 'open'
}

export function winterIsOver(now: number = Date.now()): boolean {
  return now >= Date.parse(WINTER_ENDS_AT)
}

/** Hidden on the real site until it opens. Preview deployments always show it. */
export function springIsHidden(now: number = Date.now()): boolean {
  return springStatus(now) === 'before' && process.env.VERCEL_ENV === 'production'
}
