import type { NextConfig } from "next";

/**
 * Marketing slugs that map directly to a static HTML file under
 * /public/cinematic. Listing them here lets Next.js / Vercel serve
 * them straight from the CDN as static assets — zero server execution
 * per request, fastest TTFB, best for SEO.
 */
const STATIC_MARKETING_PAGES = [
  'shop',
  'winter-edit',
  'spring-edit',
  'valentine-edit',
  'subscriptions',
  'our-process',
  'studio-series',
  'gallery',
  'about',
  'inquire',
  'journal',
  'terms',
];

/**
 * The real CRM. It lives in its own project (dreamersjoy-crm) and is the
 * only copy that gets new work — Campaigns, scheduled waves, Leads, Emails.
 */
const CRM_ORIGIN = 'https://crm.dreamersjoystudio.com';

/**
 * Top-level routes belonging to the older CRM copy still sitting in this
 * project. Everything here is handed to CRM_ORIGIN instead of being served
 * from this domain. '/portal' is intentionally absent.
 */
const CRM_ROUTES = [
  'dashboard',
  'login',
  'signup',
  'leads',
  'contacts',
  'companies',
  'deals',
  'products',
  'invoices',
  'activities',
  'tasks',
  'calendar',
  'emails',
  'automations',
  'reports',
  'sites',
  'settings',
];

const nextConfig: NextConfig = {
  /**
   * Static rewrites: marketing URLs serve the pre-built HTML directly
   * from the CDN. e.g. /shop → /cinematic/shop.html (no /api/, no
   * server fetch, just a CDN-cached file).
   *
   * 'beforeFiles' runs before Next.js looks at the file system, so
   * it bypasses any per-request route handler that might exist.
   */
  async rewrites() {
    return {
      beforeFiles: [
        ...STATIC_MARKETING_PAGES.map((slug) => ({
          source: `/${slug}`,
          destination: `/cinematic/${slug}.html`,
        })),
        // Journal posts: /journal/<slug> -> /cinematic/journal/<slug>.html
        { source: '/journal/:slug', destination: '/cinematic/journal/:slug.html' },
      ],
      afterFiles: [],
      fallback: [],
    };
  },

  /**
   * Retired seasonal slugs keep their inbound links alive.
   */
  async redirects() {
    return [
      // Each retired season points at the one currently running, so old
      // links and anything already indexed land on live stock rather than
      // on an edit whose flowers are months out of date.
      { source: '/mothers-day', destination: '/winter-edit', permanent: true },
      { source: '/fall-edit', destination: '/winter-edit', permanent: true },

      // What people type when they have only heard the name. Temporary, since
      // next year's edit may live somewhere else.
      { source: '/valentine', destination: '/valentine-edit', permanent: false },
      { source: '/valentines', destination: '/valentine-edit', permanent: false },

      // This project still carries an older copy of the CRM under
      // src/app/(app) and src/app/(auth). It talks to the same Supabase
      // database as the real CRM but is built from older code — it has no
      // Campaigns page, so anyone who logs in here sees a CRM that is
      // quietly missing features and has no way to know why.
      //
      // Redirects run before the filesystem router, so these win over the
      // pages below them and send every one of those routes to the real
      // CRM. Temporary (307) on purpose: deleting those directories is the
      // proper fix, and a 308 would be cached in browsers long after.
      //
      // /portal/* is deliberately NOT in this list — that is the separate
      // client-facing portal and it stays on this domain.
      ...CRM_ROUTES.flatMap((route) => [
        {
          source: `/${route}`,
          destination: `${CRM_ORIGIN}/${route}`,
          permanent: false,
        },
        {
          source: `/${route}/:path*`,
          destination: `${CRM_ORIGIN}/${route}/:path*`,
          permanent: false,
        },
      ]),
    ];
  },

  /**
   * Cache-Control for the static marketing site.
   *
   * The pages, style.css and script.js are served under FIXED filenames —
   * there is no content hash — so every deploy changes what lives at a URL
   * someone's browser and the CDN already hold a copy of.
   *
   * These three used to carry stale-while-revalidate=604800. That is an
   * instruction to keep serving the OLD file for up to a week after it
   * changed, refreshing quietly in the background. It also lets the three
   * drift out of step: a visitor could be handed fresh HTML and script.js
   * beside a stylesheet from days earlier, which renders as a page that is
   * subtly, inexplicably wrong. Fine for assets whose URL changes when they
   * do. Wrong for these.
   *
   * So: still cached at the edge, so pages stay fast, but never knowingly
   * stale for more than a minute past expiry.
   *
   * Images keep the long immutable cache, but they no longer rely on the
   * assumption that used to justify it — that a photograph at a given
   * filename never changes. It does: regrading the palette images in
   * December 2026 replaced the bytes under every existing URL, and
   * `immutable` kept month-old copies on the screens of everyone who had
   * visited since. tools/stamp-image-versions.mjs now appends a hash of each
   * image's own bytes to every reference to it, so changed bytes mean a
   * changed URL and the cache is bypassed by construction rather than by
   * hoping nobody re-exports anything. It runs from `prebuild`.
   */
  async headers() {
    // Cached hard at the CDN, revalidated against ETag, and allowed to serve
    // stale only for the moment it takes to fetch the new copy.
    const MUTABLE = 'public, max-age=0, s-maxage=3600, stale-while-revalidate=60';

    return [
      {
        source: '/cinematic/:slug*.html',
        headers: [{ key: 'Cache-Control', value: MUTABLE }],
      },
      {
        // Journal posts live a directory deeper, where the :slug*.html
        // pattern above does not reliably reach them.
        source: '/cinematic/journal/:slug.html',
        headers: [{ key: 'Cache-Control', value: MUTABLE }],
      },
      {
        source: '/cinematic/style.css',
        headers: [{ key: 'Cache-Control', value: MUTABLE }],
      },
      {
        source: '/cinematic/script.js',
        headers: [{ key: 'Cache-Control', value: MUTABLE }],
      },
      {
        // Safe only because every reference to these files carries a hash of
        // the file's contents — see the note above and
        // tools/stamp-image-versions.mjs. Do not add an unstamped image URL
        // to a page by hand; it will be frozen in people's browsers for a
        // month the first time it is replaced.
        source: '/cinematic/assets/images/:image*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=2592000, immutable' },
        ],
      },
      {
        source: '/sitemap.xml',
        headers: [
          { key: 'Content-Type', value: 'application/xml; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=3600, s-maxage=86400' },
        ],
      },
      {
        source: '/robots.txt',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, s-maxage=86400' },
        ],
      },
    ];
  },
};

export default nextConfig;
