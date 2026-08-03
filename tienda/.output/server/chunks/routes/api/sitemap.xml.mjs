import { d as defineEventHandler, u as useRuntimeConfig } from '../../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const sitemap_xml = defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const baseUrl = config.public.apiBaseUrl || "http://localhost:8000/api/v1";
  const siteUrl = "http://localhost:3001";
  const [productsRes, brandsRes, categoriesRes] = await Promise.all([
    $fetch(`${baseUrl}/products`).catch(() => ({ data: [] })),
    $fetch(`${baseUrl}/brands/active`).catch(() => ({ data: [] })),
    $fetch(`${baseUrl}/categories`).catch(() => ({ data: [] }))
  ]);
  const products = (productsRes == null ? void 0 : productsRes.data) || [];
  const brands = (brandsRes == null ? void 0 : brandsRes.data) || [];
  const categories = (categoriesRes == null ? void 0 : categoriesRes.data) || [];
  const urls = [
    { loc: "/", priority: "1.0", changefreq: "daily" },
    { loc: "/products", priority: "0.9", changefreq: "daily" },
    ...products.map((p) => ({ loc: `/products/${p.slug}`, priority: "0.8", changefreq: "weekly" })),
    ...brands.map((b) => ({ loc: `/products?brand=${b.id}`, priority: "0.6", changefreq: "weekly" })),
    ...categories.map((c) => ({ loc: `/products?category=${c.id}`, priority: "0.6", changefreq: "weekly" }))
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${siteUrl}${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join("\n")}
</urlset>`;
  event.node.res.setHeader("Content-Type", "application/xml; charset=utf-8");
  return xml;
});

export { sitemap_xml as default };
//# sourceMappingURL=sitemap.xml.mjs.map
