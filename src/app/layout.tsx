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

export const metadata: Metadata = {
  title: 'SDT Store — సనాతన దివ్య తత్త్వం | Sanatana Divya Tattvam',
  description:
    'Authentic South Indian temple-grade Pooja Samagri, Brass Deepams, Copperware, Idols, Traditional Foods, Handloom Attire, Toys & Books. 100% Shuddha.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="te" className="h-full antialiased">
      <head>
        <link rel="icon" href="/sdt-store/images/sdt-logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Eczar:wght@400;500;600;700;800&family=Noto+Serif+Telugu:wght@400;500;600;700;800&family=Sree+Krushnadevaraya&family=Yatra+One&display=swap"
          rel="stylesheet"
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
