#!/usr/bin/env node
/*
 Prune dependencies based on actual usage.
 - Scans imports in source files
 - Parses package.json scripts
 - Reads common configs (ESLint, Tailwind, PostCSS)
 - Produces report + package.pruned.json (dry-run)
 - With --apply: backs up package.json and writes pruned version
*/

const fs = require("fs");
const path = require("path");
const { builtinModules } = require("module");
const cp = require("child_process");

const CWD = process.cwd();
const LOGS_DIR = path.join(CWD, "logs");

function ensureLogsDir() {
  try {
    if (!fs.existsSync(LOGS_DIR)) fs.mkdirSync(LOGS_DIR, { recursive: true });
  } catch (e) {
    console.error("Failed to ensure logs directory:", e?.message || e);
  }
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

function readJson(file) {
  const raw = fs.readFileSync(file, "utf8");
  return JSON.parse(raw);
}

function writeJson(file, obj) {
  fs.writeFileSync(file, JSON.stringify(obj, null, 2) + "\n");
}

function exists(p) {
  try {
    fs.accessSync(p, fs.constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

function walkFiles(dir, exts, out, ignoreDirs = new Set()) {
  if (!exists(dir)) return out;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (ignoreDirs.has(e.name)) continue;
      walkFiles(p, exts, out, ignoreDirs);
    } else if (e.isFile()) {
      const ext = path.extname(e.name).toLowerCase();
      if (exts.has(ext)) out.push(p);
    }
  }
  return out;
}

const IMPORT_RE =
  /\bimport\s+(?:[^'"()]*?from\s*)?["']([^"']+)["']|\brequire\(\s*["']([^"']+)["']\s*\)|\bimport\(\s*["']([^"']+)["']\s*\)/g;

function normalizePackage(spec) {
  if (!spec || typeof spec !== "string") return null;
  if (spec.startsWith(".") || spec.startsWith("/") || spec.startsWith("~")) return null; // local
  if (spec.startsWith("#")) return null; // TS path mapping via '#'
  if (spec.startsWith("node:")) return null; // built-in
  // URL schemes or data URIs
  if (/^[a-zA-Z]+:/.test(spec)) return null;
  // CSS and asset imports are ignored
  if (/\.(css|scss|sass|less|png|jpg|jpeg|gif|svg|ico|webp|avif|mp3|mp4|wav|ogg|json)$/i.test(spec))
    return null;
  // Scoped package: keep @scope/name
  if (spec.startsWith("@")) {
    const parts = spec.split("/");
    if (parts.length >= 2) return parts.slice(0, 2).join("/");
  }
  // Subpath import: lodash/isEqual -> lodash
  const first = spec.split("/")[0];
  return first;
}

function parseTsPaths(tsconfigPath) {
  try {
    const tsc = readJson(tsconfigPath);
    const paths = (tsc.compilerOptions && tsc.compilerOptions.paths) || {};
    const bases = Object.keys(paths).map((k) => k.replace(/\*.*$/, ""));
    return bases.filter(Boolean);
  } catch {
    return [];
  }
}

function collectSourcePackages({ roots, tsPathBases }) {
  const fileExts = new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs"]);
  const files = [];
  for (const r of roots)
    walkFiles(r, fileExts, files, new Set(["node_modules", ".next", "dist", "build", "out"]));
  const used = new Set();
  const usedDev = new Set();
  const devMatchers = [/__tests__\//, /\.(test|spec)\.[cm]?[jt]sx?$/, /\btests?\//];
  for (const f of files) {
    const isDev = devMatchers.some((re) => re.test(f));
    let src = "";
    try {
      src = fs.readFileSync(f, "utf8");
    } catch {
      continue;
    }
    let m;
    IMPORT_RE.lastIndex = 0;
    while ((m = IMPORT_RE.exec(src))) {
      const spec = m[1] || m[2] || m[3];
      let pkg = normalizePackage(spec);
      if (!pkg) continue;
      if (builtinModules.includes(pkg)) continue;
      // respect TS path aliases
      if (tsPathBases.some((b) => pkg.startsWith(b))) continue;
      // map known framework subpaths
      if (pkg === "next" || spec.startsWith("next/")) pkg = "next";
      if (spec.startsWith("react/")) pkg = "react";
      (isDev ? usedDev : used).add(pkg);
    }
  }
  return { used, usedDev, filesCount: files.length };
}

function collectScriptsPackages(scripts, presentDeps) {
  const mapCliToPkg = {
    tsc: "typescript",
    eslint: "eslint",
    next: "next",
    jest: "jest",
    vitest: "vitest",
    "vitest-ui": "vitest",
    playwright: "@playwright/test",
    cypress: "cypress",
    prisma: "prisma",
    tailwind: "tailwindcss",
    tailwindcss: "tailwindcss",
    postcss: "postcss",
    prettier: "prettier",
    rimraf: "rimraf",
    nodemon: "nodemon",
    "lint-staged": "lint-staged",
    babel: "@babel/core",
    "babel-node": "@babel/core",
    "ts-unused-exports": "ts-unused-exports",
  };
  const keep = new Set();
  for (const name of Object.keys(scripts || {})) {
    const cmd = String(scripts[name] || "");
    // split on spaces and `&&`/`||`/`;`
    const tokens = cmd.split(/\s+|&&|\|\||;|\|/).filter(Boolean);
    for (const t of tokens) {
      const base = t
        .replace(/^npx$/, "")
        .replace(/^pnpm$/, "")
        .replace(/^npm$/, "")
        .replace(/^run$/, "");
      if (!base) continue;
      const clean = base.replace(/^--.*/, "");
      const pkg = mapCliToPkg[clean] || (presentDeps.has(clean) ? clean : null);
      if (pkg) keep.add(pkg);
    }
  }
  return keep;
}

function collectConfigPackages(projectRoot) {
  const keepDev = new Set();
  // ESLint flat config (eslint.config.*) or legacy .eslintrc.*
  const eslintFiles = [
    "eslint.config.js",
    "eslint.config.mjs",
    "eslint.config.cjs",
    "eslint.config.ts",
    ".eslintrc",
    "\.eslintrc.json",
    "\.eslintrc.js",
    "\.eslintrc.cjs",
    "\.eslintrc.yaml",
    "\.eslintrc.yml",
  ];
  for (const f of eslintFiles) {
    const p = path.join(projectRoot, f);
    if (!exists(p)) continue;
    try {
      const s = fs.readFileSync(p, "utf8");
      // Coarse matching for common ESLint packages referenced
      const m =
        s.match(
          /['\"](@?eslint[^'\"]+|@typescript-eslint\/[^'\"]+|@vitest\/eslint-plugin|eslint-[^'\"]+)['\"]/g,
        ) || [];
      m.forEach((x) => keepDev.add(String(x).slice(1, -1).split("/").slice(0, 2).join("/")));
      // FlatCompat implies @eslint/eslintrc
      if (/FlatCompat/.test(s)) keepDev.add("@eslint/eslintrc");
      // next config presets
      if (/next\//.test(s)) keepDev.add("eslint-config-next");
    } catch {}
  }
  // Tailwind + PostCSS
  const rootTailwindConfigs = [
    path.join(projectRoot, "tailwind.config.js"),
    path.join(projectRoot, "tailwind.config.mjs"),
    // Also support configs colocated under src/
    path.join(projectRoot, "src", "tailwind.config.js"),
    path.join(projectRoot, "src", "tailwind.config.mjs"),
  ];
  if (rootTailwindConfigs.some(exists)) {
    keepDev.add("tailwindcss");
    keepDev.add("postcss");
    keepDev.add("autoprefixer");
    // detect tailwindcss-animate import in config
    try {
      const cfgPath = rootTailwindConfigs.find(exists);
      const s = fs.readFileSync(cfgPath, "utf8");
      if (/['\"]tailwindcss-animate['\"]/.test(s)) keepDev.add("tailwindcss-animate");
    } catch {}
  }
  if (
    exists(path.join(projectRoot, "postcss.config.js")) ||
    exists(path.join(projectRoot, "postcss.config.cjs"))
  ) {
    keepDev.add("postcss");
    try {
      const s = fs.readFileSync(path.join(projectRoot, "postcss.config.js"), "utf8");
      if (/['\"]@tailwindcss\/postcss['\"]/.test(s)) {
        keepDev.add("@tailwindcss/postcss");
        // Using Tailwind's PostCSS plugin implies tailwindcss is needed
        keepDev.add("tailwindcss");
      }
      if (/autoprefixer/.test(s)) keepDev.add("autoprefixer");
    } catch {}
  }
  return { keepDev };
}

function inferPeersFromNodeModules(pkgs) {
  const peers = new Set();
  for (const pkg of pkgs) {
    const p = path.join(CWD, "node_modules", pkg, "package.json");
    if (!exists(p)) continue;
    try {
      const pj = readJson(p);
      const peer = pj.peerDependencies || {};
      for (const k of Object.keys(peer)) peers.add(k);
    } catch {}
  }
  return peers;
}

function main() {
  const args = new Set(process.argv.slice(2));
  const APPLY = args.has("--apply");
  const VERBOSE = args.has("--verbose");
  const USE_DEPCHECK = args.has("--depcheck");

  const pkgPath = path.join(CWD, "package.json");
  if (!exists(pkgPath)) {
    console.error("package.json not found");
    process.exit(2);
  }
  const pkg = readJson(pkgPath);
  const presentDeps = new Set([
    ...Object.keys(pkg.dependencies || {}),
    ...Object.keys(pkg.devDependencies || {}),
  ]);

  const tsconfigPath = path.join(CWD, "tsconfig.json");
  const tsPaths = parseTsPaths(tsconfigPath);

  const roots = ["src", "app", "pages", "components", "lib"]
    .map((d) => path.join(CWD, d))
    .filter(exists);
  const { used, usedDev, filesCount } = collectSourcePackages({ roots, tsPathBases: tsPaths });

  const scriptsKeep = collectScriptsPackages(pkg.scripts || {}, presentDeps);
  const { keepDev: configKeepDev } = collectConfigPackages(CWD);

  // Optional: integrate depcheck if available and requested
  let depcheckResult = null;
  if (USE_DEPCHECK) {
    try {
      // Resolve depcheck from local project if installed
      const depcheckPath = require.resolve("depcheck", { paths: [CWD] });
      const depcheck = require(depcheckPath);
      if (VERBOSE) console.log("Running depcheck integration...");
      // Run depcheck synchronously using its promise API
      const dc = depcheck.default || depcheck; // ESM interop
      const options = {
        ignoreDirs: ["node_modules", ".next", "dist", "build", "out", "coverage"],
        ignoreMatches: [],
      };
      // Note: depcheck returns a promise
      depcheckResult = cp.spawnSync(
        process.execPath,
        [
          "-e",
          `const depcheck=require(${JSON.stringify(depcheckPath)});depcheck(process.cwd(), ${JSON.stringify(options)}).then(r=>{process.stdout.write(JSON.stringify(r));}).catch(e=>{process.stderr.write(String(e?.message||e));process.exit(1);});`,
        ],
        { cwd: CWD, encoding: "utf8" },
      );
      if (depcheckResult.status === 0 && depcheckResult.stdout) {
        try {
          depcheckResult = JSON.parse(depcheckResult.stdout);
        } catch {
          depcheckResult = null;
        }
      } else {
        if (VERBOSE) console.warn("depcheck failed or not usable.");
        depcheckResult = null;
      }
    } catch (e) {
      if (VERBOSE) console.warn("depcheck not installed; skipping.");
      depcheckResult = null;
    }
  }

  const alwaysKeepDeps = new Set(["next", "react", "react-dom"]);

  // Base sets
  const keepProd = new Set([...used, ...alwaysKeepDeps]);
  const keepDev = new Set([...usedDev, ...scriptsKeep, ...configKeepDev]);

  // Tailwind plugin used in config should be dev-only
  if (keepDev.has("tailwindcss-animate")) keepProd.delete("tailwindcss-animate");

  // TypeScript dev deps if TS files exist
  const hasTs =
    filesCount > 0 &&
    roots.some(
      (r) =>
        walkFiles(
          r,
          new Set([".ts", ".tsx"]),
          [],
          new Set(["node_modules", ".next", "dist", "build", "out"]),
        ).length > 0,
    );
  if (hasTs) {
    keepDev.add("typescript");
    keepDev.add("@types/node");
    keepDev.add("@types/react");
    keepDev.add("@types/react-dom");
  }

  // Infer peers where possible (only from installed node_modules)
  const peerCandidates = inferPeersFromNodeModules(new Set([...keepProd, ...keepDev]));
  for (const p of peerCandidates) {
    if (presentDeps.has(p)) {
      // heuristics: react & react-dom are prod
      if (p === "react" || p === "react-dom" || p === "next") keepProd.add(p);
      else keepDev.add(p);
    }
  }

  // Classify existing deps
  const depNames = new Set(Object.keys(pkg.dependencies || {}));
  const devDepNames = new Set(Object.keys(pkg.devDependencies || {}));

  const result = {
    keep: { dependencies: [], devDependencies: [] },
    move: [],
    remove: [],
    unlistedUsed: [],
    details: {
      used: [...used].sort(),
      usedDev: [...usedDev].sort(),
      scriptsKeep: [...scriptsKeep].sort(),
      configKeepDev: [...configKeepDev].sort(),
      peers: [...peerCandidates].sort(),
      tsPaths,
      depcheck: depcheckResult
        ? {
            unusedDeps: (depcheckResult.dependencies || []).sort(),
            unusedDevDeps: (depcheckResult.devDependencies || []).sort(),
            missing: Object.keys(depcheckResult.missing || {}).sort(),
          }
        : undefined,
    },
  };

  // Build pruned maps
  const prunedDeps = {};
  for (const d of depNames) {
    if (keepProd.has(d)) prunedDeps[d] = pkg.dependencies[d];
  }
  const prunedDevDeps = {};
  for (const d of devDepNames) {
    if (keepDev.has(d)) prunedDevDeps[d] = pkg.devDependencies[d];
  }

  // Moves
  for (const d of depNames) {
    if (!keepProd.has(d) && keepDev.has(d)) {
      result.move.push({ name: d, from: "dependencies", to: "devDependencies" });
      prunedDevDeps[d] = pkg.dependencies[d];
    }
  }
  for (const d of devDepNames) {
    if (!keepDev.has(d) && keepProd.has(d)) {
      result.move.push({ name: d, from: "devDependencies", to: "dependencies" });
      prunedDeps[d] = pkg.devDependencies[d];
    }
  }

  // Remove list and keep lists
  for (const d of depNames) {
    if (!(d in prunedDeps) && !keepDev.has(d))
      result.remove.push({ name: d, from: "dependencies" });
  }
  for (const d of devDepNames) {
    if (!(d in prunedDevDeps) && !keepProd.has(d))
      result.remove.push({ name: d, from: "devDependencies" });
  }
  result.keep.dependencies = Object.keys(prunedDeps).sort();
  result.keep.devDependencies = Object.keys(prunedDevDeps).sort();

  // Unlisted used packages (flag only)
  for (const u of used) if (!presentDeps.has(u)) result.unlistedUsed.push(u);

  const prunedPackage = {
    ...pkg,
    dependencies: prunedDeps,
    devDependencies: prunedDevDeps,
  };

  ensureLogsDir();
  const stamp = tsStamp();
  const reportPath = path.join(LOGS_DIR, `prune-deps.report.${stamp}.json`);
  writeJson(reportPath, result);
  const prunedPath = path.join(LOGS_DIR, `package.pruned.${stamp}.json`);
  writeJson(prunedPath, prunedPackage);

  if (APPLY) {
    const backupPath = path.join(LOGS_DIR, `package.backup.${stamp}.json`);
    fs.copyFileSync(pkgPath, backupPath);
    fs.copyFileSync(prunedPath, pkgPath);
    if (VERBOSE) console.log("Backed up to", path.relative(CWD, backupPath));
    // Optional quick verification: run build if available
    try {
      if (pkg.scripts && pkg.scripts.build) {
        console.log("Verifying with build...");
        cp.execSync("pnpm -v >/dev/null 2>&1 && pnpm run -s build || npm run -s build", {
          stdio: "inherit",
        });
        console.log("Build succeeded.");
      }
    } catch (err) {
      console.error("Build failed after apply; restoring backup.");
      fs.copyFileSync(backupPath, pkgPath);
      process.exit(1);
    }
  }

  const removedCount = result.remove.length + result.move.length;
  console.log(`Scanned ${filesCount} files. Wrote report to logs/${path.basename(reportPath)}.`);
  console.log(`Suggested removals/moves: ${removedCount}.`);
  if (!APPLY) console.log(`Dry-run only. To apply, run: node scripts/prune-deps.js --apply`);
}

if (require.main === module) {
  main();
}
