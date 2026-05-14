'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';

const posts = [
  {
    id: 1,
    slug: 'why-fabric-weight-matters',
    category: 'Craft',
    title: 'Why 400gsm Changed Everything',
    excerpt: 'The difference between a tee that lasts a decade and one that doesn\'t often comes down to a single number: the fabric weight. Here\'s what we learned.',
    date: '2024-11-10',
    readTime: '4 min',
    img: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800&q=80',
  },
  {
    id: 2,
    slug: 'building-india-luxury-brand',
    category: 'Story',
    title: 'What It Means to Build a Luxury Brand in India',
    excerpt: 'We had one goal: make something that could stand beside the best in the world. This is what that journey looked like — and what we learned along the way.',
    date: '2024-10-28',
    readTime: '6 min',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
  },
  {
    id: 3,
    slug: 'the-case-for-fewer-clothes',
    category: 'Philosophy',
    title: 'The Case for Owning Fewer, Better Things',
    excerpt: 'In a world of fast fashion and endless options, we believe the most radical thing you can do is choose less — and choose well.',
    date: '2024-10-14',
    readTime: '5 min',
    img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80',
  },
  {
    id: 4,
    slug: 'supima-vs-regular-cotton',
    category: 'Craft',
    title: 'Supima Cotton: Why It\'s Worth the Premium',
    excerpt: 'Not all cotton is created equal. We break down what makes Supima different — and why it\'s the only choice for AVEN\'s core pieces.',
    date: '2024-09-30',
    readTime: '3 min',
    img: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=800&q=80',
  },
];

export default function JournalPage() {
  return (
    <div className="min-h-screen pt-16 md:pt-20">
      <div className="px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto py-12 sm:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-14">
          <p className="section-eyebrow mb-3">AVEN Journal</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[42px] sm:text-[64px] md:text-[80px] text-white leading-none">The Edit</h1>
        </motion.div>

        {/* Featured post */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }} className="mb-6">
          <Link href={`/journal/${posts[0].slug}`} className="group grid grid-cols-1 md:grid-cols-2 gap-0 border border-[rgba(201,168,76,0.1)] hover:border-[rgba(201,168,76,0.25)] transition-colors">
            <div className="relative aspect-[16/9] md:aspect-auto overflow-hidden bg-[#111] rounded-t-xl md:rounded-l-xl md:rounded-tr-none">
              <img src={posts[0].img} alt={posts[0].title} className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700" />
              <div className="absolute top-4 left-4">
                <span className="bg-[#C9A84C] text-black text-[7px] tracking-[0.25em] uppercase px-2 py-1 font-medium">Featured</span>
              </div>
            </div>
            <div className="p-8 sm:p-12 flex flex-col justify-center bg-[#0a0a0a]">
              <div style={{ height: 1, background: 'linear-gradient(to right,rgba(201,168,76,0.4),transparent)', marginBottom: 20 }} />
              <p className="section-eyebrow mb-4">{posts[0].category}</p>
              <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-[28px] sm:text-[36px] text-white leading-tight mb-4 group-hover:text-[#C9A84C] transition-colors">
                {posts[0].title}
              </h2>
              <p className="text-[12px] leading-relaxed text-white/30 mb-6">{posts[0].excerpt}</p>
              <div className="flex items-center gap-4">
                <span className="text-[8px] tracking-[0.2em] uppercase text-white/20">
                  {new Date(posts[0].date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
                <span className="text-white/10">·</span>
                <span className="text-[8px] tracking-[0.2em] uppercase text-white/20">{posts[0].readTime} read</span>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Rest of posts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {posts.slice(1).map((post, i) => (
            <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.1 }}>
              <Link href={`/journal/${post.slug}`} className="group block border border-[rgba(201,168,76,0.06)] hover:border-[rgba(201,168,76,0.2)] transition-colors">
                <div className="aspect-[16/9] overflow-hidden bg-[#111] rounded-xl">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700" />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="section-eyebrow mb-3">{post.category}</p>
                  <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }} className="text-white text-[20px] sm:text-[22px] leading-tight mb-3 group-hover:text-[#C9A84C] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[11px] leading-relaxed text-white/25 mb-4 line-clamp-2">{post.excerpt}</p>
                  <p className="text-[8px] tracking-[0.2em] uppercase text-white/20">{post.readTime} read</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
