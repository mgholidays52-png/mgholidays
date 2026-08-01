import Image from 'next/image';
import { Camera, Heart } from 'lucide-react';

// Real MG Holidays travellers welcomed at their destinations 
// Update captions/locations as you add more photos to /public/travellers/
const gallery = [
  {
    src: '/travellers/traveller-2.jpg',
    location: 'Cochin Airport, Kerala',
    caption: 'Mr. Nauman Hanifbhai — Welcomed with our airport pick-up service',
    tag: 'Kerala Trip',
  },
  {
    src: '/travellers/traveller-3.jpg',
    location: 'Chennai, Tamil Nadu',
    caption: 'Our travellers greeted at the station with the MG Holidays welcome kit',
    tag: 'South India',
  },
  {
    src: '/travellers/traveller-1.jpg',
    location: 'Port Blair, Andaman',
    caption: 'Mr. Mufaddal Mithaiwala & family — Welcome to Andaman',
    tag: 'Andaman Islands',
  },
  {
    src: '/travellers/traveller-4.jpg',
    location: 'Munnar, Kerala',
    caption: 'On the way to Munnar tea gardens with our private cab service',
    tag: 'Munnar Hills',
  },
];

export default function TravellerGallery() {
  return (
    <section className="section-y bg-gradient-to-b from-secondary/30 to-background">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="eyebrow justify-center"><Camera className="h-3.5 w-3.5" /> Real Moments</div>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-primary">Happy Travellers, Real Journeys</h2>
          <p className="mt-3 text-muted-foreground">
            A glimpse of our travellers welcomed personally by the MG Holidays team at airports and stations across India.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-5 grid-cols-2 lg:grid-cols-4">
          {gallery.map((g, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl bg-muted aspect-[3/4] card-hover"
            >
              <Image
                src={g.src}
                alt={g.caption}
                fill
                sizes="(min-width:1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
                  <Heart className="h-3 w-3 text-accent fill-accent" /> {g.tag}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <div className="text-[10px] uppercase tracking-widest text-white/70">{g.location}</div>
                <p className="mt-1 text-sm leading-snug font-medium line-clamp-3">{g.caption}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Want to be our next happy traveller?{' '}
          <a href="#enquiry" className="text-accent font-semibold hover:underline">
            Plan your trip &rarr;
          </a>
        </p>
      </div>
    </section>
  );
}
