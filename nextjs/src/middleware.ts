import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { springIsHidden } from '@/lib/spring'

/** Paths that never require authentication */
const publicPaths = [
  '/login', '/signup', '/auth/callback', '/portal-login',
  '/order', '/delivery', '/invite',
  // Public marketing pages (multi-page site)
  '/shop', '/winter-edit', '/spring-edit', '/valentine-edit', '/studio-series', '/subscriptions',
  '/gallery', '/about',
  '/inquire', '/our-process', '/journal', '/terms',
  // Legacy paths kept for the 301 redirect handler below
  '/contact', '/booking', '/mothers-day', '/fall-edit',
  '/sitemap.xml', '/robots.txt',
]

/** Permanent (301) redirects for merged/renamed pages */
const redirectMap: Record<string, string> = {
  '/contact': '/inquire',
  '/booking': '/inquire',
  '/mothers-day': '/winter-edit',
  '/fall-edit': '/winter-edit',
}

/** CRM route prefixes — require authentication */
const crmPaths = [
  '/dashboard', '/contacts', '/companies', '/deals', '/leads',
  '/activities', '/automations', '/calendar', '/emails',
  '/invoices', '/products', '/reports', '/settings', '/sites', '/tasks',
  '/portal',
]

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // ── The Spring Edit stays out of sight until it opens ──
  //     Anyone who finds the address early lands on the Winter Edit instead.
  //     /spring-edit?preview shows it, so the studio can look it over; nothing
  //     can be ordered from it before the date (see the checkout route).
  if (/^\/(cinematic\/)?spring-edit(\.html)?\/?$/.test(pathname) && springIsHidden()) {
    if (!request.nextUrl.searchParams.has('preview')) {
      const url = request.nextUrl.clone()
      url.pathname = '/winter-edit'
      return NextResponse.redirect(url, 307)
    }
    const response = NextResponse.next()
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return response
  }

  // ── 0. Allow the cinematic site root and its static assets ──
  if (pathname === '/' || pathname.startsWith('/cinematic')) {
    return NextResponse.next()
  }

  // ── 0.5. 301 redirects for merged/renamed pages ──
  // Match exact path; trailing slash tolerated.
  const normalizedForRedirect = pathname.replace(/\/$/, '') || '/'
  if (redirectMap[normalizedForRedirect]) {
    const url = request.nextUrl.clone()
    url.pathname = redirectMap[normalizedForRedirect]
    return NextResponse.redirect(url, 301)
  }

  // ── 1. Always allow public paths ──
  if (publicPaths.some((p) => pathname.startsWith(p))) {
    return NextResponse.next({ request })
  }

  // ── 2. Always allow ingest API routes (API-key auth in route handlers) ──
  if (pathname.startsWith('/api/v1/ingest')) {
    return NextResponse.next()
  }

  // ── 2.25. Always allow the site's own public form routes ──
  //     /api/public/* carries no credential — it is authenticated by origin
  //     and rate-limited in the route handlers (see lib/ingest/guard).
  if (pathname.startsWith('/api/public')) {
    return NextResponse.next()
  }

  // ── 2.5. Always allow Stripe checkout + webhook routes ──
  //     - /api/v1/checkout/* → used by shop/MD modals, no auth (server creates session)
  //     - /api/v1/webhooks/stripe → verifies via Stripe signature, no Supabase auth
  if (
    pathname.startsWith('/api/v1/checkout') ||
    pathname.startsWith('/api/v1/webhooks')
  ) {
    return NextResponse.next()
  }

  // ── 3. Always allow public API routes ──
  if (pathname.startsWith('/api/')) {
    return NextResponse.next()
  }

  // ── 4. Create Supabase client that handles cookie refresh ──
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // ── 5. Portal routes: require auth, redirect to portal-login ──
  if (pathname.startsWith('/portal')) {
    if (!user) {
      const url = request.nextUrl.clone()
      url.pathname = '/portal-login'
      return NextResponse.redirect(url)
    }
    return supabaseResponse
  }

  // ── 6. CRM routes: require auth, redirect to /login if missing ──
  const isCrmRoute = crmPaths.some((p) => pathname === p || pathname.startsWith(p + '/'))
  if (isCrmRoute) {
    if (!user) {
      const url = request.nextUrl.clone()
      url.pathname = '/login'
      return NextResponse.redirect(url)
    }
    return supabaseResponse
  }

  // ── 7. Unknown public path → serve branded 404 (rewrite, not redirect) ──
  const url = request.nextUrl.clone()
  url.pathname = '/cinematic/404.html'
  return NextResponse.rewrite(url, { status: 404 })
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
