'use client';
import { motion } from 'framer-motion';
import Footer from '@/components/layout/Footer';

export default function PrivacyPage() {
  const sections = [
    {
      title: 'Information We Collect',
      body: `We collect information you provide directly to us when you create an account, place an order, or contact us. This includes your name, email address, phone number, shipping address, and payment information. We also collect usage data such as pages visited, products viewed, and time spent on our website.`,
    },
    {
      title: 'How We Use Your Information',
      body: `We use your information to process and fulfil your orders, send order confirmations and shipping updates, respond to your enquiries, improve our website and products, send marketing communications (with your consent), and comply with legal obligations.`,
    },
    {
      title: 'Data Storage & Security',
      body: `Your data is stored securely on Supabase servers. We implement industry-standard security measures including encryption in transit and at rest. Payment information is processed securely by Razorpay and is never stored on our servers. We retain your data for as long as necessary to fulfil the purposes outlined in this policy.`,
    },
    {
      title: 'Sharing Your Information',
      body: `We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist in operating our website (Supabase, Razorpay, Resend) under strict confidentiality agreements. We may disclose information when required by law.`,
    },
    {
      title: 'Cookies',
      body: `We use cookies and similar technologies to enhance your browsing experience, remember your preferences, and analyse website traffic. You may disable cookies through your browser settings, though this may affect some website functionality.`,
    },
    {
      title: 'Your Rights',
      body: `You have the right to access, correct, or delete your personal information at any time. You may also opt out of marketing communications. To exercise these rights, contact us at mikesatheesh@gmail.com. We will respond to your request within 30 days.`,
    },
    {
      title: 'Changes to This Policy',
      body: `We may update this Privacy Policy periodically. We will notify you of significant changes by email or by posting a notice on our website. Continued use of our services after changes constitutes acceptance of the updated policy.`,
    },
    {
      title: 'Contact Us',
      body: `For privacy-related questions or concerns, please contact us at mikesatheesh@gmail.com or via WhatsApp at +91 99440 91115.`,
    },
  ];

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      <div className="px-4 sm:px-8 md:px-12 max-w-[900px] mx-auto py-14 sm:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-14">
          <p className="section-eyebrow mb-3">Legal</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[42px] sm:text-[60px] text-white leading-none mb-4">Privacy Policy</h1>
          <p className="text-[11px] text-white/25">Last updated: January 2024</p>
        </motion.div>
        <div className="space-y-10">
          {sections.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i * 0.06 }}
              className="border-t border-[rgba(201,168,76,0.1)] pt-8">
              <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[22px] text-white mb-4">{s.title}</h2>
              <p className="text-[13px] leading-[1.9] text-white/40">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
