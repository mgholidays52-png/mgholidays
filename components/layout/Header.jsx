'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Plane, ChevronDown, Phone } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { siteConfig, waLink } from '@/config/site';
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
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur border-b border-border shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="container-max flex h-16 md:h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full transition',
            scrolled ? 'bg-primary text-white' : 'bg-white/15 backdrop-blur text-white border border-white/30'
          )}>
            <Plane className="h-5 w-5 -rotate-45" />
          </div>
          <div className="flex flex-col leading-none">
            <span className={cn('font-serif text-lg md:text-xl font-bold tracking-tight', scrolled ? 'text-primary' : 'text-white')}>
              MG HOLIDAYS
            </span>
            <span className={cn('text-[10px] uppercase tracking-[0.2em]', scrolled ? 'text-accent' : 'text-white/80')}>
              Your Journey, Our Promise
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-full transition',
                pathname === l.href
                  ? scrolled ? 'text-accent' : 'text-white'
                  : scrolled ? 'text-foreground/80 hover:text-primary' : 'text-white/90 hover:text-white'
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={`tel:${siteConfig.phoneRaw}`} className={cn('flex items-center gap-2 text-sm font-medium', scrolled ? 'text-primary' : 'text-white')}>
            <Phone className="h-4 w-4" />
            <span>{siteConfig.phone}</span>
          </a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-gold text-sm py-2 px-5">
            Plan Your Trip
          </a>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              className={cn('lg:hidden p-2 rounded-md', scrolled ? 'text-primary' : 'text-white')}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[85%] sm:w-96 p-0 bg-primary text-white border-l-0">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent">
                    <Plane className="h-4 w-4 -rotate-45 text-white" />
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
