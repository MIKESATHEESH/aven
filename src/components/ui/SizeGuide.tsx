'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const measurements = [
  { size: 'XS', chest: '86–91', shoulder: '42', length: '69', sleeve: '60' },
  { size: 'S',  chest: '91–96', shoulder: '44', length: '71', sleeve: '61' },
  { size: 'M',  chest: '96–101', shoulder: '46', length: '73', sleeve: '62' },
  { size: 'L',  chest: '101–106', shoulder: '48', length: '75', sleeve: '63' },
  { size: 'XL', chest: '106–111', shoulder: '50', length: '77', sleeve: '64' },
  { size: 'XXL',chest: '111–116', shoulder: '52', length: '79', sleeve: '65' },
];

export default function SizeGuide({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-[500] bg-[#080808]/80 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} />
          <motion.div
            className="fixed z-[501] inset-x-4 top-1/2 -translate-y-1/2 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-xl bg-[#111] border border-[rgba(201,168,76,0.15)]"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: '-50%' }} exit={{ opacity: 0, y: 24 }}
            style={{ top: '50%' }}
            transition={{ duration: 0.4, ease: [0.25,0.46,0.45,0.94] }}>
            <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.5),transparent)' }} />
            <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(201,168,76,0.08)]">
              <div>
                <p className="section-eyebrow mb-1">Size Chart</p>
                <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-2xl font-light">Find Your Fit</p>
              </div>
              <button onClick={onClose} className="text-white/25 hover:text-white transition-colors p-1"><X size={18} /></button>
            </div>
            <div className="px-6 py-5 overflow-x-auto">
              <p className="text-[9px] tracking-[0.3em] uppercase text-[#C9A84C] opacity-60 mb-4">All measurements in centimetres</p>
              <table className="w-full text-left" style={{ minWidth: 360 }}>
                <thead>
                  <tr className="border-b border-[rgba(201,168,76,0.08)]">
                    {['Size', 'Chest', 'Shoulder', 'Length', 'Sleeve'].map((h) => (
                      <th key={h} className="pb-3 text-[8px] tracking-[0.3em] uppercase text-[#C9A84C] opacity-50 font-normal pr-4">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {measurements.map((row, i) => (
                    <tr key={row.size} className={`border-b border-[rgba(201,168,76,0.05)] ${i % 2 === 0 ? '' : 'bg-[rgba(201,168,76,0.02)]'}`}>
                      <td className="py-3 text-[12px] text-[#C9A84C] font-medium pr-4">{row.size}</td>
                      <td className="py-3 text-[11px] text-white/40 pr-4">{row.chest}</td>
                      <td className="py-3 text-[11px] text-white/40 pr-4">{row.shoulder}</td>
                      <td className="py-3 text-[11px] text-white/40 pr-4">{row.length}</td>
                      <td className="py-3 text-[11px] text-white/40">{row.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 pb-6">
              <p className="text-[10px] text-white/20 leading-relaxed">
                AVEN fits are intentionally generous. If between sizes, size down for a cleaner silhouette. All measurements are of the garment, not the body.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
