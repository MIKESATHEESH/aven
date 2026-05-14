'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, RefreshCw } from 'lucide-react';

interface QuizResult {
  size: string;
  note: string;
}

function getRecommendation(heightCm: number, weightKg: number, fit: string): QuizResult {
  // BMI-like sizing logic
  const bmi = weightKg / ((heightCm / 100) ** 2);

  let baseSize = '';
  if (heightCm < 162) {
    baseSize = weightKg < 55 ? 'XS' : weightKg < 68 ? 'S' : weightKg < 80 ? 'M' : 'L';
  } else if (heightCm < 170) {
    baseSize = weightKg < 60 ? 'S' : weightKg < 73 ? 'M' : weightKg < 88 ? 'L' : 'XL';
  } else if (heightCm < 178) {
    baseSize = weightKg < 65 ? 'S' : weightKg < 78 ? 'M' : weightKg < 93 ? 'L' : 'XL';
  } else if (heightCm < 186) {
    baseSize = weightKg < 72 ? 'M' : weightKg < 86 ? 'L' : weightKg < 100 ? 'XL' : 'XXL';
  } else {
    baseSize = weightKg < 80 ? 'L' : weightKg < 96 ? 'XL' : 'XXL';
  }

  // Adjust for fit preference
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const idx = sizes.indexOf(baseSize);

  let finalSize = baseSize;
  let note = '';

  if (fit === 'slim') {
    finalSize = idx > 0 ? sizes[idx - 1] : baseSize;
    note = 'Sized down for a cleaner, more fitted silhouette.';
  } else if (fit === 'oversized') {
    finalSize = idx < sizes.length - 1 ? sizes[idx + 1] : baseSize;
    note = 'Sized up for the relaxed, dropped-shoulder AVEN drape.';
  } else {
    note = 'True to size for a structured, regular fit.';
  }

  return { size: finalSize, note };
}

