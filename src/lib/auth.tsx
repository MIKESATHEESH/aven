'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { createClient } from './supabase';

export interface OrderItem {
  name: string;
  size: string;
  colorName: string;
  quantity: number;
  price: number;
  image: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: OrderItem[];
  total: number;
  address: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  orders: Order[];
}

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  addOrder: (order: Omit<Order, 'id' | 'date' | 'status'>) => Promise<void>;
  updateUser: (data: Partial<Pick<User, 'name' | 'email'>>) => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  // Helper: fetch profile + orders from DB and build User object
  const fetchFullUser = async (authUser: { id: string; email?: string }) => {
    // Get profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authUser.id)
      .single();

    // Get orders
    const { data: ordersData } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .eq('user_id', authUser.id)
      .order('created_at', { ascending: false });

    const orders: Order[] = (ordersData || []).map((o: any) => ({
      id: o.order_number,
      date: o.created_at,
      status: o.status,
      total: o.total,
      address: o.address,
      items: (o.order_items || []).map((i: any) => ({
        name: i.name,
        size: i.size,
        colorName: i.color_name,
        quantity: i.quantity,
        price: i.price,
        image: i.image,
      })),
    }));

    return {
      id: authUser.id,
      name: profile?.name || authUser.email?.split('@')[0] || 'AVEN Member',
      email: authUser.email || '',
      createdAt: profile?.created_at || new Date().toISOString(),
      orders,
    };
  };

  // On mount — check if user is already logged in (persists across sessions)
  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const fullUser = await fetchFullUser(session.user);
        setUser(fullUser);
      }
      setLoading(false);
    };
    init();

    // Listen for auth changes (login/logout from any tab)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const fullUser = await fetchFullUser(session.user);
        setUser(fullUser);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      if (error.message.includes('Invalid login credentials') || error.message.includes('invalid_credentials')) {
        // Check if user exists by trying to look them up
        return { success: false, error: 'No AVEN account found with this email, or your password is incorrect.' };
      }
      if (error.message.includes('Email not confirmed')) return { success: false, error: 'Please confirm your email first. Check your inbox.' };
      if (error.message.includes('Too many requests')) return { success: false, error: 'Too many attempts. Please wait a few minutes and try again.' };
      return { success: false, error: error.message };
    }
    if (data.user) {
      const fullUser = await fetchFullUser(data.user);
      setUser(fullUser);
    }
    return { success: true };
  };

  const register = async (name: string, email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) {
      if (error.message.includes('already registered')) return { success: false, error: 'An account with this email already exists.' };
      return { success: false, error: error.message };
    }
    if (data.user) {
      // Save name and email to profiles table
      await supabase.from('profiles').upsert({
        id: data.user.id,
        name,
        email: email.toLowerCase(),
        created_at: new Date().toISOString(),
      });
      const fullUser = await fetchFullUser(data.user);
      setUser(fullUser);
    }
    return { success: true };
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const addOrder = async (orderData: Omit<Order, 'id' | 'date' | 'status'>) => {
    if (!user) return;
    const orderNumber = `AVN-${Math.floor(10000 + Math.random() * 90000)}`;

    // Insert order
    const { data: newOrder, error } = await supabase.from('orders').insert({
      user_id: user.id,
      order_number: orderNumber,
      status: 'Processing',
      total: orderData.total,
      address: orderData.address,
      created_at: new Date().toISOString(),
    }).select().single();

    if (error || !newOrder) return;

    // Insert order items
    await supabase.from('order_items').insert(
      orderData.items.map((item) => ({
        order_id: newOrder.id,
        name: item.name,
        size: item.size,
        color_name: item.colorName,
        quantity: item.quantity,
        price: item.price,
        image: item.image,
      }))
    );

    // Refresh user orders
    const refreshed = await fetchFullUser({ id: user.id, email: user.email });
    setUser(refreshed);
  };

  const updateUser = async (data: Partial<Pick<User, 'name' | 'email'>>) => {
    if (!user) return;
    await supabase.from('profiles').update(data).eq('id', user.id);
    if (data.email) {
      await supabase.auth.updateUser({ email: data.email });
    }
    setUser({ ...user, ...data });
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, addOrder, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
