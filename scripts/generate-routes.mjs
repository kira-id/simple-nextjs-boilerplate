#!/usr/bin/env node
// Minimal, dependency-free route manifest generator for Next.js App Router.
// - Discovers static routes in src/app and src/pages
// - Dedupe + sort + enrich with labels/sections
// - Marks a small curated subset for footer navigation
// - Emits: src/lib/routes.generated.ts for use by XML/HTML sitemap and footer

import fs from 'node:fs';
import path from 'node:path';

/** @typedef {import('node:fs').Dirent} Dirent */

/**
 * @typedef {Object} RouteEntry
 * @property {string} path      // URL path beginning with '/'
 * @property {string=} label    // Human-readable label
 * @property {string=} section  // Top-level grouping label
 * @property {string=} lastModified // ISO string
 * @property {('always'|'hourly'|'daily'|'weekly'|'monthly'|'yearly'|'never')=} changeFrequency
 * @property {number=} priority // 0.0 - 1.0
 * @property {boolean=} footer  // Show in footer mini nav
 */

const ROOT = process.cwd();
const APP_DIR = path.join(ROOT, 'src', 'app');
const PAGES_DIR = path.join(ROOT, 'src', 'pages');
const OUT_DIR = path.join(ROOT, 'src', 'lib');
const OUT_FILE = path.join(OUT_DIR, 'routes.generated.ts');
const PUBLIC_DIR = path.join(ROOT, 'public');
const ROBOTS_FILE = path.join(PUBLIC_DIR, 'robots.txt');
// HTML sitemap page path to avoid clashing with Next metadata sitemap.xml
const HTML_SITEMAP_PATH = process.env.HTML_SITEMAP_PATH || '/site-map';

/** Utility: ensure directory exists */
function ensureDir(p) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

/** Detect whether a segment is a Next.js route group, dynamic, or parallel segment. */
function isGroupSegment(seg) {
  return seg.startsWith('(') && seg.endsWith(')');
}
function isParallelSegment(seg) {
  return seg.startsWith('@');
}
function isDynamicSegment(seg) {
  return seg.includes('['); // covers [id], [...slug], [[...slug]]
}

/** Convert a path segment like "my-blog" into "My Blog" */
function toTitleCase(slug) {
  return slug
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Build a route path from path segments (already filtered). */
function segmentsToPath(segments) {
  const clean = segments.filter(Boolean);
  if (clean.length === 0) return '/';
  return '/' + clean.join('/');
}

/**
 * Discover static App Router routes (page.* files) while ignoring dynamic/group/parallel segments.
 * @returns {RouteEntry[]}
 */
function discoverAppRoutes() {
  /** @type {RouteEntry[]} */
  const results = [];

  if (!fs.existsSync(APP_DIR)) return results;

  /** @param {string} dir @param {string[]} trail */
  function walk(dir, trail) {
    /** @type {Dirent[]} */
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }

    // Identify if this directory contains a page.*
    const pageFile = [
      'page.tsx', 'page.jsx', 'page.mdx', 'page.js', 'page.ts',
    ].find((f) => entries.some((e) => e.isFile() && e.name === f));

    if (pageFile) {
      // Skip if any path segment is dynamic/parallel/group
      if (trail.some((seg) => isGroupSegment(seg) || isParallelSegment(seg) || isDynamicSegment(seg))) {
        // ignore this because it can't produce a concrete path
      } else {
        const rel = trail.filter((seg) => !isGroupSegment(seg) && !isParallelSegment(seg));
        const p = segmentsToPath(rel);
        // Skip obvious non-site or hidden segments (rare in app), but keep everything else
        if (!p.startsWith('/api')) {
          const fullPagePath = path.join(dir, pageFile);
          let mtime;
          try {
            const st = fs.statSync(fullPagePath);
            mtime = st.mtime.toISOString();
          } catch {}
          const depth = rel.length;
          const priority = Math.max(0.2, +(1 - depth * 0.1).toFixed(1));
          const section = rel.length > 0 ? toTitleCase(rel[0]) : 'Home';
          const baseLabel = rel.length === 0 ? 'Home' : toTitleCase(rel[rel.length - 1]);
          results.push({
            path: p,
            label: baseLabel,
            section,
            lastModified: mtime,
            changeFrequency: depth <= 1 ? 'weekly' : 'monthly',
            priority,
          });
        }
      }
    }

    // Recurse into subdirectories
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      if (entry.name === 'node_modules' || entry.name === '.git') continue;
      const nextTrail = [...trail, entry.name];
      // Skip api routes entirely
      if (nextTrail[0] === 'api') continue;
      walk(path.join(dir, entry.name), nextTrail);
    }
  }

  walk(APP_DIR, []);
  return results;
}

