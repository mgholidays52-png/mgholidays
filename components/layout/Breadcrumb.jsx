import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-white/70 flex items-center gap-1 flex-wrap">
      <Link href="/" className="flex items-center gap-1 hover:text-white">
        <Home className="h-3.5 w-3.5" /> Home
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          <ChevronRight className="h-3 w-3" />
          {item.href ? (
            <Link href={item.href} className="hover:text-white capitalize">{item.label}</Link>
          ) : (
            <span className="text-white capitalize">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
