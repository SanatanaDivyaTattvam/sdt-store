import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { StoreConfigProvider } from '@/context/StoreConfigContext';
import { StoreProvider } from '@/context/StoreContext';
import { AuthProvider } from '@/context/AuthContext';
import { ToastProvider } from '@/components/ToastProvider';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { SystemBanners } from '@/components/SystemBanners';
import { Header } from '@/components/Header';
import { CartDrawer } from '@/components/CartDrawer';
import { QuickViewModal } from '@/components/QuickViewModal';
import { VrathamKitModal } from '@/components/VrathamKitModal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { OmkaramAudio } from '@/components/OmkaramAudio';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { Footer } from '@/components/Footer';

const SITE_URL = 'https://sdtstore.pages.dev';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'SDT Foods & Store — సనాతన దివ్య తత్త్వం | Authentic Telugu Snacks, Pickles & Pooja',
    template: '%s | SDT Store — సనాతన దివ్య తత్త్వం',
  },
  description:
    'Authentic Andhra & Telangana homemade traditional snacks (Chekkalu, Chakralu, Sakinalu, Bellam Ariselu, Sunnundalu, Avakaya Pickle, A2 Desi Cow Ghee), Daily Telugu Panchangam, Ritual Guides & Pure Pooja Samagri. Pan-India delivery.',
  keywords: [
    'SDT Foods',
    'SDT Store',
    'Sanatana Divya Tattvam',
    'Authentic Andhra Telangana traditional snacks online',
    'homemade chekkalu chakralu sakinalu',
    'bellam ariselu online Hyderabad',
    'avakaya mango pickle Hyderabad',
    'minapa sunnundalu ghee',
    'Atreyapuram pootharekulu',
    'Telugu Panchangam today',
    'pure pooja samagri online India',
    'బెల్లం అరిసెలు',
    'ఆవకాయ మామిడి పచ్చడి',
    'చెక్కలు చక్రాలు',
    'తెలుగు పంచాంగం',
  ],
  alternates: {
    canonical: SITE_URL,
    languages: {
      'te-IN': SITE_URL,
      'en-IN': SITE_URL,
      'x-default': SITE_URL,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'te_IN',
    alternateLocale: ['en_IN'],
    url: SITE_URL,
    siteName: 'SDT Store — Sanatana Divya Tattvam',
    title: 'SDT Foods & Store — Authentic Telugu Snacks, Pickles & Pooja Samagri',
    description:
      'Homemade Telugu savouries, sweets, pickles, podis, A2 cow ghee, pure pooja samagri & daily Telugu Panchangam.',
    images: [{ url: `${SITE_URL}/images/sdt-logo.png`, width: 512, height: 512, alt: 'SDT Store — Sanatana Divya Tattvam' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SDT Foods & Store — సనాతన దివ్య తత్త్వం',
    description:
      'Authentic Andhra & Telangana homemade snacks, pickles, A2 ghee, pooja samagri & daily Telugu Panchangam.',
    images: [`${SITE_URL}/images/sdt-logo.png`],
  },
};

const GLOBAL_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'OnlineStore'],
      '@id': `${SITE_URL}/#organization`,
      name: 'SDT Store — Sanatana Divya Tattvam',
      alternateName: ['SDT Foods', 'సనాతన దివ్య తత్త్వం'],
      url: SITE_URL,
      logo: `${SITE_URL}/images/sdt-logo.png`,
      email: 'sanatanadivyatattvam@gmail.com',
      telephone: '+919505317049',
      areaServed: { '@type': 'Country', name: 'India' },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Hyderabad',
        addressRegion: 'Telangana',
        addressCountry: 'IN',
      },
      sameAs: [
        'https://www.youtube.com/@SanatanaDivyaTattvam',
        'https://www.instagram.com/sanatanadivyatattvam/',
        'https://www.facebook.com/SanatanaDivyaTattvam/',
        'https://www.threads.com/@sanatanadivyatattvam',
        'https://wa.me/919505317049',
        `${SITE_URL}/links`,
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'SDT Store — Sanatana Divya Tattvam',
      inLanguage: ['te-IN', 'en-IN'],
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/collections?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="te" className="h-full antialiased">
      <head>
        <meta name="google-site-verification" content="0HjBbtBy9CP-2QH0uTEbc88Jam6KdW2lk-ygJ7zAofY" />
        <link rel="icon" href="/sdt-store/images/sdt-logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Eczar:wght@400;500;600;700;800&family=Noto+Serif+Telugu:wght@400;500;600;700;800&family=Sree+Krushnadevaraya&family=Yatra+One&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(GLOBAL_JSON_LD) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FFFDF8] text-[#3D1409]">
        <ErrorBoundary>
          <LanguageProvider>
            <ToastProvider>
              <AuthProvider>
                <StoreConfigProvider>
                  <StoreProvider>
                    <SystemBanners />
                    <Header />
                    <main className="flex-1 w-full overflow-x-clip">{children}</main>
                    <Footer />
                    <CartDrawer />
                    <QuickViewModal />
                    <VrathamKitModal />
                    <OmkaramAudio />
                    <WhatsAppFloat />
                    <Suspense fallback={null}>
                      <MobileBottomNav />
                    </Suspense>
                  </StoreProvider>
                </StoreConfigProvider>
              </AuthProvider>
            </ToastProvider>
          </LanguageProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
