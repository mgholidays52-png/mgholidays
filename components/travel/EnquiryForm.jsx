'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';

export default function EnquiryForm({ defaultDestination = '', compact = false }) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', mobile: '', email: '',
    destination: defaultDestination, travelDate: '',
    travellers: '2', budget: '', message: '',
  });

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.mobile) {
      toast.error('Please provide your name and mobile number');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed');
      toast.success('Enquiry received! Our team will contact you within 24 hours.');
      setForm({ name:'',mobile:'',email:'',destination:defaultDestination,travelDate:'',travellers:'2',budget:'',message:'' });
    } catch {
      toast.error('Something went wrong. Please try WhatsApp instead.');
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={submit} className={`grid gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
      <div className={compact ? '' : 'sm:col-span-1'}>
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Full Name*</label>
        <Input value={form.name} onChange={(e) => update('name', e.target.value)} className="mt-1.5 h-11" placeholder="Your name" required />
      </div>
      <div>
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Mobile*</label>
        <Input value={form.mobile} onChange={(e) => update('mobile', e.target.value)} className="mt-1.5 h-11" placeholder="+91 99999 99999" required />
      </div>
      <div>
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Email</label>
        <Input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} className="mt-1.5 h-11" placeholder="you@example.com" />
      </div>
      <div>
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Destination</label>
        <Input value={form.destination} onChange={(e) => update('destination', e.target.value)} className="mt-1.5 h-11" placeholder="Kashmir, Bali, Dubai..." />
      </div>
      <div>
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Travel Date</label>
        <Input type="date" value={form.travelDate} onChange={(e) => update('travelDate', e.target.value)} className="mt-1.5 h-11" />
      </div>
      <div>
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Travellers</label>
        <Input value={form.travellers} onChange={(e) => update('travellers', e.target.value)} className="mt-1.5 h-11" placeholder="2 adults" />
      </div>
      <div className={compact ? '' : 'sm:col-span-2'}>
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Budget (per person)</label>
        <Input value={form.budget} onChange={(e) => update('budget', e.target.value)} className="mt-1.5 h-11" placeholder="e.g. ₹30,000 – ₹50,000" />
      </div>
      <div className={compact ? '' : 'sm:col-span-2'}>
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Message</label>
        <Textarea value={form.message} onChange={(e) => update('message', e.target.value)} className="mt-1.5 min-h-[110px]" placeholder="Tell us about your dream trip..." />
      </div>
      <button type="submit" disabled={loading} data-event="enquiry_submit" className={`btn-gold h-12 justify-center ${compact ? '' : 'sm:col-span-2'} disabled:opacity-60`}>
        {loading ? (<><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>) : 'Request a Quote'}
      </button>
      <p className={`text-[11px] text-muted-foreground ${compact ? '' : 'sm:col-span-2'}`}>
        By submitting you agree to be contacted by MG Holidays for your travel planning.
      </p>
    </form>
  );
}
