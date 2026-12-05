// Prefix for static assets served from `public/` when the site isn't hosted
// at the domain root (e.g. the GitHub Pages mirror at
// https://wvssim.github.io/Portfolio/). Empty in the normal Vercel build,
// where the site lives at the domain root and no prefix is needed.
//
// Next's own `basePath` config only rewrites paths it generates itself
// (next/image, next/link, next/script, CSS/JS chunks); a raw string like
// `fetch("/assets/foo.mp3")` is not touched by it, since the browser always
// resolves a root-relative URL against the domain root. Anywhere in the
// codebase that builds such a path from a literal needs to go through this
// constant instead.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Prefixes a root-relative path (e.g. "/assets/foo.svg") with BASE_PATH.
// Leaves already-absolute URLs (CDN icons, http(s) links) untouched.
export function withBasePath(path: string): string {
  if (/^https?:\/\//.test(path) || path.startsWith("data:")) return path;
  return `${BASE_PATH}${path}`;
}
