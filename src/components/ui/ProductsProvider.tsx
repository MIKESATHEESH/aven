'use client';

import { useEffect } from 'react';
import { useAdminStore } from '@/lib/adminStore';

export default function ProductsProvider({ children }: { children: React.ReactNode }) {
  const { loadFromDB } = useAdminStore();

  useEffect(() => {
    // Always load fresh from Supabase on every page load
    // This ensures admin changes reflect everywhere instantly
    loadFromDB();
  }, []);

  return <>{children}</>;
}
