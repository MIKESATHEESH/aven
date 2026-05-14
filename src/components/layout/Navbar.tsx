'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Heart, Menu, X, User } from 'lucide-react';
import { useStore } from '@/lib/store';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { useAuth } from '@/lib/auth';

const navLinks = [
  { href: '/shop', label: 'Shop' },
  { href: '/lookbook', label: 'Lookbook' },
  { href: '/about', label: 'Story' },
  { href: '/journal', label: 'Journal' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setCartOpen, setSearchOpen, cartCount, wishlist } = useStore();
  const { user } = useAuth();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const ic = "text-white/50 hover:text-[#C9A84C] transition-colors duration-300";

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-[#080808]/95 backdrop-blur-md border-b border-[rgba(201,168,76,0.08)]' : 'bg-transparent'
        }`}
        initial={{ y: -80 }} animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25,0.46,0.45,0.94] }}
      >
        <div style={{ height: 1, background: 'linear-gradient(to right,transparent,rgba(201,168,76,0.4),transparent)' }} />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-12">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="hidden md:flex items-center gap-7 lg:gap-10 min-w-[200px]">
              {navLinks.slice(0, 2).map((l) => (
                <Link key={l.href} href={l.href} className={`nav-link text-[9px] tracking-[0.28em] uppercase transition-colors duration-300 ${ic}`}>{l.label}</Link>
              ))}
            </div>

            <button className="md:hidden p-2 -ml-1" onClick={() => setMobileOpen(true)} aria-label="Menu">
              <Menu size={21} className="text-white/60" />
            </button>

            <Link href="/" className="absolute left-1/2 -translate-x-1/2 hover:opacity-75 transition-opacity"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', fontWeight: 300, letterSpacing: '0.45em', color: '#F7F5F2', textDecoration: 'none' }}>
              AVEN
            </Link>

            <div className="flex items-center gap-4 sm:gap-5">
              <div className="hidden md:flex items-center gap-7 lg:gap-10 mr-1">
                {navLinks.slice(2).map((l) => (
                  <Link key={l.href} href={l.href} className={`nav-link text-[9px] tracking-[0.28em] uppercase transition-colors duration-300 ${ic}`}>{l.label}</Link>
                ))}
              </div>
              <ThemeToggle />
              <button onClick={() => setSearchOpen(true)} className={ic} aria-label="Search"><Search size={17} /></button>
              <Link href={user ? '/account' : '/auth/login'} className={`${ic} relative`} aria-label="Account">
                <User size={17} />
                {user && <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />}
              </Link>
              <Link href="#" onClick={(e) => e.preventDefault()} className={`${ic} relative hidden sm:block`} aria-label="Wishlist">
                <Heart size={17} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-[#C9A84C] rounded-full text-black text-[7px] flex items-center justify-center font-medium">{wishlist.length}</span>
                )}
              </Link>
              <button onClick={() => setCartOpen(true)} className={`${ic} relative`} aria-label="Cart">
                <ShoppingBag size={17} />
                {cartCount() > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-[#C9A84C] rounded-full text-black text-[7px] flex items-center justify-center font-medium">{cartCount()}</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div className="fixed inset-0 z-[199] bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)} />
            <motion.div className="fixed inset-y-0 left-0 z-[200] w-[85vw] max-w-sm bg-[#0f0f0f] flex flex-col border-r border-[rgba(201,168,76,0.1)]"
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ duration: 0.4, ease: [0.25,0.46,0.45,0.94] }}>
              <div className="flex items-center justify-between px-5 h-16 border-b border-[rgba(201,168,76,0.08)]">
                <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: 300, letterSpacing: '0.4em', color: '#F7F5F2' }}>AVEN</span>
                <button onClick={() => setMobileOpen(false)} className="text-white/40 hover:text-white p-2 -mr-2"><X size={20} /></button>
              </div>
              <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.4),transparent)' }} />
              <nav className="flex flex-col px-6 pt-10 gap-0 flex-1 overflow-y-auto">
                {[...navLinks, { href: user ? '/account' : '/auth/login', label: user ? 'My Account' : 'Sign In' }].map((l, i) => (
                  <motion.div key={l.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 + i * 0.06 }}>
                    <Link href={l.href} onClick={() => setMobileOpen(false)}
                      style={{ fontFamily: 'Cormorant Garamond, serif' }}
                      className="text-white text-[36px] font-light block py-3 border-b border-[rgba(201,168,76,0.06)] hover:text-[#C9A84C] transition-colors">
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="px-6 py-8 border-t border-[rgba(201,168,76,0.08)]">
                <div className="flex gap-5">
                  {['Instagram', 'Twitter', 'Pinterest'].map((s) => (
                    <a key={s} href="#" className="text-[8px] tracking-[0.3em] uppercase text-white/20 hover:text-[#C9A84C] transition-colors">{s}</a>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
