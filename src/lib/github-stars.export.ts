import { config } from "@/data/config";

// Static-export variant of github-stars.ts, swapped in only for the GitHub
// Pages export build by scripts/build-pages.mjs (and swapped back out
// immediately after). `output: 'export'` can't use cacheComponents (see
// next.config.mjs), so this skips the "use cache"/cacheLife directive the
// default build uses — it just fetches once at build time. If the GitHub
// API is unreachable or rate-limited during the build, fall back to 0
// instead of failing the export or shipping a broken button.
export async function getGithubStars(): Promise<number> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${config.githubUsername}/${config.githubRepo}`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!res.ok) return 0;

    const data = await res.json();
    return typeof data.stargazers_count === "number" ? data.stargazers_count : 0;
  } catch {
    return 0;
  }
}
