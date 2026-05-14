'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase';
import { Eye, EyeOff } from 'lucide-react';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) { setError('Passwords do not match.'); return; }
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    setLoading(true);
    setError('');
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) { setError(error.message); return; }
    setDone(true);
    setTimeout(() => router.push('/auth/login'), 3000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5 bg-[#080808]">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="w-full max-w-sm">
        <div className="text-center mb-10">
          <Link href="/" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', fontWeight: 300, letterSpacing: '0.4em', color: '#C9A84C', textDecoration: 'none' }}>AVEN</Link>
        </div>

        {!done ? (
          <>
            <p className="section-eyebrow mb-3">New Password</p>
            <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[38px] text-white mb-8 leading-none">Reset Password</h1>

            {error && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="border border-red-500/20 bg-red-500/5 text-red-400/80 text-[10px] tracking-wide px-4 py-3 mb-6">
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">New Password</label>
                <div className="relative">
                  <input type={showPw ? 'text' : 'password'} required value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-luxury pr-8" placeholder="8+ characters" />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-0 top-3.5 text-white/15 hover:text-[#C9A84C] transition-colors">
                    {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">Confirm Password</label>
                <input type="password" required value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className="input-luxury" placeholder="Repeat password" />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? 'Updating...' : 'Update Password'}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <div className="w-12 h-12 border border-[rgba(201,168,76,0.3)] flex items-center justify-center mx-auto mb-5 rotate-45">
              <span className="text-[#C9A84C] -rotate-45">✓</span>
            </div>
            <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-2xl font-light mb-3">Password Updated</p>
            <p className="text-[11px] text-white/30 mb-6">Redirecting you to login…</p>
            <Link href="/auth/login" className="btn-primary w-full">Go to Login</Link>
          </div>
        )}
      </motion.div>
    </div>
  );
}
