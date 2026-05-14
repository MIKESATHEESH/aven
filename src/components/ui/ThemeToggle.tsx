'use client';

import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useThemeStore } from '@/lib/themeStore';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();
  const isLight = theme === 'light';

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-1.5 group"
      aria-label={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
      title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
    >
      {/* Toggle pill */}
      <div
        className="relative w-11 h-6 rounded-full border transition-all duration-300 flex items-center px-0.5"
        style={{
          background: isLight ? 'rgba(201,168,76,0.15)' : 'rgba(201,168,76,0.05)',
          borderColor: isLight ? 'rgba(201,168,76,0.5)' : 'rgba(201,168,76,0.25)',
        }}
      >
        <motion.div
          className="w-4 h-4 rounded-full flex items-center justify-center z-10 flex-shrink-0"
          style={{ background: '#C9A84C' }}
          animate={{ x: isLight ? 20 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          {isLight
            ? <Sun size={9} className="text-black" strokeWidth={2.5} />
            : <Moon size={9} className="text-black" strokeWidth={2.5} />
          }
        </motion.div>
      </div>
    </button>
  );
}
