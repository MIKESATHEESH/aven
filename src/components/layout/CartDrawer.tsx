'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { formatPrice } from '@/data/products';

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, removeFromCart, updateQuantity, cartTotal } = useStore();

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div className="cart-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} />
          <motion.div className="cart-drawer flex flex-col"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.25,0.46,0.45,0.94] }}>

            {/* Gold top accent */}
            <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.4),transparent)' }} />

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(201,168,76,0.08)]">
              <div>
                <p className="section-eyebrow mb-1">Your Cart</p>
                <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-2xl font-light">
                  {cart.length} {cart.length === 1 ? 'Item' : 'Items'}
                </p>
              </div>
              <button onClick={() => setCartOpen(false)} className="text-white/30 hover:text-white transition-colors p-1"><X size={19} /></button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4">
                  <ShoppingBag size={28} className="text-white/10" />
                  <p className="text-[10px] tracking-[0.3em] uppercase text-white/20">Your cart is empty</p>
                  <button onClick={() => setCartOpen(false)} className="btn-outline mt-2">Continue Shopping</button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map((item) => (
                    <motion.div key={item.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 20 }} className="flex gap-4">
                      <div className="w-20 h-24 bg-[#111] flex-shrink-0 overflow-hidden border border-[rgba(201,168,76,0.06)] rounded-lg">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-lg font-light leading-tight">{item.name}</p>
                            <p className="text-[9px] tracking-[0.2em] uppercase text-[#C9A84C]/50 mt-1">{item.colorName} · {item.size}</p>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} className="text-white/15 hover:text-white/50 transition-colors flex-shrink-0"><X size={13} /></button>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-[rgba(201,168,76,0.15)]">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-white/30 hover:text-[#C9A84C] transition-colors"><Minus size={11} /></button>
                            <span className="text-[11px] text-white/50 w-5 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-white/30 hover:text-[#C9A84C] transition-colors"><Plus size={11} /></button>
                          </div>
                          <p className="text-[12px] text-white">{formatPrice(item.price * item.quantity)}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-6 py-5 border-t border-[rgba(201,168,76,0.08)]">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[9px] tracking-[0.2em] uppercase text-white/30">Subtotal</span>
                  <span className="text-sm text-white">{formatPrice(cartTotal())}</span>
                </div>
                <p className="text-[8px] tracking-[0.15em] uppercase text-white/15 mb-5">Shipping calculated at checkout</p>
                <Link href="/cart" onClick={() => setCartOpen(false)} className="btn-primary w-full text-[9px]">
                  Checkout — {formatPrice(cartTotal())}
                </Link>
                <button onClick={() => setCartOpen(false)} className="btn-outline w-full mt-2 text-[9px]">Continue Shopping</button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
