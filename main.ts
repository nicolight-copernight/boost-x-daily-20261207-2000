// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261207-2000).
//
// The entry itself is the four quote posts on X listed in POSTS.json; the
// house reads that file from the repository and the posts' counts from X.
// This program only has to hand POSTS.json over: it copies the file from the
// repository root to /output/POSTS.json and exits 0. Nothing it writes is
// scored, but a non-zero exit would fail the entry before grading, so the
// copy is done carefully and deterministically (same bytes on every run).
//
// Paths are resolved from this file's own location (import.meta.url), never
// from the working directory: the grader runs `node /bot/main.ts` with an
// unrelated cwd. MAKEFUN_BOT_DIR / MAKEFUN_OUTPUT_DIR may override the
// repository and output directories for local runs outside the container.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(repoDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(sourcePath, targetPath);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Could not copy POSTS.json from ${repoDir}: ${message}`);
  process.exit(1);
}
