import Image from 'next/image';
import { Phone, Mail, MessageCircle, MapPin, Clock } from 'lucide-react';
import EnquiryForm from '@/components/travel/EnquiryForm';
import { siteConfig, waLink } from '@/config/site';

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with MG Holidays for personalised travel planning. Call, WhatsApp or email us — our team responds within 24 hours.',
};

export default function ContactPage() {
  return (
    <>
      <section className="relative -mt-16 md:-mt-20 h-[50vh] flex items-end overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1508732450925-fe8fc97dd638?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000" alt="" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/30" />
        <div className="container-max relative pb-12 text-white">
          <div className="eyebrow text-accent">We&apos;re here to help</div>
          <h1 className="mt-3 font-serif text-4xl md:text-6xl font-bold">Contact MG Holidays</h1>
          <p className="mt-3 max-w-xl text-white/85">Reach us via any of the channels below or fill in the form and we&apos;ll get back within 24 hours.</p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-max grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16">
          <div className="space-y-4">
            {[
              { icon: Phone, label: 'Call us', value: siteConfig.phone, href: `tel:${siteConfig.phoneRaw}` },
              { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with our expert', href: waLink() },
              { icon: Mail, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
              { icon: MapPin, label: 'Address', value: siteConfig.address },
              { icon: Clock, label: 'Working hours', value: 'Mon – Sun, 24×7 support' },
            ].map(({ icon: Icon, label, value, href }) => {
              const Wrap = href ? 'a' : 'div';
              return (
                <Wrap key={label} {...(href ? { href, target: href.startsWith('http') ? '_blank' : undefined, rel: 'noopener noreferrer' } : {})} className="flex items-start gap-4 rounded-2xl border border-border p-5 bg-card hover:border-accent transition">
                  <div className="h-11 w-11 rounded-xl bg-primary text-white grid place-items-center shrink-0"><Icon className="h-5 w-5" /></div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
                    <div className="font-semibold text-primary mt-0.5">{value}</div>
                  </div>
                </Wrap>
              );
            })}
            {/* Google Maps placeholder */}
            <div className="rounded-2xl overflow-hidden border border-border aspect-[4/3]">
              <iframe
                title="MG Holidays location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d234375.1!2d77.06889!3d28.5272!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sNew%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%" height="100%" loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={{ border: 0 }}
              />
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-primary">Request a Quote</h2>
            <p className="text-sm text-muted-foreground mt-1">Tell us about your dream trip — we&apos;ll craft a custom itinerary.</p>
            <div className="mt-6"><EnquiryForm /></div>
          </div>
        </div>
      </section>
    </>
  );
}
