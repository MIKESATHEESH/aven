'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package, Users, TrendingUp, ShoppingBag,
  Edit2, Trash2, Plus, X, CheckCircle, Truck,
  Box, XCircle, Save, ChevronDown,
  ToggleLeft, ToggleRight, Calendar, Bell, RefreshCw, Play,
} from 'lucide-react';
import { formatPrice } from '@/data/products';
import type { Product } from '@/data/products';
import { useAdminStore } from '@/lib/adminStore';
import { createClient } from '@/lib/supabase';
import type { DropConfig } from '@/lib/adminStore';
import ImageUploader from '@/components/ui/ImageUploader';

const ADMIN_PASSWORD = 'aven2024';
const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const ALL_CATEGORIES = ['tees', 'long-sleeve', 'polo', 'outerwear'];
const ALL_TAGS = ['new', 'limited', 'bestseller', 'sale', 'archive', 'premium'];

interface RealOrder {
  id: string;
  order_number: string;
  status: string;
  total: number;
  address: string;
  created_at: string;
  customer_email?: string;
  customer_name?: string;
  tracking_number?: string;
  order_items?: { name: string; size: string; color_name: string; quantity: number; price: number }[];
}

const STATUS_ICONS: Record<string, { icon: any; color: string }> = {
  Processing: { icon: Box, color: 'text-amber-400' },
  Shipped: { icon: Truck, color: 'text-blue-400' },
  Delivered: { icon: CheckCircle, color: 'text-[#C9A84C]' },
  Cancelled: { icon: XCircle, color: 'text-red-400' },
};

const STATS = [
  { label: 'Total Revenue', value: '₹2,34,890', icon: TrendingUp, change: '+18%' },
  { label: 'Total Orders', value: '47', icon: ShoppingBag, change: '+12%' },
  { label: 'Customers', value: '38', icon: Users, change: '+24%' },
  { label: 'Products', value: '—', icon: Package, change: '' },
];

function slugify(str: string) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function blankProduct(): Product {
  return {
    id: `aven-${Date.now()}`,
    name: '', slug: '', price: 0, originalPrice: null,
    category: 'tees', tags: [],
    colors: ['#080808'], colorNames: ['Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: [{ size: 'S', stock: 10 }, { size: 'M', stock: 10 }, { size: 'L', stock: 10 }, { size: 'XL', stock: 10 }],
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=90'],
    videos: [],
    description: '', details: [''], fabric: '', fit: '',
    care: 'Machine wash cold', origin: 'Designed in India. Crafted in India.',
    featured: false, bestseller: false, rating: 5.0, reviewCount: 0,
  };
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-60 mb-2">{label}</label>
      {children}
    </div>
  );
}

function Input({ value, onChange, placeholder = '', type = 'text' }: { value: string | number; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      className="w-full bg-[#1a1a1a] border border-[rgba(201,168,76,0.15)] text-white text-[12px] px-3 py-2.5 outline-none focus:border-[rgba(201,168,76,0.4)] transition-colors placeholder:text-white/15" />
  );
}

function Textarea({ value, onChange, rows = 3 }: { value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={rows}
      className="w-full bg-[#1a1a1a] border border-[rgba(201,168,76,0.15)] text-white text-[12px] px-3 py-2.5 outline-none focus:border-[rgba(201,168,76,0.4)] transition-colors resize-none placeholder:text-white/15" />
  );
}

function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div className="relative">
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[#1a1a1a] border border-[rgba(201,168,76,0.15)] text-white text-[12px] px-3 py-2.5 outline-none appearance-none focus:border-[rgba(201,168,76,0.4)] transition-colors">
        {options.map((o) => <option key={o} value={o} style={{ background: '#1a1a1a' }}>{o}</option>)}
      </select>
      <ChevronDown size={12} className="absolute right-3 top-3.5 text-[#C9A84C] opacity-40 pointer-events-none" />
    </div>
  );
}

