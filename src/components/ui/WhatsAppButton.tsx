'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phone = '919944091115';
  const message = encodeURIComponent('Hi, I have a question about AVEN.');
  const url = `https://wa.me/${phone}?text=${message}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-[900] flex items-center gap-2.5 px-4 py-3 sm:py-3.5"
      style={{ background: '#25D366', boxShadow: '0 4px 24px rgba(37,211,102,0.3)' }}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 3 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
    >
      <MessageCircle size={18} className="text-white flex-shrink-0" fill="white" />
      <span className="text-white text-[10px] tracking-[0.15em] uppercase font-medium hidden sm:block">Chat with us</span>
    </motion.a>
  );
}
