'use client';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  { q: 'How do I book a holiday package with MG Holidays?', a: 'Simply request a quote via our enquiry form or WhatsApp. Our travel expert will send you a customised itinerary and pricing within 24 hours. Once confirmed, a small booking amount secures your trip.' },
  { q: 'Can I customize my itinerary?', a: 'Absolutely. Every trip is fully customisable — add or remove destinations, upgrade hotels, add sightseeing or adjust duration to match your budget and preferences.' },
  { q: 'Do you provide international packages?', a: 'Yes. We plan trips to Bali, Dubai, Maldives, Thailand, Singapore, Malaysia, Vietnam, Sri Lanka and Europe among others, with visa assistance.' },
  { q: 'Can I book only hotels or only flights?', a: 'Yes. We offer standalone flight, hotel and transport bookings in addition to full holiday packages.' },
  { q: 'Do you arrange honeymoon packages?', a: 'Yes — honeymoon trips are one of our specialities, from Kashmir and Kerala to Maldives, Bali and Europe.' },
  { q: 'How do I contact MG Holidays?', a: 'The fastest way is WhatsApp using the button on this page. You can also call our team or send us an email — details are in the footer.' },
];

export default function FAQ() {
  return (
    <section className="section-y">
      <div className="container-max grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16">
        <div>
          <div className="eyebrow">Frequently Asked</div>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-primary">Everything you need to know</h2>
          <p className="mt-4 text-muted-foreground">Have another question? Chat with our travel expert on WhatsApp — we typically reply within minutes.</p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="text-left font-semibold text-primary hover:text-accent">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
