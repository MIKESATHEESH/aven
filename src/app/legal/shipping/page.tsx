'use client';
import { motion } from 'framer-motion';
import Footer from '@/components/layout/Footer';

export default function ShippingPage() {
  const sections = [
    {
      title: 'Processing Time',
      body: `All orders are processed within 1–2 business days (Monday to Saturday, excluding public holidays). You will receive a confirmation email once your order has been dispatched with a tracking number.`,
    },
    {
      title: 'Standard Delivery',
      body: `Standard delivery across India takes 4–7 business days from dispatch. Delivery charges are ₹199 for orders below ₹5,000. Orders above ₹5,000 qualify for free standard delivery.`,
    },
    {
      title: 'Express Delivery',
      body: `Express delivery (2–3 business days) is available for select pin codes at an additional charge. Express delivery charges will be calculated and displayed at checkout based on your location.`,
    },
    {
      title: 'Delivery Partners',
      body: `We ship via trusted courier partners including Shiprocket, Delhivery, and BlueDart. The courier partner for your order will be assigned based on your location and product availability.`,
    },
    {
      title: 'Order Tracking',
      body: `Once your order is dispatched, you will receive a tracking number via email. You can use this to track your order on the courier partner's website. For tracking assistance, contact us at mikesatheesh@gmail.com.`,
    },
    {
      title: 'Delivery Attempts',
      body: `Our courier partners will attempt delivery up to 3 times. If all attempts fail, the package will be returned to us. Please ensure someone is available to receive the package or provide clear delivery instructions.`,
    },
    {
      title: 'International Shipping',
      body: `Currently, AVEN ships within India only. International shipping will be available soon. Please follow our Instagram @aven.fits for updates on international shipping launch.`,
    },
    {
      title: 'Delayed or Lost Shipments',
      body: `If your order has not arrived within the expected timeframe, please contact us at mikesatheesh@gmail.com with your order number. We will investigate and resolve the issue within 48 hours.`,
    },
  ];

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      <div className="px-4 sm:px-8 md:px-12 max-w-[900px] mx-auto py-14 sm:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-14">
          <p className="section-eyebrow mb-3">Legal</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[42px] sm:text-[60px] text-white leading-none mb-4">Shipping Policy</h1>
          <p className="text-[11px] text-white/25">Last updated: January 2024</p>
        </motion.div>

        {/* Quick summary */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[rgba(201,168,76,0.08)] mb-14">
          {[
            { label: 'Processing', value: '1–2 Days' },
            { label: 'Standard', value: '4–7 Days' },
            { label: 'Express', value: '2–3 Days' },
            { label: 'Free Shipping', value: '₹5,000+' },
          ].map((item) => (
            <div key={item.label} className="bg-[#080808] px-4 py-7 text-center">
              <p style={{ fontFamily: 'Cormorant Garamond, serif', color: '#C9A84C' }} className="text-2xl sm:text-3xl font-light mb-2">{item.value}</p>
              <p className="text-[8px] tracking-[0.25em] uppercase text-white/30">{item.label}</p>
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
      </div>
      <Footer />
    </div>
  );
}
