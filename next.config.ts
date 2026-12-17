import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY'
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin'
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()'
  },
  {
    key: 'Cross-Origin-Opener-Policy',
    value: 'same-origin'
  }
];

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
      },
    ],
  },

  async redirects() {
    return [
      // ── Legacy / broken URLs from GSC ──────────────────────────────────────
      {
        source: '/pk',
        destination: '/',
        permanent: true,
      },
      {
        source: '/apply-training',
        destination: '/training',
        permanent: true,
      },
      {
        source: '/privacy-policy',
        destination: '/privacy',
        permanent: true,
      },
      // ── Canonical host enforcement (www → non-www) ─────────────────────────
      // These fire if your hosting/CDN does NOT already handle www→non-www.
      // If Vercel/Cloudflare handles it, these are harmless no-ops in practice.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.netbots.io' }],
        destination: 'https://netbots.io/:path*',
        permanent: true,
      },
      // ── Permanent route renames ─────────────────────────────────────────────
      // NOTE: The page file at src/app/case-studies/page.tsx used next/navigation
      // redirect() which issues a 307 (temp). This 301 here takes precedence and
      // preserves link equity from any backlinks to /case-studies.
      {
        source: '/case-studies',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/services/secure-devops',
        destination: '/services/devops',
        permanent: true,
      },
      {
        source: '/sitemap',
        destination: '/sitemap.xml',
        permanent: true,
      },
    ];
  },


  async headers() {
    return [
      {
        // Restrict blog publishing CORS; keep public lead endpoint scoped to netbots.io
        source: '/api/blog/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: 'https://netbots.io' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization, X-API-KEY, x-api-key, Accept' },
          { key: 'Access-Control-Max-Age', value: '86400' },
          { key: 'Cross-Origin-Opener-Policy', value: 'unsafe-none' },
        ],
      },
      {
        // Apply strict security headers to all routes EXCEPT /studio and /api
        source: '/((?!studio|api).*)',
        headers: securityHeaders,
      },
      {
        // Long-lived browser caching for static brand assets & Devicon SVGs
        source: '/:path(logo\\.svg|site\\.webmanifest|favicon\\.ico|apple-touch-icon\\.png|favicon-96x96\\.png|web-app-manifest-.*\\.png)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/:dir(images|icons|team|client-logos)/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        // Studio needs relaxed headers for Sanity auth (OAuth popups + cross-origin API)
        source: '/studio/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Allow OAuth popup to communicate back to Studio window
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
          // SAMEORIGIN (not DENY) so Sanity auth popups are not blocked
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};

export default nextConfig;
