import type { NextConfig } from "next";

/**
 * Security headers, the same approach as goodlookingdigital.com.
 *
 * Everything is same-origin: fonts are self-hosted by next/font and photos are
 * served from /public. `'unsafe-inline'` covers Next's hydration scripts; a
 * nonce would force every page to render per request, a poor trade for a
 * brochure site. The camera is allowed for this site only (`self`), for the
 * live try-on, which never uploads anything.
 *
 * connect-src 'self' also matters for the try-on: MediaPipe 1.4.0 tries to send
 * usage logs to odml.pa.googleapis.com and has no setting to turn that off.
 * This policy makes the browser refuse the request, so nothing leaves the
 * device. Keep connect-src same-origin while the try-on uses MediaPipe.
 */
const isDev = process.env.NODE_ENV === "development";

const csp = [
  "default-src 'self'",
  // 'wasm-unsafe-eval' lets the live try-on run its face tracking (WebAssembly, served from this site).
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Two page shells (English and Polish, each with its own lang) means no single
  // root layout to build a 404 from, so app/global-not-found.tsx serves it.
  experimental: { globalNotFound: true },
  devIndicators: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" },
        ],
      },
      {
        // The try-on engine and face model (about 8 MB): kept for a week, so a second visit starts at once.
        source: "/tryon/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
    ];
  },
};

export default nextConfig;
