# AVEN PWA — Install as App

## What is PWA?
PWA (Progressive Web App) lets customers install AVEN on their phone home screen like a native app. It opens full-screen, loads faster, and works offline.

## How it works for customers
1. Visit your AVEN site on their phone
2. After 30 seconds, a prompt appears: "Install AVEN"
3. They tap Install
4. AVEN appears on their home screen with your gold icon
5. Opens full-screen like an app — no browser bars

## On iPhone (Safari)
The automatic prompt doesn't work on iOS. Customers need to:
1. Open AVEN in Safari
2. Tap the Share button (box with arrow)
3. Scroll down → "Add to Home Screen"
4. Tap Add

## App Icon
The app icon is in `/public/icons/`
It shows a gold diamond frame with "AVEN" text on black background.

To replace with your own icon:
1. Create a 512x512 PNG with your logo
2. Save as `/public/icons/icon-192.png` and `/public/icons/icon-512.png`
3. Update manifest.json to use `.png` instead of `.svg`

## Testing PWA locally
```bash
npm run build
npm start
```
Open http://localhost:3000 in Chrome → DevTools → Application → Manifest

## Image Compression
The admin panel now has built-in image compression.
When you upload a photo directly in the admin:
- Auto-compressed to max 1200px width
- Quality optimized to 85%
- Can reduce file size by 60-80%
- Faster loading on mobile for customers
