'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, ArrowDown } from 'lucide-react';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/shop/ProductCard';
import InstagramFeed from '@/components/home/InstagramFeed';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import DropCountdown from '@/components/ui/DropCountdown';
import { useAdminStore } from '@/lib/adminStore';
import { ProductGridSkeleton } from '@/components/ui/Skeleton';

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y }}>
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800&q=90)', filter: 'brightness(0.18)' }} />
      </motion.div>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 55%, rgba(201,168,76,0.07) 0%, transparent 70%)' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/30 via-transparent to-[#080808]" />

      <motion.div className="relative z-10 text-center px-5 w-full max-w-4xl mx-auto" style={{ opacity }}>
        <motion.p initial={{ opacity: 0, letterSpacing: '0.8em' }} animate={{ opacity: 1, letterSpacing: '0.5em' }}
          transition={{ duration: 1.2, delay: 0.2 }} className="section-eyebrow mb-6 sm:mb-8">
          India's Premium Streetwear
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.5, ease: [0.25,0.46,0.45,0.94] }}
          style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, letterSpacing: '0.18em' }}
          className="text-[22vw] sm:text-[17vw] md:text-[13vw] leading-none text-white">
          AVEN
        </motion.h1>
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.7, delay: 1.1 }}
          className="mx-auto mt-4" style={{ height: 1, width: 80, background: 'linear-gradient(to right,transparent,#C9A84C,transparent)', transformOrigin: 'center' }} />
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-4 text-[9px] sm:text-[10px] tracking-[0.4em] uppercase text-white/35">
          Crafted for Presence
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-9 sm:mt-11 px-6">
          <Link href="/shop" className="btn-primary w-full sm:w-auto">Shop Collection</Link>
          <Link href="/lookbook" className="btn-outline w-full sm:w-auto">Lookbook</Link>
        </motion.div>
      </motion.div>

      <motion.div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}>
        <span className="text-[7px] tracking-[0.45em] uppercase text-white/15">Scroll</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ArrowDown size={12} className="text-[#C9A84C] opacity-40" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function Marquee() {
  const items = ['Premium Tees', 'Crafted in India', 'Limited Drops', 'Minimal. Bold. AVEN.', 'Refined Identity', 'Modern Luxury Wear'];
  const all = [...items, ...items, ...items, ...items];
  return (
    <div className="border-y border-[rgba(201,168,76,0.12)] py-3 overflow-hidden" style={{ background: 'rgba(201,168,76,0.03)' }}>
      <div className="flex whitespace-nowrap animate-marquee">
        {all.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-5 px-5">
            <span className="text-[8px] tracking-[0.45em] uppercase text-[#C9A84C] opacity-55">{item}</span>
            <span className="w-1 h-1 rotate-45 border border-[rgba(201,168,76,0.3)] flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}

function FeaturedCollection() {
  const { products, dbLoaded } = useAdminStore();
  const featured = products.filter((p) => p.featured).slice(0, 3);
  return (
    <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto">
      <motion.div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14 gap-4"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div>
          <p className="section-eyebrow mb-3">The Collection</p>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[36px] sm:text-[48px] md:text-[60px] text-white leading-none">Founding Season</h2>
        </div>
        <Link href="/shop" className="flex items-center gap-2 text-[8px] tracking-[0.28em] uppercase text-[#C9A84C] hover:text-white transition-colors group self-start sm:self-auto flex-shrink-0">
          View All <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
      {!dbLoaded ? (
        <ProductGridSkeleton count={3} />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </section>
  );
}

function CinematicBanner() {
  return (
    <section className="relative h-[55vh] sm:h-[65vh] md:h-screen overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&q=90)', filter: 'brightness(0.18)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)' }} />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/70 via-transparent to-[#080808]/70" />
      <div className="absolute inset-0 flex items-center justify-center px-5">
        <div className="text-center max-w-xl w-full">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="section-eyebrow mb-4">New Arrival</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.9 }} style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}
            className="text-[36px] sm:text-[54px] md:text-[76px] text-white leading-tight">
            The Onyx<br /><em>Essential</em>
          </motion.h2>
          <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mx-auto my-4 sm:my-5" style={{ height: 1, width: 48, background: 'var(--gold)', transformOrigin: 'center' }} />
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
            className="text-[11px] tracking-[0.18em] text-white/25 mb-7 max-w-xs mx-auto leading-relaxed">
            400gsm Supima cotton. An architecture of simplicity.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 }}>
            <Link href="/product/onyx-essential" className="btn-primary">Shop Now</Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Bestsellers() {
  const { products, dbLoaded } = useAdminStore();
  const best = products.filter((p) => p.bestseller);
  return (
    <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 sm:mb-14">
        <p className="section-eyebrow mb-3">Most Wanted</p>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[36px] sm:text-[48px] md:text-[60px] text-white leading-none">Best Sellers</h2>
      </motion.div>
      {!dbLoaded ? (
        <ProductGridSkeleton count={4} />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {best.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </section>
  );
}

function BrandStory() {
  return (
    <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-12 border-y border-[rgba(201,168,76,0.1)]">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-16 md:gap-24 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative order-2 md:order-1">
          <div className="aspect-[4/5] bg-cover bg-center"
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=900&q=90)', filter: 'brightness(0.55)' }} />
          <div className="absolute top-3 left-3 w-8 h-8 border-t border-l border-[rgba(201,168,76,0.4)]" />
          <div className="absolute top-3 right-3 w-8 h-8 border-t border-r border-[rgba(201,168,76,0.4)]" />
          <div className="absolute bottom-3 left-3 w-8 h-8 border-b border-l border-[rgba(201,168,76,0.4)]" />
          <div className="absolute bottom-3 right-3 w-8 h-8 border-b border-r border-[rgba(201,168,76,0.4)]" />
          <div className="absolute bottom-5 left-4 right-4 sm:bottom-7 sm:left-6 sm:right-6 border border-[rgba(201,168,76,0.12)] p-4 sm:p-5 backdrop-blur-sm bg-[#080808]/65">
            <p style={{ fontFamily: 'Cormorant Garamond, serif', color: '#C9A84C' }} className="text-xl sm:text-2xl font-light italic">"Minimal. Bold. AVEN."</p>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="order-1 md:order-2">
          <p className="section-eyebrow mb-4">Our Story</p>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}
            className="text-[32px] sm:text-[40px] md:text-[48px] text-white leading-tight mb-5 sm:mb-7">
            Born to wear <em style={{ color: 'var(--gold)' }}>less</em>,<br />say <em style={{ color: 'var(--gold)' }}>more</em>.
          </h2>
          <p className="text-[13px] leading-relaxed text-white/35 mb-4">AVEN was founded on a simple premise: that a perfectly crafted tee is one of the most powerful things a person can wear.</p>
          <p className="text-[13px] leading-relaxed text-white/35 mb-8">We build in India. We design for the world. Each piece is a study in restraint — quality over quantity, presence over noise.</p>
          <Link href="/about" className="flex items-center gap-2 text-[8px] tracking-[0.28em] uppercase text-[#C9A84C] hover:text-white transition-colors group">
            Read Full Story <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function ThreePanel() {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[rgba(201,168,76,0.08)]">
        {[
          { num: '400', unit: 'gsm', label: 'Heavyweight Cotton', desc: 'Our base fabric weight. Nothing less will do.' },
          { num: '12', unit: '×', label: 'Annual Drops', desc: 'One small run per month. Every piece intentional.' },
          { num: '100', unit: '%', label: 'Made in India', desc: 'Designed, crafted and checked on Indian soil.' },
        ].map((item, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="bg-[#080808] px-7 sm:px-8 py-10 sm:py-12 hover:bg-[rgba(201,168,76,0.03)] transition-colors">
            <div className="flex items-baseline gap-1 mb-3">
              <span style={{ fontFamily: 'Cormorant Garamond, serif', color: 'var(--gold)' }} className="text-[52px] sm:text-[56px] font-light leading-none">{item.num}</span>
              <span className="text-[#C9A84C] opacity-30 text-xl">{item.unit}</span>
            </div>
            <p className="text-[9px] tracking-[0.25em] uppercase text-white/40 mb-2">{item.label}</p>
            <p className="text-[11px] leading-relaxed text-white/20">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="py-16 sm:py-24 md:py-28 px-4 sm:px-8 md:px-12 border-t border-[rgba(201,168,76,0.1)]">
      <div className="max-w-lg mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="section-eyebrow mb-4">Join the Inner Circle</p>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[32px] sm:text-[40px] md:text-[48px] text-white mb-3 leading-tight">First Access. Always.</h2>
          <p className="text-[12px] leading-relaxed text-white/25 mb-8">Be the first to know about new drops and exclusive offers.</p>
          <div className="flex gap-0">
            <input type="email" placeholder="Your email"
              className="flex-1 bg-[#141414] border border-[rgba(201,168,76,0.15)] border-r-0 text-white text-[11px] px-4 py-4 outline-none placeholder:text-white/15 tracking-wide min-w-0 focus:border-[rgba(201,168,76,0.35)] transition-colors" />
            <button className="btn-primary px-5 text-[8px] tracking-[0.25em] flex-shrink-0" style={{ borderRadius: 0, border: 'none' }}>Join</button>
          </div>
          <p className="text-[8px] tracking-[0.15em] uppercase text-white/12 mt-3">No spam. Unsubscribe anytime.</p>
        </motion.div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedCollection />
      <CinematicBanner />
      <Bestsellers />
      <BrandStory />
      <ThreePanel />
      <InstagramFeed />
      <Newsletter />
      <Footer />
      <WhatsAppButton />
      <DropCountdown />
    </>
  );
}
