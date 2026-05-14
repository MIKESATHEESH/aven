# AVEN — Premium Luxury Fashion Ecommerce

A world-class, production-ready luxury fashion ecommerce website for **AVEN** — India's premium streetwear label.

---

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **Zustand** (cart, wishlist, UI state)
- **Lucide React** (icons)

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## Folder Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout: loader, cursor, navbar, cart drawer
│   ├── page.tsx            # Home page
│   ├── globals.css         # CSS entry
│   ├── shop/
│   │   └── page.tsx        # Shop with filters + grid
│   ├── product/
│   │   └── [slug]/
│   │       └── page.tsx    # Product detail with gallery + cart
│   ├── about/
│   │   └── page.tsx        # Brand story & philosophy
│   ├── contact/
│   │   └── page.tsx        # Contact form + info
│   ├── cart/
│   │   └── page.tsx        # Cart + 3-step checkout
│   └── auth/
│       ├── login/page.tsx
│       └── register/page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky nav, mobile menu
│   │   ├── Footer.tsx
│   │   ├── CartDrawer.tsx  # Slide-in cart
│   │   └── SearchOverlay.tsx
│   └── shop/
│       └── ProductCard.tsx # Hover image swap, quick add, wishlist
├── data/
│   └── products.ts         # 6 sample premium products + helpers
├── lib/
│   └── store.ts            # Zustand: cart, wishlist, search, loading
└── styles/
    └── globals.css         # All global styles, cursor, utilities
```

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Cinematic home: hero, marquee, featured, banner, bestsellers, story, stats, newsletter |
| `/shop` | Full product grid with category filters, size filter, sort |
| `/product/[slug]` | Gallery with zoom, size/color selector, cart, accordion details |
| `/about` | Brand philosophy, founding story, values, sustainability |
| `/contact` | Contact form + social links + FAQ |
| `/cart` | Cart review → shipping → payment → confirmation |
| `/auth/login` | Split-screen login |
| `/auth/register` | Split-screen registration |

---

## Features

- ✅ Custom animated cursor (dot + trailing ring)
- ✅ AVEN loading screen with animated logo
- ✅ Sticky transparent → frosted navbar on scroll
- ✅ Slide-in cart drawer (Zustand-powered)
- ✅ Full-screen search overlay with live results
- ✅ Mobile-first responsive across all pages
- ✅ Parallax hero with scroll-driven animation
- ✅ Hover image swap on product cards
- ✅ Quick Add with size picker inline
- ✅ Wishlist toggle (persisted in Zustand)
- ✅ Product zoom on hover (mouse-tracked)
- ✅ 3-step checkout (cart → shipping → payment)
- ✅ Animated page transitions (Framer Motion)
- ✅ Scroll-reveal animations throughout
- ✅ Cinematic banner sections
- ✅ Animated marquee ticker
- ✅ Film-grain texture overlay
- ✅ Dark luxury theme (black + off-white)

---

## Customisation

### Add Products
Edit `src/data/products.ts` — add objects following the same shape.

### Change Brand Colors
Edit CSS variables in `src/styles/globals.css`:
```css
:root {
  --black: #080808;
  --white: #F7F5F2;
  --off-white: #EEEBE6;
}
```

### Connect a Backend
Replace Zustand cart state with API calls in `src/lib/store.ts`.  
The checkout form in `src/app/cart/page.tsx` is wired for backend integration.

### Payment Gateway
Integrate Razorpay (recommended for India) or Stripe in the payment step of `/cart`.

---

## Production Deployment

```bash
npm run build
npm run start
```

Deploy to **Vercel** (zero-config with Next.js) or any Node.js host.

---

## Brand Identity

- **Typography:** Cormorant Garamond (display) + DM Sans (body)
- **Color:** #080808 black · #F7F5F2 off-white · no accent colors
- **Taglines:** "Crafted for Presence" · "Minimal. Bold. AVEN." · "Wear the Statement"
- **Origin:** Designed & Crafted in India

---

*AVEN — India's most refined luxury streetwear label.*
