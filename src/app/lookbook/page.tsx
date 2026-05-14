'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';

const editorials = [
  {
    id: 1,
    season: 'Volume I',
    title: 'The Quiet Ones',
    subtitle: 'On restraint, presence, and the power of saying nothing.',
    img: 'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=1200&q=90',
    orientation: 'portrait',
    products: ['Onyx Essential', 'Chalk Signature'],
  },
  {
    id: 2,
    season: 'Volume I',
    title: 'Night Architecture',
    subtitle: 'The city at 2am. A silhouette against glass.',
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=90',
    orientation: 'landscape',
    products: ['Archive Heavyweight'],
  },
  {
    id: 3,
    season: 'Volume I',
    title: 'Structure',
    subtitle: 'Form follows function. Then transcends it.',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=90',
    orientation: 'portrait',
    products: ['Structure Hoodie', 'Void Long-Sleeve'],
  },
  {
    id: 4,
    season: 'Volume I',
    title: 'Before the World Wakes',
    subtitle: 'Stillness is not emptiness. It is readiness.',
    img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=90',
    orientation: 'landscape',
    products: ['Minimal Polo'],
  },
];

export default function LookbookPage() {
  return (
    <div className="min-h-screen pt-16 md:pt-20">
      {/* Hero */}
      <section className="relative h-[70vh] sm:h-screen overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1800&q=90)', filter: 'brightness(0.18)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201,168,76,0.06), transparent 70%)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/20 via-transparent to-[#080808]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="section-eyebrow mb-5">AVEN Editorial</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.5 }}
            style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}
            className="text-[42px] sm:text-[72px] md:text-[100px] text-white leading-none">
            Lookbook
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 1 }}
            className="mt-5" style={{ height: 1, width: 64, background: 'linear-gradient(to right,transparent,#C9A84C,transparent)', transformOrigin: 'center' }} />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
            className="mt-4 text-[9px] sm:text-[10px] tracking-[0.45em] uppercase text-white/30">
            Volume I — Founding Season
          </motion.p>
        </div>
      </section>

      {/* Editorials */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-12 py-16 sm:py-24 space-y-0">
        {editorials.map((ed, i) => (
          <motion.div key={ed.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1, ease: [0.25,0.46,0.45,0.94] }}
            className={`grid grid-cols-1 ${ed.orientation === 'landscape' ? 'md:grid-cols-2' : 'md:grid-cols-3'} gap-0 mb-2`}>
            <div className={`relative overflow-hidden rounded-xl ${ed.orientation === 'landscape' ? 'aspect-[16/9] md:col-span-1' : 'aspect-[3/4] md:col-span-2'}`}>
              <img src={ed.img} alt={ed.title} className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent" />
              {/* Gold corner accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[rgba(201,168,76,0.4)]" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[rgba(201,168,76,0.4)]" />
            </div>
            <div className={`bg-[#0a0a0a] border border-[rgba(201,168,76,0.06)] flex flex-col justify-center px-8 sm:px-12 py-12 ${ed.orientation === 'landscape' ? '' : ''}`}>
              <p className="section-eyebrow mb-4">{ed.season}</p>
              <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[32px] sm:text-[42px] text-white leading-tight mb-4">{ed.title}</h2>
              <p className="text-[13px] leading-relaxed text-white/35 mb-6 italic" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{ed.subtitle}</p>
              <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.3),transparent)', marginBottom: 20 }} />
              <p className="text-[8px] tracking-[0.3em] uppercase text-[#C9A84C] opacity-50 mb-3">Featured</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {ed.products.map((p) => (
                  <span key={p} className="text-[9px] tracking-[0.15em] uppercase border border-[rgba(201,168,76,0.15)] text-white/40 px-3 py-1">{p}</span>
                ))}
              </div>
              <Link href="/shop" className="btn-outline self-start text-[8px]">Shop the Look</Link>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <section className="border-t border-[rgba(201,168,76,0.1)] py-20 text-center px-5">
        <p className="section-eyebrow mb-4">Volume II Coming Soon</p>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[32px] sm:text-[48px] text-white mb-8">The Night Edit</h2>
        <Link href="/shop" className="btn-primary">Shop Current Collection</Link>
      </section>

      <Footer />
    </div>
  );
}
