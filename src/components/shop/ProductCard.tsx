'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Plus } from 'lucide-react';
import { useStore } from '@/lib/store';
import { formatPrice } from '@/data/products';
import type { Product } from '@/data/products';

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [hovered, setHovered] = useState(false);
  const [showSizes, setShowSizes] = useState(false);
  const { toggleWishlist, isWishlisted, addToCart } = useStore();
  const wishlisted = isWishlisted(product.id);

  const getStock = (size: string) => product.stock.find((s) => s.size === size)?.stock ?? 0;

  const handleSizeSelect = (e: React.MouseEvent, size: string) => {
    e.preventDefault(); e.stopPropagation();
    if (getStock(size) === 0) return;
    addToCart({
      id: `${product.id}-${size}-${product.colors[0]}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      size,
      color: product.colors[0],
      colorName: product.colorNames[0],
      image: product.images[0],
      quantity: 1,
    });
    setShowSizes(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.25,0.46,0.45,0.94] }}
    >
      <Link href={`/product/${product.slug}`} className="block group">
        <div
          className="product-card-img aspect-[3/4] relative rounded-xl overflow-hidden"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => { setHovered(false); setShowSizes(false); }}
        >
          {product.images[0] && (
            <img src={product.images[0]} alt={product.name}
              className="w-full h-full object-cover absolute inset-0 transition-opacity duration-700"
              style={{ opacity: hovered && product.images[1] ? 0 : 1 }} />
          )}
          {product.images[1] && (
            <img src={product.images[1]} alt={product.name}
              className="w-full h-full object-cover absolute inset-0 transition-opacity duration-700"
              style={{ opacity: hovered ? 1 : 0 }} />
          )}

          {/* Gold border on hover */}
          <div className="absolute inset-0 border border-[rgba(201,168,76,0)] group-hover:border-[rgba(201,168,76,0.2)] transition-all duration-500 pointer-events-none" />

          {/* Tags */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
            {product.tags.includes('new') && <span className="bg-[#C9A84C] text-black text-[7px] tracking-[0.25em] uppercase px-2 py-0.5 font-medium">New</span>}
            {product.tags.includes('limited') && <span className="bg-[#1a1a1a] border border-[rgba(201,168,76,0.3)] text-[#C9A84C] text-[7px] tracking-[0.2em] uppercase px-2 py-0.5">Limited</span>}
            {product.tags.includes('sale') && <span className="bg-white/5 border border-white/10 text-white/40 text-[7px] tracking-[0.2em] uppercase px-2 py-0.5">Sale</span>}
          </div>

          {/* Wishlist */}
          <button
            onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
            className={`absolute top-2.5 right-2.5 w-8 h-8 bg-[#080808]/70 border border-[rgba(201,168,76,0.15)] flex items-center justify-center transition-all duration-300 z-10 ${hovered ? 'opacity-100' : 'opacity-0'}`}
          >
            <Heart size={13} className={wishlisted ? 'fill-[#C9A84C] text-[#C9A84C]' : 'text-white/50 hover:text-[#C9A84C] transition-colors'} />
          </button>

          {/* Quick add */}
          <div className={`absolute bottom-0 left-0 right-0 transition-all duration-300 z-10 ${hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
            {showSizes ? (
              <div className="bg-[#080808]/95 backdrop-blur-sm p-3">
                <p className="text-[7px] tracking-[0.35em] uppercase text-[#C9A84C]/60 mb-2 text-center">Select Size</p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {product.sizes.map((size) => {
                    const outOfStock = getStock(size) === 0;
                    return (
                      <button key={size} onClick={(e) => handleSizeSelect(e, size)} disabled={outOfStock}
                        className={`text-[8px] tracking-[0.1em] border px-2 py-1 transition-all ${
                          outOfStock ? 'border-white/5 text-white/15 line-through cursor-not-allowed' : 'text-white border-[rgba(201,168,76,0.2)] hover:border-[#C9A84C] hover:bg-[#C9A84C] hover:text-black'
                        }`}>
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <button onClick={(e) => { e.preventDefault(); setShowSizes(true); }}
                className="w-full bg-[#080808]/90 backdrop-blur-sm text-[#C9A84C] text-[8px] tracking-[0.3em] uppercase py-3 flex items-center justify-center gap-2 hover:bg-[#C9A84C] hover:text-black transition-all duration-300 border-t border-[rgba(201,168,76,0.15)]">
                <Plus size={11} /> Quick Add
              </button>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="mt-3">
          <div className="flex items-start justify-between gap-2">
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}
              className="text-white text-[17px] sm:text-[18px] leading-tight group-hover:text-[#C9A84C] transition-colors duration-300 truncate">
              {product.name}
            </h3>
            <div className="flex gap-1.5 mt-1 flex-shrink-0">
              {product.colors.slice(0, 3).map((color, i) => (
                <div key={i} className="w-2.5 h-2.5 rounded-full border border-[rgba(201,168,76,0.2)]" style={{ background: color }} />
              ))}
            </div>
          </div>
          {product.description && (
            <p className="text-[10px] text-white/25 mt-1 leading-relaxed line-clamp-1">
              {product.description.split('.')[0]}.
            </p>
          )}
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-[11px] text-white/50">{formatPrice(product.price)}</span>
            {product.originalPrice && <span className="text-[10px] text-white/20 line-through">{formatPrice(product.originalPrice)}</span>}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
