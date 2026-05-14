# AVEN — Supabase Setup Guide
## Do this ONCE. Takes about 10 minutes.

---

## Step 1 — Create a Supabase Account
1. Go to **https://supabase.com**
2. Click **Start your project** → Sign up (free)
3. Click **New Project**
4. Fill in:
   - **Name:** aven-store
   - **Database Password:** choose a strong password (save it)
   - **Region:** pick closest to India (e.g. Singapore)
5. Click **Create new project** — wait ~2 minutes

---

## Step 2 — Run the Database Setup
1. In your Supabase project, click **SQL Editor** (left sidebar)
2. Click **New Query**
3. Open the file `supabase/setup.sql` from this project
4. Copy ALL the contents and paste into the SQL Editor
5. Click **Run** (green button)
6. You should see "Success. No rows returned"

---

## Step 3 — Get Your API Keys
1. In Supabase, click **Settings** (gear icon, left sidebar)
2. Click **API**
3. You'll see two values — copy both:
   - **Project URL** → looks like `https://abcdefgh.supabase.co`
   - **anon public** key → a long string starting with `eyJ...`

---

## Step 4 — Add Keys to Your Project
1. Open the file `.env.local` in your AVEN project folder
2. Replace the placeholder values:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Step 5 — Install & Run
```bash
npm install
npm run dev
```

---

## Step 6 — Turn Off Email Confirmation (Optional but recommended for testing)
By default Supabase sends a confirmation email before login works.
To disable during testing:
1. Supabase → **Authentication** → **Providers** → **Email**
2. Turn OFF **Confirm email**
3. Save

---

## What You Get
✅ Real accounts stored in Supabase database
✅ Login works from ANY device, ANY browser
✅ Sessions last weeks (auto-refresh)
✅ Order history saved permanently
✅ Secure — passwords are hashed by Supabase
✅ Free up to 50,000 monthly active users

---

## Deploy to Vercel
When deploying, add the same environment variables:
1. Vercel → your project → **Settings** → **Environment Variables**
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Redeploy

