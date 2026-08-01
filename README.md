# MG Holidays — Premium Travel Website

A production-ready, premium travel & tours website for **MG Holidays**, built with Next.js 15 (App Router), Tailwind CSS and shadcn/ui.

## ✨ What was built

- Premium homepage with cinematic hero, trip-search bar, popular destinations, featured packages, why-choose, testimonials, enquiry form and FAQ
- Dedicated pages: `/about`, `/contact`, `/domestic-packages`, `/international-packages`, `/honeymoon`, `/blog`, `/blog/[slug]`, `/packages/[slug]`
- Reusable travel components (PackageCard, DestinationCard, PackageGrid with filters, EnquiryForm, SearchTrip, FAQ, Testimonials, WhyChooseUs)
- Central config (`config/site.js`) for phone / WhatsApp / email — change once, updates everywhere
- Structured package data (`data/packages.js`) ready to be moved to a CMS/backend later
- Enquiry API stored in MongoDB (`/api/enquiry`)
- SEO: per-page metadata, OpenGraph, Twitter cards, `sitemap.xml`, `robots.txt`, `TravelAgency` JSON-LD, `Product` JSON-LD on package pages
- Sticky mobile CTA bar (Call / WhatsApp / Enquire) + floating WhatsApp bubble
- Fully responsive, accessible, `prefers-reduced-motion` respected

## 🛠 Tech Stack

- **Next.js 15** (App Router, RSC where possible)
- **React 18**
- **Tailwind CSS 3** + **shadcn/ui** (Radix primitives)
- **framer-motion**, **lucide-react**
- **MongoDB** (optional, for enquiry storage)
- **Manrope** + **Playfair Display** typography

## 📁 Project Structure

```
app/
  layout.js
  page.js               → Homepage
  about/page.js
  contact/page.js
  domestic-packages/page.js
  international-packages/page.js
  honeymoon/page.js
  packages/[slug]/page.js
  blog/page.js
  blog/[slug]/page.js
  api/[[...path]]/route.js  → /api/enquiry
  sitemap.js  robots.js  not-found.js
components/
  layout/   (Header, Footer, WhatsAppFloat, MobileStickyBar)
  travel/   (PackageCard, DestinationCard, PackageGrid, EnquiryForm,
             SearchTrip, WhyChooseUs, Testimonials, FAQ)
  ui/       (shadcn primitives)
config/site.js          → phone, whatsapp, email, address, socials
data/packages.js        → all tour packages (structured)
data/destinations.js
data/blog.js
```

## 🚀 Run locally

```bash
yarn install
yarn dev
```

App starts on `http://localhost:3000`.

## 🏗️ Production build

```bash
yarn build
yarn start
```

## 🔑 Environment variables

Create a `.env` (or set on Netlify) using `.env.example`:

```
MONGO_URL=mongodb+srv://...       # optional (enquiries fallback silently)
DB_NAME=mgholidays
NEXT_PUBLIC_BASE_URL=https://www.mgholidays.in
```

All public business info (phone / WhatsApp / email) lives in `config/site.js`.

## 🌐 Netlify Deployment

1. Push this repo to GitHub / GitLab.
2. On Netlify → **Add new site → Import from Git** → choose the repo.
3. Build settings (auto-detected via `netlify.toml`):
   - **Build command:** `yarn build`
   - **Publish directory:** `.next`
4. Under **Site settings → Environment variables**, add:
   - `MONGO_URL` (optional, for enquiry storage)
   - `DB_NAME` = `mgholidays`
   - `NEXT_PUBLIC_BASE_URL` = `https://www.mgholidays.in`
5. Deploy. Netlify uses `@netlify/plugin-nextjs` automatically (declared in `netlify.toml`).

### Connect your existing domain (`mgholidays.in`)

1. In Netlify → **Domain management → Add custom domain** → enter `mgholidays.in`.
2. In your domain registrar’s DNS panel:
   - Add an **A record** for `@` → `75.2.60.5` **or** an **ALIAS/ANAME** → `apex-loadbalancer.netlify.com`
   - Add a **CNAME** for `www` → `<your-site>.netlify.app`
3. Netlify auto-issues a free SSL certificate via Let’s Encrypt within a few minutes.

## ✏️ Placeholders to replace

Edit `config/site.js`:

- `phone`, `phoneRaw`, `whatsapp` (currently `+91 99999 99999`)
- `email` (`info@mgholidays.in`)
- `address`
- `social.instagram`, `social.facebook`, `social.youtube`

Edit `components/travel/Testimonials.jsx` → replace the four placeholder reviews with real ones.

## 📊 Analytics ready

All conversion CTAs already carry `data-event` attributes:

- `whatsapp_click` — WhatsApp taps
- `phone_click` — phone taps
- `enquire_click` — sticky bar enquire
- `enquiry_submit` — form submissions

Add Google Analytics / GTM / Meta Pixel via `NEXT_PUBLIC_GA_ID` (add to `layout.js` when needed).

## 🔮 Future backend / CMS

All package data lives in `data/packages.js` using a well-defined shape. It can be moved to Sanity, Contentful, Strapi, WordPress (REST) or a custom API with minimal frontend changes. Blog posts in `data/blog.js` follow the same pattern.

---

© MG Holidays. Crafted with care for memorable journeys.
