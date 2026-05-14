'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, Check } from 'lucide-react';

export default function OutOfStockWaitlist({ productName, size }: { productName: string; size: string }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // In production: save to Supabase waitlist table
    setDone(true);
    setTimeout(() => { setOpen(false); setDone(false); setEmail(''); }, 2500);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="w-full py-4 text-[9px] tracking-[0.3em] uppercase border border-[rgba(201,168,76,0.2)] text-[#C9A84C] opacity-70 hover:opacity-100 hover:border-[#C9A84C] transition-all flex items-center justify-center gap-2"
      >
        <Bell size={12} /> Notify When Available
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-[500] bg-[#080808]/80 backdrop-blur-sm"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)} />
            <motion.div
              className="fixed z-[501] inset-x-4 sm:inset-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-sm bg-[#111] border border-[rgba(201,168,76,0.15)]"
              style={{ top: '50%', transform: 'translate(-50%,-50%)', position: 'fixed', left: '50%' }}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: '-50%' }} exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.6),transparent)' }} />
              <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(201,168,76,0.08)]">
                <div>
                  <p className="section-eyebrow mb-1">Back in Stock Alert</p>
                  <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-xl font-light">{productName} — {size}</p>
                </div>
                <button onClick={() => setOpen(false)} className="text-white/25 hover:text-white p-1"><X size={16} /></button>
              </div>
              <div className="px-6 py-6">
                {!done ? (
                  <>
                    <p className="text-[12px] text-white/35 leading-relaxed mb-5">
                      Enter your email and we'll notify you the moment this size is back in stock.
                    </p>
                    <form onSubmit={handleSubmit} className="flex gap-0">
                      <input
                        type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="flex-1 bg-[#1a1a1a] border border-[rgba(201,168,76,0.15)] border-r-0 text-white text-[11px] px-4 py-3 outline-none placeholder:text-white/15 min-w-0 focus:border-[rgba(201,168,76,0.35)] transition-colors"
                      />
                      <button type="submit" className="btn-primary px-5 text-[8px] flex-shrink-0" style={{ borderRadius: 0, border: 'none' }}>
                        Notify Me
                      </button>
                    </form>
                  </>
                ) : (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-4">
                    <div className="w-10 h-10 border border-[rgba(201,168,76,0.3)] flex items-center justify-center mx-auto mb-3">
                      <Check size={16} className="text-[#C9A84C]" />
                    </div>
                    <p className="text-[12px] text-white/50">We'll email you when {size} is back.</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
