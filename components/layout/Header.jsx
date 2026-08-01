'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { siteConfig, waLink } from '@/config/site';
import { destinations } from '@/data/destinations';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Domestic', href: '/domestic-packages' },
  { label: 'International', href: '/international-packages' },
  { label: 'Honeymoon', href: '/honeymoon' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const pathname = usePathname();

  // Force solid header on any non-home route so text/logo stay readable
  const isHome = pathname === '/';
  const solid = scrolled || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); setMegaOpen(false); }, [pathname]);

  const domesticList = destinations.filter((d) => d.type === 'domestic');
  const intlList = destinations.filter((d) => d.type === 'international');

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        solid
          ? 'bg-white/95 backdrop-blur border-b border-border shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="container-max flex h-16 md:h-20 items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className={cn(
            'flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full overflow-hidden bg-white transition',
            solid ? 'ring-1 ring-border' : 'ring-2 ring-white/40'
          )}>
            <Image src="/logo.png" alt="MG Holidays logo" width={48} height={48} className="object-contain" priority />
          </div>
          <div className="flex flex-col leading-none">
            <span className={cn('font-serif text-lg md:text-xl font-bold tracking-tight', solid ? 'text-primary' : 'text-white')}>
              MG HOLIDAYS
            </span>
            <span className={cn('text-[10px] uppercase tracking-[0.2em]', solid ? 'text-accent' : 'text-white/80')}>
              Your Journey, Our Promise
            </span>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => {
            const isDestMenu = l.label === 'Domestic' || l.label === 'International';
            if (!isDestMenu) {
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    'px-3.5 py-2 text-sm font-medium rounded-full transition',
                    pathname === l.href
                      ? solid ? 'text-accent' : 'text-white'
                      : solid ? 'text-foreground/80 hover:text-primary' : 'text-white/90 hover:text-white'
                  )}
                >
                  {l.label}
                </Link>
              );
            }
            const list = l.label === 'Domestic' ? domesticList : intlList;
            return (
              <div key={l.href} className="relative group/menu" onMouseEnter={() => setMegaOpen(l.label)} onMouseLeave={() => setMegaOpen(false)}>
                <Link
                  href={l.href}
                  className={cn(
                    'flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-full transition',
                    pathname === l.href
                      ? solid ? 'text-accent' : 'text-white'
                      : solid ? 'text-foreground/80 hover:text-primary' : 'text-white/90 hover:text-white'
                  )}
                >
                  {l.label} <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                {megaOpen === l.label && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3">
                    <div className="w-[420px] rounded-2xl border border-border bg-white shadow-2xl p-4 grid grid-cols-2 gap-1">
                      {list.map((d) => (
                        <Link key={d.slug} href={`${l.href}?destination=${d.slug}`} className="flex items-center gap-3 rounded-xl p-2 hover:bg-secondary transition">
                          <span className="h-2 w-2 rounded-full bg-accent" />
                          <div>
                            <div className="text-sm font-semibold text-primary">{d.name}</div>
                            <div className="text-[11px] text-muted-foreground">from ₹{d.priceFrom.toLocaleString('en-IN')}</div>
                          </div>
                        </Link>
                      ))}
                      <Link href={l.href} className="col-span-2 mt-2 text-center rounded-xl border border-border py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-white transition">
                        View all {l.label.toLowerCase()} packages →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* DESKTOP CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a href={`tel:${siteConfig.phoneRaw}`} data-event="phone_click" className={cn('flex items-center gap-2 text-sm font-medium', solid ? 'text-primary' : 'text-white')}>
            <Phone className="h-4 w-4" />
            <span>{siteConfig.phone}</span>
          </a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-gold text-sm py-2 px-5">
            Plan Your Trip
          </a>
        </div>

        {/* MOBILE */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              className={cn('lg:hidden p-2 rounded-md', solid ? 'text-primary' : 'text-white')}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[85%] sm:w-96 p-0 bg-primary text-white border-l-0">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-full bg-white grid place-items-center overflow-hidden">
                    <Image src="/logo.png" alt="MG Holidays" width={36} height={36} className="object-contain" />
                  </div>
                  <span className="font-serif text-lg font-bold">MG HOLIDAYS</span>
                </div>
                <button onClick={() => setOpen(false)} aria-label="Close menu">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto p-6 space-y-1">
                {navLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={cn(
                      'block py-3 text-base font-medium border-b border-white/10',
                      pathname === l.href ? 'text-accent' : 'text-white/90'
                    )}
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="p-6 space-y-3 border-t border-white/10">
                <a href={`tel:${siteConfig.phoneRaw}`} className="flex items-center justify-center gap-2 rounded-full border border-white/40 py-3 text-sm font-semibold">
                  <Phone className="h-4 w-4" /> {siteConfig.phone}
                </a>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center rounded-full bg-accent py-3 text-sm font-semibold">
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
