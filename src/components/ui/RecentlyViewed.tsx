'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { formatPrice } from '@/data/products';
import { useAdminStore } from '@/lib/adminStore';

export default function RecentlyViewed({ currentId }: { currentId?: string }) {
  const { recentlyViewed } = useStore();
  const { products } = useAdminStore();
  const items = recentlyViewed
    .filter((id) => id !== currentId)
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 4) as typeof products;

  if (items.length === 0) return null;

  return (
    <section className="border-t border-[rgba(201,168,76,0.08)] py-14 px-4 sm:px-8 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <p className="section-eyebrow mb-3">Recently Viewed</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8">
          {items.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Link href={`/product/${p.slug}`} className="block group">
                <div className="aspect-[3/4] bg-[#111] overflow-hidden relative rounded-xl">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700" />
                  <div className="absolute inset-0 border border-[rgba(201,168,76,0)] group-hover:border-[rgba(201,168,76,0.2)] transition-all duration-500 pointer-events-none" />
                </div>
                <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-[17px] font-light mt-2 group-hover:text-[#C9A84C] transition-colors truncate">{p.name}</p>
                <p className="text-[11px] text-white/30 mt-0.5">{formatPrice(p.price)}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
