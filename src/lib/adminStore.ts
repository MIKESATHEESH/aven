'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { products as initialProducts } from '@/data/products';
import type { Product } from '@/data/products';
import { createClient } from './supabase';

export interface DropConfig {
  id: string;
  name: string;
  targetDate: string;
  active: boolean;
  emailList: string[];
}

function rowToProduct(row: any): Product {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    price: row.price,
    originalPrice: row.original_price ?? null,
    category: row.category,
    tags: row.tags ?? [],
    colors: row.colors ?? [],
    colorNames: row.color_names ?? [],
    sizes: row.sizes ?? [],
    stock: row.stock ?? [],
    images: row.images ?? [],
    videos: row.videos ?? [],
    description: row.description ?? '',
    details: row.details ?? [],
    fabric: row.fabric ?? '',
    fit: row.fit ?? '',
    care: row.care ?? '',
    origin: row.origin ?? '',
    featured: row.featured ?? false,
    bestseller: row.bestseller ?? false,
    rating: row.rating ?? 5.0,
    reviewCount: row.review_count ?? 0,
  };
}

function productToRow(p: Product) {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    price: p.price,
    original_price: p.originalPrice,
    category: p.category,
    tags: p.tags,
    colors: p.colors,
    color_names: p.colorNames,
    sizes: p.sizes,
    stock: p.stock,
    images: p.images,
    videos: p.videos ?? [],
    description: p.description,
    details: p.details,
    fabric: p.fabric,
    fit: p.fit,
    care: p.care,
    origin: p.origin,
    featured: p.featured,
    bestseller: p.bestseller,
    rating: p.rating,
    review_count: p.reviewCount,
  };
}

interface AdminState {
  products: Product[];
  drops: DropConfig[];
  dbLoaded: boolean;
  loadFromDB: () => Promise<void>;
  seedIfEmpty: () => Promise<void>;
  addProduct: (p: Product) => Promise<void>;
  updateProduct: (id: string, p: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  updateStock: (productId: string, size: string, stock: number) => Promise<void>;
  addDrop: (d: DropConfig) => void;
  updateDrop: (id: string, d: Partial<DropConfig>) => void;
  deleteDrop: (id: string) => void;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      products: initialProducts,
      dbLoaded: false,
      drops: [
        {
          id: 'drop-1',
          name: 'Volume II — The Night Edit',
          targetDate: new Date(Date.now() + 4 * 86400000 + 14 * 3600000).toISOString(),
          active: true,
          emailList: [],
        },
      ],

      loadFromDB: async () => {
        try {
          const supabase = createClient();
          const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('created_at', { ascending: true });

          if (error) throw error;

          if (data && data.length > 0) {
            // Always use DB data — this is the source of truth
            set({ products: data.map(rowToProduct), dbLoaded: true });
          } else {
            // DB empty — seed initial products
            await get().seedIfEmpty();
          }
        } catch (err) {
          console.error('Failed to load from DB, using local fallback:', err);
          set({ dbLoaded: true }); // still mark loaded so UI shows
        }
      },

      seedIfEmpty: async () => {
        try {
          const supabase = createClient();
          const rows = initialProducts.map(productToRow);
          const { error } = await supabase
            .from('products')
            .upsert(rows, { onConflict: 'id' });
          if (error) throw error;
          set({ products: initialProducts, dbLoaded: true });
        } catch (err) {
          console.error('Failed to seed products:', err);
          set({ dbLoaded: true });
        }
      },

      addProduct: async (p) => {
        try {
          const supabase = createClient();
          const { error } = await supabase
            .from('products')
            .insert(productToRow(p));
          if (error) throw error;
        } catch (err) {
          console.error('Failed to add product:', err);
        }
        set((s) => ({ products: [...s.products, p] }));
      },

      updateProduct: async (id, updated) => {
        const current = get().products.find((p) => p.id === id);
        if (!current) return;
        const merged = { ...current, ...updated };
        try {
          const supabase = createClient();
          const { error } = await supabase
            .from('products')
            .update(productToRow(merged))
            .eq('id', id);
          if (error) throw error;
        } catch (err) {
          console.error('Failed to update product:', err);
        }
        set((s) => ({
          products: s.products.map((p) => (p.id === id ? merged : p)),
        }));
      },

      deleteProduct: async (id) => {
        try {
          const supabase = createClient();
          const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', id);
          if (error) throw error;
        } catch (err) {
          console.error('Failed to delete product:', err);
        }
        set((s) => ({ products: s.products.filter((p) => p.id !== id) }));
      },

      updateStock: async (productId, size, stock) => {
        const current = get().products.find((p) => p.id === productId);
        if (!current) return;
        const newStock = current.stock.map((s) =>
          s.size === size ? { ...s, stock } : s
        );
        const merged = { ...current, stock: newStock };
        try {
          const supabase = createClient();
          await supabase
            .from('products')
            .update({ stock: newStock })
            .eq('id', productId);
        } catch (err) {
          console.error('Failed to update stock:', err);
        }
        set((s) => ({
          products: s.products.map((p) => (p.id === productId ? merged : p)),
        }));
      },

      addDrop: (d) => set((s) => ({ drops: [...s.drops, d] })),
      updateDrop: (id, d) =>
        set((s) => ({ drops: s.drops.map((dr) => (dr.id === id ? { ...dr, ...d } : dr)) })),
      deleteDrop: (id) =>
        set((s) => ({ drops: s.drops.filter((d) => d.id !== id) })),
    }),
    {
      name: 'aven-admin-v3',
      // Only persist drops locally — products always come from Supabase
      partialize: (s) => ({ drops: s.drops }),
    }
  )
);
