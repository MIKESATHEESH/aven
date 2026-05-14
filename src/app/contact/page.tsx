'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, MessageCircle, Mail, MapPin, Clock, X, CheckCircle } from 'lucide-react';
import Footer from '@/components/layout/Footer';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate sending
    setTimeout(() => {
      setLoading(false);
      setShowSuccess(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      {/* Success popup */}
      <AnimatePresence>
        {showSuccess && (
          <>
            <motion.div
              className="fixed inset-0 z-[600] bg-[#080808]/80 backdrop-blur-sm"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowSuccess(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="fixed z-[601] inset-x-4 sm:inset-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-md bg-[#111] border border-[rgba(201,168,76,0.2)]"
              style={{ top: '50%', transform: 'translate(-50%,-50%)', left: '50%', position: 'fixed' }}
            >
              <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.6),transparent)' }} />
              <div className="px-8 py-10 text-center">
                <motion.div
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
                  className="w-16 h-16 border border-[rgba(201,168,76,0.3)] flex items-center justify-center mx-auto mb-6 rotate-45"
                >
                  <CheckCircle size={24} className="text-[#C9A84C] -rotate-45" />
                </motion.div>

                <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-[32px] font-light leading-tight mb-3">
                  Message Received
                </p>

                <div style={{ height: 1, width: 40, background: 'var(--gold)', margin: '0 auto 16px' }} />

                <p className="text-[13px] text-white/40 leading-relaxed mb-8">
                  Thank you for writing to us. We will get back to you at the earliest possible.
                </p>

                <p className="text-[10px] tracking-[0.2em] uppercase text-[#C9A84C] opacity-50 mb-6">
                  — AVEN Team
                </p>

                <button
                  onClick={() => setShowSuccess(false)}
                  className="btn-primary w-full text-[9px]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto py-12 sm:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-12 sm:mb-16">
          <p className="section-eyebrow mb-3">Get in Touch</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[42px] sm:text-[60px] md:text-[72px] text-white leading-none">Contact</h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          {/* Form */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-60 mb-3">Name</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-luxury" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-60 mb-3">Email</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-luxury" placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-60 mb-3">Subject</label>
                <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input-luxury">
                  <option value="" style={{ background: '#1a1a1a' }}>Select a subject</option>
                  {['Order Inquiry', 'Returns & Exchanges', 'Wholesale', 'Press & Media', 'Other'].map((o) => (
                    <option key={o} value={o.toLowerCase()} style={{ background: '#1a1a1a' }}>{o}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-60 mb-3">Message</label>
                <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} className="input-luxury resize-none" placeholder="Your message..." />
              </div>
              <button type="submit" disabled={loading}
                className={`btn-primary w-full ${loading ? 'opacity-70 pointer-events-none' : ''}`}>
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                      className="block w-3 h-3 border border-black border-t-transparent rounded-full" />
                    Sending…
                  </span>
                ) : 'Send Message'}
              </button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="space-y-10">
            <div>
              <p className="section-eyebrow mb-7">Contact Information</p>
              <div className="space-y-5">
                {[
                  { icon: Mail, label: 'Email', value: 'mikesatheesh@gmail.com' },
                  { icon: MapPin, label: 'Studio', value: 'India' },
                  { icon: Clock, label: 'Response Time', value: 'Within 24 hours' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-8 h-8 border border-[rgba(201,168,76,0.2)] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={13} className="text-[#C9A84C] opacity-60" />
                    </div>
                    <div>
                      <p className="text-[8px] tracking-[0.3em] uppercase text-[#C9A84C] opacity-50 mb-1">{label}</p>
                      <p className="text-[13px] text-white/45">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="divider" />

            <div>
              <p className="section-eyebrow mb-6">Follow AVEN</p>
              <div className="flex flex-col gap-3">
                {[
                  { icon: Instagram, label: 'Instagram', handle: '@aven.fits', href: 'https://www.instagram.com/aven.fits?igsh=MTBnOHQ0YWJkbGNnNw%3D%3D&utm_source=qr' },
                  { icon: MessageCircle, label: 'WhatsApp', handle: '+91 99440 91115', href: 'https://wa.me/919944091115' },
                ].map(({ icon: Icon, label, handle, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                    <div className="w-10 h-10 border border-[rgba(201,168,76,0.15)] flex items-center justify-center group-hover:border-[#C9A84C] group-hover:bg-[rgba(201,168,76,0.05)] transition-all">
                      <Icon size={14} className="text-[#C9A84C] opacity-40 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div>
                      <p className="text-[8px] tracking-[0.2em] uppercase text-white/20">{label}</p>
                      <p className="text-[12px] text-white/40 group-hover:text-[#C9A84C] transition-colors">{handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="divider" />

            <div>
              <p className="section-eyebrow mb-5">FAQs</p>
              <div className="space-y-4">
                {[
                  { q: 'Do you ship internationally?', a: 'Yes — we ship to 40+ countries.' },
                  { q: 'What is your return policy?', a: 'Free returns within 30 days. Items must be unworn.' },
                  { q: 'How do I find my size?', a: 'Check the size guide or use our size quiz on product pages.' },
                ].map(({ q, a }) => (
                  <div key={q} className="border-b border-[rgba(201,168,76,0.06)] pb-4">
                    <p className="text-[11px] text-white/45 mb-1">{q}</p>
                    <p className="text-[11px] text-white/20 leading-relaxed">{a}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
