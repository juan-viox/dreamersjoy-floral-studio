/**
 * GET /api/public/valentine
 *
 * Whether the Valentine Edit can be ordered right now, plus the cards and
 * delivery windows its order form offers. The page reads this rather than
 * keeping its own copy, so what is offered and what checkout accepts are the
 * same list.
 */
import { NextResponse } from 'next/server'
import { DELIVERY_WINDOWS, VALENTINE_CARDS, valentineStatus } from '@/lib/valentine'

// The status turns over at a set moment, so it can never be baked in at build.
export const dynamic = 'force-dynamic'

export async function GET() {
  const status = valentineStatus()
  // Previews are for trying the order form out before it opens.
  const preview = status === 'before' && process.env.VERCEL_ENV !== 'production'
  return NextResponse.json(
    { status: preview ? 'open' : status, cards: VALENTINE_CARDS, windows: DELIVERY_WINDOWS },
    { headers: { 'Cache-Control': 'public, max-age=0, s-maxage=30' } },
  )
}
