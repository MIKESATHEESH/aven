import Link from 'next/link';
import { Instagram, MessageCircle, Mail } from 'lucide-react';

const footerLinks = {
  Shop: [
    { label: 'All Products', href: '/shop' },
    { label: 'Tees', href: '/shop?cat=tees' },
    { label: 'Long Sleeve', href: '/shop?cat=long-sleeve' },
    { label: 'Polo', href: '/shop?cat=polo' },
    { label: 'Outerwear', href: '/shop?cat=outerwear' },
  ],
  Discover: [
    { label: 'Lookbook', href: '/lookbook' },
    { label: 'Journal', href: '/journal' },
    { label: 'Our Story', href: '/about' },
    { label: 'Sustainability', href: '/about#sustainability' },
  ],
  Support: [
    { label: 'Contact', href: '/contact' },
    { label: 'Size Guide', href: '/shop' },
    { label: 'Shipping Policy', href: '/legal/shipping' },
    { label: 'Refund & Returns', href: '/legal/refund' },
    { label: 'FAQ', href: '/contact' },
  ],
};

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/aven.fits?igsh=MTBnOHQ0YWJkbGNnNw%3D%3D&utm_source=qr', icon: Instagram },
  { label: 'WhatsApp', href: 'https://wa.me/919944091115?text=Hi%2C%20I%20have%20a%20question%20about%20AVEN.', icon: MessageCircle },
  { label: 'Email', href: 'mailto:mikesatheesh@gmail.com', icon: Mail },
];

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(201,168,76,0.1)] bg-[#080808]">
      <div style={{ height: 1, background: 'linear-gradient(to right,transparent,rgba(201,168,76,0.3),transparent)' }} />
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 pt-16 md:pt-20 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', fontWeight: 300, letterSpacing: '0.4em', color: '#C9A84C', textDecoration: 'none' }}>
              AVEN
            </Link>
            <p className="mt-3 text-[11px] leading-relaxed text-white/25 max-w-[200px]">
              Premium luxury tees crafted in India. Designed for presence. Built to last.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target={href.startsWith('mailto') ? '_self' : '_blank'} rel="noopener noreferrer" title={label}
                  className="w-9 h-9 border border-[rgba(201,168,76,0.2)] flex items-center justify-center text-[#C9A84C] opacity-60 hover:opacity-100 hover:border-[#C9A84C] hover:bg-[rgba(201,168,76,0.06)] transition-all">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-[8px] tracking-[0.4em] uppercase text-[#C9A84C] mb-5 opacity-80">{group}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[11px] tracking-wide text-white/30 hover:text-white transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact strip */}
        <div className="mt-14 pt-8 border-t border-[rgba(201,168,76,0.08)] flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-10">
          <a href="mailto:mikesatheesh@gmail.com" className="flex items-center gap-2 text-[10px] text-white/25 hover:text-[#C9A84C] transition-colors">
            <Mail size={12} className="text-[#C9A84C] opacity-60" /> mikesatheesh@gmail.com
          </a>
          <a href="https://wa.me/919944091115" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[10px] text-white/25 hover:text-[#C9A84C] transition-colors">
            <MessageCircle size={12} className="text-[#C9A84C] opacity-60" /> +91 99440 91115
          </a>
          <a href="https://www.instagram.com/aven.fits?igsh=MTBnOHQ0YWJkbGNnNw%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[10px] text-white/25 hover:text-[#C9A84C] transition-colors">
            <Instagram size={12} className="text-[#C9A84C] opacity-60" /> @aven.fits
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[rgba(201,168,76,0.06)]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[8px] tracking-[0.2em] uppercase text-white/15">© 2024 AVEN. All Rights Reserved.</p>
          <div className="flex gap-5">
            {[
              { label: 'Privacy Policy', href: '/legal/privacy' },
              { label: 'Terms & Conditions', href: '/legal/terms' },
              { label: 'Refund Policy', href: '/legal/refund' },
            ].map((l) => (
              <Link key={l.label} href={l.href} className="text-[8px] tracking-[0.15em] uppercase text-white/15 hover:text-white/40 transition-colors">{l.label}</Link>
            ))}
          </div>
          <p className="text-[8px] tracking-[0.2em] uppercase text-white/15">Designed & Crafted in India</p>
        </div>
      </div>
    </footer>
  );
}
