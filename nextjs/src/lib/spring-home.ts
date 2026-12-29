import { OPENS_AT, springIsHidden, springStatus } from '@/lib/spring'

/**
 * Turns the home page over from its winter hero to its spring one.
 *
 * public/cinematic/index.html is the winter page as it stands. What spring
 * needs instead sits beside it, commented out, between a pair of markers:
 *
 *   <!-- season:winter -->  ...in use today...   <!-- /season:winter -->
 *   <!-- season:spring      ...in use later...   /season:spring -->
 *
 * Doing this on the server means the first thing a visitor sees is the right
 * picture. If any of it went wrong, the page would simply stay on winter.
 */
export function springHome(html: string): string {
  const share = html.match(/<!-- season:spring[\s\S]*?property="og:image" content="([^"]+)"/)?.[1]
  const spring = html
    .replace(/<!-- season:winter -->[\s\S]*?<!-- \/season:winter -->/g, '')
    .replace(/<!-- season:spring\s([\s\S]*?)\/season:spring -->/g, '$1')
    .replace('<body data-page="home">', '<body data-page="home" data-season="spring">')
  // The structured data can't hold comments, so its picture is swapped by name.
  return share
    ? spring.replace(
        /https:\/\/dreamersjoystudio\.com\/cinematic\/assets\/images\/hero-winter-2027\.webp(\?v=[0-9a-f]+)?/g,
        share,
      )
    : spring
}

export function homeIsSpring(now: number = Date.now()): boolean {
  return !springIsHidden(now)
}

/** Seconds a copy may be kept: `most`, but never past the moment spring opens. */
export function homeCacheSeconds(most: number, now: number = Date.now()): number {
  if (springStatus(now) === 'open') return most
  return Math.max(0, Math.min(most, Math.floor((Date.parse(OPENS_AT) - now) / 1000)))
}
