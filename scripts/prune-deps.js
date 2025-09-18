#!/usr/bin/env node
/*
 Ultra-fast dependency pruner for main dependencies only.
 - Scans just source files for import/require/dynamic import/export-from
 - Only considers root `dependencies` (ignores devDependencies entirely)
 - If a dependency is used, keeps the exact version from package.json
 - With --apply: writes pruned package.json (backs up to logs/)
*/

const fs = require("fs");
const path = require("path");
const { builtinModules } = require("module");

const CWD = process.cwd();

function loadNoPruned(filePath) {
  if (!exists(filePath)) return new Set();
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  const deps = new Set();
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('-')) {
      const dep = trimmed.slice(1).trim().split(' ')[0];
      deps.add(dep);
    }
  }
  return deps;
}

function exists(p) {
  try {
    fs.accessSync(p, fs.constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function writeJson(file, obj) {
  fs.writeFileSync(file, JSON.stringify(obj, null, 2) + "\n");
}

function tsStamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return (
    d.getFullYear().toString() +
    pad(d.getMonth() + 1) +
    pad(d.getDate()) +
    "-" +
    pad(d.getHours()) +
    pad(d.getMinutes()) +
    pad(d.getSeconds())
  );
}

// Fast, minimal directory walk limited to likely source roots.
function collectSourceFiles() {
  const roots = [];
  const preferred = path.join(CWD, "src");
  if (exists(preferred)) roots.push(preferred);
  // If no src/, fall back to common roots (rare here, but cheap to check)
  if (roots.length === 0) {
    ["app", "pages", "components", "lib"].forEach((r) => {
      const p = path.join(CWD, r);
      if (exists(p)) roots.push(p);
    });
  }

  const files = [];
  const exts = new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs"]);
  const IGNORE_DIRS = new Set([
    "node_modules",
    ".git",
    ".next",
    ".turbo",
    "dist",
    "build",
    "out",
    "coverage",
    "logs",
    "public",
  ]);

  const stack = [...roots];
  while (stack.length) {
    const dir = stack.pop();
    if (!exists(dir)) continue;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (IGNORE_DIRS.has(e.name)) continue;
        // Skip common test directories for speed and to avoid dev noise
        if (e.name === "__tests__" || e.name === "__mocks__") continue;
        stack.push(p);
      } else if (e.isFile()) {
        const ext = path.extname(e.name).toLowerCase();
        if (!exts.has(ext)) continue;
        // Skip obvious test files
        if (/\.(test|spec)\.[cm]?[jt]sx?$/.test(e.name)) continue;
        files.push(p);
      }
    }
  }
  return files;
}

// Combined regex catches:
// - import ... from 'pkg'  | import 'pkg'
// - export ... from 'pkg'
// - require('pkg')
// - import('pkg')
const IMPORT_RE =
  /\b(?:import\s+(?:[^'"\n]*?from\s*)?|export\s+[^'"\n]*?from\s*|require\s*\(|import\s*\()\s*['"]([^'"]+)['"]/g;

// Ignore asset-like imports quickly
const ASSET_RE = /\.(css|scss|sass|less|png|jpe?g|gif|svg|ico|webp|avif|mp[34]|wav|ogg)$/i;

// Project path alias prefixes to ignore without parsing tsconfig
const ALIAS_PREFIXES = ["@/", "@ui/", "@server/", "@sql/"];

function normalizePackage(spec) {
  if (!spec || typeof spec !== "string") return null;
  if (spec[0] === "." || spec[0] === "/" || spec[0] === "~") return null; // local/relative
  if (spec.startsWith("node:")) return null; // built-in scheme
  if (spec[0] === "#") return null; // path mapping via '#'
  if (/^[a-zA-Z]+:/.test(spec)) return null; // URLs
  if (ASSET_RE.test(spec)) return null;
  for (const p of ALIAS_PREFIXES) if (spec.startsWith(p)) return null;

  // Map common framework subpaths
  if (spec.startsWith("next/")) return "next";
  if (spec.startsWith("react/")) return "react";

  // Scoped package
  if (spec[0] === "@") {
    const parts = spec.split("/");
    if (parts.length >= 2) return parts.slice(0, 2).join("/");
    return null;
  }

  // Subpath -> root package
  return spec.split("/")[0];
}

function collectUsedPackages(files) {
  const used = new Set();
  for (const f of files) {
    let s;
    try {
      s = fs.readFileSync(f, "utf8");
    } catch {
      continue;
    }
    IMPORT_RE.lastIndex = 0;
    let m;
    while ((m = IMPORT_RE.exec(s))) {
      const spec = m[1];
      const name = normalizePackage(spec);
      if (!name) continue;
      if (builtinModules.includes(name)) continue;
      used.add(name);
    }
  }
  return used;
}

function main() {
  const args = new Set(process.argv.slice(2));
  const APPLY = args.has("--apply");

  const pkgPath = path.join(CWD, "package.json");
  if (!exists(pkgPath)) {
    console.error("package.json not found");
    process.exit(2);
  }
  const pkg = readJson(pkgPath);

  const depNames = Object.keys(pkg.dependencies || {});
  if (depNames.length === 0) {
    console.log("No dependencies to prune.");
    return;
  }

  const files = collectSourceFiles();
  const used = collectUsedPackages(files);

  // Keep only dependencies that appear in used set.
  const prunedDeps = {};
  const removed = [];
  // Always keep packages listed in data/no-pruned.yaml
  const ALWAYS_KEEP = loadNoPruned(path.join(CWD, 'data/no-pruned.yaml'));
  for (const name of depNames) {
    if (used.has(name) || ALWAYS_KEEP.has(name)) {
      prunedDeps[name] = pkg.dependencies[name]; // keep version from package.json
    } else {
      removed.push(name);
    }
  }

  // Add logging for debugging
  console.log("Before pruning: deps =", depNames.length);
  console.log("After pruning: deps =", Object.keys(prunedDeps).length);
  if (removed.length > 0) {
    console.log("Removed deps:", removed.join(", "));
  } else {
    console.log("No deps removed - all used or essential.");
  }

  const prunedPackage = { ...pkg, dependencies: prunedDeps };

  // Always preserve devDependencies exactly as-is (not handled here)
  if (pkg.devDependencies) prunedPackage.devDependencies = pkg.devDependencies;

  const removedCount = removed.length;
  console.log(
    `Scanned ${files.length} files. Used deps: ${Object.keys(prunedDeps).length}/${depNames.length}.`,
  );
  if (removedCount) console.log(`Will remove: ${removed.sort().join(", ")}`);

  if (APPLY) {
    // Lightweight backup in logs/
    const logsDir = path.join(CWD, "logs");
    try {
      if (!exists(logsDir)) fs.mkdirSync(logsDir, { recursive: true });
    } catch {}
    const stamp = tsStamp();
    const backupPath = path.join(logsDir, `package.backup.${stamp}.json`);
    writeJson(backupPath, pkg);
    writeJson(pkgPath, prunedPackage);
    console.log(`Applied. Backup at logs/${path.basename(backupPath)}.`);
  } else {
    console.log("Dry-run. Use --apply to write changes.");
  }
}

if (require.main === module) main();