/**
 * Discover minimal Pages Router routes (if any). Skips dynamic and special files.
 * @returns {RouteEntry[]}
 */
function discoverPagesRoutes() {
  /** @type {RouteEntry[]} */
  const results = [];
  if (!fs.existsSync(PAGES_DIR)) return results;

  /** @param {string} dir @param {string[]} trail */
  function walk(dir, trail) {
    /** @type {Dirent[]} */
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const nextTrail = [...trail, entry.name];
        if (nextTrail[0] === 'api') continue;
        walk(path.join(dir, entry.name), nextTrail);
        continue;
      }
      if (!entry.isFile()) continue;
      const name = entry.name;
      const extOk = /\.(jsx?|tsx?)$/.test(name);
      if (!extOk) continue;
      if (name.startsWith('_')) continue; // _app, _document, _error
      const base = name.replace(/\.(jsx?|tsx?)$/, '');
      if (base.includes('[')) continue; // dynamic
      const rel = [...trail];
      // index -> current directory
      if (base !== 'index') rel.push(base);
      const p = segmentsToPath(rel);
      if (!p.startsWith('/api')) {
        const filePath = path.join(dir, name);
        let mtime;
        try { mtime = fs.statSync(filePath).mtime.toISOString(); } catch {}
        const depth = rel.length;
        const priority = Math.max(0.2, +(1 - depth * 0.1).toFixed(1));
        const section = rel.length > 0 ? toTitleCase(rel[0]) : 'Home';
        const baseLabel = rel.length === 0 ? 'Home' : toTitleCase(rel[rel.length - 1]);
        results.push({ path: p, label: baseLabel, section, lastModified: mtime, changeFrequency: 'monthly', priority });
      }
    }
  }

  walk(PAGES_DIR, []);
  return results;
}

/** Optionally load extra routes from a JSON file in public/sitemap-extra.json */
function discoverExtraRoutes() {
  const file = path.join(PUBLIC_DIR, 'sitemap-extra.json');
  /** @type {RouteEntry[]} */
  if (!fs.existsSync(file)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (Array.isArray(raw)) {
      return raw
        .filter((r) => r && typeof r.path === 'string' && r.path.startsWith('/'))
        .map((r) => ({ ...r }));
    }
  } catch {
    // ignore
  }
  return [];
}

/**
 * Merge, de-dupe by path, and sort (Home first, then depth, then alpha)
 * @param {RouteEntry[]} lists
 */
function mergeRoutes(...lists) {
  /** @type {Map<string, RouteEntry>} */
  const map = new Map();
  for (const list of lists) {
    for (const r of list) {
      if (!r || !r.path) continue;
      if (!r.path.startsWith('/')) continue;
      const existing = map.get(r.path);
      if (!existing) {
        map.set(r.path, r);
      } else {
        // Merge shallowly, preferring more specific values from new entries
        map.set(r.path, { ...existing, ...r });
      }
    }
  }
  const arr = Array.from(map.values());
  arr.sort((a, b) => {
    if (a.path === '/') return -1;
    if (b.path === '/') return 1;
    const da = a.path.split('/').filter(Boolean).length;
    const db = b.path.split('/').filter(Boolean).length;
    if (da !== db) return da - db; // shallow first
    return a.path.localeCompare(b.path);
  });
  return arr;
}

