// DO NOT MODIFY/DELETE THIS FILE

import type { MetadataRoute } from "next";
import { routes, BASE_URL } from "../lib/routes.generated";

// Next.js will serve this at /sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  const seen = new Set<string>();
  const out: MetadataRoute.Sitemap = [];

  for (const r of routes) {
    const url = `${BASE_URL}${r.path === "/" ? "" : r.path}`;
    if (seen.has(url)) continue;
    seen.add(url);
    out.push({
      url,
      lastModified: r.lastModified,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    });
  }

  // Ensure Home is present even if not discovered
  const home = BASE_URL;
  if (!seen.has(home)) {
    out.unshift({ url: home, changeFrequency: "weekly", priority: 1 });
  }

  return out;
}