function ProductEditor({ product, onSave, onClose }: { product: Product; onSave: (p: Product) => Promise<void>; onClose: () => void }) {
  const [form, setForm] = useState<Product>({ ...product });
  const [saving, setSaving] = useState(false);
  const [newDetail, setNewDetail] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [newColorHex, setNewColorHex] = useState('#000000');
  const [newColorName, setNewColorName] = useState('');

  const set = (key: keyof Product, value: any) => setForm((f) => ({ ...f, [key]: value }));

  const handleSave = async () => {
    if (!form.name.trim()) { alert('Product name is required'); return; }
    if (!form.price || form.price <= 0) { alert('Valid price is required'); return; }
    setSaving(true);
    const slug = form.slug.trim() || slugify(form.name);
    await onSave({ ...form, slug });
    setSaving(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[600] bg-[#080808]/92 backdrop-blur-sm flex items-start justify-center overflow-y-auto py-6 px-4">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
        className="w-full max-w-3xl bg-[#111] border border-[rgba(201,168,76,0.15)]">
        <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.6),transparent)' }} />
        <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(201,168,76,0.08)]">
          <div>
            <p className="section-eyebrow mb-1">{product.name ? 'Edit Product' : 'New Product'}</p>
            <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-2xl font-light">{form.name || 'Untitled'}</p>
          </div>
          <button onClick={onClose} className="text-white/25 hover:text-white p-1"><X size={18} /></button>
        </div>

        <div className="p-6 space-y-8 overflow-y-auto" style={{ maxHeight: '72vh' }}>
          {/* Basic info */}
          <div>
            <p className="section-eyebrow mb-5">Basic Information</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Product Name *">
                <Input value={form.name} onChange={(v) => { set('name', v); set('slug', slugify(v)); }} placeholder="e.g. Onyx Essential" />
              </Field>
              <Field label="URL Slug">
                <Input value={form.slug} onChange={(v) => set('slug', v)} placeholder="auto-generated" />
              </Field>
              <Field label="Price (₹) *">
                <Input type="number" value={form.price} onChange={(v) => set('price', Number(v))} placeholder="4990" />
              </Field>
              <Field label="Sale Price (₹) — original price before discount">
                <Input type="number" value={form.originalPrice ?? 0} onChange={(v) => set('originalPrice', Number(v) || null)} placeholder="0 = no sale" />
              </Field>
              <Field label="Category">
                <Select value={form.category} onChange={(v) => set('category', v)} options={ALL_CATEGORIES} />
              </Field>
              <Field label="Fit">
                <Input value={form.fit} onChange={(v) => set('fit', v)} placeholder="Oversized / relaxed" />
              </Field>
              <Field label="Fabric">
                <Input value={form.fabric} onChange={(v) => set('fabric', v)} placeholder="100% Supima Cotton — 400gsm" />
              </Field>
              <Field label="Care">
                <Input value={form.care} onChange={(v) => set('care', v)} placeholder="Machine wash cold" />
              </Field>
            </div>
          </div>

          {/* Description */}
          <div>
            <p className="section-eyebrow mb-4">Description</p>
            <Field label="Product Description">
              <Textarea rows={4} value={form.description} onChange={(v) => set('description', v)} />
            </Field>
          </div>

          {/* Tags */}
          <div>
            <p className="section-eyebrow mb-4">Tags & Visibility</p>
            <Field label="Tags — click to toggle">
              <div className="flex flex-wrap gap-2 mt-1">
                {ALL_TAGS.map((tag) => (
                  <button key={tag} type="button"
                    onClick={() => set('tags', form.tags.includes(tag) ? form.tags.filter((t) => t !== tag) : [...form.tags, tag])}
                    className={`text-[8px] tracking-[0.2em] uppercase px-3 py-1.5 border transition-all ${
                      form.tags.includes(tag) ? 'bg-[#C9A84C] text-black border-[#C9A84C]' : 'border-[rgba(201,168,76,0.2)] text-white/40 hover:border-[rgba(201,168,76,0.5)]'
                    }`}>
                    {tag}
                  </button>
                ))}
              </div>
            </Field>
            <div className="flex flex-wrap gap-6 mt-5">
              {[['featured', 'Featured on Homepage'], ['bestseller', 'Mark as Bestseller']].map(([key, label]) => (
                <button key={key} type="button" onClick={() => set(key as keyof Product, !form[key as keyof Product])}
                  className="flex items-center gap-2 text-[10px] text-white/50 hover:text-white transition-colors">
                  {form[key as keyof Product]
                    ? <ToggleRight size={22} className="text-[#C9A84C]" />
                    : <ToggleLeft size={22} className="text-white/20" />}
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Images & Videos */}
          <div>
            <p className="section-eyebrow mb-4">Product Images & Videos</p>

            {/* Images */}
            <div className="mb-6">
              <p className="text-[9px] tracking-[0.3em] uppercase text-[#C9A84C] opacity-50 mb-3">Images ({form.images.length})</p>
              <div className="space-y-3">
                {form.images.map((img, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-14 h-14 bg-[#0a0a0a] border border-[rgba(201,168,76,0.1)] overflow-hidden flex-shrink-0 rounded-lg">
                      {img && <img src={img} alt="" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.opacity = '0'; }} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <Input value={img} onChange={(v) => { const imgs = [...form.images]; imgs[i] = v; set('images', imgs); }} placeholder="https://..." />
                      <p className="text-[8px] text-white/15 mt-1">Image {i + 1}{i === 0 ? ' — Main product photo' : ''}</p>
                    </div>
                    <button onClick={() => set('images', form.images.filter((_, idx) => idx !== i))}
                      className="text-white/15 hover:text-red-400/60 transition-colors mt-2 flex-shrink-0"><X size={14} /></button>
                  </div>
                ))}
                <div className="flex gap-2">
                  <input value={newImageUrl} onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Paste image URL — imgbb.com, cloudinary.com, unsplash…"
                    className="flex-1 bg-[#1a1a1a] border border-[rgba(201,168,76,0.12)] text-white text-[11px] px-3 py-2 outline-none placeholder:text-white/15 min-w-0 focus:border-[rgba(201,168,76,0.3)] transition-colors"
                    onKeyDown={(e) => { if (e.key === 'Enter' && newImageUrl.trim()) { set('images', [...form.images, newImageUrl.trim()]); setNewImageUrl(''); } }} />
                  <button onClick={() => { if (newImageUrl.trim()) { set('images', [...form.images, newImageUrl.trim()]); setNewImageUrl(''); } }}
                    className="btn-outline px-4 text-[8px] flex-shrink-0"><Plus size={12} className="mr-1" />Add Image</button>
                </div>
              </div>
            </div>

            {/* Videos */}
            <div>
              <p className="text-[9px] tracking-[0.3em] uppercase text-[#C9A84C] opacity-50 mb-3">Videos ({(form.videos || []).length})</p>
              <div className="space-y-3">
                {(form.videos || []).map((vid, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-14 h-14 bg-[#0a0a0a] border border-[rgba(201,168,76,0.1)] overflow-hidden flex-shrink-0 relative flex items-center justify-center">
                      <video src={vid} className="w-full h-full object-cover absolute inset-0" muted />
                      <div className="relative z-10 w-5 h-5 bg-[#C9A84C] rounded-full flex items-center justify-center">
                        <Play size={8} className="text-black ml-0.5" fill="black" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <Input value={vid} onChange={(v) => { const vids = [...(form.videos || [])]; vids[i] = v; set('videos', vids); }} placeholder="https://..." />
                      <p className="text-[8px] text-white/15 mt-1">Video {i + 1} — shown in gallery alongside images</p>
                    </div>
                    <button onClick={() => set('videos', (form.videos || []).filter((_, idx) => idx !== i))}
                      className="text-white/15 hover:text-red-400/60 transition-colors mt-2 flex-shrink-0"><X size={14} /></button>
                  </div>
                ))}
                <div className="flex gap-2">
                  <input value={newVideoUrl} onChange={(e) => setNewVideoUrl(e.target.value)}
                    placeholder="Paste video URL — Cloudinary, S3, direct MP4 link…"
                    className="flex-1 bg-[#1a1a1a] border border-[rgba(201,168,76,0.12)] text-white text-[11px] px-3 py-2 outline-none placeholder:text-white/15 min-w-0 focus:border-[rgba(201,168,76,0.3)] transition-colors"
                    onKeyDown={(e) => { if (e.key === 'Enter' && newVideoUrl.trim()) { set('videos', [...(form.videos || []), newVideoUrl.trim()]); setNewVideoUrl(''); } }} />
                  <button onClick={() => { if (newVideoUrl.trim()) { set('videos', [...(form.videos || []), newVideoUrl.trim()]); setNewVideoUrl(''); } }}
                    className="btn-outline px-4 text-[8px] flex-shrink-0"><Plus size={12} className="mr-1" />Add Video</button>
                </div>
                <div className="bg-[#0a0a0a] border border-[rgba(201,168,76,0.08)] p-4 rounded">
                  <p className="text-[9px] text-[#C9A84C] opacity-60 mb-2 font-medium">How to add videos:</p>
                  <div className="space-y-1.5 text-[9px] text-white/25 leading-relaxed">
                    <p>1. Upload your video to <span className="text-[#C9A84C] opacity-60">cloudinary.com</span> (free, recommended)</p>
                    <p>2. Copy the direct video URL (ends in .mp4)</p>
                    <p>3. Paste it above and click Add Video</p>
                    <p>4. Videos appear alongside images in the product gallery</p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-[9px] text-white/15 mt-3">
              💡 Upload images free at <span className="text-[#C9A84C] opacity-60">imgbb.com</span> · Videos at <span className="text-[#C9A84C] opacity-60">cloudinary.com</span>
            </p>
          </div>

          {/* Sizes & Stock */}
          <div>
            <p className="section-eyebrow mb-4">Sizes & Stock</p>
            <Field label="Available Sizes — click to toggle">
              <div className="flex flex-wrap gap-2 mt-1">
                {ALL_SIZES.map((size) => (
                  <button key={size} type="button"
                    onClick={() => {
                      const has = form.sizes.includes(size);
                      set('sizes', has ? form.sizes.filter((s) => s !== size) : [...form.sizes, size]);
                      set('stock', has ? form.stock.filter((s) => s.size !== size) : [...form.stock, { size, stock: 10 }]);
                    }}
                    className={`text-[8px] tracking-[0.1em] uppercase w-10 h-10 border transition-all ${
                      form.sizes.includes(size) ? 'bg-[#C9A84C] text-black border-[#C9A84C]' : 'border-[rgba(201,168,76,0.15)] text-white/40 hover:border-[rgba(201,168,76,0.4)]'
                    }`}>
                    {size}
                  </button>
                ))}
              </div>
            </Field>
            <div className="mt-4 grid grid-cols-3 sm:grid-cols-6 gap-2">
              {form.sizes.map((size) => {
                const val = form.stock.find((s) => s.size === size)?.stock ?? 0;
                return (
                  <div key={size} className="text-center">
                    <p className="text-[8px] tracking-[0.2em] uppercase text-[#C9A84C] opacity-50 mb-1">{size}</p>
                    <input type="number" min={0} value={val}
                      onChange={(e) => set('stock', form.stock.map((s) => s.size === size ? { ...s, stock: Number(e.target.value) } : s))}
                      className="w-full bg-[#1a1a1a] border border-[rgba(201,168,76,0.15)] text-white text-center text-[13px] py-2 outline-none focus:border-[rgba(201,168,76,0.4)] transition-colors" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Colours */}
          <div>
            <p className="section-eyebrow mb-4">Colours</p>
            <div className="space-y-2">
              {form.colors.map((color, i) => (
                <div key={i} className="flex items-center gap-3">
                  <input type="color" value={color}
                    onChange={(e) => { const c = [...form.colors]; c[i] = e.target.value; set('colors', c); }}
                    className="w-10 h-10 border border-[rgba(201,168,76,0.2)] bg-transparent p-0.5" />
                  <Input value={form.colorNames[i] || ''} onChange={(v) => { const cn = [...form.colorNames]; cn[i] = v; set('colorNames', cn); }} placeholder="Colour name" />
                  <button onClick={() => { set('colors', form.colors.filter((_, idx) => idx !== i)); set('colorNames', form.colorNames.filter((_, idx) => idx !== i)); }}
                    className="text-white/15 hover:text-red-400/60 transition-colors flex-shrink-0"><X size={14} /></button>
                </div>
              ))}
              <div className="flex gap-2 mt-2">
                <input type="color" value={newColorHex} onChange={(e) => setNewColorHex(e.target.value)} className="w-10 h-10 border border-[rgba(201,168,76,0.2)] bg-transparent p-0.5 flex-shrink-0" />
                <input value={newColorName} onChange={(e) => setNewColorName(e.target.value)} placeholder="Colour name (e.g. Onyx Black)"
                  className="flex-1 bg-[#1a1a1a] border border-[rgba(201,168,76,0.12)] text-white text-[11px] px-3 py-2 outline-none placeholder:text-white/15 min-w-0"
                  onKeyDown={(e) => { if (e.key === 'Enter' && newColorName.trim()) { set('colors', [...form.colors, newColorHex]); set('colorNames', [...form.colorNames, newColorName.trim()]); setNewColorHex('#000000'); setNewColorName(''); } }} />
                <button onClick={() => { if (newColorName.trim()) { set('colors', [...form.colors, newColorHex]); set('colorNames', [...form.colorNames, newColorName.trim()]); setNewColorHex('#000000'); setNewColorName(''); } }}
                  className="btn-outline px-4 text-[8px] flex-shrink-0"><Plus size={12} className="mr-1" />Add</button>
              </div>
            </div>
          </div>

          {/* Detail bullets */}
          <div>
            <p className="section-eyebrow mb-4">Product Detail Bullets</p>
            <div className="space-y-2">
              {form.details.map((d, i) => (
                <div key={i} className="flex gap-2">
                  <Input value={d} onChange={(v) => { const det = [...form.details]; det[i] = v; set('details', det); }} placeholder="e.g. 400gsm Supima Cotton" />
                  <button onClick={() => set('details', form.details.filter((_, idx) => idx !== i))} className="text-white/15 hover:text-red-400/60 transition-colors px-1"><X size={14} /></button>
                </div>
              ))}
              <div className="flex gap-2">
                <input value={newDetail} onChange={(e) => setNewDetail(e.target.value)} placeholder="Add a bullet point"
                  className="flex-1 bg-[#1a1a1a] border border-[rgba(201,168,76,0.12)] text-white text-[11px] px-3 py-2 outline-none placeholder:text-white/15 min-w-0"
                  onKeyDown={(e) => { if (e.key === 'Enter' && newDetail.trim()) { set('details', [...form.details, newDetail.trim()]); setNewDetail(''); } }} />
                <button onClick={() => { if (newDetail.trim()) { set('details', [...form.details, newDetail.trim()]); setNewDetail(''); } }}
                  className="btn-outline px-4 text-[8px] flex-shrink-0"><Plus size={12} className="mr-1" />Add</button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-[rgba(201,168,76,0.08)] flex items-center justify-between gap-4">
          <button onClick={onClose} className="btn-outline text-[9px]">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2 text-[9px]">
            {saving ? <><RefreshCw size={12} className="animate-spin" /> Saving to Supabase…</> : <><Save size={12} /> Save Product</>}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function DropEditor({ drop, onSave, onClose }: { drop: DropConfig; onSave: (d: DropConfig) => void; onClose: () => void }) {
  const [form, setForm] = useState<DropConfig>({ ...drop });
  const set = (k: keyof DropConfig, v: any) => setForm((f) => ({ ...f, [k]: v }));
  const toLocal = (iso: string) => { try { return new Date(iso).toISOString().slice(0, 16); } catch { return ''; } };

  return (
    <div className="fixed inset-0 z-[600] bg-[#080808]/90 backdrop-blur-sm flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
        className="w-full max-w-md bg-[#111] border border-[rgba(201,168,76,0.15)]">
        <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.6),transparent)' }} />
        <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(201,168,76,0.08)]">
          <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-2xl font-light">{drop.name ? 'Edit Drop' : 'New Drop'}</p>
          <button onClick={onClose} className="text-white/25 hover:text-white p-1"><X size={18} /></button>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-60 mb-2">Drop Name</label>
            <input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Volume II — The Night Edit"
              className="w-full bg-[#1a1a1a] border border-[rgba(201,168,76,0.15)] text-white text-[12px] px-3 py-2.5 outline-none focus:border-[rgba(201,168,76,0.4)] transition-colors placeholder:text-white/15" />
          </div>
          <div>
            <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-60 mb-2">Drop Date & Time</label>
            <input type="datetime-local" value={toLocal(form.targetDate)} onChange={(e) => set('targetDate', new Date(e.target.value).toISOString())}
              className="w-full bg-[#1a1a1a] border border-[rgba(201,168,76,0.15)] text-white text-[12px] px-3 py-2.5 outline-none focus:border-[rgba(201,168,76,0.4)] transition-colors" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[9px] tracking-[0.3em] uppercase text-white/40">Show countdown on site</p>
              <p className="text-[9px] text-white/20 mt-0.5">Only one drop active at a time</p>
            </div>
            <button onClick={() => set('active', !form.active)}>
              {form.active ? <ToggleRight size={28} className="text-[#C9A84C]" /> : <ToggleLeft size={28} className="text-white/20" />}
            </button>
          </div>
          {form.emailList.length > 0 && (
            <div>
              <p className="text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-60 mb-2">Waitlist ({form.emailList.length} emails)</p>
              <div className="bg-[#0a0a0a] border border-[rgba(201,168,76,0.08)] p-3 max-h-28 overflow-y-auto space-y-1.5">
                {form.emailList.map((e, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <p className="text-[10px] text-white/35">{e}</p>
                    <button onClick={() => set('emailList', form.emailList.filter((_, idx) => idx !== i))} className="text-white/10 hover:text-red-400/50"><X size={10} /></button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="px-6 py-5 border-t border-[rgba(201,168,76,0.08)] flex justify-between gap-4">
          <button onClick={onClose} className="btn-outline text-[9px]">Cancel</button>
          <button onClick={() => { onSave(form); onClose(); }} className="btn-primary flex items-center gap-2 text-[9px]"><Save size={12} /> Save Drop</button>
        </div>
      </motion.div>
    </div>
  );
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState('');
  const [pwError, setPwError] = useState('');
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState<RealOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [trackingInputs, setTrackingInputs] = useState<Record<string, string>>({});
  const [orderSearch, setOrderSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingDrop, setEditingDrop] = useState<DropConfig | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [flash, setFlash] = useState('');

  const { products, addProduct, updateProduct, deleteProduct, updateStock, drops, addDrop, updateDrop, deleteDrop, loadFromDB } = useAdminStore();

  const loadOrders = useCallback(async () => {
    setOrdersLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('orders')
        .select('*, order_items(*), profiles(name, email)')
        .order('created_at', { ascending: false });
      if (!error && data) {
        const mapped = data.map((o: any) => ({
          ...o,
          customer_name: o.profiles?.name || 'Customer',
          customer_email: o.profiles?.email || '',
        }));
        setOrders(mapped);
      }
    } catch (err) { console.error('Failed to load orders:', err); }
    setOrdersLoading(false);
  }, []);

  useEffect(() => { if (authed) { loadFromDB(); loadOrders(); } }, [authed]);

  const showFlash = (msg: string) => { setFlash(msg); setTimeout(() => setFlash(''), 3000); };

  const handleSaveProduct = async (p: Product) => {
    const isNew = !products.find((x) => x.id === p.id);
    if (isNew) await addProduct(p); else await updateProduct(p.id, p);
    showFlash(isNew ? '✓ Product added to Supabase' : '✓ Product updated in Supabase');
  };

  const handleDeleteProduct = async (id: string) => {
    await deleteProduct(id);
    setDeleteConfirm(null);
    await loadFromDB();
    showFlash('✓ Product deleted — removed from website');
  };

  const handleSaveDrop = (d: DropConfig) => {
    const isNew = !drops.find((x) => x.id === d.id);
    if (d.active) drops.forEach((dr) => { if (dr.id !== d.id && dr.active) updateDrop(dr.id, { active: false }); });
    if (isNew) addDrop(d); else updateDrop(d.id, d);
    showFlash('✓ Drop saved');
  };

  // Login
  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center px-5 bg-[#080808]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
          <p className="section-eyebrow mb-3 text-center">Admin Access</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[40px] text-white mb-10 text-center leading-none">AVEN Admin</h1>
          {pwError && <p className="text-red-400/70 text-[10px] tracking-wide mb-4 text-center">{pwError}</p>}
          <form onSubmit={(e) => { e.preventDefault(); if (pw === ADMIN_PASSWORD) setAuthed(true); else setPwError('Incorrect password.'); }} className="space-y-6">
            <div>
              <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">Password</label>
              <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} className="input-luxury" placeholder="••••••••" />
            </div>
            <button type="submit" className="btn-primary w-full">Enter Dashboard</button>
          </form>
          <p className="text-center text-[9px] text-white/15 mt-5">Default: <span className="text-[#C9A84C] opacity-50">aven2024</span></p>
        </motion.div>
      </div>
    );
  }

  const tabs = [
    { id: 'orders', label: 'Orders' },
    { id: 'products', label: 'Products' },
    { id: 'inventory', label: 'Inventory' },
    { id: 'drops', label: 'Drop Countdown' },
  ];

  return (
    <div className="min-h-screen bg-[#080808] pt-16 md:pt-20">
      <AnimatePresence>
        {editingProduct && <ProductEditor product={editingProduct} onSave={handleSaveProduct} onClose={() => setEditingProduct(null)} />}
        {editingDrop && <DropEditor drop={editingDrop} onSave={handleSaveDrop} onClose={() => setEditingDrop(null)} />}
      </AnimatePresence>

      {/* Delete confirm */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div className="fixed inset-0 z-[700] bg-[#080808]/90 flex items-center justify-center px-5"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg-[#111] border border-red-500/20 p-8 max-w-sm w-full text-center">
              <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-2xl font-light mb-3">Delete Product?</p>
              <p className="text-[11px] text-white/30 mb-7">This will remove the product from Supabase and cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteConfirm(null)} className="btn-outline flex-1 text-[9px]">Cancel</button>
                <button onClick={() => handleDeleteProduct(deleteConfirm)} className="flex-1 py-3 text-[9px] tracking-[0.2em] uppercase bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-colors">Delete</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Flash */}
      <AnimatePresence>
        {flash && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[800] border border-[rgba(201,168,76,0.3)] bg-[rgba(201,168,76,0.08)] text-[#C9A84C] text-[10px] tracking-[0.25em] uppercase px-6 py-3 whitespace-nowrap">
            {flash}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-12 py-10">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="section-eyebrow mb-2">Dashboard</p>
            <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[40px] sm:text-[52px] text-white leading-none">AVEN Admin</h1>
          </div>
          <button onClick={() => loadFromDB()} className="flex items-center gap-2 text-[8px] tracking-[0.25em] uppercase text-[#C9A84C] opacity-50 hover:opacity-100 transition-opacity">
            <RefreshCw size={12} /> Sync DB
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[rgba(201,168,76,0.08)] mb-10">
          {STATS.map((s) => {
            const Icon = s.icon;
            const val = s.label === 'Products' ? products.length.toString() : s.value;
            return (
              <div key={s.label} className="bg-[#080808] p-5 sm:p-7">
                <div className="flex items-start justify-between mb-3">
                  <Icon size={16} className="text-[#C9A84C] opacity-50" />
                  {s.change && <span className="text-[8px] tracking-wide text-[#C9A84C] opacity-60">{s.change}</span>}
                </div>
                <p style={{ fontFamily: 'Cormorant Garamond, serif', color: '#C9A84C' }} className="text-2xl sm:text-3xl font-light">{val}</p>
                <p className="text-[9px] tracking-[0.2em] uppercase text-white/25 mt-1">{s.label}</p>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[rgba(201,168,76,0.08)] mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 text-[8px] tracking-[0.25em] uppercase whitespace-nowrap border-b-[1.5px] -mb-px transition-all flex-shrink-0 ${
                activeTab === tab.id ? 'text-[#C9A84C] border-[#C9A84C]' : 'text-white/20 border-transparent hover:text-white/40'
              }`}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* ORDERS */}
        {activeTab === 'orders' && (
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/20">{orders.length} orders</p>
              <div className="flex gap-2 w-full sm:w-auto">
                <input
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Search by order ID or customer…"
                  className="flex-1 sm:w-64 bg-[#1a1a1a] border border-[rgba(201,168,76,0.12)] text-white text-[10px] px-3 py-2 outline-none placeholder:text-white/15 focus:border-[rgba(201,168,76,0.3)] transition-colors"
                />
                <button onClick={loadOrders} className="flex items-center gap-1.5 text-[8px] tracking-[0.2em] uppercase text-[#C9A84C] opacity-50 hover:opacity-100 transition-opacity px-3 border border-[rgba(201,168,76,0.15)] hover:border-[rgba(201,168,76,0.4)]">
                  <RefreshCw size={11} />
                </button>
              </div>
            </div>
            {ordersLoading && (
              <div className="text-center py-12 text-[10px] tracking-[0.3em] uppercase text-white/20">Loading orders…</div>
            )}
            {!ordersLoading && orders.length === 0 && (
              <div className="text-center py-12 border border-[rgba(201,168,76,0.06)]">
                <p className="text-[10px] tracking-[0.3em] uppercase text-white/15 mb-3">No orders yet</p>
                <p className="text-[9px] text-white/10">Orders will appear here once customers start purchasing.</p>
              </div>
            )}
            {!ordersLoading && orders.length > 0 && orderSearch && orders.filter((o) => {
              const q = orderSearch.toLowerCase();
              return (o.order_number||'').toLowerCase().includes(q) || (o.customer_name||'').toLowerCase().includes(q) || (o.customer_email||'').toLowerCase().includes(q);
            }).length === 0 && (
              <div className="text-center py-10 border border-[rgba(201,168,76,0.06)]">
                <p className="text-[10px] tracking-[0.3em] uppercase text-white/15">No orders match "{orderSearch}"</p>
              </div>
            )}
            <div className="space-y-2">
              {orders
                .filter((order) => {
                  if (!orderSearch) return true;
                  const q = orderSearch.toLowerCase();
                  return (
                    (order.order_number || '').toLowerCase().includes(q) ||
                    (order.customer_name || '').toLowerCase().includes(q) ||
                    (order.customer_email || '').toLowerCase().includes(q) ||
                    (order.address || '').toLowerCase().includes(q)
                  );
                })
                .map((order) => {
                const S = STATUS_ICONS[order.status] || STATUS_ICONS.Processing;
                const StatusIcon = S.icon;
                return (
                  <div key={order.id} className="bg-[#0f0f0f] border border-[rgba(201,168,76,0.06)] hover:border-[rgba(201,168,76,0.15)] transition-colors">
                    <div className="px-4 py-4">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                        <div>
                          <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-lg font-light">{order.order_number}</p>
                          <p className="text-[8px] text-white/20 mt-0.5">{new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[11px] text-white/60">{order.customer_name}</p>
                          {order.customer_email && <p className="text-[9px] text-white/20">{order.customer_email}</p>}
                          <p className="text-[9px] text-white/30 mt-0.5">{order.address?.split(',').slice(-1)[0]?.trim()}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 mb-3">
                        <div className="flex items-center gap-1.5">
                          <StatusIcon size={11} className={S.color} />
                          <span className={`text-[9px] tracking-[0.15em] uppercase ${S.color}`}>{order.status}</span>
                        </div>
                        <span className="text-[11px] text-white/50">{formatPrice(order.total)}</span>
                        <span className="text-[9px] text-white/20">{(order.order_items || []).length} item{(order.order_items || []).length !== 1 ? 's' : ''}</span>
                      </div>
                      {/* Tracking number input for Shipped */}
                      {order.status === 'Processing' && (
                        <div className="flex gap-2 mb-3">
                          <input
                            value={trackingInputs[order.id] || ''}
                            onChange={(e) => setTrackingInputs(prev => ({ ...prev, [order.id]: e.target.value }))}
                            placeholder="Tracking number (optional, sent with Shipped email)"
                            className="flex-1 bg-[#1a1a1a] border border-[rgba(201,168,76,0.1)] text-white text-[10px] px-3 py-2 outline-none placeholder:text-white/15 min-w-0 focus:border-[rgba(201,168,76,0.3)] transition-colors"
                          />
                        </div>
                      )}
                      <div className="flex gap-1 flex-wrap">
                        {['Processing', 'Shipped', 'Delivered', 'Cancelled'].map((s) => (
                          <button key={s} onClick={() => setOrders((prev) => prev.map((o) => o.id === order.id ? { ...o, status: s } : o))}
                            className={`text-[7px] tracking-[0.1em] uppercase px-2 py-1 border transition-all ${
                              order.status === s ? 'bg-[#C9A84C] text-black border-[#C9A84C]' : 'border-[rgba(201,168,76,0.15)] text-white/25 hover:border-[rgba(201,168,76,0.4)]'
                            }`}>
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {activeTab === 'products' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/20">{products.length} products in Supabase</p>
              <button onClick={() => setEditingProduct(blankProduct())} className="btn-primary flex items-center gap-2 text-[9px]">
                <Plus size={13} /> Add New Product
              </button>
            </div>
            <div className="space-y-2">
              {products.map((p) => (
                <motion.div key={p.id} layout className="bg-[#0f0f0f] border border-[rgba(201,168,76,0.06)] hover:border-[rgba(201,168,76,0.15)] transition-colors">
                  <div className="flex items-center gap-4 px-4 py-4">
                    <div className="w-14 h-16 bg-[#111] flex-shrink-0 overflow-hidden border border-[rgba(201,168,76,0.06)] rounded-lg">
                      {p.images?.[0] && <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-lg font-light leading-tight">{p.name}</p>
                      <div className="flex flex-wrap items-center gap-3 mt-1">
                        <p className="text-[9px] tracking-[0.15em] uppercase text-[#C9A84C] opacity-50">{p.category}</p>
                        <p className="text-[11px] text-white/40">{formatPrice(p.price)}</p>
                        {p.originalPrice && <p className="text-[10px] text-white/20 line-through">{formatPrice(p.originalPrice)}</p>}
                        <span className="text-[8px] text-white/20">{(p.images||[]).length} photo{(p.images||[]).length !== 1 ? 's' : ''}</span>
                        {(p.videos||[]).length > 0 && <span className="text-[8px] text-white/20">{(p.videos||[]).length} video{(p.videos||[]).length !== 1 ? 's' : ''}</span>}
                        {p.featured && <span className="text-[7px] tracking-[0.2em] uppercase border border-[rgba(201,168,76,0.2)] text-[#C9A84C] opacity-60 px-1.5 py-0.5">Featured</span>}
                        {p.bestseller && <span className="text-[7px] tracking-[0.2em] uppercase border border-[rgba(201,168,76,0.2)] text-[#C9A84C] opacity-60 px-1.5 py-0.5">Bestseller</span>}
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {(p.tags || []).map((t) => <span key={t} className="text-[7px] tracking-[0.15em] uppercase border border-[rgba(201,168,76,0.1)] text-white/25 px-1.5 py-0.5">{t}</span>)}
                      </div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button onClick={() => setEditingProduct(p)} className="w-8 h-8 border border-[rgba(201,168,76,0.2)] flex items-center justify-center text-[#C9A84C] opacity-60 hover:opacity-100 transition-opacity">
                        <Edit2 size={13} />
                      </button>
                      <button onClick={() => setDeleteConfirm(p.id)} className="w-8 h-8 border border-red-500/20 flex items-center justify-center text-red-400 opacity-40 hover:opacity-80 transition-opacity">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* INVENTORY */}
        {activeTab === 'inventory' && (
          <div className="space-y-3">
            <p className="text-[9px] tracking-[0.3em] uppercase text-white/15 mb-6">Edit stock numbers directly — saves to Supabase instantly</p>
            {products.map((p) => (
              <div key={p.id} className="bg-[#0f0f0f] border border-[rgba(201,168,76,0.06)] p-5">
                <div className="flex items-center justify-between mb-4">
                  <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-lg font-light">{p.name}</p>
                  <p className="text-[9px] tracking-[0.15em] uppercase text-[#C9A84C] opacity-40">{p.category}</p>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {ALL_SIZES.map((size) => {
                    const hasSize = (p.sizes || []).includes(size);
                    const stockVal = (p.stock || []).find((s) => s.size === size)?.stock ?? 0;
                    return (
                      <div key={size} className={`border text-center p-2 ${
                        !hasSize ? 'border-white/3 opacity-25' :
                        stockVal === 0 ? 'border-red-500/25 bg-red-500/5' :
                        stockVal <= 3 ? 'border-amber-500/30 bg-amber-500/5' :
                        'border-[rgba(201,168,76,0.12)]'
                      }`}>
                        <p className="text-[8px] tracking-[0.2em] uppercase text-white/30 mb-1">{size}</p>
                        {hasSize ? (
                          <input type="number" min={0} value={stockVal}
                            onChange={async (e) => {
                              await updateStock(p.id, size, Number(e.target.value));
                              showFlash('✓ Stock updated live');
                            }}
                            className={`w-full bg-transparent text-center text-base font-light outline-none ${
                              stockVal === 0 ? 'text-red-400/60' : stockVal <= 3 ? 'text-amber-400/70' : 'text-[#C9A84C]'
                            }`}
                            style={{ fontFamily: 'Cormorant Garamond, serif' }} />
                        ) : (
                          <p className="text-[11px] text-white/12">—</p>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="flex gap-5 mt-3">
                  {[['In Stock','border-[rgba(201,168,76,0.3)]'],['Low ≤3','border-amber-500/40 bg-amber-500/10'],['Out of Stock','border-red-500/30 bg-red-500/8']].map(([l, cls]) => (
                    <div key={l} className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-sm border ${cls}`} />
                      <span className="text-[8px] text-white/20">{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DROPS */}
        {activeTab === 'drops' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-white/20">{drops.length} drops configured</p>
                <p className="text-[9px] text-white/15 mt-0.5">Only the active drop shows on the website</p>
              </div>
              <button
                onClick={() => setEditingDrop({ id: `drop-${Date.now()}`, name: '', targetDate: new Date(Date.now() + 7 * 86400000).toISOString(), active: false, emailList: [] })}
                className="btn-primary flex items-center gap-2 text-[9px]">
                <Plus size={13} /> New Drop
              </button>
            </div>
            <div className="space-y-3">
              {drops.map((drop) => {
                const target = new Date(drop.targetDate);
                const diff = target.getTime() - Date.now();
                const days = Math.max(0, Math.floor(diff / 86400000));
                const hours = Math.max(0, Math.floor((diff % 86400000) / 3600000));
                return (
                  <motion.div key={drop.id} layout className={`bg-[#0f0f0f] border transition-colors ${drop.active ? 'border-[rgba(201,168,76,0.25)]' : 'border-[rgba(201,168,76,0.06)]'}`}>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2 flex-wrap">
                            {drop.active && <span className="text-[7px] tracking-[0.25em] uppercase bg-[#C9A84C] text-black px-2 py-0.5 font-medium">Active</span>}
                            <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-xl font-light">{drop.name || 'Unnamed Drop'}</p>
                          </div>
                          <div className="flex flex-wrap gap-5 mt-1">
                            <div className="flex items-center gap-2 text-[10px] text-white/25">
                              <Calendar size={11} className="text-[#C9A84C] opacity-50" />
                              {target.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                            </div>
                            {diff > 0 ? (
                              <p className="text-[10px] text-[#C9A84C] opacity-60">{days}d {hours}h remaining</p>
                            ) : (
                              <p className="text-[10px] text-red-400/60">Drop has passed</p>
                            )}
                            <div className="flex items-center gap-1.5 text-[10px] text-white/20">
                              <Bell size={10} /> {drop.emailList.length} waitlist
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          <button onClick={() => setEditingDrop(drop)} className="w-8 h-8 border border-[rgba(201,168,76,0.2)] flex items-center justify-center text-[#C9A84C] opacity-60 hover:opacity-100 transition-opacity">
                            <Edit2 size={13} />
                          </button>
                          <button onClick={() => deleteDrop(drop.id)} className="w-8 h-8 border border-red-500/20 flex items-center justify-center text-red-400 opacity-40 hover:opacity-80 transition-opacity">
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                      {drop.emailList.length > 0 && (
                        <div className="mt-4 border-t border-[rgba(201,168,76,0.06)] pt-4">
                          <p className="text-[8px] tracking-[0.3em] uppercase text-[#C9A84C] opacity-50 mb-2">Waitlist ({drop.emailList.length})</p>
                          <div className="flex flex-wrap gap-1.5">
                            {drop.emailList.slice(0, 8).map((e, i) => (
                              <span key={i} className="text-[9px] text-white/25 border border-[rgba(201,168,76,0.08)] px-2 py-0.5">{e}</span>
                            ))}
                            {drop.emailList.length > 8 && <span className="text-[9px] text-white/15">+{drop.emailList.length - 8} more</span>}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
