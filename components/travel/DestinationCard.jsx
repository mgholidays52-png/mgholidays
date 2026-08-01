import Link from 'next/link';
import Image from 'next/image';
import { MapPin, ArrowUpRight } from 'lucide-react';

export default function DestinationCard({ destination }) {
  const href = destination.type === 'domestic' ? '/domestic-packages' : '/international-packages';
  return (
    <Link href={`${href}?destination=${destination.slug}`} className="group relative block overflow-hidden rounded-2xl aspect-[4/5] bg-muted card-hover">
      <Image
        src={destination.image}
        alt={`${destination.name} tour packages`}
        fill
        sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent" />
      <div className="absolute top-4 left-4">
        <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
          <MapPin className="h-3 w-3" />
          {destination.type === 'domestic' ? 'India' : 'Abroad'}
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h3 className="font-serif text-2xl font-bold leading-tight">{destination.name}</h3>
        <p className="text-sm text-white/80 mt-1">{destination.tagline}</p>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-white/70">Starts from</div>
            <div className="font-semibold text-lg">₹{destination.priceFrom.toLocaleString('en-IN')}</div>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white transition group-hover:scale-110">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
