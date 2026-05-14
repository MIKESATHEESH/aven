'use client';

import { useEffect } from 'react';
import { useThemeStore } from '@/lib/themeStore';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useThemeStore();

  useEffect(() => {
    const body = document.body;
    if (theme === 'light') {
      body.classList.add('light-mode');
      body.style.backgroundColor = '#F0EDE8';
      body.style.color = '#1a1a1a';
    } else {
      body.classList.remove('light-mode');
      body.style.backgroundColor = '#080808';
      body.style.color = '#F7F5F2';
    }
  }, [theme]);

  // Apply on first render too
  useEffect(() => {
    const saved = localStorage.getItem('aven-theme');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const t = parsed?.state?.theme;
        if (t === 'light') {
          document.body.classList.add('light-mode');
          document.body.style.backgroundColor = '#F0EDE8';
          document.body.style.color = '#1a1a1a';
        }
      } catch {}
    }
  }, []);

  return <>{children}</>;
}
