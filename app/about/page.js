import Image from 'next/image';
import { Award, Heart, MapPin, Sparkles } from 'lucide-react';
import { siteConfig, waLink } from '@/config/site';
import Link from 'next/link';

export const metadata = {
  title: 'About Us',
  description: 'MG Holidays is a trusted travel partner creating unforgettable domestic and international holidays with personalised itineraries and transparent pricing.',
};

export default function AboutPage() {
  return (
    <>
      <section className="relative -mt-16 md:-mt-20 h-[60vh] flex items-end overflow-hidden">
        <Image src="https://images.pexels.com/photos/26202151/pexels-photo-26202151.jpeg?auto=compress&cs=tinysrgb&w=2000" alt="Travel horizon" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-transparent" />
        <div className="container-max relative pb-12 text-white">
          <div className="eyebrow text-accent">About MG Holidays</div>
          <h1 className="mt-3 font-serif text-4xl md:text-6xl font-bold">Crafting journeys, not just trips.</h1>
        </div>
      </section>

      <section className="section-y">
        <div className="container-max grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
            <Image src="https://images.pexels.com/photos/14172615/pexels-photo-14172615.jpeg?auto=compress&cs=tinysrgb&w=1400" alt="MG Holidays team" fill className="object-cover" />
          </div>
          <div>
            <div className="eyebrow">Our Story</div>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold text-primary">Your trusted travel partner</h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>MG Holidays is a passionate team of travel designers dedicated to turning your travel dreams into reality. We believe travel is not just about visiting new places — it&apos;s about creating memories that last a lifetime.</p>
              <p>We specialise in customised holiday packages, group tours, honeymoon trips and international vacations. Whether you&apos;re looking for a serene mountain escape or a vibrant city break, we design every journey with care, precision and heart.</p>
              <p>With a strong focus on customer satisfaction, transparent pricing and expert planning, we ensure every journey with MG Holidays is smooth, memorable and stress-free.</p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {siteConfig.stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-border p-4">
                  <div className="font-serif text-2xl font-bold text-primary">{s.value}</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 section-y">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="eyebrow justify-center">What we believe</div>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold text-primary">Our Mission</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Heart, title: 'Human First', desc: 'Every itinerary is designed by a real travel expert who understands your unique story and preferences.' },
              { icon: Sparkles, title: 'Memorable Moments', desc: 'We focus on the small details — sunrise views, local cuisine and hidden gems — that turn trips into stories.' },
              { icon: MapPin, title: 'End-to-End Care', desc: 'From flights and stays to sightseeing and support, we handle everything so you can just enjoy the ride.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-card rounded-2xl border border-border p-6 md:p-8">
                <div className="h-12 w-12 rounded-xl bg-primary/5 text-primary grid place-items-center"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-5 font-serif text-xl font-bold text-primary">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-max text-center">
          <div className="eyebrow justify-center">Ready when you are</div>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold text-primary">Let&apos;s start planning your holiday</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-gold">Chat on WhatsApp</a>
            <Link href="/contact" className="inline-flex items-center rounded-full border border-primary/20 px-6 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-white transition">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
