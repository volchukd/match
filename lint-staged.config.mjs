import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** Keep under Windows ~8192 cmd limit; paths are quoted so chunk smaller. */
const ESLINT_CHUNK = 15;

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

/** Paths relative to `pkgDir` (for `cd pkgDir && eslint …`). */
function relToPkg(pkgDir, files) {
  const base = path.join(root, pkgDir);
  return files.map((f) => path.relative(base, path.resolve(root, f)));
}

function eslintInPkg(pkgDir, files) {
  const rel = relToPkg(pkgDir, files);
  if (rel.length === 0) return "node -e \"process.exit(0)\"";
  return chunk(rel, ESLINT_CHUNK)
    .map(
      (c) =>
        `cd ${pkgDir} && npx eslint --fix --max-warnings 0 --no-warn-ignored ${c.map((r) => JSON.stringify(r)).join(" ")}`,
    )
    .join(" && ");
}

/**
 * String commands let lint-staged chunk argv by max-arg-length (Windows-safe).
 * `--ignore-unknown`: skip .prisma etc. without failing (no prisma parser plugin required).
 */
export default {
  "frontend/src/**/*.{ts,tsx}": [
    "prettier --write --ignore-unknown",
    (files) => eslintInPkg("frontend", files),
  ],
  "frontend/src/**/*.{css,json}": "prettier --write --ignore-unknown",
  "api/**/*.ts": ["prettier --write --ignore-unknown", (files) => eslintInPkg("api", files)],
  "api/prisma/**/*.{js,prisma}": "prettier --write --ignore-unknown",
};
