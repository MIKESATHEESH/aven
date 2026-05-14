'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download } from 'lucide-react';

export default function PWAInstall() {
  const [prompt, setPrompt] = useState<any>(null);
  const [show, setShow] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(console.error);
    }

    // Capture install prompt
    const handler = (e: Event) => {
      e.preventDefault();
      setPrompt(e);
      // Show after 30 seconds on site
      setTimeout(() => setShow(true), 30000);
    };

    window.addEventListener('beforeinstallprompt', handler);

    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setInstalled(true);
    }

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!prompt) return;
    prompt.prompt();
    const { outcome } = await prompt.userChoice;
    if (outcome === 'accepted') setInstalled(true);
    setShow(false);
    setPrompt(null);
  };

  if (installed || !show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed bottom-24 sm:bottom-28 left-4 right-4 sm:left-auto sm:right-20 sm:w-80 z-[880] border border-[rgba(201,168,76,0.2)] bg-[#0f0f0f]"
      >
        <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.5),transparent)' }} />
        <div className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1a1a1a] border border-[rgba(201,168,76,0.15)] flex items-center justify-center flex-shrink-0">
                <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '12px', fontWeight: 300, letterSpacing: '0.1em', color: '#C9A84C' }}>A</span>
              </div>
              <div>
                <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-base font-light leading-tight">Install AVEN</p>
                <p className="text-[9px] text-white/25 mt-0.5">Add to your home screen</p>
              </div>
            </div>
            <button onClick={() => setShow(false)} className="text-white/20 hover:text-white transition-colors p-0.5 flex-shrink-0">
              <X size={14} />
            </button>
          </div>
          <p className="text-[10px] text-white/25 leading-relaxed mb-4">
            Get faster access to AVEN, browse offline, and shop like a native app.
          </p>
          <div className="flex gap-2">
            <button onClick={() => setShow(false)} className="btn-outline flex-1 text-[9px] py-2.5">Not Now</button>
            <button onClick={handleInstall} className="btn-primary flex-1 text-[9px] py-2.5 flex items-center justify-center gap-2">
              <Download size={12} /> Install
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
