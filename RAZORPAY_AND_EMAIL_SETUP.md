# Razorpay & Email Setup Guide
## Do this once to activate real payments and order emails

---

## PART 1 — Razorpay (Real Payments)

### Step 1 — Create Razorpay Account
1. Go to **https://razorpay.com**
2. Click **Sign Up** → fill in your details
3. Complete KYC (takes 1–2 days for approval)
4. While waiting, you can test with **Test Mode**

### Step 2 — Get Your API Keys
1. Login to Razorpay Dashboard
2. Click **Settings** (left sidebar)
3. Click **API Keys**
4. Click **Generate Test Key** (for testing first)
5. You'll see:
   - **Key ID** → starts with `rzp_test_...`
   - **Key Secret** → a long string

### Step 3 — Add to Vercel
1. Go to **vercel.com** → your AVEN project
2. **Settings** → **Environment Variables**
3. Add these two:

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | `rzp_test_xxxxxxxxxxxx` |
| `RAZORPAY_KEY_SECRET` | `your_secret_key` |

4. Click **Save** → **Redeploy**

### Step 4 — Go Live
Once KYC is approved:
1. Generate **Live Keys** (starts with `rzp_live_...`)
2. Replace the test keys in Vercel with live keys
3. Redeploy — payments are now real!

### Test Cards (Test Mode)
- Card: `4111 1111 1111 1111`
- Expiry: Any future date
- CVV: Any 3 digits
- UPI: `success@razorpay`

---

## PART 2 — Email Confirmations (Resend)

### Step 1 — Create Resend Account
1. Go to **https://resend.com**
2. Click **Sign Up** (free — 3,000 emails/month)
3. Verify your email

### Step 2 — Get API Key
1. In Resend dashboard, click **API Keys**
2. Click **Create API Key**
3. Name it `AVEN Production`
4. Copy the key (starts with `re_...`)

### Step 3 — Add to Vercel
1. Vercel → your project → **Settings** → **Environment Variables**
2. Add:

| Name | Value |
|------|-------|
| `RESEND_API_KEY` | `re_xxxxxxxxxxxx` |
| `RESEND_FROM_EMAIL` | `onboarding@resend.dev` |

### Step 4 — Use Your Own Email Domain (Optional but recommended)
To send from `orders@aven.in` instead of Resend's default:
1. Resend → **Domains** → **Add Domain**
2. Follow DNS instructions for your domain
3. Change `RESEND_FROM_EMAIL` to `orders@yourdomain.com`

---

## What Happens After Setup

When a customer completes payment:
1. Razorpay processes the payment securely
2. Order saves to Supabase automatically
3. Customer receives a premium branded email confirmation
4. You (mikesatheesh@gmail.com) receive a new order notification email
5. Order appears in customer's account under "My Orders"

---

## Testing the Full Flow
1. Add item to cart
2. Fill shipping details
3. Click "Pay via Razorpay"
4. Use test card: `4111 1111 1111 1111`
5. Check your email — confirmation should arrive within seconds
