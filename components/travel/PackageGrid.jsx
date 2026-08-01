'use client';
import { useMemo, useState } from 'react';
import PackageCard from './PackageCard';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, SlidersHorizontal } from 'lucide-react';

export default function PackageGrid({ packages, showFilters = true }) {
  const [query, setQuery] = useState('');
  const [duration, setDuration] = useState('all');
  const [budget, setBudget] = useState('all');
  const [destination, setDestination] = useState('all');

  const destinations = useMemo(() => Array.from(new Set(packages.map((p) => p.destination))), [packages]);

  const filtered = useMemo(() => {
    return packages.filter((p) => {
      if (query && !`${p.title} ${p.destination} ${p.country}`.toLowerCase().includes(query.toLowerCase())) return false;
      if (destination !== 'all' && p.destination !== destination) return false;
      if (duration !== 'all') {
        if (duration === 'short' && p.nights > 4) return false;
        if (duration === 'medium' && (p.nights < 5 || p.nights > 6)) return false;
        if (duration === 'long' && p.nights < 7) return false;
      }
      if (budget !== 'all') {
        if (budget === 'low' && p.priceFrom > 20000) return false;
        if (budget === 'mid' && (p.priceFrom <= 20000 || p.priceFrom > 40000)) return false;
        if (budget === 'high' && p.priceFrom <= 40000) return false;
      }
      return true;
    });
  }, [packages, query, destination, duration, budget]);

  return (
    <div>
      {showFilters && (
        <div className="mb-8 rounded-2xl border border-border bg-card p-4 md:p-5 grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative md:col-span-1">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search destination or package" value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9 h-11" />
          </div>
          <Select value={destination} onValueChange={setDestination}>
            <SelectTrigger className="h-11"><SelectValue placeholder="Destination" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All destinations</SelectItem>
              {destinations.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={duration} onValueChange={setDuration}>
            <SelectTrigger className="h-11"><SelectValue placeholder="Duration" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any duration</SelectItem>
              <SelectItem value="short">Up to 4 nights</SelectItem>
              <SelectItem value="medium">5–6 nights</SelectItem>
              <SelectItem value="long">7+ nights</SelectItem>
            </SelectContent>
          </Select>
          <Select value={budget} onValueChange={setBudget}>
            <SelectTrigger className="h-11"><SelectValue placeholder="Budget" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any budget</SelectItem>
              <SelectItem value="low">Under ₹20,000</SelectItem>
              <SelectItem value="mid">₹20,000 – ₹40,000</SelectItem>
              <SelectItem value="high">₹40,000+</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <SlidersHorizontal className="h-10 w-10 mx-auto text-muted-foreground/50" />
          <p className="mt-3 text-muted-foreground">No packages match your filters. Try broadening your search.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => <PackageCard key={p.slug} pkg={p} />)}
        </div>
      )}
    </div>
  );
}
