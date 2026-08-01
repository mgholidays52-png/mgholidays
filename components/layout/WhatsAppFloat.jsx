'use client';
import { MessageCircle } from 'lucide-react';
import { waLink } from '@/config/site';
import { trackEvent } from '@/components/Analytics';

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      data-event="whatsapp_click"
      onClick={() => trackEvent('whatsapp_click', { location: 'float' })}
      className="fixed z-40 bottom-24 md:bottom-8 right-4 md:right-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-105 transition"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-40 animate-ping" />
    </a>
  );
}
