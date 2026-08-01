'use client';
import Link from 'next/link';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import { siteConfig, waLink } from '@/config/site';
import { trackEvent } from '@/components/Analytics';

export default function MobileStickyBar() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-border shadow-lg">
      <div className="grid grid-cols-3 divide-x divide-border">
        <a href={`tel:${siteConfig.phoneRaw}`} data-event="phone_click" onClick={() => trackEvent('phone_click', { location: 'sticky' })} className="flex flex-col items-center justify-center py-3 text-xs font-medium text-primary">
          <Phone className="h-5 w-5 mb-1" /> Call
        </a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" onClick={() => trackEvent('whatsapp_click', { location: 'sticky' })} className="flex flex-col items-center justify-center py-3 text-xs font-medium text-[#25D366]">
          <MessageCircle className="h-5 w-5 mb-1" /> WhatsApp
        </a>
        <Link href="/contact" data-event="enquire_click" onClick={() => trackEvent('enquire_click', { location: 'sticky' })} className="flex flex-col items-center justify-center py-3 text-xs font-semibold text-accent">
          <Mail className="h-5 w-5 mb-1" /> Enquire
        </Link>
      </div>
    </div>
  );
}
