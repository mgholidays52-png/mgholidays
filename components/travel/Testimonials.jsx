import { Star } from 'lucide-react';

// NOTE: Placeholder reviews — replace with real customer feedback.
const testimonials = [
  { name: 'Riya & Aman', trip: 'Maldives Honeymoon', rating: 5, quote: 'Our honeymoon was pure magic. Every detail was perfectly planned — the overwater villa, the sunset cruise, everything. Thank you MG Holidays team!' },
  { name: 'Patel Family', trip: 'Kashmir Family Trip', rating: 5, quote: 'Kids loved the snow at Gulmarg and my parents enjoyed the shikara ride. Super smooth trip end-to-end — highly recommend.' },
  { name: 'Ankit S.', trip: 'Bali — 5N/6D', rating: 5, quote: 'Great pricing, prompt responses on WhatsApp, and the guide in Bali was excellent. Will book with MG Holidays again.' },
  { name: 'Nikita M.', trip: 'Dubai Group Tour', rating: 4, quote: 'Loved the itinerary and the hotels. Desert safari was the highlight! Small hiccups solved instantly by their 24x7 support.' },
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
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
