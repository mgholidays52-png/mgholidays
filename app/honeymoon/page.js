import Image from 'next/image';
import PackageGrid from '@/components/travel/PackageGrid';
import { getHoneymoonPackages } from '@/data/packages';
import { waLink } from '@/config/site';

export const metadata = {
  title: 'Honeymoon Packages',
  description: 'Romantic honeymoon packages by MG Holidays — Maldives, Bali, Kashmir, Andaman and more.',
};

export default function HoneymoonPage() {
  const pkgs = getHoneymoonPackages();
  return (
    <>
      <section className="relative -mt-16 md:-mt-20 h-[65vh] flex items-end overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1649289787452-2bac003a4096?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000" alt="Romantic honeymoon" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
        <div className="container-max relative pb-14 text-white">
          <div className="eyebrow text-accent">Made with love</div>
          <h1 className="mt-3 font-serif text-4xl md:text-6xl font-bold">Romantic Honeymoon Packages</h1>
          <p className="mt-4 max-w-xl text-white/85">Curated romantic getaways for newlyweds — overwater villas, private beaches, snow-clad mountains and everything in between.</p>
          <a href={waLink('Hi MG Holidays, I would like a honeymoon package.')} target="_blank" rel="noopener noreferrer" className="btn-gold mt-6">Talk to a honeymoon expert</a>
        </div>
      </section>
      <section className="section-y">
        <div className="container-max"><PackageGrid packages={pkgs} showFilters={false} /></div>
      </section>
    </>
  );
}
