import Link from 'next/link';
import { routes } from '../../lib/routes.generated';

function groupBySection() {
  const map = new Map<string, typeof routes>();
  for (const r of routes) {
    const section = r.section || 'General';
    if (!map.has(section)) map.set(section, [] as any);
    (map.get(section) as any).push(r);
  }
  for (const [, arr] of map) {
    arr.sort((a: any, b: any) => a.path.localeCompare(b.path));
  }
  return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
}

export default function HtmlSitemapPage() {
  const grouped = groupBySection();
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">Sitemap</h1>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Quick links to all public pages.</p>

      <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {grouped.map(([section, items]) => (
          <div key={section} className="rounded-xl border border-gray-200 p-4 shadow-sm dark:border-white/10">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">{section}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {items.map((r) => (
                <li key={r.path}>
                  <Link className="text-blue-700 underline decoration-dotted dark:text-blue-400" href={r.path}>
                    {r.label || r.path}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </main>
  );
}

