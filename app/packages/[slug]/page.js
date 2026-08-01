import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Check, X, Clock, MapPin, Star, Phone, MessageCircle, ChevronRight } from 'lucide-react';
import { getPackageBySlug, packages } from '@/data/packages';
import EnquiryForm from '@/components/travel/EnquiryForm';
import { siteConfig, waLink } from '@/config/site';

export async function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) return {};
  return {
    title: `${pkg.title} — ${pkg.duration}`,
    description: pkg.shortDesc,
    openGraph: { images: [pkg.image] },
  };
}

export default async function PackageDetail({ params }) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) notFound();

  const message = `Hi MG Holidays, I'm interested in the ${pkg.title} (${pkg.duration}) package. Please share details.`;

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: pkg.title,
    image: [pkg.image],
    description: pkg.shortDesc,
    brand: { '@type': 'Brand', name: siteConfig.name },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: pkg.rating, reviewCount: '20' },
    offers: { '@type': 'Offer', price: pkg.priceFrom, priceCurrency: 'INR', availability: 'https://schema.org/InStock' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />

      <section className="relative -mt-16 md:-mt-20 h-[70vh] flex items-end overflow-hidden">
        <Image src={pkg.image} alt={pkg.title} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
        <div className="container-max relative pb-12 text-white">
          <nav className="text-sm text-white/70 mb-4 flex items-center gap-1">
            <Link href="/" className="hover:text-white">Home</Link><ChevronRight className="h-3 w-3" />
            <Link href={pkg.type === 'domestic' ? '/domestic-packages' : '/international-packages'} className="hover:text-white capitalize">{pkg.type}</Link>
            <ChevronRight className="h-3 w-3" /><span className="text-white">{pkg.destination}</span>
          </nav>
          <div className="flex flex-wrap gap-2 mb-3">
            {pkg.category.map((c) => <span key={c} className="bg-white/15 backdrop-blur border border-white/30 rounded-full px-3 py-1 text-xs font-semibold">{c}</span>)}
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-bold max-w-3xl">{pkg.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-5 text-sm">
            <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {pkg.destination}, {pkg.country}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {pkg.duration}</span>
            <span className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-accent text-accent" /> {pkg.rating}</span>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-max grid lg:grid-cols-[1fr_380px] gap-10">
          <div className="space-y-12">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary">Overview</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{pkg.shortDesc}</p>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {pkg.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                    <div className="h-8 w-8 grid place-items-center rounded-lg bg-accent/10 text-accent shrink-0"><Check className="h-4 w-4" /></div>
                    <span className="text-sm text-foreground/80">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary">Day-by-day Itinerary</h2>
              <ol className="mt-6 space-y-4">
                {pkg.itinerary.map((d) => (
                  <li key={d.day} className="relative rounded-2xl border border-border bg-card p-5 md:p-6">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 grid place-items-center rounded-full bg-primary text-white font-bold text-sm">D{d.day}</div>
                      <h3 className="font-serif text-lg font-bold text-primary">{d.title}</h3>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed pl-13">{d.desc}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-serif text-xl font-bold text-primary">Inclusions</h3>
                <ul className="mt-4 space-y-2">
                  {pkg.inclusions.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm"><Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" /> {i}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-serif text-xl font-bold text-primary">Exclusions</h3>
                <ul className="mt-4 space-y-2">
                  {pkg.exclusions.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm"><X className="h-4 w-4 text-destructive mt-0.5 shrink-0" /> {i}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 h-fit space-y-4">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Starting from</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-serif text-4xl font-bold text-primary">₹{pkg.priceFrom.toLocaleString('en-IN')}</span>
                <span className="text-sm text-muted-foreground">/ person</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">Ex-city rates. Final quote shared after your enquiry.</p>
              <div className="mt-5 grid gap-2">
                <a href={waLink(message)} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-gold justify-center bg-[#25D366] hover:opacity-90"><MessageCircle className="h-4 w-4" /> WhatsApp Us</a>
                <a href={`tel:${siteConfig.phoneRaw}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/20 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-white transition"><Phone className="h-4 w-4" /> Call {siteConfig.phone}</a>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-primary">Enquire Now</h3>
              <p className="text-xs text-muted-foreground mt-1">Get a custom quote within 24 hours.</p>
              <div className="mt-4"><EnquiryForm defaultDestination={pkg.destination} compact /></div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
