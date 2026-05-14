# Adding Videos to Products

## Step 1 — Run this SQL in Supabase
Go to Supabase → SQL Editor → New Query → paste and run:

```sql
alter table products add column if not exists videos text[] default '{}';
```

## Step 2 — Upload your videos
Best free option: **Cloudinary.com**
1. Go to cloudinary.com → Sign up free
2. Click Upload → select your video file
3. Once uploaded, click on the video
4. Copy the URL (ends in .mp4)

## Step 3 — Add to Admin
1. Go to yoursite.com/admin
2. Click Edit on any product
3. Scroll to "Product Images & Videos"
4. Paste the video URL → click "Add Video"
5. Click Save — video appears instantly in the product gallery

## Supported Video Sources
- Cloudinary (recommended — free, fast CDN)
- Amazon S3
- Any direct .mp4 URL
- Google Drive (use direct link, not share link)

## How it looks
Videos appear as thumbnails in the product gallery alongside photos.
A gold play button icon distinguishes them from images.
Customers can tap/click to play — video autoplays muted in the gallery.
