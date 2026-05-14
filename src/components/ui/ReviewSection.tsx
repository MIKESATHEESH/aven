'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  size: string;
  body: string;
  verified: boolean;
}

const DEMO_REVIEWS: Review[] = [
  { id: '1', name: 'Arjun M.', rating: 5, date: '2024-11-12', size: 'M', body: 'Genuinely the best tee I own. The weight is incredible, collar hasn\'t deformed after 20 washes. AVEN gets it.', verified: true },
  { id: '2', name: 'Priya S.', rating: 5, date: '2024-11-08', size: 'S', body: 'Ordered hesitantly at this price point. Was not disappointed. The fabric feels like nothing else. Already ordered two more.', verified: true },
  { id: '3', name: 'Rahul K.', rating: 4, date: '2024-10-30', size: 'L', body: 'Fit is perfect, oversized but structured. Only reason not 5 stars is the delivery took longer than expected. Product itself is 10/10.', verified: true },
  { id: '4', name: 'Sneha T.', rating: 5, date: '2024-10-22', size: 'XS', body: 'The packaging alone tells you this is a premium brand. The tee is gorgeous. Wearing it feels like a statement.', verified: true },
  { id: '5', name: 'Dev R.', rating: 5, date: '2024-10-15', size: 'XL', body: 'I have tees from international luxury brands. This competes. India finally has its answer to the premium basics market.', verified: true },
];

function StarRow({ rating, interactive = false, onChange }: { rating: number; interactive?: boolean; onChange?: (r: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map((star) => (
        <button key={star} type="button"
          onClick={() => interactive && onChange?.(star)}
          onMouseEnter={() => interactive && setHovered(star)}
          onMouseLeave={() => interactive && setHovered(0)}
          className={interactive ? 'transition-transform hover:scale-110' : ''}
          disabled={!interactive}>
          <Star size={14}
            className={`${(hovered || rating) >= star ? 'fill-[#C9A84C] text-[#C9A84C]' : 'text-white/15'} transition-colors`} />
        </button>
      ))}
    </div>
  );
}

export default function ReviewSection({ productId, rating, reviewCount }: { productId: string; rating: number; reviewCount: number }) {
  const [showForm, setShowForm] = useState(false);
  const [reviews, setReviews] = useState<Review[]>(DEMO_REVIEWS);
  const [newReview, setNewReview] = useState({ name: '', rating: 0, size: '', body: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.rating || !newReview.body || !newReview.name) return;
    const review: Review = {
      id: Date.now().toString(),
      name: newReview.name,
      rating: newReview.rating,
      date: new Date().toISOString().split('T')[0],
      size: newReview.size || 'M',
      body: newReview.body,
      verified: false,
    };
    setReviews([review, ...reviews]);
    setSubmitted(true);
    setShowForm(false);
    setNewReview({ name: '', rating: 0, size: '', body: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const dist = [5,4,3,2,1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
    pct: Math.round((reviews.filter((r) => r.rating === star).length / reviews.length) * 100),
  }));

  return (
    <section className="border-t border-[rgba(201,168,76,0.08)] py-16 px-4 sm:px-8 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="section-eyebrow mb-3">Customer Reviews</p>
            <div className="flex items-baseline gap-4">
              <span style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-5xl text-white font-light">{avgRating.toFixed(1)}</span>
              <div>
                <StarRow rating={Math.round(avgRating)} />
                <p className="text-[10px] text-white/25 mt-1">{reviews.length} reviews</p>
              </div>
            </div>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn-outline text-[9px] self-start sm:self-auto">
            Write a Review
          </button>
        </div>

        {/* Rating distribution */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 mb-12">
          <div className="space-y-2">
            {dist.map((d) => (
              <div key={d.star} className="flex items-center gap-3">
                <span className="text-[10px] text-white/30 w-3">{d.star}</span>
                <Star size={10} className="text-[#C9A84C] fill-[#C9A84C] flex-shrink-0" />
                <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: `${d.pct}%` }} viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: d.star * 0.05 }}
                    className="h-full rounded-full" style={{ background: 'var(--gold)' }} />
                </div>
                <span className="text-[9px] text-white/20 w-6 text-right">{d.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Write review form */}
        <AnimatePresence>
          {showForm && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden mb-10">
              <form onSubmit={handleSubmit} className="border border-[rgba(201,168,76,0.12)] p-6 sm:p-8 space-y-6 bg-[rgba(201,168,76,0.02)]">
                <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.4),transparent)', marginBottom: 16 }} />
                <p style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-2xl font-light">Share Your Experience</p>
                <div>
                  <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">Your Rating</label>
                  <StarRow rating={newReview.rating} interactive onChange={(r) => setNewReview({ ...newReview, rating: r })} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">Name</label>
                    <input required value={newReview.name} onChange={(e) => setNewReview({ ...newReview, name: e.target.value })} className="input-luxury" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">Size Purchased</label>
                    <select value={newReview.size} onChange={(e) => setNewReview({ ...newReview, size: e.target.value })} className="input-luxury">
                      <option value="" style={{ background: '#1a1a1a' }}>Select size</option>
                      {['XS','S','M','L','XL','XXL'].map((s) => <option key={s} value={s} style={{ background: '#1a1a1a' }}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[8px] tracking-[0.35em] uppercase text-[#C9A84C] opacity-50 mb-3">Review</label>
                  <textarea required value={newReview.body} onChange={(e) => setNewReview({ ...newReview, body: e.target.value })} rows={4} className="input-luxury resize-none" placeholder="Tell us about your experience..." />
                </div>
                <div className="flex gap-3">
                  <button type="submit" className="btn-primary">Submit Review</button>
                  <button type="button" onClick={() => setShowForm(false)} className="btn-outline">Cancel</button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {submitted && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            className="border border-[rgba(201,168,76,0.3)] bg-[rgba(201,168,76,0.05)] text-[#C9A84C] text-[10px] tracking-wide px-5 py-3 mb-8">
            ✓ Thank you for your review!
          </motion.div>
        )}

        {/* Reviews list */}
        <div className="space-y-8">
          {reviews.map((review, i) => (
            <motion.div key={review.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="border-b border-[rgba(201,168,76,0.06)] pb-8">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <p className="text-[12px] text-white font-medium">{review.name}</p>
                    {review.verified && (
                      <span className="text-[7px] tracking-[0.2em] uppercase text-[#C9A84C] opacity-60 border border-[rgba(201,168,76,0.2)] px-2 py-0.5">Verified</span>
                    )}
                  </div>
                  <StarRow rating={review.rating} />
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[9px] text-white/20">{new Date(review.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                  <p className="text-[9px] text-[#C9A84C] opacity-40 mt-0.5">Size: {review.size}</p>
                </div>
              </div>
              <p className="text-[12px] sm:text-[13px] leading-relaxed text-white/35">{review.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
