'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useAdminStore } from '@/lib/adminStore';

function getTimeLeft(target: Date) {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, mins: 0, secs: 0, over: true };
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    mins: Math.floor((diff % 3600000) / 60000),
    secs: Math.floor((diff % 60000) / 1000),
    over: false,
  };
}

export default function DropCountdown() {
  const { drops, updateDrop } = useAdminStore();
  const activeDrop = drops.find((d) => d.active);

  const [time, setTime] = useState(() =>
    activeDrop ? getTimeLeft(new Date(activeDrop.targetDate)) : null
  );
  const [visible, setVisible] = useState(true);
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    if (!activeDrop) return;
    const t = setInterval(() => setTime(getTimeLeft(new Date(activeDrop.targetDate))), 1000);
    return () => clearInterval(t);
  }, [activeDrop?.targetDate]);

  if (!activeDrop || !visible || !time || time.over) return null;

  const pad = (n: number) => String(n).padStart(2, '0');

  const handleJoin = () => {
    if (!email || !email.includes('@')) return;
    // Save email to the drop's waitlist in admin store
    const current = activeDrop.emailList || [];
    if (!current.includes(email)) {
      updateDrop(activeDrop.id, { emailList: [...current, email] });
    }
    setJoined(true);
    setEmail('');
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ duration: 0.5, delay: 4 }}
        className="fixed bottom-20 sm:bottom-24 left-4 right-4 sm:left-auto sm:right-8 sm:w-80 z-[800] border border-[rgba(201,168,76,0.2)] bg-[#0f0f0f]"
      >
        <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.6),transparent)' }} />
        <div className="p-5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="section-eyebrow mb-1">Next Drop</p>
              <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-lg font-light leading-tight">
                {activeDrop.name}
              </p>
            </div>
            <button onClick={() => setVisible(false)} className="text-white/20 hover:text-white transition-colors p-0.5 flex-shrink-0">
              <X size={14} />
            </button>
          </div>

          {/* Countdown */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {[['days', time.days], ['hrs', time.hours], ['min', time.mins], ['sec', time.secs]].map(([label, val]) => (
              <div key={label as string} className="text-center border border-[rgba(201,168,76,0.1)] py-2">
                <p style={{ fontFamily: 'Cormorant Garamond, serif', color: '#C9A84C' }} className="text-2xl font-light leading-none">
                  {pad(val as number)}
                </p>
                <p className="text-[7px] tracking-[0.25em] uppercase text-white/20 mt-1">{label}</p>
              </div>
            ))}
          </div>

          {/* Email signup */}
          {!joined ? (
            <div className="flex gap-0">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
                placeholder="Get early access"
                className="flex-1 bg-[#1a1a1a] border border-[rgba(201,168,76,0.12)] border-r-0 text-white text-[10px] px-3 py-2.5 outline-none placeholder:text-white/15 min-w-0 focus:border-[rgba(201,168,76,0.3)] transition-colors"
              />
              <button
                onClick={handleJoin}
                className="bg-[#C9A84C] text-black text-[8px] tracking-[0.25em] uppercase px-3 py-2.5 font-medium hover:bg-[#E2C07A] transition-colors flex-shrink-0"
              >
                Notify
              </button>
            </div>
          ) : (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="text-[10px] text-[#C9A84C] opacity-70 text-center py-1">
              ✓ You'll be first to know
            </motion.p>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
