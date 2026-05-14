'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('aven_cookies');
    if (!accepted) {
      const t = setTimeout(() => setVisible(true), 2500);
      return () => clearTimeout(t);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('aven_cookies', 'accepted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem('aven_cookies', 'declined');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed bottom-0 left-0 right-0 z-[850] border-t border-[rgba(201,168,76,0.15)] bg-[#0f0f0f]/98 backdrop-blur-md"
        >
          <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.4),transparent)' }} />
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex-1">
              <p className="text-[11px] text-white/50 leading-relaxed max-w-2xl">
                We use cookies to enhance your browsing experience, remember your preferences, and analyse traffic.
                By clicking Accept, you agree to our{' '}
                <Link href="/legal/privacy" className="text-[#C9A84C] opacity-70 hover:opacity-100 underline underline-offset-2 transition-opacity">
                  Privacy Policy
                </Link>.
              </p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                onClick={decline}
                className="text-[9px] tracking-[0.25em] uppercase text-white/25 hover:text-white transition-colors px-4 py-2.5"
              >
                Decline
              </button>
              <button
                onClick={accept}
                className="btn-primary text-[9px] py-2.5 px-6"
              >
                Accept All
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
