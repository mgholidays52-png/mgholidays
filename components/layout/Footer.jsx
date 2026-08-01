import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Facebook, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig, waLink } from '@/config/site';

export default function Footer() {
  return (
    <footer className="bg-primary text-white/80 mt-16">
      <div className="container-max py-14 md:py-20 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div className="h-11 w-11 rounded-full bg-white grid place-items-center overflow-hidden">
              <Image src="/logo.png" alt="MG Holidays" width={44} height={44} className="object-contain" />
            </div>
            <div className="leading-none">
              <div className="text-white font-serif text-lg font-bold">MG HOLIDAYS</div>
              <div className="text-xs text-white/60 tracking-[0.2em] uppercase">Your Journey, Our Promise</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed">
            A trusted travel partner crafting memorable domestic and international holidays, honeymoons and customized tours.
          </p>
          <div className="flex items-center gap-3 mt-6">
            {siteConfig.social.instagram && (
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="h-9 w-9 grid place-items-center rounded-full bg-white/10 hover:bg-accent transition"><Instagram className="h-4 w-4" /></a>
            )}
            {siteConfig.social.facebook && (
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="h-9 w-9 grid place-items-center rounded-full bg-white/10 hover:bg-accent transition"><Facebook className="h-4 w-4" /></a>
            )}
          </div>
        </div>

        <div>
          <h4 className="text-white font-serif text-base mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/domestic-packages" className="hover:text-white">Domestic Packages</Link></li>
            <li><Link href="/international-packages" className="hover:text-white">International Packages</Link></li>
            <li><Link href="/honeymoon" className="hover:text-white">Honeymoon</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-serif text-base mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li>Holiday Packages</li>
            <li>Honeymoon Packages</li>
            <li>Family Holidays</li>
            <li>International Tours</li>
            <li>Customized Tours</li>
            <li>Group & Corporate Travel</li>
            <li>Flight & Hotel Bookings</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-serif text-base mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3"><Phone className="h-4 w-4 mt-0.5 text-accent shrink-0" />
              <div><a href={`tel:${siteConfig.phoneRaw}`} className="block">{siteConfig.phone}</a><a href={`tel:${siteConfig.phoneAltRaw}`} className="block text-white/60">{siteConfig.phoneAlt}</a></div>
            </li>
            <li className="flex items-start gap-3"><MessageCircle className="h-4 w-4 mt-0.5 text-accent" /><a href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp Us</a></li>
            <li className="flex items-start gap-3"><Mail className="h-4 w-4 mt-0.5 text-accent" /><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            <li className="flex items-start gap-3"><MapPin className="h-4 w-4 mt-0.5 text-accent" /><span>{siteConfig.address}</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-max py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Crafted with care for memorable journeys.</p>
        </div>
      </div>
    </footer>
  );
}
