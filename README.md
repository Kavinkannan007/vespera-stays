# Vespera Stays — Boutique Hotel & Stay Booking Platform

A minimalist, editorial-luxury hotel and stay booking demo built for boutique properties, coastal resorts, and vacation sanctuaries. Every date picker, guest stepper, room category & amenity filter, room detail modal, add-on calculator, checkout flow, and inquiry form works end-to-end with zero dead links or placeholder text.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 with custom Warm Stone & Deep Harbor Slate design tokens
- **Typography:** Google Fonts (`Cormorant Garamond` + `Plus Jakarta Sans`) via `next/font/google`
- **Icons:** `lucide-react`
- **Data Architecture:** Single typed content file at `src/data/hotelData.ts` for rapid client rebranding

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).
3. Verify TypeScript types and production build:
   ```bash
   npm run typecheck && npm run build
   ```

## Rebranding for a Hospitality Client

All property copy, pricing, rooms, add-ons, gallery images, reviews, policies, and contact details live in [`src/data/hotelData.ts`](src/data/hotelData.ts). Swap `BRAND_INFO`, `ROOMS`, `STAY_ADDONS`, `EXPERIENCES`, `GALLERY_ITEMS`, and `GUEST_REVIEWS` to customize the site for a new property in minutes.

## Zero-Config Deployment

### Deploy to Vercel
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new) — Next.js is auto-detected with zero additional build configuration (`npm run build`).
3. Click **Deploy**.

### Deploy to Netlify
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Select **Add new site → Import an existing project** in [Netlify](https://app.netlify.com/).
3. Netlify automatically detects Next.js (`@netlify/plugin-nextjs`) and runs `npm run build`. Click **Deploy site**.
