'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth, Order } from '@/lib/auth';
import { useStore } from '@/lib/store';
import { formatPrice } from '@/data/products';
import { useAdminStore } from '@/lib/adminStore';
import { LogOut, Package, Heart, User, ChevronRight, ArrowLeft, Check, X } from 'lucide-react';
import Footer from '@/components/layout/Footer';

const tabs = [
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'profile', label: 'Profile', icon: User },
];

const statusColor: Record<Order['status'], string> = {
  Processing: 'text-amber-400/70',
  Shipped: 'text-blue-400/70',
  Delivered: 'text-[#C9A84C] opacity-70',
  Cancelled: 'text-red-400/60',
};

function OrderCard({ order }: { order: Order }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[rgba(201,168,76,0.08)] hover:border-[rgba(201,168,76,0.18)] transition-colors">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 text-left">
        <div className="flex items-center gap-4 sm:gap-8 flex-wrap">
          <div>
            <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-lg sm:text-xl font-light">{order.id}</p>
            <p className="text-[8px] tracking-[0.2em] uppercase text-white/20 mt-0.5">
              {new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            </p>
          </div>
          <p className={`text-[8px] tracking-[0.25em] uppercase hidden sm:block ${statusColor[order.status]}`}>{order.status}</p>
          <p className="text-[11px] text-white/40 hidden sm:block">{formatPrice(order.total)}</p>
        </div>
        <ChevronRight size={13} className={`text-[#C9A84C] opacity-30 transition-transform duration-300 flex-shrink-0 ${open ? 'rotate-90' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <div className="border-t border-[rgba(201,168,76,0.06)] px-4 sm:px-6 py-5 space-y-4">
              <div className="flex items-center justify-between sm:hidden mb-3">
                <p className={`text-[8px] tracking-[0.25em] uppercase ${statusColor[order.status]}`}>{order.status}</p>
                <p className="text-[11px] text-white/40">{formatPrice(order.total)}</p>
              </div>
              {order.items.map((item, i) => (
                <div key={i} className="flex gap-3 sm:gap-4">
                  <div className="w-14 h-16 sm:w-16 sm:h-20 bg-[#111] flex-shrink-0 overflow-hidden border border-[rgba(201,168,76,0.06)] rounded-lg">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-lg font-light">{item.name}</p>
                    <p className="text-[8px] tracking-[0.2em] uppercase text-[#C9A84C] opacity-40 mt-0.5">{item.colorName} · {item.size} · ×{item.quantity}</p>
                    <p className="text-[11px] text-white/30 mt-1.5">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
              <div className="pt-3 border-t border-[rgba(201,168,76,0.05)] flex justify-between items-center">
                <p className="text-[8px] tracking-[0.15em] uppercase text-white/15">Delivered to {order.address}</p>
                <button className="text-[8px] tracking-[0.2em] uppercase text-[#C9A84C] opacity-40 hover:opacity-80 transition-opacity border-b border-[rgba(201,168,76,0.2)]">Need Help?</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function OrdersTab({ orders }: { orders: Order[] }) {
  if (!orders.length) return (
    <div className="text-center py-20 border border-[rgba(201,168,76,0.06)]">
      <Package size={24} className="text-white/8 mx-auto mb-4" />
      <p className="text-[9px] tracking-[0.3em] uppercase text-white/15 mb-6">No orders yet</p>
      <Link href="/shop" className="btn-outline text-[8px]">Start Shopping</Link>
    </div>
  );
  return <div className="space-y-2">{orders.map((o) => <OrderCard key={o.id} order={o} />)}</div>;
}

function WishlistTab() {
  const { wishlist, toggleWishlist } = useStore();
  const { products } = useAdminStore();
  const wishlisted = products.filter((p) => wishlist.includes(p.id));
  if (!wishlisted.length) return (
    <div className="text-center py-20 border border-[rgba(201,168,76,0.06)]">
      <Heart size={24} className="text-white/8 mx-auto mb-4" />
      <p className="text-[9px] tracking-[0.3em] uppercase text-white/15 mb-6">Wishlist is empty</p>
      <Link href="/shop" className="btn-outline text-[8px]">Browse Collection</Link>
    </div>
  );
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
      {wishlisted.map((p) => (
        <motion.div key={p.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <Link href={`/product/${p.slug}`} className="block group">
            <div className="relative aspect-[3/4] bg-[#111] overflow-hidden rounded-xl">
              <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700" />
              <button onClick={(e) => { e.preventDefault(); toggleWishlist(p.id); }}
                className="absolute top-2 right-2 w-7 h-7 bg-[#080808]/80 border border-[rgba(201,168,76,0.15)] flex items-center justify-center hover:border-[#C9A84C] transition-colors">
                <X size={10} className="text-white/40" />
              </button>
            </div>
            <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-lg font-light mt-2 group-hover:text-[#C9A84C] transition-colors">{p.name}</p>
            <p className="text-[10px] text-white/30 mt-0.5">{formatPrice(p.price)}</p>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

function ProfileTab() {
  const { user, updateUser, logout } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const [saved, setSaved] = useState(false);
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault(); updateUser(form); setSaved(true); setTimeout(() => setSaved(false), 2500);
  };
  return (
    <div className="max-w-md space-y-10">
      <div>
        <p className="section-eyebrow mb-7">Account Details</p>
        <form onSubmit={handleSave} className="space-y-7">
          {[['name','Full Name'],['email','Email']].map(([k,l]) => (
            <div key={k}>
              <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">{l}</label>
              <input value={form[k as keyof typeof form]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className="input-luxury" type={k === 'email' ? 'email' : 'text'} />
            </div>
          ))}
          <button type="submit" className={`btn-primary ${saved ? 'opacity-70' : ''}`}>
            {saved ? <span className="flex items-center gap-2"><Check size={12} /> Saved</span> : 'Save Changes'}
          </button>
        </form>
      </div>
      <div className="divider" />
      <div>
        <p className="section-eyebrow mb-3">Member Since</p>
        <p className="text-[13px] text-white/30">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'}</p>
      </div>
      <div className="divider" />
      <button onClick={() => { logout(); router.push('/'); }}
        className="flex items-center gap-3 text-[9px] tracking-[0.25em] uppercase text-white/20 hover:text-red-400/60 transition-colors">
        <LogOut size={13} /> Sign Out
      </button>
    </div>
  );
}

export default function AccountPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('orders');

  useEffect(() => { if (!loading && !user) router.push('/auth/login'); }, [user, loading, router]);

  if (loading || !user) return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 2, repeat: Infinity }}
        style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '26px', fontWeight: 300, letterSpacing: '0.4em', color: 'rgba(201,168,76,0.5)' }}>
        AVEN
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-12 py-10 sm:py-14">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-10 sm:mb-14">
          <Link href="/" className="inline-flex items-center gap-2 text-[8px] tracking-[0.25em] uppercase text-white/15 hover:text-[#C9A84C] transition-colors mb-7">
            <ArrowLeft size={11} /> Back to Store
          </Link>
          <p className="section-eyebrow mb-3">My Account</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[40px] sm:text-[52px] md:text-[60px] text-white leading-none">{user.name}</h1>
          <p className="text-[11px] text-white/20 mt-2">{user.email}</p>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="grid grid-cols-3 border border-[rgba(201,168,76,0.1)] mb-10">
          <div style={{ height: 2, background: 'linear-gradient(to right,rgba(201,168,76,0.4),transparent)', gridColumn: '1/-1' }} />
          {[
            { label: 'Orders', value: user.orders.length },
            { label: 'Delivered', value: user.orders.filter((o) => o.status === 'Delivered').length },
            { label: 'Since', value: new Date(user.createdAt).getFullYear() },
          ].map((s, i) => (
            <div key={i} className={`px-4 sm:px-6 py-4 sm:py-5 ${i < 2 ? 'border-r border-[rgba(201,168,76,0.08)]' : ''}`}>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', color: '#C9A84C' }} className="text-2xl sm:text-3xl font-light">{s.value}</p>
              <p className="text-[8px] tracking-[0.25em] uppercase text-white/20 mt-0.5">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Tabs */}
        <div className="flex border-b border-[rgba(201,168,76,0.08)] mb-9 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-3.5 text-[8px] tracking-[0.25em] uppercase whitespace-nowrap transition-all border-b-[1.5px] -mb-px flex-shrink-0 ${
                  activeTab === tab.id ? 'text-[#C9A84C] border-[#C9A84C]' : 'text-white/20 border-transparent hover:text-white/40'
                }`}>
                <Icon size={11} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            {activeTab === 'orders' && <OrdersTab orders={user.orders} />}
            {activeTab === 'wishlist' && <WishlistTab />}
            {activeTab === 'profile' && <ProfileTab />}
          </motion.div>
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  );
}
