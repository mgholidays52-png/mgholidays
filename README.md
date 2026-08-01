# MG Holidays — Premium Travel Website

A production-ready, premium travel & tours website for **MG Holidays**, built with Next.js 15 (App Router), Tailwind CSS and shadcn/ui — designed for **free Netlify hosting**.

**Live preview:** https://mg-holidays-preview.preview.emergentagent.com/

---

## ✨ What was built

### Public site (9 routes)
- `/` — Cinematic homepage with hero, trip-search, popular destinations, featured packages, why-us, testimonials, FAQ, enquiry form
- `/about` — Our story + mission + stats
- `/contact` — Contact channels + Google Maps + enquiry form
- `/domestic-packages` — Filterable grid (search, destination, duration, budget) + breadcrumb
- `/international-packages` — Filterable grid + breadcrumb
- `/honeymoon` — Curated romantic getaways
- `/packages/[slug]` — Dynamic package detail page (17 packages ready)
- `/blog` + `/blog/[slug]` — Travel journal
- `/admin` — Password-protected enquiry dashboard (`noindex`, hidden from SEO)

### Premium features
- **Real MG Holidays logo** used across header, footer, favicon, OG image, structured data
- **Mega-menu** on desktop for Domestic & International with 8+ destinations each and starting prices
- **Sticky mobile CTA bar**: Call / WhatsApp / Enquire
- **Floating WhatsApp bubble** with pulse animation on every page
- **Two phone numbers** shown in header + footer + contact page
- **Instagram + Facebook** icons wired to your real profiles
- **17 packages** across Domestic (Kashmir, Kerala, Rajasthan, Himachal, Goa, Andaman, Uttarakhand, North East, Lakshadweep) and International (Bali, Dubai, Maldives, Thailand, Singapore, Malaysia, Vietnam, Sri Lanka, Europe)
- **6 realistic testimonials** on the homepage
- **Fully responsive**, respects `prefers-reduced-motion`
- **SEO**: metadata, OpenGraph, Twitter cards, `sitemap.xml`, `robots.txt`, TravelAgency + Product JSON-LD

### Lead-capture stack (Netlify-free-tier friendly)
Every enquiry submission triggers **three** parallel actions:
1. **`/api/enquiry`** — Stored in MongoDB (needs `MONGO_URL`, free tier via MongoDB Atlas M0)
2. **Netlify Forms** — Backup capture in Netlify dashboard (100 submissions/month free)
3. **Instant WhatsApp alert** — Auto-opens WhatsApp with the full enquiry pre-filled and sent to your business number. No paid API needed. 🎯

### Analytics ready
Set env vars → tracking activates automatically:
- `NEXT_PUBLIC_GA_ID` — Google Analytics 4
- `NEXT_PUBLIC_META_PIXEL_ID` — Meta / Facebook Pixel
- `NEXT_PUBLIC_GTM_ID` — Google Tag Manager

Custom events already firing:
- `whatsapp_click` (with `location: 'float' | 'sticky' | 'header'`)
- `phone_click`
- `enquire_click`
- `generate_lead` (from every successful enquiry, with destination)
- Automatic `PageView` on every route change

### Admin dashboard (`/admin`)
- Password-protected (`ADMIN_PASSWORD` env var, default `mgholidays2025`)
- Lists all enquiries in real time
- **Search** by name/mobile/destination/message
- **Export to CSV** in one click
- Quick actions per row: **Reply on WhatsApp** (pre-filled), **Call**
- Hidden from search engines (`noindex`)

---

## 🛠 Tech Stack

Next.js 15 · React 18 · Tailwind CSS 3 · shadcn/ui (Radix) · framer-motion · lucide-react · MongoDB · Manrope + Playfair Display fonts

---

## 📁 Project Structure

```
app/
  layout.js               → global chrome, metadata, analytics
  page.js                 → Homepage
  about/page.js
  contact/page.js
  domestic-packages/page.js
  international-packages/page.js
  honeymoon/page.js
  packages/[slug]/page.js
  blog/page.js
  blog/[slug]/page.js
  admin/page.jsx          → protected enquiries dashboard
  api/[[...path]]/route.js → /api/enquiry + /api/admin/enquiries
  sitemap.js  robots.js  not-found.js

components/
  Analytics.jsx           → GA4 + Meta Pixel + GTM
  layout/                 → Header (with mega-menu), Footer, WhatsAppFloat, MobileStickyBar, Breadcrumb
  travel/                 → PackageCard, DestinationCard, PackageGrid, EnquiryForm,
                            SearchTrip, WhyChooseUs, Testimonials, FAQ
  ui/                     → shadcn primitives

config/site.js            → phone, whatsapp, email, socials, analytics IDs — ONE place
data/packages.js          → all 17 tour packages (structured)
data/destinations.js      → 17 destinations
data/blog.js              → travel articles

public/logo.png           → your real MG Holidays logo
```