export default function SizeQuiz({ open, onClose, onSelect }: {
  open: boolean;
  onClose: () => void;
  onSelect?: (size: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [fit, setFit] = useState('');
  const [result, setResult] = useState<QuizResult | null>(null);

  const reset = () => {
    setStep(0); setHeight(''); setWeight(''); setFit(''); setResult(null);
  };

  const handleClose = () => { reset(); onClose(); };

  const calculate = () => {
    const h = Number(height);
    const w = Number(weight);
    if (!h || !w || !fit) return;
    setResult(getRecommendation(h, w, fit));
    setStep(3);
  };

  const fitOptions = [
    { id: 'slim', label: 'Slim', desc: 'Clean, tailored close to body' },
    { id: 'regular', label: 'Regular', desc: 'Structured, true to measurements' },
    { id: 'oversized', label: 'Oversized', desc: 'Relaxed, dropped shoulder drape' },
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-[500] bg-[#080808]/85 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={handleClose} />
          <motion.div
            className="fixed z-[501] inset-x-4 sm:inset-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-md bg-[#111] border border-[rgba(201,168,76,0.15)]"
            style={{ top: '50%', transform: 'translate(-50%, -50%)', position: 'fixed', left: '50%' }}
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.35 }}
          >
            <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.6),transparent)' }} />

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(201,168,76,0.08)]">
              <div>
                <p className="section-eyebrow mb-1">Find Your Fit</p>
                <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-2xl font-light">
                  Size Recommendation
                </p>
              </div>
              <button onClick={handleClose} className="text-white/25 hover:text-white transition-colors p-1"><X size={18} /></button>
            </div>

            {/* Progress dots */}
            {step < 3 && (
              <div className="flex gap-2 px-6 pt-5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className={`h-0.5 flex-1 transition-all duration-500 ${i <= step ? 'bg-[#C9A84C]' : 'bg-white/10'}`} />
                ))}
              </div>
            )}

            <div className="px-6 py-7">
              <AnimatePresence mode="wait">
                {/* Step 0 — Height */}
                {step === 0 && (
                  <motion.div key="height" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                    <p className="text-[9px] tracking-[0.4em] uppercase text-[#C9A84C] opacity-60 mb-2">Step 1 of 3</p>
                    <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-3xl font-light mb-6">What's your height?</p>
                    <div className="flex items-end gap-3">
                      <div className="flex-1">
                        <input
                          type="number"
                          value={height}
                          onChange={(e) => setHeight(e.target.value)}
                          placeholder="e.g. 175"
                          className="input-luxury text-center text-2xl"
                          style={{ fontFamily: 'Cormorant Garamond, serif' }}
                          autoFocus
                          onKeyDown={(e) => e.key === 'Enter' && height && setStep(1)}
                        />
                      </div>
                      <span className="text-[11px] tracking-[0.3em] uppercase text-white/30 mb-3">cm</span>
                    </div>
                    <p className="text-[10px] text-white/20 mt-2">e.g. 5'9" = 175cm · 6'0" = 183cm</p>
                    <button onClick={() => height && setStep(1)} disabled={!height}
                      className={`btn-primary w-full mt-7 flex items-center justify-center gap-2 ${!height ? 'opacity-40 pointer-events-none' : ''}`}>
                      Next <ChevronRight size={14} />
                    </button>
                  </motion.div>
                )}

                {/* Step 1 — Weight */}
                {step === 1 && (
                  <motion.div key="weight" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                    <p className="text-[9px] tracking-[0.4em] uppercase text-[#C9A84C] opacity-60 mb-2">Step 2 of 3</p>
                    <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-3xl font-light mb-6">What's your weight?</p>
                    <div className="flex items-end gap-3">
                      <div className="flex-1">
                        <input
                          type="number"
                          value={weight}
                          onChange={(e) => setWeight(e.target.value)}
                          placeholder="e.g. 72"
                          className="input-luxury text-center text-2xl"
                          style={{ fontFamily: 'Cormorant Garamond, serif' }}
                          autoFocus
                          onKeyDown={(e) => e.key === 'Enter' && weight && setStep(2)}
                        />
                      </div>
                      <span className="text-[11px] tracking-[0.3em] uppercase text-white/30 mb-3">kg</span>
                    </div>
                    <div className="flex gap-3 mt-7">
                      <button onClick={() => setStep(0)} className="btn-outline flex-1 text-[9px]">Back</button>
                      <button onClick={() => weight && setStep(2)} disabled={!weight}
                        className={`btn-primary flex-1 flex items-center justify-center gap-2 ${!weight ? 'opacity-40 pointer-events-none' : ''}`}>
                        Next <ChevronRight size={14} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 2 — Fit */}
                {step === 2 && (
                  <motion.div key="fit" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                    <p className="text-[9px] tracking-[0.4em] uppercase text-[#C9A84C] opacity-60 mb-2">Step 3 of 3</p>
                    <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-3xl font-light mb-6">How do you like your fit?</p>
                    <div className="space-y-2">
                      {fitOptions.map((option) => (
                        <button key={option.id} onClick={() => setFit(option.id)}
                          className={`w-full text-left px-5 py-4 border transition-all ${
                            fit === option.id
                              ? 'border-[#C9A84C] bg-[rgba(201,168,76,0.06)]'
                              : 'border-[rgba(201,168,76,0.1)] hover:border-[rgba(201,168,76,0.3)]'
                          }`}>
                          <p className={`text-[11px] tracking-[0.2em] uppercase font-medium mb-0.5 ${fit === option.id ? 'text-[#C9A84C]' : 'text-white/60'}`}>{option.label}</p>
                          <p className="text-[11px] text-white/25">{option.desc}</p>
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-3 mt-7">
                      <button onClick={() => setStep(1)} className="btn-outline flex-1 text-[9px]">Back</button>
                      <button onClick={calculate} disabled={!fit}
                        className={`btn-primary flex-1 ${!fit ? 'opacity-40 pointer-events-none' : ''}`}>
                        Get My Size
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Result */}
                {step === 3 && result && (
                  <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
                    <div className="text-center py-4">
                      <p className="text-[9px] tracking-[0.4em] uppercase text-[#C9A84C] opacity-60 mb-5">Your Recommended Size</p>
                      <motion.div
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                        className="w-28 h-28 border-2 border-[#C9A84C] flex items-center justify-center mx-auto mb-5"
                      >
                        <span style={{ fontFamily: 'Cormorant Garamond, serif', color: '#C9A84C' }} className="text-5xl font-light">
                          {result.size}
                        </span>
                      </motion.div>
                      <p className="text-[12px] text-white/40 leading-relaxed max-w-xs mx-auto mb-2">{result.note}</p>
                      <p className="text-[10px] text-white/20 mb-7">Based on {height}cm · {weight}kg · {fit} fit</p>

                      <div className="flex gap-3">
                        <button onClick={reset} className="btn-outline flex-1 text-[9px] flex items-center justify-center gap-2">
                          <RefreshCw size={12} /> Retake
                        </button>
                        {onSelect && (
                          <button onClick={() => { onSelect(result.size); handleClose(); }}
                            className="btn-primary flex-1 text-[9px]">
                            Select {result.size}
                          </button>
                        )}
                        {!onSelect && (
                          <button onClick={handleClose} className="btn-primary flex-1 text-[9px]">Done</button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