/** Mark footer entries using include list or heuristic */
function markFooterEntries(routes) {
  const footerMax = Number(process.env.SITEMAP_FOOTER_MAX || 8);
  /** explicit include comma-separated */
  const includeEnv = process.env.SITEMAP_FOOTER_INCLUDE || '';
  /** @type {Set<string>} */
  const include = new Set(
    includeEnv
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  );

  const isEligible = (r) => {
    if (!r) return false;
    if (r.path === '/api' || r.path.startsWith('/api/')) return false;
    if (r.path === '/404' || r.path === '/500') return false;
    if (r.path === HTML_SITEMAP_PATH) return true; // always allow HTML sitemap
    const depth = r.path.split('/').filter(Boolean).length;
    return depth <= 1; // top-level pages are preferred
  };

  // Always try to include home first
  const ordered = [...routes];
  ordered.sort((a, b) => {
    if (a.path === '/') return -1;
    if (b.path === '/') return 1;
    const pa = a.priority ?? 0.5;
    const pb = b.priority ?? 0.5;
    return pb - pa;
  });

  const chosen = [];
  const seen = new Set();
  const tryAdd = (p) => {
    const r = routes.find((x) => x.path === p);
    if (r && !seen.has(r.path)) {
      chosen.push(r);
      seen.add(r.path);
    }
  };

  // Explicit includes take precedence
  include.forEach((p) => tryAdd(p));

  // Heuristic fill
  for (const r of ordered) {
    if (chosen.length >= footerMax) break;
    if (isEligible(r) && !seen.has(r.path)) {
      chosen.push(r);
      seen.add(r.path);
    }
  }

  // Ensure HTML sitemap page is present
  if (!seen.has(HTML_SITEMAP_PATH)) {
    const si = routes.find((x) => x.path === HTML_SITEMAP_PATH);
    if (si) {
      chosen.push(si);
      seen.add(HTML_SITEMAP_PATH);
    }
  }

  // Mark
  for (const r of routes) r.footer = seen.has(r.path);
  return routes;
}

/** Resolve origin + basePath from environment. */
function resolveBase() {
  const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH || process.env.BASE_PATH || '';
  let basePath = '';
  if (rawBasePath && rawBasePath !== '/') {
    const withLeading = rawBasePath.startsWith('/') ? rawBasePath : `/${rawBasePath}`;
    basePath = withLeading.endsWith('/') && withLeading !== '/' ? withLeading.slice(0, -1) : withLeading;
  }

  // If NEXT_PUBLIC_BASE_PATH looks like a full URL, use it as origin (backwards-compatible request)
  const rawMaybeUrl = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const looksLikeUrl = /^https?:\/\//i.test(rawMaybeUrl);

  let origin = '';
  if (looksLikeUrl) {
    origin = rawMaybeUrl.replace(/\/$/, '');
  } else if (process.env.NEXT_PUBLIC_SITE_URL) {
    origin = process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
  } else if (process.env.SITE_URL) {
    origin = process.env.SITE_URL.replace(/\/$/, '');
  } else if (process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL) {
    const v = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
    origin = (v.startsWith('http') ? v : `https://${v}`).replace(/\/$/, '');
  } else {
    origin = 'http://localhost:3000';
  }

  /** @type {{origin: string, basePath: string, baseUrl: string}} */
  const out = { origin, basePath, baseUrl: origin + (basePath || '') };
  return out;
}

