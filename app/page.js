import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award, Clock, Users, Globe2 } from 'lucide-react';
import SearchTrip from '@/components/travel/SearchTrip';
import DestinationCard from '@/components/travel/DestinationCard';
import PackageCard from '@/components/travel/PackageCard';
import WhyChooseUs from '@/components/travel/WhyChooseUs';
import Testimonials from '@/components/travel/Testimonials';
import TravellerGallery from '@/components/travel/TravellerGallery';
import FAQ from '@/components/travel/FAQ';
import EnquiryForm from '@/components/travel/EnquiryForm';
import { destinations } from '@/data/destinations';
import { packages } from '@/data/packages';
import { siteConfig, waLink } from '@/config/site';

export const metadata = {
  title: 'MG Holidays — Domestic & International Holiday Packages',
  description: 'Plan your dream vacation with MG Holidays. Curated domestic & international holiday packages, honeymoon trips and customised tours at the best price.',
};

const iconStats = [
  { icon: Users, value: '200+', label: 'Happy Travellers' },
  { icon: Globe2, value: '50+', label: 'Destinations' },
  { icon: Award, value: '100+', label: 'Tour Packages' },
  { icon: Clock, value: '24×7', label: 'Support' },
];

export default function HomePage() {
  const domestic = destinations.filter((d) => d.type === 'domestic').slice(0, 4);
  const intl = destinations.filter((d) => d.type === 'international').slice(0, 4);
  const featuredPackages = packages.slice(0, 6);

  return (
    <>
      {/* HERO */}
      <section className="relative -mt-16 md:-mt-20 min-h-[100svh] md:min-h-[92vh] flex items-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1531789965484-b656c2777ae2?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000"
          alt="Overwater villas in Maldives at sunset"
          fill priority sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-primary/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-transparent to-transparent" />

        <div className="container-max relative pt-24 md:pt-32 pb-32 md:pb-24 w-full">
          <div className="max-w-3xl text-white">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Your Journey, Our Promise
            </div>
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
              Your Journey Begins <br className="hidden sm:block" /> With <span className="text-accent italic">MG Holidays</span>
            </h1>
            <p className="mt-6 max-w-xl text-base md:text-lg text-white/85 leading-relaxed">
              Discover handcrafted domestic and international holiday packages designed around your dreams — honeymoons, family vacations, group tours and everything in between.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/domestic-packages" className="btn-gold">Explore Packages <ArrowRight className="h-4 w-4" /></Link>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-outline-white">Plan Your Trip</a>
            </div>
          </div>

          <div className="absolute inset-x-4 sm:inset-x-6 lg:inset-x-8 bottom-8 md:bottom-10">
            <SearchTrip />
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="border-b border-border">
        <div className="container-max py-8 md:py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {iconStats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-serif text-2xl md:text-3xl font-bold text-primary">{value}</div>
                <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DOMESTIC DESTINATIONS */}
      <section className="section-y">
        <div className="container-max">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <div className="eyebrow">Explore India</div>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold text-primary">Popular Domestic Destinations</h2>
              <p className="mt-3 text-muted-foreground max-w-xl">From snow-clad Kashmir to Kerala’s backwaters — discover the very best of India.</p>
            </div>
            <Link href="/domestic-packages" className="text-accent font-semibold text-sm hover:underline">View all destinations →</Link>
          </div>
          <div className="grid gap-5 grid-cols-2 lg:grid-cols-4">
            {domestic.map((d) => <DestinationCard key={d.slug} destination={d} />)}
          </div>
        </div>
      </section>

      {/* INTERNATIONAL DESTINATIONS */}
      <section className="section-y bg-secondary/40">
        <div className="container-max">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <div className="eyebrow">Wander the World</div>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold text-primary">International Escapes</h2>
              <p className="mt-3 text-muted-foreground max-w-xl">Handpicked international destinations with visa assistance, curated stays and expert guides.</p>
            </div>
            <Link href="/international-packages" className="text-accent font-semibold text-sm hover:underline">View all destinations →</Link>
          </div>
          <div className="grid gap-5 grid-cols-2 lg:grid-cols-4">
            {intl.map((d) => <DestinationCard key={d.slug} destination={d} />)}
          </div>
        </div>
      </section>

      {/* FEATURED PACKAGES */}
      <section className="section-y">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="eyebrow justify-center">Best-Selling Trips</div>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-primary">Featured Holiday Packages</h2>
            <p className="mt-3 text-muted-foreground">Carefully curated itineraries loved by our travellers.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPackages.map((p) => <PackageCard key={p.slug} pkg={p} />)}
          </div>
          <div className="text-center mt-10">
            <Link href="/domestic-packages" className="btn-gold">View All Packages <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* CTA STRIP */}
      <section className="relative overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1592364395653-83e648b20cc2?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000" alt="Bali temple" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="container-max relative py-16 md:py-24 text-center text-white">
          <h2 className="font-serif text-3xl md:text-5xl font-bold">Ready to plan your dream holiday?</h2>
          <p className="mt-4 text-white/85 max-w-xl mx-auto">Talk to our travel expert on WhatsApp — get a custom itinerary and best pricing within 24 hours.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-gold">Chat on WhatsApp</a>
            <Link href="/contact" className="btn-outline-white">Request a Quote</Link>
          </div>
        </div>
      </section>

      <Testimonials />

      <TravellerGallery />

      {/* ENQUIRY */}
      <section id="enquiry" className="section-y">
        <div className="container-max grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16 items-start">
          <div>
            <div className="eyebrow">Get in touch</div>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-primary">Let&apos;s plan your next journey</h2>
            <p className="mt-4 text-muted-foreground">Share your travel dreams with us. Our expert will send a personalised itinerary and best-price quote within 24 hours.</p>
            <div className="mt-6 space-y-3 text-sm">
              <div>📞 <a href={`tel:${siteConfig.phoneRaw}`} className="font-semibold text-primary">{siteConfig.phone}</a></div>
              <div>✉️ <a href={`mailto:${siteConfig.email}`} className="font-semibold text-primary">{siteConfig.email}</a></div>
              <div>💬 <a href={waLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary">WhatsApp our team</a></div>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
            <EnquiryForm />
          </div>
        </div>
      </section>

      <FAQ />
    </>
  );
}
