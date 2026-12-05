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
import { existsSync, renameSync, copyFileSync, unlinkSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const BASE_PATH = "/Portfolio";

const apiDir = path.join(root, "src", "app", "api");
const excludedApiDir = path.join(root, "src", "app", "_api_excluded");
const apiDirExists = existsSync(apiDir);

const ghStarsPath = path.join(root, "src", "lib", "github-stars.ts");
const ghStarsBackupPath = path.join(root, "src", "lib", "github-stars.default.ts");
const ghStarsExportSource = path.join(root, "src", "lib", "github-stars.export.ts");

// @chibi3d/runtime hardcodes the font it loads for 3D keycap labels as the
// root-relative path "/fonts/helvetiker_regular.typeface.json" (see
// node_modules/@chibi3d/runtime/dist/chunk-*.js, built from its own
// Geometry.tsx). That's a raw fetch the browser resolves against the domain
// root, so it 404s once the site is mirrored under a subpath — unlike
// Next-generated asset URLs, it isn't rewritten by `basePath`/`assetPrefix`.
// node_modules isn't committed and Vercel runs its own fresh `npm install` +
// `npm run build` (not this script), so patching the local copy here for the
// GitHub Pages build only is safe and self-contained; it's reverted in the
// finally block regardless.
const FONT_URL_LITERAL = '"/fonts/helvetiker_regular.typeface.json"';
const FONT_URL_PATCHED = `"${BASE_PATH}/fonts/helvetiker_regular.typeface.json"`;
let chibiFontChunkPath = null;
let chibiFontChunkOriginal = null;

function findChibiFontChunk() {
  const dir = path.join(root, "node_modules", "@chibi3d", "runtime", "dist");
  if (!existsSync(dir)) return null;
  for (const name of readdirSync(dir)) {
    if (!name.endsWith(".js")) continue;
    const file = path.join(dir, name);
    const contents = readFileSync(file, "utf8");
    if (contents.includes(FONT_URL_LITERAL)) return file;
  }
  return null;
}

function run() {
  if (apiDirExists) {
    renameSync(apiDir, excludedApiDir);
  }

  renameSync(ghStarsPath, ghStarsBackupPath);
  copyFileSync(ghStarsExportSource, ghStarsPath);

  chibiFontChunkPath = findChibiFontChunk();
  if (chibiFontChunkPath) {
    chibiFontChunkOriginal = readFileSync(chibiFontChunkPath, "utf8");
    writeFileSync(
      chibiFontChunkPath,
      chibiFontChunkOriginal.replaceAll(FONT_URL_LITERAL, FONT_URL_PATCHED),
    );
  } else {
    console.warn(
      "build-pages: could not find the @chibi3d/runtime font-URL chunk to patch; " +
      "the 3D keyboard's keycap labels may 404 on GitHub Pages.",
    );
  }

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
    env: { ...process.env, GITHUB_PAGES: "true", NEXT_PUBLIC_BASE_PATH: BASE_PATH },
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
  if (chibiFontChunkPath && chibiFontChunkOriginal !== null) {
    writeFileSync(chibiFontChunkPath, chibiFontChunkOriginal);
  }
}

process.exit(exitCode);
