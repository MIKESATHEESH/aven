'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Eye, EyeOff, Check } from 'lucide-react';

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const rules = [
    { label: '8+ chars', ok: form.password.length >= 8 },
    { label: 'Number', ok: /\d/.test(form.password) },
    { label: 'Match', ok: form.password === form.confirm && form.confirm.length > 0 },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    if (form.password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    setError('');
    setLoading(true);
    const res = await register(form.name, form.email, form.password);
    setLoading(false);
    if (res.success) router.push('/account');
    else setError(res.error || 'Something went wrong.');
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden md:block md:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=90)', filter: 'brightness(0.28)' }} />
        <div style={{ height: 2, background: 'linear-gradient(to right,transparent,rgba(201,168,76,0.5),transparent)', position: 'absolute', top: 0, left: 0, right: 0 }} />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-14 text-center">
          <Link href="/" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '40px', fontWeight: 300, letterSpacing: '0.4em', color: '#F7F5F2', textDecoration: 'none' }}>AVEN</Link>
          <div style={{ height: 1, width: 48, background: 'var(--gold)' }} />
          <p className="text-[11px] text-white/25 leading-relaxed max-w-xs tracking-wide">Join the inner circle — early access to every drop and free express shipping.</p>
        </div>
      </div>

      <div className="w-full md:w-1/2 flex items-center justify-center px-6 sm:px-10 py-16 bg-[#080808]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="w-full max-w-[340px]">
          <div className="md:hidden mb-12 text-center">
            <Link href="/" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '30px', fontWeight: 300, letterSpacing: '0.4em', color: '#F7F5F2', textDecoration: 'none' }}>AVEN</Link>
          </div>

          <p className="section-eyebrow mb-3">New Account</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[40px] text-white mb-10 leading-none">Join AVEN</h1>

          {error && (
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="border border-red-500/20 bg-red-500/5 text-red-400/80 text-[10px] tracking-wide px-4 py-3 mb-7">
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-7">
            {[['name','Full Name','text','Your name'],['email','Email','email','your@email.com']].map(([k,l,t,p]) => (
              <div key={k}>
                <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">{l}</label>
                <input type={t} required value={form[k as keyof typeof form]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className="input-luxury" placeholder={p} />
              </div>
            ))}
            <div>
              <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">Password</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-luxury pr-8" placeholder="8+ characters" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-0 top-3.5 text-white/15 hover:text-[#C9A84C] transition-colors">
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">Confirm Password</label>
              <input type="password" required value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} className="input-luxury" placeholder="Repeat password" />
            </div>
            {form.password.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
                {rules.map((r) => (
                  <div key={r.label} className={`flex items-center gap-1 text-[8px] tracking-wide transition-colors ${r.ok ? 'text-[#C9A84C] opacity-80' : 'text-white/15'}`}>
                    <Check size={8} /> {r.label}
                  </div>
                ))}
              </motion.div>
            )}
            <button type="submit" disabled={loading} className="btn-primary w-full mt-1">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} className="block w-3 h-3 border border-black border-t-transparent rounded-full" />
                  Creating Account
                </span>
              ) : 'Create Account'}
            </button>
          </form>

          <div className="relative my-8">
            <div className="divider" />
            <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#080808] px-4 text-[8px] tracking-[0.35em] uppercase text-white/15">or</span>
          </div>
          <p className="text-center text-[11px] text-white/25">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-[#C9A84C] opacity-70 hover:opacity-100 transition-opacity underline underline-offset-4">Sign In</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
