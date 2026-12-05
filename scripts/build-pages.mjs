#!/usr/bin/env node
// Builds the static export used for GitHub Pages (https://wvssim.github.io/Portfolio/).
//
// `next build` with `output: 'export'` can't contain Route Handlers (see
// src/app/api/send/route.ts, which uses Resend — a real server dependency
// that has no static equivalent) or the "use cache"/cacheLife directive in
// src/lib/github-stars.ts (cacheComponents, which that directive requires,
// is disabled for export builds — see next.config.mjs). Rather than
// deleting either, this script temporarily swaps them out of the way for
// the duration of the export build only, then restores them in a finally
// block so the normal `npm run build` (Vercel/`next start`) path is
// completely unaffected and nothing is ever permanently removed.
import { existsSync, renameSync, copyFileSync, unlinkSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

const apiDir = path.join(root, "src", "app", "api");
const excludedApiDir = path.join(root, "src", "app", "_api_excluded");
const apiDirExists = existsSync(apiDir);

const ghStarsPath = path.join(root, "src", "lib", "github-stars.ts");
const ghStarsBackupPath = path.join(root, "src", "lib", "github-stars.default.ts");
const ghStarsExportSource = path.join(root, "src", "lib", "github-stars.export.ts");

function run() {
  if (apiDirExists) {
    renameSync(apiDir, excludedApiDir);
  }

  renameSync(ghStarsPath, ghStarsBackupPath);
  copyFileSync(ghStarsExportSource, ghStarsPath);

  const nextBin = path.join(
    root,
    "node_modules",
    ".bin",
    process.platform === "win32" ? "next.cmd" : "next",
  );

  const result = spawnSync(nextBin, ["build"], {
    cwd: root,
    stdio: "inherit",
    shell: true,
    env: { ...process.env, GITHUB_PAGES: "true" },
  });

  return result.status ?? 1;
}

let exitCode = 1;
try {
  exitCode = run();
} finally {
  if (existsSync(ghStarsBackupPath)) {
    if (existsSync(ghStarsPath)) unlinkSync(ghStarsPath);
    renameSync(ghStarsBackupPath, ghStarsPath);
  }
  if (apiDirExists && existsSync(excludedApiDir)) {
    renameSync(excludedApiDir, apiDir);
  }
}

process.exit(exitCode);
