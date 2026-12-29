import { NextResponse } from 'next/server'
import { homeCacheSeconds, homeIsSpring, springHome } from '@/lib/spring-home'

export async function GET(request: Request) {
  const { origin, searchParams } = new URL(request.url)
  const res = await fetch(`${origin}/cinematic/index.html`)
  const html = await res.text()

  // /?preview=spring shows the spring home page before it opens, for the
  // studio to look over. Never stored, never indexed.
  if (searchParams.get('preview') === 'spring') {
    return new NextResponse(springHome(html), {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'private, no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    })
  }

  return new NextResponse(homeIsSpring() ? springHome(html) : html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': `public, max-age=${homeCacheSeconds(3600)}, s-maxage=${homeCacheSeconds(86400)}`,
    },
  })
}
