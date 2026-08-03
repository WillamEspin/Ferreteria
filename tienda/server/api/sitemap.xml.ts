export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const baseUrl = config.public.apiBaseUrl || 'http://localhost:8000/api/v1'
  const siteUrl = 'http://localhost:3001'

  const [productsRes, brandsRes, categoriesRes] = await Promise.all([
    $fetch(`${baseUrl}/products`).catch(() => ({ data: [] })),
    $fetch(`${baseUrl}/brands/active`).catch(() => ({ data: [] })),
    $fetch(`${baseUrl}/categories`).catch(() => ({ data: [] })),
  ])

  const products = productsRes?.data || []
  const brands = brandsRes?.data || []
  const categories = categoriesRes?.data || []

  const urls = [
    { loc: '/', priority: '1.0', changefreq: 'daily' },
    { loc: '/products', priority: '0.9', changefreq: 'daily' },
    ...products.map((p: any) => ({ loc: `/products/${p.slug}`, priority: '0.8', changefreq: 'weekly' })),
    ...brands.map((b: any) => ({ loc: `/products?brand=${b.id}`, priority: '0.6', changefreq: 'weekly' })),
    ...categories.map((c: any) => ({ loc: `/products?category=${c.id}`, priority: '0.6', changefreq: 'weekly' })),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${siteUrl}${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`

  event.node.res.setHeader('Content-Type', 'application/xml; charset=utf-8')
  return xml
})
