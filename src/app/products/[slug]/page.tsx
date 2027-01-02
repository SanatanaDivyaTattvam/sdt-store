import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { PRODUCTS } from '@/data/products';
import { ProductDetailClient } from './ProductDetailClient';

const SITE_URL = 'https://sdtstore.pages.dev';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    return { title: 'Product Not Found' };
  }

  const price = product.salePrice ?? product.price;
  const imgUrl = product.image?.startsWith('http')
    ? product.image
    : `${SITE_URL}${product.image?.startsWith('/') ? '' : '/'}${product.image || 'images/sdt-logo.png'}`;
  const pageUrl = `${SITE_URL}/products/${product.slug}`;
  const desc = `${product.descEn}`.slice(0, 155);

  return {
    title: `${product.nameEn} | ${product.nameTe}`,
    description: desc,
    keywords: [product.nameEn, product.nameTe, ...(product.searchKeywords || [])],
    alternates: {
      canonical: pageUrl,
      languages: {
        'te-IN': pageUrl,
        'en-IN': pageUrl,
        'x-default': pageUrl,
      },
    },
    openGraph: {
      type: 'website',
      url: pageUrl,
      title: `${product.nameEn} — ₹${price} | SDT Store`,
      description: desc,
      images: [{ url: imgUrl, alt: `${product.nameEn} (${product.nameTe})` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.nameEn} — ₹${price}`,
      description: desc,
      images: [imgUrl],
    },
    other: {
      'product:price:amount': String(price),
      'product:price:currency': 'INR',
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  const jsonLd = product
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Product',
            name: product.nameEn,
            alternateName: product.nameTe,
            sku: product.sku || product.id,
            description: product.descEn,
            image: product.image?.startsWith('http')
              ? product.image
              : `${SITE_URL}${product.image?.startsWith('/') ? '' : '/'}${product.image || 'images/sdt-logo.png'}`,
            brand: { '@type': 'Brand', name: 'SDT Store — Sanatana Divya Tattvam' },
            offers: {
              '@type': 'Offer',
              url: `${SITE_URL}/products/${product.slug}`,
              priceCurrency: 'INR',
              price: product.salePrice ?? product.price,
              availability: product.inStock
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
              seller: { '@type': 'Organization', name: 'SDT Store — Sanatana Divya Tattvam' },
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
              { '@type': 'ListItem', position: 2, name: 'Collections', item: `${SITE_URL}/collections` },
              {
                '@type': 'ListItem',
                position: 3,
                name: product.nameEn,
                item: `${SITE_URL}/products/${product.slug}`,
              },
            ],
          },
        ],
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-12 text-center">Loading Sacred Item...</div>}>
        <ProductDetailClient slug={slug} />
      </Suspense>
    </>
  );
}
