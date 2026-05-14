'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';

const values = [
  { num: '01', title: 'Restraint', body: 'We believe the most powerful statement is made by what you remove. Every AVEN piece goes through a process of subtraction — taking away anything that doesn\'t serve its essential purpose.' },
  { num: '02', title: 'Materiality', body: 'Fabric is not a detail. It is the foundation. We source only from mills that meet our exacting standard — Supima, Pima, GOTS-certified organic.' },
  { num: '03', title: 'Longevity', body: 'We design for ten years, not one season. Our cuts, construction, and colorways are chosen with permanence in mind. AVEN pieces are wardrobe anchors.' },
  { num: '04', title: 'Origin', body: 'India has one of the world\'s great textile traditions. We are proud to build here — to put India on the map of global luxury streetwear.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[90vh] sm:min-h-screen flex items-center pt-16 md:pt-20">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=90)', filter: 'brightness(0.14)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 50% at 30% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/80 via-[#080808]/30 to-transparent" />
        <div className="relative z-10 px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto w-full py-20">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="section-eyebrow mb-5">Our Story</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.4, ease: [0.25,0.46,0.45,0.94] }}
            style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}
            className="text-[38px] sm:text-[56px] md:text-[80px] text-white leading-tight max-w-2xl">
            Born from the silence between the noise.
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-6" style={{ height: 1, width: 64, background: 'linear-gradient(to right,var(--gold),transparent)', transformOrigin: 'left' }} />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
            className="text-[13px] leading-relaxed text-white/30 max-w-lg mt-5">
            AVEN is a premium streetwear label from India. We make tees that last a decade and mean something.
          </motion.p>
        </div>
      </section>

      {/* Founding story */}
      <section className="py-16 sm:py-24 md:py-36 px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
            <p className="section-eyebrow mb-6">The Beginning</p>
            <div className="space-y-5 text-[13px] sm:text-[14px] leading-[1.9] text-white/35">
              <p>AVEN began as a question: why does luxury fashion have to come from Paris or Milan? Why can't the finest tee in the world be made in India, by Indian hands?</p>
              <p>We spent two years before launch. Testing fabrics. Refining fits. Washing the same tee a hundred times to see what happened to the collar. Learning that 20 grams of extra cotton weight changes everything.</p>
              <p>When we launched the Founding Collection, we made 200 pieces. They sold in 72 hours.</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.1 }} className="relative">
            <div className="aspect-[4/5] bg-cover bg-center rounded-2xl" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1544441893-675973e31985?w=900&q=90)', filter: 'brightness(0.5)' }} />
            <div className="absolute top-3 left-3 w-7 h-7 border-t border-l border-[rgba(201,168,76,0.35)]" />
            <div className="absolute top-3 right-3 w-7 h-7 border-t border-r border-[rgba(201,168,76,0.35)]" />
            <div className="absolute bottom-3 left-3 w-7 h-7 border-b border-l border-[rgba(201,168,76,0.35)]" />
            <div className="absolute bottom-3 right-3 w-7 h-7 border-b border-r border-[rgba(201,168,76,0.35)]" />
            <div className="absolute bottom-5 left-5 bg-[#080808] border border-[rgba(201,168,76,0.15)] px-5 py-4">
              <p style={{ fontFamily: 'Cormorant Garamond, serif', color: '#C9A84C' }} className="text-4xl font-light">2024</p>
              <p className="text-[8px] tracking-[0.3em] uppercase text-white/25 mt-1">Founded in India</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-[rgba(201,168,76,0.1)] py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 sm:mb-16">
            <p className="section-eyebrow mb-3">What We Stand For</p>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[36px] sm:text-[50px] md:text-[60px] text-white leading-none">Our Principles</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[rgba(201,168,76,0.08)]">
            {values.map((v, i) => (
              <motion.div key={v.num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="bg-[#080808] p-8 sm:p-12 hover:bg-[rgba(201,168,76,0.02)] transition-colors">
                <span style={{ fontFamily: 'Cormorant Garamond, serif', color: 'rgba(201,168,76,0.12)' }} className="text-5xl font-light">{v.num}</span>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', color: '#C9A84C' }} className="text-[28px] font-light mt-3 mb-4">{v.title}</h3>
                <p className="text-[12px] sm:text-[13px] leading-relaxed text-white/30">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center rounded-none" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1800&q=90)', filter: 'brightness(0.1)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 70%)' }} />
        <div className="relative z-10 max-w-2xl mx-auto text-center px-5">
          <p className="section-eyebrow mb-6">The Vision</p>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}
            className="text-[28px] sm:text-[40px] md:text-[52px] text-white leading-tight mb-6">
            To build India's first globally recognised luxury streetwear house.
          </h2>
          <div style={{ height: 1, width: 48, background: 'var(--gold)', margin: '0 auto 24px' }} />
          <p className="text-[12px] sm:text-[13px] leading-relaxed text-white/25 mb-10">
            We are not building for India alone. We are building for every city, every wardrobe, every person who understands that simplicity, done right, is the most powerful form of luxury.
          </p>
          <Link href="/shop" className="btn-primary">Shop the Collection</Link>
        </div>
      </section>

      {/* Sustainability */}
      <section id="sustainability" className="py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-12 border-t border-[rgba(201,168,76,0.1)]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="section-eyebrow mb-5">Responsibility</p>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[32px] sm:text-[44px] text-white mb-6 leading-tight">Built with<br />purpose.</h2>
            <div className="space-y-4 text-[12px] sm:text-[13px] leading-relaxed text-white/30">
              <p>We produce in small batches intentionally — not to create artificial scarcity, but to avoid waste. Every piece we make has a destination.</p>
              <p>Our cotton is GOTS-certified where possible. Our packaging is 100% recycled. Our factories are vetted for fair wage and safe conditions.</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="grid grid-cols-2 gap-px bg-[rgba(201,168,76,0.08)]">
            {[['GOTS Certified Cotton', '80%'], ['Recycled Packaging', '100%'], ['Pieces Per Drop', '<500'], ['Waste Target 2026', '0%']].map(([l, v]) => (
              <div key={l} className="bg-[#080808] p-7">
                <p style={{ fontFamily: 'Cormorant Garamond, serif', color: '#C9A84C' }} className="text-3xl font-light mb-1">{v}</p>
                <p className="text-[9px] tracking-[0.15em] uppercase text-white/25">{l}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
