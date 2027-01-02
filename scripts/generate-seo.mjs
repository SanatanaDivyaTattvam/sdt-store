import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://sdtstore.pages.dev';
const TODAY = new Date().toISOString().slice(0, 10);
const ROOT = process.cwd();
const PRODUCTS_PATH = path.join(ROOT, 'src', 'data', 'products.ts');
const PUBLIC_DIR = path.join(ROOT, 'public');

function xmlEscape(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function parseProductsFromSource(source) {
  const blocks = source.split(/\n\s*\{\s*\n\s*id:\s*'/).slice(1);
  const products = [];
  for (const raw of blocks) {
    const idMatch = raw.match(/^([^']+)'/);
    const slugMatch = raw.match(/slug:\s*'([^']+)'/);
    const nameEnMatch = raw.match(/nameEn:\s*'([^']+)'/);
    const nameTeMatch = raw.match(/nameTe:\s*'([^']+)'/);
    const descEnMatch = raw.match(/descEn:\s*'((?:\\'|[^'])*)'/);
    const priceMatch = raw.match(/price:\s*(\d+)/);
    const saleMatch = raw.match(/salePrice:\s*(\d+)/);
    const categoryMatch = raw.match(/category:\s*'([^']+)'/);
    const imageMatch = raw.match(/image:\s*'([^']+)'/);
    const inStockMatch = raw.match(/inStock:\s*(true|false)/);

    if (!idMatch || !slugMatch || !nameEnMatch) continue;

    products.push({
      id: idMatch[1],
      slug: slugMatch[1],
      nameEn: nameEnMatch[1],
      nameTe: nameTeMatch ? nameTeMatch[1] : '',
      descEn: descEnMatch ? descEnMatch[1].replace(/\\'/g, "'") : nameEnMatch[1],
      price: saleMatch ? Number(saleMatch[1]) : priceMatch ? Number(priceMatch[1]) : 0,
      category: categoryMatch ? categoryMatch[1] : 'traditional-foods',
      image: imageMatch ? imageMatch[1] : '/images/sdt-logo.png',
      inStock: inStockMatch ? inStockMatch[1] === 'true' : true,
    });
  }
  return products;
}

function getGoogleCategory(cat) {
  if (cat === 'traditional-foods') return 'Food, Beverages & Tobacco > Food Items';
  if (cat === 'womens-attire' || cat === 'mens-attire' || cat === 'kids-attire') {
    return 'Apparel & Accessories > Clothing';
  }
  if (cat === 'kids-toys') return 'Toys & Games > Toys';
  if (cat === 'kids-books' || cat === 'elders-books') return 'Media > Books';
  return 'Home & Garden > Decor > Seasonal & Holiday Decorations';
}

function run() {
  if (!fs.existsSync(PRODUCTS_PATH)) {
    console.error('[generate-seo] products.ts not found:', PRODUCTS_PATH);
    process.exit(1);
  }
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });

  const source = fs.readFileSync(PRODUCTS_PATH, 'utf8');
  const products = parseProductsFromSource(source);

  // 1. sitemap.xml
  const staticUrls = [
    { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'daily' },
    { loc: `${SITE_URL}/collections`, priority: '0.9', changefreq: 'daily' },
    { loc: `${SITE_URL}/ritual-guides`, priority: '0.9', changefreq: 'daily' },
    { loc: `${SITE_URL}/links`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${SITE_URL}/contact`, priority: '0.5', changefreq: 'monthly' },
    { loc: `${SITE_URL}/privacy-policy`, priority: '0.4', changefreq: 'yearly' },
    { loc: `${SITE_URL}/terms`, priority: '0.4', changefreq: 'yearly' },
    { loc: `${SITE_URL}/shipping-policy`, priority: '0.4', changefreq: 'yearly' },
    { loc: `${SITE_URL}/refund-policy`, priority: '0.4', changefreq: 'yearly' },
  ];

  const sitemapEntries = [
    ...staticUrls.map(
      (u) => `  <url>
    <loc>${xmlEscape(u.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    ),
    ...products.map((p) => {
      const imgUrl = p.image.startsWith('http')
        ? p.image
        : `${SITE_URL}${p.image.startsWith('/') ? '' : '/'}${p.image}`;
      return `  <url>
    <loc>${xmlEscape(`${SITE_URL}/products/${p.slug}`)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>${xmlEscape(imgUrl)}</image:loc>
      <image:title>${xmlEscape(p.nameEn)}</image:title>
    </image:image>
  </url>`;
    }),
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapEntries.join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  // 2. robots.txt
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /account
Disallow: /checkout
Disallow: /cart
Disallow: /login
Disallow: /signup
Disallow: /forgot-password

Sitemap: ${SITE_URL}/sitemap.xml
`;
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf8');

  // 3. google-merchant-feed.xml (Google Shopping Free Listings RSS 2.0)
  const feedItems = products
    .filter((p) => p.price > 0)
    .map((p) => {
      const imgUrl = p.image.startsWith('http')
        ? p.image
        : `${SITE_URL}${p.image.startsWith('/') ? '' : '/'}${p.image}`;
      return `    <item>
      <g:id>${xmlEscape(p.id)}</g:id>
      <g:title>${xmlEscape(`${p.nameEn}${p.nameTe ? ` - ${p.nameTe}` : ''}`.slice(0, 150))}</g:title>
      <g:description>${xmlEscape(p.descEn.slice(0, 500))}</g:description>
      <g:link>${xmlEscape(`${SITE_URL}/products/${p.slug}`)}</g:link>
      <g:image_link>${xmlEscape(imgUrl)}</g:image_link>
      <g:condition>new</g:condition>
      <g:availability>${p.inStock ? 'in_stock' : 'out_of_stock'}</g:availability>
      <g:price>${p.price}.00 INR</g:price>
      <g:brand>SDT Store - Sanatana Divya Tattvam</g:brand>
      <g:google_product_category>${xmlEscape(getGoogleCategory(p.category))}</g:google_product_category>
      <g:shipping>
        <g:country>IN</g:country>
        <g:service>Standard India Shipping</g:service>
        <g:price>${p.price >= 499 ? '0.00 INR' : '49.00 INR'}</g:price>
      </g:shipping>
    </item>`;
    });

  const merchantXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>SDT Store &amp; SDT Foods — Sanatana Divya Tattvam</title>
    <link>${SITE_URL}</link>
    <description>Authentic Andhra &amp; Telangana traditional snacks, pickles, A2 cow ghee, pure pooja samagri, brassware &amp; devotional lifestyle store.</description>
${feedItems.join('\n')}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(PUBLIC_DIR, 'google-merchant-feed.xml'), merchantXml, 'utf8');

  console.log(
    `[generate-seo] Generated sitemap.xml (${staticUrls.length + products.length} URLs), robots.txt, and google-merchant-feed.xml (${feedItems.length} products)`
  );
}

run();
