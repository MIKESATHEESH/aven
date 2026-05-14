'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';

export default function RefundPage() {
  const sections = [
    {
      title: 'Return Eligibility',
      body: `We accept returns within 30 days of delivery. To be eligible for a return, items must be unused, unwashed, and in their original condition with all tags attached. Items that have been worn, washed, damaged, or altered will not be accepted.`,
    },
    {
      title: 'Non-Returnable Items',
      body: `The following items cannot be returned: items marked as "Final Sale", items purchased during special promotions (unless defective), and items without original tags or packaging.`,
    },
    {
      title: 'How to Initiate a Return',
      body: `To initiate a return, contact us at mikesatheesh@gmail.com with your order number and reason for return. We will provide you with return instructions and a return address within 24 hours. Please do not send items back without prior authorisation.`,
    },
    {
      title: 'Refund Process',
      body: `Once we receive and inspect your returned item, we will notify you via email. If approved, your refund will be processed within 7–10 business days to your original payment method. Shipping charges are non-refundable unless the item is defective or incorrectly sent.`,
    },
    {
      title: 'Exchanges',
      body: `We offer free size exchanges subject to availability. To exchange an item, follow the same process as a return and specify the size you require. Exchanges are processed within 3–5 business days of receiving the returned item.`,
    },
    {
      title: 'Defective or Incorrect Items',
      body: `If you receive a defective or incorrect item, please contact us within 48 hours of delivery with photographs. We will arrange a free return pickup and send a replacement or issue a full refund including shipping charges.`,
    },
    {
      title: 'Return Shipping',
      body: `Return shipping costs are borne by the customer unless the item is defective or incorrectly sent. We recommend using a trackable shipping service. AVEN is not responsible for items lost in transit during return.`,
    },
  ];

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      <div className="px-4 sm:px-8 md:px-12 max-w-[900px] mx-auto py-14 sm:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-14">
          <p className="section-eyebrow mb-3">Legal</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[42px] sm:text-[60px] text-white leading-none mb-4">Refund & Returns</h1>
          <p className="text-[11px] text-white/25">Last updated: January 2024</p>
        </motion.div>

        {/* Quick summary */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[rgba(201,168,76,0.08)] mb-14">
          {[
            { label: 'Return Window', value: '30 Days' },
            { label: 'Refund Timeline', value: '7–10 Days' },
            { label: 'Exchange', value: 'Free' },
          ].map((item) => (
            <div key={item.label} className="bg-[#080808] px-6 py-7 text-center">
              <p style={{ fontFamily: 'Cormorant Garamond, serif', color: '#C9A84C' }} className="text-4xl font-light mb-2">{item.value}</p>
              <p className="text-[9px] tracking-[0.25em] uppercase text-white/30">{item.label}</p>
            </div>
          ))}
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

        <div className="mt-14 border border-[rgba(201,168,76,0.15)] p-7">
          <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-2xl font-light mb-3">Need to start a return?</p>
          <p className="text-[12px] text-white/30 mb-5">Contact us and we'll guide you through the process.</p>
          <Link href="/contact" className="btn-primary text-[9px]">Contact Us</Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
