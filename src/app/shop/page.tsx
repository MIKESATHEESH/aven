'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/shop/ProductCard';
import { categories } from '@/data/products';
import { useAdminStore } from '@/lib/adminStore';
import { ProductGridSkeleton } from '@/components/ui/Skeleton';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price ↑' },
  { value: 'price-desc', label: 'Price ↓' },
];
const sizes = ['XS','S','M','L','XL','XXL'];

function ShopContent() {
  const searchParams = useSearchParams();
  const { products, dbLoaded } = useAdminStore();
  const [activeCategory, setActiveCategory] = useState(searchParams.get('cat') || 'all');
  const [sort, setSort] = useState('featured');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  const toggleSize = (s: string) =>
    setSelectedSizes((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  let filtered = products.filter((p) => activeCategory === 'all' || p.category === activeCategory);
  if (selectedSizes.length > 0) filtered = filtered.filter((p) => selectedSizes.some((s) => p.sizes.includes(s)));
  if (sort === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === 'newest') filtered = [...filtered].reverse();

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      <div className="px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto pt-10 sm:pt-14 pb-8 sm:pb-10">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="section-eyebrow mb-3">AVEN Store</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[42px] sm:text-[60px] md:text-[72px] text-white leading-none">Shop All</h1>
        </motion.div>
      </div>

      <div className="border-y border-[rgba(201,168,76,0.1)] sticky top-16 md:top-20 z-40 bg-[#080808]/96 backdrop-blur-md">
        <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.2),transparent)' }} />
        <div className="px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto">
          <div className="flex items-center justify-between py-3 gap-4 overflow-x-auto">
            <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0">
              {categories.map((cat) => (
                <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                  className={`text-[8px] tracking-[0.25em] uppercase whitespace-nowrap pb-0.5 border-b transition-all ${
                    activeCategory === cat.id ? 'text-[#C9A84C] border-[#C9A84C]' : 'text-white/30 border-transparent hover:text-white/60'
                  }`}>
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4 flex-shrink-0">
              <select value={sort} onChange={(e) => setSort(e.target.value)}
                className="bg-transparent text-white/30 text-[8px] tracking-[0.2em] uppercase outline-none border-none">
                {sortOptions.map((o) => <option key={o.value} value={o.value} style={{ background: '#1a1a1a' }}>{o.label}</option>)}
              </select>
              <button onClick={() => setFilterOpen(!filterOpen)}
                className="flex items-center gap-1.5 text-[8px] tracking-[0.2em] uppercase text-white/30 hover:text-[#C9A84C] transition-colors">
                <SlidersHorizontal size={12} />
                Filter
                {selectedSizes.length > 0 && <span className="bg-[#C9A84C] text-black text-[7px] rounded-full w-3.5 h-3.5 flex items-center justify-center font-medium">{selectedSizes.length}</span>}
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {filterOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }} className="border-b border-[rgba(201,168,76,0.08)] overflow-hidden bg-[#0d0d0d]">
            <div className="px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto py-6">
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <p className="text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-60 mb-3">Size</p>
                  <div className="flex flex-wrap gap-2">
                    {sizes.map((size) => (
                      <button key={size} onClick={() => toggleSize(size)}
                        className={`text-[8px] tracking-[0.1em] uppercase w-9 h-9 border transition-all ${
                          selectedSizes.includes(size) ? 'bg-[#C9A84C] text-black border-[#C9A84C]' : 'border-[rgba(201,168,76,0.15)] text-white/40 hover:border-[rgba(201,168,76,0.4)] hover:text-white'
                        }`}>
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                {selectedSizes.length > 0 && (
                  <button onClick={() => setSelectedSizes([])} className="flex items-center gap-1.5 text-[8px] tracking-[0.2em] uppercase text-white/20 hover:text-white transition-colors mt-5">
                    <X size={11} /> Clear
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto py-10 sm:py-14">
        <p className="text-[8px] tracking-[0.3em] uppercase text-white/15 mb-8 sm:mb-10">
          {filtered.length} {filtered.length === 1 ? 'Product' : 'Products'}
        </p>
        {!dbLoaded ? (
          <ProductGridSkeleton count={8} />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div key={activeCategory + sort + selectedSizes.join()}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </motion.div>
          </AnimatePresence>
        )}
        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-white/20 text-[10px] tracking-[0.3em] uppercase">No products found</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default function ShopPage() {
  return <Suspense><ShopContent /></Suspense>;
}
