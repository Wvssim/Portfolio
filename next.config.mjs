// Set only by the GitHub Pages export build (scripts/build-pages.mjs). When
// unset, every option below this point is unused and the config behaves
// exactly as it did before static-export support was added.
const isGithubPagesExport = process.env.GITHUB_PAGES === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // cacheComponents implies PPR, which Next refuses to combine with
  // `output: 'export'` ("Invariant: PPR cannot be enabled in export mode").
  // Only turned off for the GitHub Pages export build; the normal build
  // keeps cacheComponents: true exactly as before.
  cacheComponents: !isGithubPagesExport,
  ...(isGithubPagesExport
    ? {
        output: "export",
        images: { unoptimized: true },
        basePath: "/Portfolio",
        assetPrefix: "/Portfolio/",
      }
    : {}),
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // SAMEORIGIN (not DENY) so the resume page can embed its own PDF;
          // still blocks other sites from framing us (clickjacking protection).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/assets/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=3600, must-revalidate" },
        ],
      },
      {
        source: "/_next/static/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
