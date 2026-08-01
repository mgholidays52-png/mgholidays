import { Sparkles, Wallet, HeadphonesIcon, Globe2, MapPin, ShieldCheck } from 'lucide-react';

const features = [
  { icon: Sparkles, title: 'Personalized Itineraries', desc: 'Every trip is tailored to your interests, pace and budget — no cookie-cutter tours.' },
  { icon: Wallet, title: 'Transparent Pricing', desc: 'Clear inclusions and honest pricing with no hidden surprises later.' },
  { icon: HeadphonesIcon, title: '24×7 Support', desc: 'A dedicated travel expert is a WhatsApp message away, before and during your trip.' },
  { icon: Globe2, title: 'Domestic & Global', desc: 'From Kashmir to Maldives — 100+ carefully curated destinations across the world.' },
  { icon: MapPin, title: 'Local Expertise', desc: 'Trusted local partners in every destination ensure smooth, authentic experiences.' },
  { icon: ShieldCheck, title: 'Hassle-Free Planning', desc: 'Flights, hotels, transfers, sightseeing — we handle everything so you just enjoy.' },
];

export default function WhyChooseUs() {
  return (
    <section className="section-y">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="eyebrow justify-center">Why MG Holidays</div>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-primary">Trusted for memorable journeys</h2>
          <p className="mt-3 text-muted-foreground">Why hundreds of families and couples choose us for their holidays.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group relative rounded-2xl border border-border bg-card p-6 md:p-7 hover:border-accent transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-primary group-hover:bg-accent group-hover:text-white transition">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-serif text-lg font-bold text-primary">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