/** Write TypeScript manifest file */
function writeManifest(routes, base) {
  ensureDir(OUT_DIR);
  const header = `// AUTO-GENERATED FILE. Do not edit directly.\n// Generated by scripts/generate-routes.mjs\n`;
  // Types with double quotes
  const typeDef = `\nexport type ChangeFreq = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";\nexport type RouteEntry = {\n  path: string;\n  url: string;\n  label: string;\n  section: string;\n  lastModified?: string;\n  changeFrequency?: ChangeFreq;\n  priority?: number;\n  footer?: boolean;\n};\n`;
  // Constants with double-quoted values
  const constants = `\nexport const SITE_ORIGIN = ${JSON.stringify(base.origin).replace(/'/g, '\\"')} as const;\nexport const BASE_PATH = ${JSON.stringify(base.basePath).replace(/'/g, '\\"')} as const;\nexport const BASE_URL = ${JSON.stringify(base.baseUrl).replace(/'/g, '\\"')} as const;\n`;

  const withUrls = routes.map((r) => ({ ...r, url: base.baseUrl + (r.path === '/' ? '' : r.path) }));

  // Pretty-print routes array with double quotes around string literals and unquoted keys
  const stringifyTs = (obj, indent = 2) => {
    const space = ' '.repeat(indent);
    if (obj === null) return 'null';
    if (Array.isArray(obj)) {
      if (obj.length === 0) return '[]';
      const inner = obj
        .map((v, i) => space + stringifyTs(v, indent) + (i < obj.length - 1 ? ',' : ''))
        .join('\n');
      return `[\n${inner}\n]`;
    }
    switch (typeof obj) {
      case 'string': {
        const escaped = obj.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
        return `"${escaped}"`;
      }
      case 'number':
      case 'boolean':
        return String(obj);
      default:
        if (typeof obj === 'object') {
          const entries = Object.entries(obj);
          const lines = entries.map(([k, v], i) => `${space}${k}: ${stringifyTs(v, indent + 2)}${i < entries.length - 1 ? ',' : ''}`);
          return `{\n${lines.join('\n')}\n${' '.repeat(indent - 2)}}`;
        }
        return 'null';
    }
  };

  const arr = `\nexport const routes: RouteEntry[] = ${stringifyTs(withUrls, 2)};\nexport const footerLinks: RouteEntry[] = routes.filter((r) => r.footer);\n`;
  const content = header + typeDef + constants + arr;
  fs.writeFileSync(OUT_FILE, content, 'utf8');
}

/** Ensure robots.txt contains a Sitemap line */
function ensureRobots(base) {
  ensureDir(PUBLIC_DIR);
  const sitemapLine = `Sitemap: ${base.baseUrl}/sitemap.xml`;
  let content = '';
  if (fs.existsSync(ROBOTS_FILE)) {
    try { content = fs.readFileSync(ROBOTS_FILE, 'utf8'); } catch {}
  } else {
    content = 'User-agent: *\nAllow: /\n';
  }
  const lines = content.split(/\r?\n/);
  // Remove any existing Sitemap lines (case-insensitive), then append the correct one
  const filtered = lines.filter((l) => !l.trim().toLowerCase().startsWith('sitemap:'));
  const next = [...filtered.filter(Boolean), sitemapLine].join('\n') + '\n';
  fs.writeFileSync(ROBOTS_FILE, next, 'utf8');
}

/** Entry point */
function main() {
  const base = resolveBase();
  const appRoutes = discoverAppRoutes();
  const pagesRoutes = discoverPagesRoutes();
  const extraRoutes = discoverExtraRoutes();

  // Built-in: include HTML sitemap page path preemptively
  const builtin = [/** @type {RouteEntry} */({ path: HTML_SITEMAP_PATH, label: 'Sitemap', section: 'About', priority: 0.4, changeFrequency: 'monthly' })];

  let routes = mergeRoutes(appRoutes, pagesRoutes, extraRoutes, builtin);

  // Drop obviously utility/internal paths
  const exclude = new Set(['/api', '/_next', '/favicon.ico']);
  routes = routes.filter((r) => !exclude.has(r.path));

  // Mark footer entries (enabled by default)
  routes = markFooterEntries(routes);

  writeManifest(routes, base);
  ensureRobots(base);

  console.log(`[sitemap] Generated ${routes.length} routes -> ${path.relative(ROOT, OUT_FILE)}`);
  console.log(`[sitemap] SITE_ORIGIN=${base.origin}`);
  console.log(`[sitemap] BASE_PATH=${base.basePath || '(none)'}`);
  console.log(`[sitemap] BASE_URL=${base.baseUrl}`);
}

main();