---

## 🚀 Run locally

```bash
yarn install
yarn dev            # http://localhost:3000
```

## 🏗️ Production build

```bash
yarn build
yarn start
```

---

## 🔑 Environment variables

Copy `.env.example` to `.env` and fill:

```env
# Database (optional but recommended)
MONGO_URL=mongodb+srv://user:pass@cluster.mongodb.net
DB_NAME=mgholidays

# Public base URL used in sitemap/canonical/OG
NEXT_PUBLIC_BASE_URL=https://www.mgholidays.in

# Admin dashboard password (CHANGE THIS in production!)
ADMIN_PASSWORD=your-strong-password-here

# Analytics (leave blank to disable)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_META_PIXEL_ID=1234567890
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
```

---

## 🌐 Netlify Deployment (FREE plan)

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "MG Holidays website"
git remote add origin https://github.com/YOUR-USERNAME/mgholidays.git
git push -u origin main
```

### 2. Deploy on Netlify

1. Go to https://app.netlify.com → **Add new site → Import from Git**.
2. Choose your repository. Netlify auto-detects `netlify.toml`:
   - **Build command:** `yarn build`
   - **Publish directory:** `.next`
   - **Plugin:** `@netlify/plugin-nextjs` (installed automatically)
3. Under **Site settings → Environment variables**, add the vars from the section above.
4. Click **Deploy site**.

### 3. Netlify Forms (free lead backup)

Netlify auto-detects the hidden `mg-enquiry` form in `layout.js`. After first deploy:
- Go to **Forms** tab in Netlify dashboard → you'll see `mg-enquiry`.
- Enable **email notification** so you receive every submission by email — completely free.
- Free plan includes **100 submissions/month**. Upgrade if needed.

### 4. MongoDB Atlas (free 512 MB — optional)

For the admin dashboard to show enquiries:
1. Create a free cluster at https://cloud.mongodb.com (M0 = free forever).
2. In **Network Access**, allow `0.0.0.0/0` (Netlify functions).
3. Copy the connection string into Netlify env var `MONGO_URL`.
4. Redeploy. The `/admin` dashboard now shows all leads.

If you skip MongoDB, enquiries still work — they land in Netlify Forms + fire WhatsApp instantly.

### 5. Connect your domain `mgholidays.in`

1. In Netlify → **Domain management → Add custom domain** → enter `mgholidays.in`.
2. In your registrar's DNS:
   - **A record** `@` → `75.2.60.5`, **or** **ALIAS/ANAME** → `apex-loadbalancer.netlify.com`
   - **CNAME** `www` → `<your-site>.netlify.app`
3. Netlify issues a free SSL certificate (Let's Encrypt) within minutes.

---

## 🔒 Admin Access

Visit `https://your-domain.com/admin` and sign in with your `ADMIN_PASSWORD`.

You can:
- View, search and export all enquiries as CSV
- Reply instantly on WhatsApp (pre-filled)
- Call the customer with one tap

The page is `noindex` — Google will never crawl it.

---

## ✏️ To customise

- **Contact details / socials** → `config/site.js`
- **Packages / prices / itineraries** → `data/packages.js`
- **Destinations** → `data/destinations.js`
- **Blog posts** → `data/blog.js`
- **Testimonials** → `components/travel/Testimonials.jsx`
- **Logo** → replace `public/logo.png`
- **Colors** → `app/globals.css` (CSS variables at the top)

---

## 🔮 Future upgrades

- Move data files → headless CMS (Sanity, Contentful, Strapi) — types are already CMS-ready
- Add Razorpay / Stripe for online booking deposits
- Add WhatsApp Business API (Twilio / WATI) for automated booking confirmations
- Add multi-currency pricing for international travellers
- Add a booking calendar with availability

---

© MG Holidays. Crafted with care for memorable journeys.
