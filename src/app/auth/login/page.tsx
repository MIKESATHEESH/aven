'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { createClient } from '@/lib/supabase';
import { Eye, EyeOff, X } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Forgot password state
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotError, setForgotError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await login(form.email, form.password);
    setLoading(false);
    if (res.success) {
      router.push('/account');
    } else {
      // FIX 5: Better error messages
      if (res.error?.includes('No account') || res.error?.includes('Invalid login') || res.error?.includes('invalid')) {
        setError('No AVEN account found with this email. Please create an account first.');
      } else if (res.error?.includes('password') || res.error?.includes('Password')) {
        setError('Incorrect password. Try again or reset your password below.');
      } else {
        setError(res.error || 'Something went wrong. Please try again.');
      }
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotLoading(true);
    setForgotError('');
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(forgotEmail, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      });
      if (error) {
        setForgotError('Could not send reset email. Please check the address and try again.');
      } else {
        setForgotSent(true);
      }
    } catch {
      setForgotError('Something went wrong. Please try again.');
    }
    setForgotLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left visual */}
      <div className="hidden md:block md:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&q=90)', filter: 'brightness(0.3)' }} />
        <div style={{ height: 2, background: 'linear-gradient(to right,transparent,rgba(201,168,76,0.5),transparent)', position: 'absolute', top: 0, left: 0, right: 0 }} />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-12 text-center">
          <Link href="/" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '40px', fontWeight: 300, letterSpacing: '0.4em', color: '#F7F5F2', textDecoration: 'none' }}>AVEN</Link>
          <div style={{ height: 1, width: 48, background: 'var(--gold)' }} />
          <p className="text-[9px] tracking-[0.45em] uppercase text-[#C9A84C] opacity-60">Crafted for Presence</p>
        </div>
      </div>

      {/* Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6 sm:px-10 py-16 bg-[#080808]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="w-full max-w-[340px]">
          <div className="md:hidden mb-12 text-center">
            <Link href="/" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '30px', fontWeight: 300, letterSpacing: '0.4em', color: '#F7F5F2', textDecoration: 'none' }}>AVEN</Link>
          </div>

          <p className="section-eyebrow mb-3">Welcome Back</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[40px] text-white mb-10 leading-none">Sign In</h1>

          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="border border-red-500/20 bg-red-500/5 text-red-400/80 text-[10px] tracking-wide px-4 py-3 mb-7 leading-relaxed">
                {error}
                {error.includes('create an account') && (
                  <div className="mt-2">
                    <Link href="/auth/register" className="text-[#C9A84C] opacity-80 hover:opacity-100 underline underline-offset-2">
                      Create Account →
                    </Link>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">Email</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-luxury" placeholder="your@email.com" />
            </div>
            <div>
              <div className="flex justify-between mb-3">
                <label className="text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50">Password</label>
                <button type="button" onClick={() => { setShowForgot(true); setForgotEmail(form.email); }}
                  className="text-[8px] tracking-[0.2em] uppercase text-[#C9A84C] opacity-50 hover:opacity-100 transition-opacity underline underline-offset-2">
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-luxury pr-8" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-0 top-3.5 text-white/15 hover:text-[#C9A84C] transition-colors">
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full mt-1">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} className="block w-3 h-3 border border-black border-t-transparent rounded-full" />
                  Signing in
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          <div className="relative my-8">
            <div className="divider" />
            <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#080808] px-4 text-[8px] tracking-[0.35em] uppercase text-white/15">or</span>
          </div>
          <p className="text-center text-[11px] text-white/25">
            New to AVEN?{' '}
            <Link href="/auth/register" className="text-[#C9A84C] opacity-70 hover:opacity-100 transition-opacity underline underline-offset-4">Create Account</Link>
          </p>
        </motion.div>
      </div>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {showForgot && (
          <>
            <motion.div className="fixed inset-0 z-[500] bg-[#080808]/85 backdrop-blur-sm"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => { setShowForgot(false); setForgotSent(false); setForgotError(''); }} />
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
              className="fixed z-[501] inset-x-4 sm:inset-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-sm bg-[#111] border border-[rgba(201,168,76,0.15)]"
              style={{ top: '50%', transform: 'translate(-50%,-50%)', left: '50%', position: 'fixed' }}
            >
              <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.5),transparent)' }} />
              <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(201,168,76,0.08)]">
                <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-2xl font-light">Reset Password</p>
                <button type="button" onClick={() => { setShowForgot(false); setForgotSent(false); setForgotError(''); }}
                  className="text-white/25 hover:text-white transition-colors p-1"><X size={18} /></button>
              </div>
              <div className="px-6 py-6">
                {!forgotSent ? (
                  <>
                    <p className="text-[12px] text-white/35 leading-relaxed mb-6">
                      Enter your email and we'll send you a link to reset your password.
                    </p>
                    {forgotError && (
                      <p className="text-red-400/70 text-[10px] mb-4 leading-relaxed">{forgotError}</p>
                    )}
                    <form onSubmit={handleForgotPassword} className="space-y-5">
                      <div>
                        <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">Email Address</label>
                        <input type="email" required value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} className="input-luxury" placeholder="your@email.com" />
                      </div>
                      <div className="flex gap-3">
                        <button type="button" onClick={() => { setShowForgot(false); setForgotSent(false); }} className="btn-outline flex-1 text-[9px]">Cancel</button>
                        <button type="submit" disabled={forgotLoading} className="btn-primary flex-1 text-[9px]">
                          {forgotLoading ? 'Sending...' : 'Send Reset Link'}
                        </button>
                      </div>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-4">
                    <div className="w-10 h-10 border border-[rgba(201,168,76,0.3)] flex items-center justify-center mx-auto mb-4">
                      <span className="text-[#C9A84C] text-lg">✓</span>
                    </div>
                    <p className="text-[13px] text-white/50 mb-1">Reset link sent to</p>
                    <p className="text-[13px] text-white/70 font-medium mb-6">{forgotEmail}</p>
                    <p className="text-[11px] text-white/25 mb-6 leading-relaxed">Check your inbox and click the link to set a new password. Check spam if you don't see it.</p>
                    <button onClick={() => { setShowForgot(false); setForgotSent(false); }} className="btn-outline w-full text-[9px]">Back to Login</button>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
