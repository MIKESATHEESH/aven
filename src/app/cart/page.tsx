'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Plus, Minus, X, ShoppingBag, ChevronRight, Tag, RefreshCw } from 'lucide-react';
import { useStore } from '@/lib/store';
import { formatPrice } from '@/data/products';
import Footer from '@/components/layout/Footer';
import { useAuth } from '@/lib/auth';

type Step = 'cart' | 'shipping' | 'payment' | 'confirmed';

declare global {
  interface Window { Razorpay: any; }
}

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart, appliedDiscount, discountError, applyDiscount, removeDiscount, finalTotal } = useStore();
  const { addOrder, user } = useAuth();
  const [step, setStep] = useState<Step>('cart');
  const [discountInput, setDiscountInput] = useState('');
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [confirmedOrderId, setConfirmedOrderId] = useState('');
  const [shipping, setShipping] = useState({
    name: user?.name || '', email: user?.email || '',
    phone: '', address: '', city: '', state: '', pin: '',
  });

  const subtotal = cartTotal();
  const discount = subtotal - finalTotal();
  const shippingCost = finalTotal() >= 5000 ? 0 : 199;
  const total = finalTotal() + shippingCost;

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  const handleRazorpayPayment = async () => {
    if (!shipping.name || !shipping.email || !shipping.phone || !shipping.address || !shipping.city) {
      setPaymentError('Please fill in all shipping details first.');
      setStep('shipping');
      return;
    }

    setPaymentLoading(true);
    setPaymentError('');

    try {
      // Create Razorpay order
      const orderRes = await fetch('/api/razorpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total, receipt: `aven_${Date.now()}` }),
      });

      const razorpayOrder = await orderRes.json();

      if (!orderRes.ok || razorpayOrder.error) {
        // If Razorpay not configured, fall back to demo mode
        if (razorpayOrder.error === 'Razorpay keys not configured') {
          await handleDemoPayment();
          return;
        }
        throw new Error(razorpayOrder.error || 'Failed to create payment order');
      }

      const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

      if (!keyId || keyId === 'YOUR_RAZORPAY_KEY_ID') {
        // Razorpay not configured — use demo mode
        await handleDemoPayment();
        return;
      }

      const options = {
        key: keyId,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: 'AVEN',
        description: `Order for ${cart.length} item${cart.length > 1 ? 's' : ''}`,
        image: '/logo.png',
        order_id: razorpayOrder.id,
        handler: async (response: any) => {
          // Verify payment
          const verifyRes = await fetch('/api/razorpay', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response),
          });
          const { verified } = await verifyRes.json();

          if (verified) {
            await completeOrder(response.razorpay_payment_id);
          } else {
            setPaymentError('Payment verification failed. Please contact support.');
            setPaymentLoading(false);
          }
        },
        prefill: {
          name: shipping.name,
          email: shipping.email,
          contact: shipping.phone,
        },
        theme: { color: '#C9A84C' },
        modal: {
          ondismiss: () => setPaymentLoading(false),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err: any) {
      setPaymentError(err.message || 'Payment failed. Please try again.');
      setPaymentLoading(false);
    }
  };

  const handleDemoPayment = async () => {
    // Demo mode when Razorpay not configured
    await completeOrder(`demo_${Date.now()}`);
  };

  const completeOrder = async (paymentId: string) => {
    const orderId = `AVN-${Math.floor(10000 + Math.random() * 90000)}`;

    // Save order to Supabase
    await addOrder({
      items: cart.map((c) => ({
        name: c.name, size: c.size, colorName: c.colorName,
        quantity: c.quantity, price: c.price, image: c.image,
      })),
      total,
      address: `${shipping.address}, ${shipping.city}${shipping.state ? ', ' + shipping.state : ''} — ${shipping.pin}`,
    });

    // Send confirmation email
    try {
      await fetch('/api/send-order-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerEmail: shipping.email,
          customerName: shipping.name,
          orderId,
          items: cart.map((c) => ({ name: c.name, size: c.size, colorName: c.colorName, quantity: c.quantity, price: c.price })),
          total,
          address: `${shipping.address}, ${shipping.city}`,
          paymentId,
        }),
      });
    } catch (e) {
      console.error('Email send failed:', e);
    }

    setConfirmedOrderId(orderId);
    clearCart();
    setPaymentLoading(false);
    setStep('confirmed');
  };

  const stepLabels: Step[] = ['cart', 'shipping', 'payment'];

  if (step === 'confirmed') {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center px-5">
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="text-center max-w-md w-full">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}
            className="w-14 h-14 border border-[rgba(201,168,76,0.4)] flex items-center justify-center mx-auto mb-7 rotate-45">
            <span className="text-[#C9A84C] text-lg -rotate-45">✓</span>
          </motion.div>
          <p className="section-eyebrow mb-4">Order Confirmed</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[38px] sm:text-[48px] text-white mb-3 leading-tight">
            Thank you,<br />{shipping.name.split(' ')[0]}.
          </h1>
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#C9A84C] opacity-70 mb-4">{confirmedOrderId}</p>
          <p className="text-[13px] text-white/30 leading-relaxed mb-3">
            A confirmation email has been sent to<br /><span className="text-white/50">{shipping.email}</span>
          </p>
          <p className="text-[11px] text-white/20 mb-10">Your AVEN pieces will arrive in 4–7 business days.</p>
          <Link href="/shop" className="btn-primary">Continue Shopping</Link>
          {user && (
            <div className="mt-4">
              <Link href="/account" className="btn-outline w-full text-[9px]">View My Orders</Link>
            </div>
          )}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      <div className="px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto py-10 sm:py-14">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14 gap-4">
          <div>
            <p className="section-eyebrow mb-3">{step === 'cart' ? 'Your Cart' : step === 'shipping' ? 'Shipping' : 'Payment'}</p>
            <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[38px] sm:text-[52px] text-white leading-none">
              {step === 'cart' ? 'Review Order' : step === 'shipping' ? 'Where to Send' : 'Complete Order'}
            </h1>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            {stepLabels.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`flex items-center gap-2 text-[8px] tracking-[0.2em] uppercase ${step === s ? 'text-[#C9A84C]' : 'text-white/15'}`}>
                  <div className={`w-5 h-5 flex items-center justify-center text-[7px] border ${step === s ? 'border-[#C9A84C] text-[#C9A84C]' : 'border-white/10'}`}>{i + 1}</div>
                  {s}
                </div>
                {i < 2 && <ChevronRight size={11} className="text-white/10" />}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* CART STEP */}
              {step === 'cart' && (
                <motion.div key="cart" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} transition={{ duration: 0.35 }}>
                  {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 gap-5 border border-[rgba(201,168,76,0.08)]">
                      <ShoppingBag size={32} className="text-white/8" />
                      <p className="text-[10px] tracking-[0.3em] uppercase text-white/15">Your cart is empty</p>
                      <Link href="/shop" className="btn-outline mt-2">Browse Collection</Link>
                    </div>
                  ) : (
                    <div className="divide-y divide-[rgba(201,168,76,0.06)]">
                      {cart.map((item) => (
                        <motion.div key={item.id} layout className="flex gap-4 sm:gap-5 py-6 sm:py-7">
                          <div className="bg-[#111] flex-shrink-0 overflow-hidden border border-[rgba(201,168,76,0.06)] rounded-lg" style={{ width: 72, height: 88 }}>
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between gap-2">
                              <div>
                                <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-[18px] sm:text-xl font-light leading-tight">{item.name}</p>
                                <p className="text-[9px] tracking-[0.2em] uppercase text-[#C9A84C] opacity-40 mt-1">{item.colorName} · {item.size}</p>
                              </div>
                              <button onClick={() => removeFromCart(item.id)} className="text-white/10 hover:text-white/40 transition-colors flex-shrink-0"><X size={13} /></button>
                            </div>
                            <div className="flex items-center justify-between mt-4">
                              <div className="flex items-center border border-[rgba(201,168,76,0.12)]">
                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-white/25 hover:text-[#C9A84C] transition-colors"><Minus size={10} /></button>
                                <span className="text-[11px] text-white/40 w-5 text-center">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-white/25 hover:text-[#C9A84C] transition-colors"><Plus size={10} /></button>
                              </div>
                              <span className="text-[12px] text-white">{formatPrice(item.price * item.quantity)}</span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {/* Discount code */}
                  {cart.length > 0 && (
                    <div className="mt-8 pt-7 border-t border-[rgba(201,168,76,0.06)]">
                      <p className="text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3 flex items-center gap-2"><Tag size={10} />Discount Code</p>
                      {appliedDiscount ? (
                        <div className="flex items-center justify-between border border-[rgba(201,168,76,0.25)] bg-[rgba(201,168,76,0.04)] px-4 py-3">
                          <div>
                            <p className="text-[10px] tracking-[0.2em] uppercase text-[#C9A84C]">{appliedDiscount.code}</p>
                            <p className="text-[9px] text-white/30 mt-0.5">
                              {appliedDiscount.type === 'percent' ? `${appliedDiscount.value}% off` : `₹${appliedDiscount.value} off`} applied
                            </p>
                          </div>
                          <button onClick={removeDiscount} className="text-white/20 hover:text-white/50 transition-colors"><X size={13} /></button>
                        </div>
                      ) : (
                        <div className="flex gap-0">
                          <input value={discountInput} onChange={(e) => setDiscountInput(e.target.value.toUpperCase())}
                            placeholder="Enter code (e.g. AVEN10)"
                            className="flex-1 bg-[#141414] border border-[rgba(201,168,76,0.12)] border-r-0 text-white text-[10px] px-4 py-3 outline-none placeholder:text-white/15 tracking-widest min-w-0 uppercase"
                            onKeyDown={(e) => { if (e.key === 'Enter') applyDiscount(discountInput); }} />
                          <button onClick={() => applyDiscount(discountInput)} className="btn-outline px-5 text-[8px] tracking-[0.2em]" style={{ borderRadius: 0 }}>Apply</button>
                        </div>
                      )}
                      {discountError && <p className="text-red-400/60 text-[9px] mt-2">{discountError}</p>}
                      <p className="text-[8px] text-white/12 mt-2">Try: AVEN10 · AVEN20 · FIRST500 · LAUNCH15</p>
                    </div>
                  )}
                </motion.div>
              )}

              {/* SHIPPING STEP */}
              {step === 'shipping' && (
                <motion.div key="shipping" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} transition={{ duration: 0.35 }} className="space-y-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7">
                    {[
                      ['name', 'Full Name', 'Your name', 'text'],
                      ['email', 'Email', 'your@email.com', 'email'],
                      ['phone', 'Phone', '+91 00000 00000', 'tel'],
                      ['pin', 'PIN Code', '400001', 'text'],
                    ].map(([k, l, p, t]) => (
                      <div key={k}>
                        <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">{l}</label>
                        <input type={t} value={shipping[k as keyof typeof shipping]}
                          onChange={(e) => setShipping({ ...shipping, [k]: e.target.value })}
                          className="input-luxury" placeholder={p} />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">Address</label>
                    <input value={shipping.address} onChange={(e) => setShipping({ ...shipping, address: e.target.value })} className="input-luxury" placeholder="Street address, Apartment, Area" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7">
                    <div>
                      <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">City</label>
                      <input value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })} className="input-luxury" placeholder="Mumbai" />
                    </div>
                    <div>
                      <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">State</label>
                      <input value={shipping.state} onChange={(e) => setShipping({ ...shipping, state: e.target.value })} className="input-luxury" placeholder="Maharashtra" />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PAYMENT STEP */}
              {step === 'payment' && (
                <motion.div key="payment" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} transition={{ duration: 0.35 }} className="space-y-6">
                  {/* Order summary */}
                  <div className="border border-[rgba(201,168,76,0.1)] p-5 sm:p-7">
                    <p className="section-eyebrow mb-5">Confirm Your Order</p>
                    <div className="space-y-3 mb-5">
                      {cart.map((item) => (
                        <div key={item.id} className="flex justify-between gap-4">
                          <div>
                            <p className="text-[12px] text-white/60">{item.name}</p>
                            <p className="text-[9px] text-white/25">{item.size} · {item.colorName} · ×{item.quantity}</p>
                          </div>
                          <p className="text-[12px] text-white flex-shrink-0">{formatPrice(item.price * item.quantity)}</p>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-[rgba(201,168,76,0.08)] pt-4 space-y-2">
                      {discount > 0 && (
                        <div className="flex justify-between text-[11px]">
                          <span className="text-[#C9A84C] opacity-60">Discount</span>
                          <span className="text-[#C9A84C] opacity-80">-{formatPrice(discount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-[11px]">
                        <span className="text-white/25">Shipping</span>
                        <span className="text-white/50">{shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-[rgba(201,168,76,0.08)]">
                        <span className="text-[11px] tracking-[0.2em] uppercase text-white/40">Total</span>
                        <span className="text-white text-lg" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{formatPrice(total)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Shipping summary */}
                  <div className="border border-[rgba(201,168,76,0.08)] p-5">
                    <p className="text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">Delivering to</p>
                    <p className="text-[12px] text-white/50">{shipping.name} · {shipping.phone}</p>
                    <p className="text-[12px] text-white/40 mt-1">{shipping.address}, {shipping.city}{shipping.state ? ', ' + shipping.state : ''} — {shipping.pin}</p>
                  </div>

                  {paymentError && (
                    <div className="border border-red-500/25 bg-red-500/5 text-red-400/80 text-[10px] tracking-wide px-4 py-3">
                      {paymentError}
                    </div>
                  )}

                  {/* Pay button */}
                  <button
                    onClick={handleRazorpayPayment}
                    disabled={paymentLoading}
                    className="btn-primary w-full text-[10px] py-5 flex items-center justify-center gap-3"
                  >
                    {paymentLoading ? (
                      <><RefreshCw size={14} className="animate-spin" /> Processing Payment…</>
                    ) : (
                      <>Pay {formatPrice(total)} via Razorpay</>
                    )}
                  </button>
                  <p className="text-[9px] text-white/15 text-center">Supports UPI · Cards · Net Banking · Wallets</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-10 pt-7 border-t border-[rgba(201,168,76,0.08)]">
              {step !== 'cart' ? (
                <button onClick={() => setStep(step === 'payment' ? 'shipping' : 'cart')}
                  className="flex items-center gap-2 text-[9px] tracking-[0.2em] uppercase text-white/25 hover:text-[#C9A84C] transition-colors">
                  <ArrowLeft size={12} /> Back
                </button>
              ) : <div />}
              {cart.length > 0 && step !== 'payment' && (
                <button onClick={() => setStep(step === 'cart' ? 'shipping' : 'payment')} className="btn-primary">
                  {step === 'cart' ? 'Continue to Shipping' : 'Continue to Payment'}
                </button>
              )}
            </div>
          </div>

          {/* Summary sidebar */}
          <div className="lg:col-span-1 order-first lg:order-last">
            <div className="bg-[#0f0f0f] border border-[rgba(201,168,76,0.1)] p-6 sm:p-7 sticky top-28">
              <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.4),transparent)', marginBottom: 20 }} />
              <p className="section-eyebrow mb-6">Order Summary</p>
              <div className="space-y-3 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] text-white/50 truncate">{item.name}</p>
                      <p className="text-[9px] text-white/20">{item.size} · ×{item.quantity}</p>
                    </div>
                    <p className="text-[11px] text-white flex-shrink-0">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="divider mb-4" />
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-[11px]">
                  <span className="text-white/25">Subtotal</span>
                  <span className="text-white/50">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[#C9A84C] opacity-60">Discount</span>
                    <span className="text-[#C9A84C] opacity-80">-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[11px]">
                  <span className="text-white/25">Shipping</span>
                  <span className="text-white/50">{shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}</span>
                </div>
              </div>
              <div className="divider mb-4" />
              <div className="flex justify-between">
                <span className="text-[10px] tracking-[0.2em] uppercase text-white/35">Total</span>
                <span className="text-white font-light">{formatPrice(total)}</span>
              </div>
              {shippingCost > 0 && (
                <p className="text-[9px] text-[#C9A84C] opacity-40 mt-3">Add {formatPrice(5000 - finalTotal())} for free shipping</p>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
