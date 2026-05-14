'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function NotFound() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="min-h-screen flex items-center justify-center px-5 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)' }} />

      {/* Large 404 bg text */}
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: mounted ? 1 : 0, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute select-none pointer-events-none"
        style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(160px, 30vw, 400px)',
          fontWeight: 300,
          color: 'rgba(201,168,76,0.04)',
          letterSpacing: '-0.02em',
          lineHeight: 1,
        }}
      >
        404
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-md">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="section-eyebrow mb-5"
        >
          Page Not Found
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}
          className="text-[52px] sm:text-[68px] text-white leading-none mb-5"
        >
          Lost in<br />the Void
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mx-auto mb-6"
          style={{ height: 1, width: 48, background: 'linear-gradient(to right, transparent, #C9A84C, transparent)', transformOrigin: 'center' }}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-[13px] leading-relaxed text-white/35 mb-10"
        >
          The page you're looking for doesn't exist or has been moved. Let's get you back to something real.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link href="/" className="btn-primary w-full sm:w-auto">
            Back to Home
          </Link>
          <Link href="/shop" className="btn-outline w-full sm:w-auto">
            Shop Collection
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-10"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[9px] tracking-[0.25em] uppercase text-white/20 hover:text-[#C9A84C] transition-colors"
          >
            <ArrowLeft size={12} /> Return to AVEN
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
