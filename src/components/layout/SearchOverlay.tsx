'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { useAdminStore } from '@/lib/adminStore';

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const { products } = useAdminStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query.length > 1
    ? products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleClose = useCallback(() => {
    setQuery('');
    setSearchOpen(false);
  }, [setSearchOpen]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 200);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [handleClose]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col"
          style={{ background: 'rgba(8,8,8,0.98)', backdropFilter: 'blur(8px)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div style={{ height: 1, background: 'linear-gradient(to right,transparent,rgba(201,168,76,0.4),transparent)' }} />

          {/* Header with working X button */}
          <div className="flex items-center justify-between px-5 sm:px-12 py-5 flex-shrink-0">
            <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: 300, letterSpacing: '0.4em', color: 'rgba(247,245,242,0.25)' }}>
              AVEN
            </span>
            {/* X button — fixed with explicit z-index and pointer events */}
            <button
              onClick={handleClose}
              type="button"
              className="relative z-[400] flex items-center justify-center w-10 h-10 text-white/50 hover:text-white transition-colors"
              aria-label="Close search"
            >
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center px-5 sm:px-12 -mt-16 overflow-y-auto">
            <p className="section-eyebrow mb-6">Search</p>
            <div className="w-full max-w-xl relative">
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What are you looking for?"
                className="w-full bg-transparent border-b border-[rgba(201,168,76,0.2)] text-white pb-4 text-2xl sm:text-3xl font-light outline-none placeholder:text-white/10 tracking-wide"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-0 bottom-4 text-[#C9A84C] opacity-40 hover:opacity-100 transition-opacity"
                >
                  <X size={17} />
                </button>
              ) : (
                <Search size={17} className="absolute right-0 bottom-5 text-[#C9A84C] opacity-40 pointer-events-none" />
              )}
            </div>

            <AnimatePresence>
              {results.length > 0 && (
                <motion.div className="w-full max-w-xl mt-10 space-y-0"
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  {results.map((p) => (
                    <Link key={p.id} href={`/product/${p.slug}`} onClick={handleClose}
                      className="flex items-center justify-between py-4 border-b border-[rgba(201,168,76,0.06)] hover:border-[rgba(201,168,76,0.2)] group transition-colors">
                      <div>
                        <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-xl font-light group-hover:text-[#C9A84C] transition-colors">{p.name}</p>
                        <p className="text-[9px] tracking-[0.2em] uppercase text-white/20 mt-0.5 capitalize">{p.category}</p>
                      </div>
                      <ArrowRight size={13} className="text-white/15 group-hover:text-[#C9A84C] transition-colors" />
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {query.length > 1 && results.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10 text-center">
                <p className="text-white/20 text-[10px] tracking-[0.3em] uppercase mb-6">No results for "{query}"</p>
                <p className="text-[9px] tracking-[0.3em] uppercase text-[#C9A84C] opacity-40 mb-4">Try searching for</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['Tees', 'Polo', 'Hoodie', 'Oversized'].map((t) => (
                    <button key={t} onClick={() => setQuery(t)}
                      className="text-[9px] tracking-[0.15em] uppercase border border-[rgba(201,168,76,0.15)] text-[#C9A84C] opacity-60 hover:opacity-100 transition-all px-4 py-2">
                      {t}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {!query && (
              <div className="w-full max-w-xl mt-10">
                <p className="text-[8px] tracking-[0.4em] uppercase text-white/15 mb-4">Popular</p>
                <div className="flex flex-wrap gap-2">
                  {['Heavyweight Tee', 'Onyx Black', 'Chalk White', 'Limited Edition', 'Oversized', 'New Arrivals'].map((t) => (
                    <button key={t} onClick={() => setQuery(t)}
                      className="text-[9px] tracking-[0.15em] uppercase border border-[rgba(201,168,76,0.15)] text-[#C9A84C] opacity-60 hover:opacity-100 hover:border-[rgba(201,168,76,0.4)] transition-all px-4 py-2">
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
