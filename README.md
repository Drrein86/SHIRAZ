# SHIRAZ — Luxury Jewelry E-Commerce

Premium jewelry storefront built with Next.js 16, TypeScript, Tailwind CSS v4, Prisma, Supabase, Stripe, Cloudinary, and Auth.js (Google OAuth).

## Features

- **Storefront:** Hebrew/English (RTL), shop, collections, product pages, cart, wishlist, checkout
- **Payments:** Stripe (credit card only), store pickup
- **Auth:** Google login for customers
- **Admin:** Products, categories, orders, customers, CMS, invoices
- **Email:** Order confirmations (customer + admin), contact form, newsletter
- **Media:** Cloudinary image uploads

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 16, React 19, Tailwind v4, Framer Motion |
| Database | Supabase (PostgreSQL) via Prisma |
| Auth | Auth.js v5 (Google) |
| Payments | Stripe Checkout |
| Images | Cloudinary |
| Email | Resend |
| Hosting | Vercel |

## Local Development

```bash
npm install
cp .env.example .env   # fill in all values
npx prisma db push     # create tables in Supabase
npx prisma db seed     # seed demo data
npm run dev
```

- Store: http://localhost:3000/he
- Admin: http://localhost:3000/admin/login

## Environment Variables

See `.env.example` for the full list. Required for production:

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | Supabase pooler connection (port 6543) |
| `DIRECT_URL` | Supabase direct connection (port 5432) |
| `AUTH_SECRET` | Auth.js session secret |
| `AUTH_URL` | Site URL (e.g. https://shiraz.co.il) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Customer Google login |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` | Payments |
| `RESEND_API_KEY` / `EMAIL_FROM` | Transactional email |
| `ADMIN_EMAIL` | Admin notifications |
| `CLOUDINARY_*` | Image uploads |
| `ADMIN_SECRET` / `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Admin panel |

## Deploy to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial SHIRAZ release"
git remote add origin https://github.com/Drrein86/SHIRAZ.git
git push -u origin master
```

### 2. Import in Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import the GitHub repository
3. Framework: **Next.js** (auto-detected)
4. Build Command: `prisma generate && next build` (default from package.json)
5. Add all environment variables from `.env.example`

### 3. Database Setup

After first deploy, run locally (with production DATABASE_URL):

```bash
npx prisma db push
npx prisma db seed
```

Or use Supabase SQL editor / Prisma migrate in CI.

### 4. Stripe Webhook

Add endpoint in Stripe Dashboard:

```
https://YOUR_DOMAIN/api/webhooks/stripe
```

Event: `checkout.session.completed`

### 5. Google OAuth

Add authorized redirect URI:

```
https://YOUR_DOMAIN/api/auth/callback/google
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run db:push` | Sync schema to Supabase |
| `npm run db:seed` | Seed demo data |
| `npm run db:studio` | Prisma Studio |

## Project Structure

```
src/
  app/           # Next.js App Router pages & API
  components/    # UI components
  lib/           # DB, email, stripe, cloudinary
  i18n/          # Hebrew/English dictionaries
prisma/
  schema.prisma  # Database schema
  seed.ts        # Demo data
```

## License

Private — SHIRAZ Jewelry © 2026
