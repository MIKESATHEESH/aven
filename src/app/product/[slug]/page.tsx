'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Heart, ArrowLeft, ChevronDown, Plus, Minus, Star, Play } from 'lucide-react';
import { useStore } from '@/lib/store';
import { formatPrice, getStockForSize, isLowStock, isOutOfStock } from '@/data/products';
import { ProductDetailSkeleton } from '@/components/ui/Skeleton';
import { useAdminStore } from '@/lib/adminStore';
import ProductCard from '@/components/shop/ProductCard';
import Footer from '@/components/layout/Footer';
import SizeGuide from '@/components/ui/SizeGuide';
import SizeQuiz from '@/components/ui/SizeQuiz';
import OutOfStockWaitlist from '@/components/ui/OutOfStockWaitlist';
import ReviewSection from '@/components/ui/ReviewSection';
import RecentlyViewed from '@/components/ui/RecentlyViewed';
import { notFound } from 'next/navigation';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const { products, dbLoaded } = useAdminStore();
  const product = products.find((p) => p.slug === params.slug);

  if (!dbLoaded) {
    return (
      <div className="min-h-screen pt-16 md:pt-20">
        <div className="px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto py-8">
          <div className="h-6 w-24 bg-[#111] mb-8" />
          <ProductDetailSkeleton />
        </div>
      </div>
    );
  }

  if (!product) notFound();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedMediaType, setSelectedMediaType] = useState<'image' | 'video'>('image');
  const [selectedVideoIdx, setSelectedVideoIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [sizeQuizOpen, setSizeQuizOpen] = useState(false);

  const { addToCart, toggleWishlist, isWishlisted, addRecentlyViewed } = useStore();
  const wishlisted = isWishlisted(product.id);
  const related = product ? products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3) : [];

  useEffect(() => { addRecentlyViewed(product.id); }, [product.id]);

  const currentStock = selectedSize ? getStockForSize(product, selectedSize) : -1;
  const sizeOutOfStock = (size: string) => isOutOfStock(getStockForSize(product, size));
  const sizeLowStock = (size: string) => isLowStock(getStockForSize(product, size));

  const handleAdd = () => {
    if (!selectedSize) { setSizeError(true); return; }
    if (currentStock === 0) return;
    addToCart({ id: `${product.id}-${selectedSize}-${product.colors[selectedColor]}`, productId: product.id, name: product.name, price: product.price, size: selectedSize, color: product.colors[selectedColor], colorName: product.colorNames[selectedColor], image: product.images[0], quantity });
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      <SizeGuide open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
      <SizeQuiz open={sizeQuizOpen} onClose={() => setSizeQuizOpen(false)} onSelect={(size) => { setSelectedSize(size); setSizeError(false); }} />

      <div className="px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto py-4 sm:py-6">
        <Link href="/shop" className="inline-flex items-center gap-2 text-[8px] tracking-[0.25em] uppercase text-white/20 hover:text-[#C9A84C] transition-colors">
          <ArrowLeft size={11} /> Shop
        </Link>
      </div>

      <div className="px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto pb-16 sm:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 lg:gap-24">
          {/* Gallery */}
          <div className="flex gap-3">
            {(product.images.length > 1 || (product.videos && product.videos.length > 0)) && (
              <div className="hidden md:flex flex-col gap-2 w-14 flex-shrink-0">
                {product.images.map((img, i) => (
                  <button key={`img-${i}`} onClick={() => { setSelectedImage(i); setSelectedMediaType('image'); }}
                    className={`aspect-square overflow-hidden border transition-all rounded-lg ${selectedMediaType === 'image' && selectedImage === i ? 'border-[#C9A84C]' : 'border-[rgba(201,168,76,0.1)] opacity-40 hover:opacity-70'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
                {(product.videos || []).map((vid, i) => (
                  <button key={`vid-${i}`} onClick={() => { setSelectedVideoIdx(i); setSelectedMediaType('video'); }}
                    className={`aspect-square overflow-hidden border relative flex items-center justify-center bg-[#111] transition-all rounded-lg ${selectedMediaType === 'video' && selectedVideoIdx === i ? 'border-[#C9A84C]' : 'border-[rgba(201,168,76,0.1)] opacity-40 hover:opacity-70'}`}>
                    <video src={vid} className="w-full h-full object-cover absolute inset-0" muted />
                    <div className="relative z-10 w-5 h-5 bg-[#C9A84C] rounded-full flex items-center justify-center">
                      <Play size={8} className="text-black ml-0.5" fill="black" />
                    </div>
                  </button>
                ))}
              </div>
            )}
            <div className="flex-1">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#111] rounded-2xl">
                <div className="absolute top-2 left-2 w-6 h-6 border-t border-l border-[rgba(201,168,76,0.3)] z-10 pointer-events-none" />
                <div className="absolute top-2 right-2 w-6 h-6 border-t border-r border-[rgba(201,168,76,0.3)] z-10 pointer-events-none" />
                <div className="absolute bottom-2 left-2 w-6 h-6 border-b border-l border-[rgba(201,168,76,0.3)] z-10 pointer-events-none" />
                <div className="absolute bottom-2 right-2 w-6 h-6 border-b border-r border-[rgba(201,168,76,0.3)] z-10 pointer-events-none" />
                <AnimatePresence mode="wait">
                  {selectedMediaType === 'image' ? (
                    <motion.img key={`img-${selectedImage}`} src={product.images[selectedImage]} alt={product.name}
                      className="w-full h-full object-cover product-zoom-img"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
                  ) : (
                    <motion.video key={`vid-${selectedVideoIdx}`}
                      src={product.videos?.[selectedVideoIdx]}
                      className="w-full h-full object-cover"
                      controls autoPlay muted playsInline loop
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
                  )}
                </AnimatePresence>
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-20">
                  {product.tags.includes('new') && <span className="bg-[#C9A84C] text-black text-[7px] tracking-[0.25em] uppercase px-2 py-0.5 font-medium">New</span>}
                  {product.tags.includes('limited') && <span className="bg-[#1a1a1a] border border-[rgba(201,168,76,0.3)] text-[#C9A84C] text-[7px] uppercase px-2 py-0.5">Limited</span>}
                  {product.tags.includes('sale') && <span className="bg-white/5 border border-white/10 text-white/50 text-[7px] uppercase px-2 py-0.5">Sale</span>}
                </div>
                <button onClick={() => toggleWishlist(product.id)}
                  className="absolute top-3 right-3 w-9 h-9 bg-[#080808]/80 border border-[rgba(201,168,76,0.15)] flex items-center justify-center hover:border-[#C9A84C] transition-colors z-20">
                  <Heart size={14} className={wishlisted ? 'fill-[#C9A84C] text-[#C9A84C]' : 'text-white/40'} />
                </button>
              </div>
              {(product.images.length > 1 || (product.videos && product.videos.length > 0)) && (
                <div className="flex gap-2 mt-2 md:hidden overflow-x-auto pb-1">
                  {product.images.map((img, i) => (
                    <button key={`img-${i}`} onClick={() => { setSelectedImage(i); setSelectedMediaType('image'); }}
                      className={`w-12 aspect-square flex-shrink-0 overflow-hidden border transition-all rounded-md ${selectedMediaType === 'image' && selectedImage === i ? 'border-[#C9A84C]' : 'border-[rgba(201,168,76,0.1)] opacity-40'}`}>
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                  {(product.videos || []).map((vid, i) => (
                    <button key={`vid-${i}`} onClick={() => { setSelectedVideoIdx(i); setSelectedMediaType('video'); }}
                      className={`w-12 aspect-square flex-shrink-0 overflow-hidden border relative flex items-center justify-center bg-[#111] transition-all ${selectedMediaType === 'video' && selectedVideoIdx === i ? 'border-[#C9A84C]' : 'border-[rgba(201,168,76,0.1)] opacity-40'}`}>
                      <video src={vid} className="w-full h-full object-cover absolute inset-0" muted />
                      <div className="relative z-10 w-5 h-5 bg-[#C9A84C] rounded-full flex items-center justify-center">
                        <Play size={8} className="text-black ml-0.5" fill="black" />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="md:pt-2">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <p className="section-eyebrow mb-2 capitalize">{product.category}</p>
              <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[36px] sm:text-[44px] md:text-[50px] text-white mb-2 leading-tight">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} size={11} className={s <= Math.round(product.rating) ? 'fill-[#C9A84C] text-[#C9A84C]' : 'text-white/15'} />
                  ))}
                </div>
                <span className="text-[10px] text-[#C9A84C] opacity-60">{product.rating}</span>
                <span className="text-[9px] text-white/20">({product.reviewCount} reviews)</span>
              </div>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-xl text-white">{formatPrice(product.price)}</span>
                {product.originalPrice && <span className="text-white/20 line-through text-sm">{formatPrice(product.originalPrice)}</span>}
              </div>
              <div className="divider mb-6" />

              {/* Colour */}
              <div className="mb-6">
                <div className="flex justify-between mb-3">
                  <span className="text-[8px] tracking-[0.3em] uppercase text-white/30">Colour</span>
                  <span className="text-[10px] text-[#C9A84C] opacity-70">{product.colorNames[selectedColor]}</span>
                </div>
                <div className="flex gap-3">
                  {product.colors.map((color, i) => (
                    <button key={i} onClick={() => setSelectedColor(i)}
                      className={`w-7 h-7 rounded-full border-2 transition-all ${selectedColor === i ? 'border-[#C9A84C] scale-110' : 'border-white/10 hover:border-[rgba(201,168,76,0.4)]'}`}
                      style={{ background: color }} />
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="mb-6">
                <div className="flex justify-between mb-3">
                  <span className={`text-[8px] tracking-[0.3em] uppercase ${sizeError ? 'text-red-400/80' : 'text-white/30'}`}>
                    {sizeError ? 'Please select a size' : 'Size'}
                  </span>
                  <button onClick={() => setSizeGuideOpen(true)} className="text-[8px] tracking-[0.2em] uppercase text-[#C9A84C] opacity-50 hover:opacity-100 transition-opacity underline underline-offset-2">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const oos = sizeOutOfStock(size);
                    const low = sizeLowStock(size);
                    return (
                      <button key={size} onClick={() => { if (!oos) { setSelectedSize(size); setSizeError(false); } }}
                        disabled={oos}
                        className={`text-[9px] tracking-[0.1em] uppercase w-11 h-11 border transition-all relative ${
                          selectedSize === size ? 'bg-[#C9A84C] text-black border-[#C9A84C]' :
                          oos ? 'border-white/5 text-white/15 cursor-not-allowed line-through' :
                          sizeError ? 'border-red-500/30 text-white/30 hover:border-[rgba(201,168,76,0.3)]' :
                          'border-[rgba(201,168,76,0.15)] text-white/40 hover:border-[rgba(201,168,76,0.4)] hover:text-white'
                        }`}>
                        {size}
                        {low && !oos && <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-amber-400" />}
                      </button>
                    );
                  })}
                </div>
                {/* Stock messages */}
                {selectedSize && currentStock === 0 && <p className="text-[9px] text-red-400/60 mt-2">Out of stock in this size</p>}
                {selectedSize && isLowStock(currentStock) && <p className="text-[9px] text-amber-400/60 mt-2">Only {currentStock} left</p>}
                {selectedSize && currentStock > 3 && <p className="text-[9px] text-[#C9A84C] opacity-40 mt-2">In stock</p>}
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-[8px] tracking-[0.3em] uppercase text-white/30">Qty</span>
                <div className="flex items-center border border-[rgba(201,168,76,0.15)]">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 flex items-center justify-center text-white/30 hover:text-[#C9A84C] transition-colors"><Minus size={11} /></button>
                  <span className="text-[12px] text-white w-7 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(currentStock > 0 ? currentStock : 10, quantity + 1))} className="w-10 h-10 flex items-center justify-center text-white/30 hover:text-[#C9A84C] transition-colors"><Plus size={11} /></button>
                </div>
              </div>

              {/* CTAs */}
              <button onClick={handleAdd}
                disabled={currentStock === 0 && selectedSize !== ''}
                className={`w-full py-4 text-[9px] tracking-[0.3em] uppercase font-medium transition-all duration-300 ${
                  added ? 'bg-[rgba(201,168,76,0.1)] text-[#C9A84C] border border-[rgba(201,168,76,0.3)]' :
                  currentStock === 0 && selectedSize ? 'bg-white/5 text-white/20 border border-white/10 cursor-not-allowed' :
                  'btn-primary'
                }`}>
                {added ? '✓ Added to Cart' : currentStock === 0 && selectedSize ? 'Out of Stock' : 'Add to Cart'}
              </button>
              {currentStock === 0 && selectedSize && (
                <div className="mt-2">
                  <OutOfStockWaitlist productName={product.name} size={selectedSize} />
                </div>
              )}
              <button onClick={() => toggleWishlist(product.id)} className="btn-outline w-full mt-2 text-[9px]">
                <Heart size={12} className={wishlisted ? 'fill-[#C9A84C] text-[#C9A84C]' : ''} />
                {wishlisted ? 'Wishlisted' : 'Add to Wishlist'}
              </button>

              <div className="divider mt-8 mb-7" />
              <p className="text-[13px] leading-relaxed text-white/35 mb-6">{product.description}</p>

              {[
                { title: 'Product Details', content: <ul className="space-y-2">{product.details.map((d, i) => <li key={i} className="text-[11px] text-white/30 flex gap-2"><span className="text-[#C9A84C] opacity-30 flex-shrink-0">—</span>{d}</li>)}</ul> },
                { title: 'Fabric & Care', content: (
                  <div className="space-y-3">
                    {[['Fabric', product.fabric],['Fit', product.fit],['Care', product.care],['Origin', product.origin]].map(([k,v]) => (
                      <div key={k}><p className="text-[8px] tracking-[0.3em] uppercase text-[#C9A84C] opacity-50 mb-1">{k}</p><p className="text-[11px] text-white/35">{v}</p></div>
                    ))}
                  </div>
                )},
                { title: 'Shipping & Returns', content: (
                  <div className="space-y-1.5 text-[11px] text-white/30">
                    {['Free shipping above ₹5,000','Standard: 4–7 business days','Express: 2–3 business days','Free returns within 30 days','Items must be unworn and unwashed'].map((t, i) => <p key={i}>— {t}</p>)}
                  </div>
                )},
              ].map((s) => <AccordionItem key={s.title} title={s.title} content={s.content} />)}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <ReviewSection productId={product.id} rating={product.rating} reviewCount={product.reviewCount} />

      {/* Related */}
      {related.length > 0 && (
        <div className="border-t border-[rgba(201,168,76,0.1)] py-16 sm:py-20 px-4 sm:px-8 md:px-12">
          <div className="max-w-[1400px] mx-auto">
            <p className="section-eyebrow mb-3">You May Also Like</p>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[32px] sm:text-[40px] text-white mb-10">Related Items</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        </div>
      )}

      {/* Recently viewed */}
      <RecentlyViewed currentId={product.id} />

      <Footer />
    </div>
  );
}

function AccordionItem({ title, content }: { title: string; content: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-[rgba(201,168,76,0.08)]">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-4">
        <span className="text-[9px] tracking-[0.25em] uppercase text-white/40 hover:text-[#C9A84C] transition-colors">{title}</span>
        <ChevronDown size={13} className={`text-[#C9A84C] opacity-40 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <div className="pb-5">{content}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
