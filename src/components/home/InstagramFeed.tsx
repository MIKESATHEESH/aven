'use client';

import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

const POSTS = [
  { id: '1', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80', likes: 312 },
  { id: '2', img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&q=80', likes: 284 },
  { id: '3', img: 'https://images.unsplash.com/photo-1527719327859-c6ce80353573?w=400&q=80', likes: 519 },
  { id: '4', img: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&q=80', likes: 401 },
  { id: '5', img: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&q=80', likes: 267 },
  { id: '6', img: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&q=80', likes: 388 },
];

export default function InstagramFeed() {
  return (
    <section className="py-16 sm:py-24 border-t border-[rgba(201,168,76,0.1)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-12 mb-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="section-eyebrow mb-3">Follow the Journey</p>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[32px] sm:text-[42px] text-white leading-none">@aven.official</h2>
          </div>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 text-[8px] tracking-[0.25em] uppercase text-[#C9A84C] opacity-70 hover:opacity-100 transition-opacity">
            <Instagram size={14} /> Follow
          </a>
        </div>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-0.5 sm:gap-1">
        {POSTS.map((post, i) => (
          <motion.a key={post.id} href="https://instagram.com" target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className="relative aspect-square overflow-hidden group block bg-[#111] rounded-xl sm:rounded-2xl">
            <img src={post.img} alt="AVEN" className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-700" />
            <div className="absolute inset-0 bg-[#080808]/0 group-hover:bg-[#080808]/55 transition-all duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity text-center">
                <Instagram size={18} className="text-white mx-auto mb-1" />
                <p className="text-[9px] tracking-widest text-white/80">♥ {post.likes}</p>
              </div>
            </div>
            <div className="absolute inset-0 border border-[rgba(201,168,76,0)] group-hover:border-[rgba(201,168,76,0.3)] transition-all duration-500 pointer-events-none" />
          </motion.a>
        ))}
      </div>
    </section>
  );
}
