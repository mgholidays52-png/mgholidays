'use client';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import PackageGrid from '@/components/travel/PackageGrid';
import { getInternationalPackages } from '@/data/packages';

function Inner() {
  const params = useSearchParams();
  const initialQuery = params.get('q') || params.get('destination') || '';
  const pkgs = getInternationalPackages();
  const filtered = initialQuery ? pkgs.filter(p => `${p.destination} ${p.title}`.toLowerCase().includes(initialQuery.toLowerCase())) : pkgs;

  return (
    <>
      <section className="relative -mt-16 md:-mt-20 h-[55vh] flex items-end overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1506606401543-2e73709cebb4?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000" alt="Dubai skyline" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/30" />
        <div className="container-max relative pb-12 text-white">
          <nav className="text-sm text-white/70 flex items-center gap-1 mb-4">
            <Link href="/" className="flex items-center gap-1 hover:text-white"><Home className="h-3.5 w-3.5" /> Home</Link>
            <ChevronRight className="h-3 w-3" /><span className="text-white">International Packages</span>
          </nav>
          <div className="eyebrow text-accent">Wander the world</div>
          <h1 className="mt-3 font-serif text-4xl md:text-6xl font-bold">International Holiday Packages</h1>
          <p className="mt-3 max-w-xl text-white/85">Bali, Dubai, Maldives, Thailand, Europe and more — with visa assistance and 24×7 support.</p>
        </div>
      </section>
      <section className="section-y">
        <div className="container-max">
          <PackageGrid packages={filtered.length ? filtered : pkgs} />
        </div>
      </section>
    </>
  );
}

export default function IntlPage() {
  return <Suspense fallback={<div className="container-max py-20">Loading...</div>}><Inner /></Suspense>;
}
