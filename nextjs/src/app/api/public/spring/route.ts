/**
 * GET /api/public/spring
 *
 * Whether the Spring Edit is open, and whether the Winter Edit has finished.
 * The menu, the home page and the order form read this, so what is offered and
 * what checkout accepts follow the same dates.
 */
import { NextResponse } from 'next/server'
import { springIsHidden, winterIsOver } from '@/lib/spring'

// The answer turns over at a set moment, so it can never be baked in at build.
export const dynamic = 'force-dynamic'

export async function GET() {
  return NextResponse.json(
    { status: springIsHidden() ? 'before' : 'open', winterOver: winterIsOver() },
    { headers: { 'Cache-Control': 'public, max-age=0, s-maxage=30' } },
  )
}
