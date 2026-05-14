'use client';
import { motion } from 'framer-motion';
import Footer from '@/components/layout/Footer';

export default function TermsPage() {
  const sections = [
    {
      title: 'Acceptance of Terms',
      body: `By accessing and using the AVEN website (aven.in), you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our website or services. AVEN reserves the right to update these terms at any time without prior notice.`,
    },
    {
      title: 'Products & Pricing',
      body: `All products are subject to availability. Prices are listed in Indian Rupees (INR) and are inclusive of applicable taxes unless stated otherwise. AVEN reserves the right to change prices at any time. In the event of a pricing error, we reserve the right to cancel orders placed at the incorrect price.`,
    },
    {
      title: 'Orders & Payment',
      body: `By placing an order, you confirm that all information provided is accurate and complete. Payment must be made in full at the time of purchase. We accept UPI, credit/debit cards, and net banking via Razorpay. Orders are subject to acceptance and availability.`,
    },
    {
      title: 'Intellectual Property',
      body: `All content on this website — including but not limited to text, images, logos, graphics, and design — is the exclusive property of AVEN and is protected by Indian and international copyright laws. Unauthorised use, reproduction, or distribution of any content is strictly prohibited.`,
    },
    {
      title: 'User Accounts',
      body: `You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorised use of your account. AVEN is not liable for any loss or damage arising from your failure to protect your account information.`,
    },
    {
      title: 'Limitation of Liability',
      body: `AVEN shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our website or products. Our total liability shall not exceed the amount paid for the product in question.`,
    },
    {
      title: 'Governing Law',
      body: `These Terms and Conditions are governed by the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts of India.`,
    },
    {
      title: 'Contact',
      body: `For any questions regarding these Terms and Conditions, please contact us at mikesatheesh@gmail.com or via WhatsApp at +91 99440 91115.`,
    },
  ];

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      <div className="px-4 sm:px-8 md:px-12 max-w-[900px] mx-auto py-14 sm:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-14">
          <p className="section-eyebrow mb-3">Legal</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[42px] sm:text-[60px] text-white leading-none mb-4">Terms & Conditions</h1>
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
