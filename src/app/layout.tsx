'use client';

import './globals.css';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import CartDrawer from '@/components/layout/CartDrawer';
import SearchOverlay from '@/components/layout/SearchOverlay';
import ProductsProvider from '@/components/ui/ProductsProvider';
import CookieBanner from '@/components/ui/CookieBanner';
import ThemeProvider from '@/components/ui/ThemeProvider';
import PWAInstall from '@/components/ui/PWAInstall';
import PageProgress from '@/components/ui/PageProgress';
import BackToTop from '@/components/ui/BackToTop';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import { useStore } from '@/lib/store';
import { AuthProvider } from '@/lib/auth';

function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 500);
    const t2 = setTimeout(() => setPhase(2), 1300);
    const t3 = setTimeout(() => onDone(), 2100);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
      style={{ background: '#080808' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <motion.div
        initial={{ opacity: 0, rotate: 0, scale: 1.3 }}
        animate={{ opacity: phase >= 1 ? 1 : 0, rotate: 45, scale: 1 }}
        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ position: 'absolute', width: 120, height: 120, border: '1px solid rgba(201,168,76,0.3)' }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 1.2 }}
        animate={{ opacity: phase >= 1 ? 0.4 : 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.1 }}
        style={{ position: 'absolute', width: 90, height: 90, border: '1px solid rgba(201,168,76,0.15)', transform: 'rotate(45deg)' }}
      />
      <motion.div
        initial={{ opacity: 0, letterSpacing: '1em' }}
        animate={{ opacity: phase >= 1 ? 1 : 0, letterSpacing: phase >= 1 ? '0.5em' : '1em' }}
        transition={{ duration: 0.9 }}
        style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '32px', fontWeight: 300, color: '#F7F5F2', position: 'relative', zIndex: 2 }}
      >
        AVEN
      </motion.div>
      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: phase >= 2 ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        style={{ height: 1, width: 64, background: 'linear-gradient(to right,transparent,#C9A84C,transparent)', marginTop: 16, transformOrigin: 'center', position: 'relative', zIndex: 2 }}
      />
      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: phase >= 2 ? 0.5 : 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '8px', letterSpacing: '0.5em', textTransform: 'uppercase', color: '#C9A84C', marginTop: 10, position: 'relative', zIndex: 2 }}
      >
        Crafted for Presence
      </motion.p>
    </motion.div>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const { setLoading } = useStore();

  return (
    <html lang="en">
      <head>
        <title>AVEN — Crafted for Presence | Premium Luxury Tees from India</title>
        <meta name="description" content="AVEN — India's premium luxury streetwear label. Heavyweight Supima cotton tees crafted for those who demand more. Shop the Founding Collection." />
        <meta name="keywords" content="AVEN, premium tees, luxury streetwear, India, heavyweight cotton, Supima cotton, minimal fashion, luxury tshirts" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="AVEN" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="AVEN — Crafted for Presence" />
        <meta property="og:description" content="India's premium luxury streetwear label. Heavyweight Supima cotton tees. Minimal. Bold. AVEN." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&q=90" />
        <meta property="og:url" content="https://aven.in" />
        <meta property="og:site_name" content="AVEN" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AVEN — Crafted for Presence" />
        <meta name="twitter:description" content="India's premium luxury streetwear label. Heavyweight Supima cotton tees." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&q=90" />
        <link rel="canonical" href="https://aven.in" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#080808" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="AVEN" />
        <link rel="apple-touch-icon" href="/icons/icon-192.svg" />
        <meta name="mobile-web-app-capable" content="yes" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Sans:wght@200;300;400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="grain">
        <ThemeProvider>
        <AuthProvider>
          <ProductsProvider>
            {/* Global UI */}
            <PageProgress />
            <AnimatePresence mode="wait">
              {!loaded && (
                <LoadingScreen key="loader" onDone={() => { setLoaded(true); setLoading(false); }} />
              )}
            </AnimatePresence>
            {loaded && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                <Navbar />
                <main>
                  <motion.div
                    key={typeof window !== 'undefined' ? window.location.pathname : ''}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                  >
                    {children}
                  </motion.div>
                </main>
                <CartDrawer />
                <SearchOverlay />
                <BackToTop />
                <WhatsAppButton />
                <CookieBanner />
                <PWAInstall />
              </motion.div>
            )}
          </ProductsProvider>
        </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
