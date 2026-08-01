'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Calendar, Users, Plane, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function SearchTrip() {
  const router = useRouter();
  const [dest, setDest] = useState('');
  const [date, setDate] = useState('');
  const [travellers, setTravellers] = useState('2');
  const [type, setType] = useState('domestic');

  const submit = (e) => {
    e.preventDefault();
    const path = type === 'international' ? '/international-packages' : '/domestic-packages';
    router.push(`${path}?q=${encodeURIComponent(dest)}`);
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-5xl bg-white/95 backdrop-blur rounded-2xl md:rounded-full shadow-2xl border border-white/60 p-3 md:p-2 grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_1fr_auto] gap-2 md:gap-1 items-center">
      <div className="flex items-center gap-2 md:px-4">
        <MapPin className="h-4 w-4 text-accent shrink-0" />
        <Input value={dest} onChange={(e) => setDest(e.target.value)} placeholder="Where to? (e.g. Bali)" className="border-0 h-11 md:h-12 focus-visible:ring-0 shadow-none px-0 text-sm" />
      </div>
      <div className="flex items-center gap-2 md:px-4 md:border-l border-border">
        <Calendar className="h-4 w-4 text-accent shrink-0" />
        <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border-0 h-11 md:h-12 focus-visible:ring-0 shadow-none px-0 text-sm" />
      </div>
      <div className="flex items-center gap-2 md:px-4 md:border-l border-border">
        <Users className="h-4 w-4 text-accent shrink-0" />
        <Select value={travellers} onValueChange={setTravellers}>
          <SelectTrigger className="border-0 h-11 md:h-12 shadow-none focus:ring-0 px-0 text-sm"><SelectValue /></SelectTrigger>
          <SelectContent>
            {['1','2','3','4','5','6+'].map((n) => <SelectItem key={n} value={n}>{n} traveller{n !== '1' ? 's' : ''}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center gap-2 md:px-4 md:border-l border-border">
        <Plane className="h-4 w-4 text-accent shrink-0" />
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="border-0 h-11 md:h-12 shadow-none focus:ring-0 px-0 text-sm"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="domestic">Domestic</SelectItem>
            <SelectItem value="international">International</SelectItem>
            <SelectItem value="honeymoon">Honeymoon</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <button type="submit" className="btn-gold h-12 md:h-12 md:px-6 justify-center">
        <Search className="h-4 w-4" /> <span>Plan My Trip</span>
      </button>
    </form>
  );
}
