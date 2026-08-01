import { Star } from 'lucide-react';

const testimonials = [
  { name: 'Priya & Rahul', trip: 'Maldives Honeymoon — 4N/5D', rating: 5, quote: 'MG Holidays made our honeymoon absolutely magical. The overwater villa, seaplane transfer, private beach dinner — everything was flawless. Highly recommend for couples!' },
  { name: 'Patel Family', trip: 'Kashmir Family Trip — 6D', rating: 5, quote: 'From the shikara ride on Dal Lake to the snow at Gulmarg, our kids and parents both loved every moment. Super smooth planning, transparent pricing and 24x7 support.' },
  { name: 'Ankit Sharma', trip: 'Bali — 5N/6D', rating: 5, quote: 'Great pricing, instant replies on WhatsApp, and an incredible local guide in Bali. The Nusa Penida day tour was the highlight. Booking again for Thailand next!' },
  { name: 'Neha Verma', trip: 'Dubai Group Tour — 5D', rating: 5, quote: 'Loved the itinerary. Burj Khalifa at sunset was breathtaking and the desert safari BBQ was unforgettable. MG Holidays handled everything end-to-end — truly hassle-free.' },
  { name: 'Karan & Meera', trip: 'Kerala Backwaters — 7D', rating: 5, quote: 'Kerala with MG Holidays is a MUST. Munnar tea gardens, Alleppey houseboat and Kovalam beaches — perfectly paced. Loved the personal attention we got.' },
  { name: 'Amit Joshi', trip: 'Thailand Twin Cities', rating: 4, quote: 'Great value for money. Bangkok and Pattaya both were fun. Coral Island snorkeling was superb. Small hotel-upgrade request handled instantly by the team.' },
];

export default function Testimonials() {
  return (
    <section className="bg-secondary/40 section-y">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="eyebrow justify-center">Traveller Stories</div>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-primary">Loved by travellers across India</h2>
          <p className="mt-3 text-muted-foreground">Real experiences from our happy customers.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-card rounded-2xl border border-border p-6 shadow-sm">
              <div className="flex gap-0.5 text-accent mb-3">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-accent" />)}
              </div>
              <p className="text-sm leading-relaxed text-foreground/80">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-5 pt-5 border-t border-border">
                <div className="font-semibold text-primary">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.trip}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
