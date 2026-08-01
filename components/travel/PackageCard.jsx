import Link from 'next/link';
import Image from 'next/image';
import { Clock, Star, MapPin } from 'lucide-react';

export default function PackageCard({ pkg }) {
  return (
    <Link href={`/packages/${pkg.slug}`} className="group block overflow-hidden rounded-2xl bg-card border border-border card-hover">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={pkg.image}
          alt={`${pkg.title} — ${pkg.destination}`}
          fill
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {pkg.category[0] && (
          <span className="absolute top-3 left-3 rounded-full bg-accent text-white text-[10px] font-semibold px-3 py-1 uppercase tracking-wider">
            {pkg.category[0]}
          </span>
        )}
        <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-primary">
          <Star className="h-3 w-3 fill-accent text-accent" /> {pkg.rating}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" /> {pkg.destination}, {pkg.country}
        </div>
        <h3 className="mt-2 font-serif text-xl font-bold text-primary leading-tight group-hover:text-accent transition">
          {pkg.title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{pkg.shortDesc}</p>
        <div className="mt-4 flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" /> {pkg.duration}
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">from</div>
            <div className="font-bold text-primary">₹{pkg.priceFrom.toLocaleString('en-IN')}</div>
          </div>
        </div>
      </div>
    </Link>
  );
}
