'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, MessageCircle, CheckCircle2 } from 'lucide-react';
import { waLink, siteConfig } from '@/config/site';
import { trackEvent } from '@/components/Analytics';

export default function EnquiryForm({ defaultDestination = '', compact = false }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [waHref, setWaHref] = useState('');
  const [form, setForm] = useState({
    name: '', mobile: '', email: '',
    destination: defaultDestination, travelDate: '',
    travellers: '2', budget: '', message: '',
  });

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const buildWaMessage = (f) => {
    return `Hi MG Holidays! I'd like a travel quote.\n\n• Name: ${f.name}\n• Mobile: ${f.mobile}\n${f.email ? `• Email: ${f.email}\n` : ''}${f.destination ? `• Destination: ${f.destination}\n` : ''}${f.travelDate ? `• Travel Date: ${f.travelDate}\n` : ''}${f.travellers ? `• Travellers: ${f.travellers}\n` : ''}${f.budget ? `• Budget: ${f.budget}\n` : ''}${f.message ? `\n• Message: ${f.message}` : ''}`;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.mobile) {
      toast.error('Please provide your name and mobile number');
      return;
    }
    setLoading(true);
    const waMsg = buildWaMessage(form);
    const waUrl = waLink(waMsg);

    // 1) Store in our API (MongoDB) — non-blocking on failure
    try {
      await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    } catch {}

    // 2) Also submit to Netlify Forms (works after deploy on Netlify — harmless elsewhere)
    try {
      const fd = new FormData();
      fd.append('form-name', 'mg-enquiry');
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      await fetch('/', { method: 'POST', body: fd });
    } catch {}

    trackEvent('generate_lead', { destination: form.destination, value: 1 });

    setWaHref(waUrl);
    setSuccess(true);
    toast.success('Enquiry received! Opening WhatsApp so our team gets it instantly.');

    // 3) Auto-open WhatsApp with prefilled message so the owner gets an instant lead alert
    try {
      const win = window.open(waUrl, '_blank');
      if (!win) {
        // popup blocked — the user can still tap the WA button shown below
      }
    } catch {}

    setLoading(false);
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
        <CheckCircle2 className="h-10 w-10 text-green-600 mx-auto" />
        <h3 className="mt-3 font-serif text-xl font-bold text-primary">Enquiry received!</h3>
        <p className="mt-2 text-sm text-foreground/70">Our team will reach out within 24 hours. If WhatsApp didn&apos;t open automatically, tap below.</p>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-3 text-sm font-semibold">
            <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
          </a>
          <a href={`tel:${siteConfig.phoneRaw}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/20 text-primary px-5 py-3 text-sm font-semibold hover:bg-primary hover:text-white transition">
            Call {siteConfig.phone}
          </a>
        </div>
        <button onClick={() => { setSuccess(false); setForm({ name: '', mobile: '', email: '', destination: defaultDestination, travelDate: '', travellers: '2', budget: '', message: '' }); }} className="mt-4 text-xs text-muted-foreground underline">
          Submit another enquiry
        </button>
      </div>
    );
  }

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
        {loading ? (<><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>) : (<>Request a Quote <MessageCircle className="h-4 w-4" /></>)}
      </button>
      <p className={`text-[11px] text-muted-foreground ${compact ? '' : 'sm:col-span-2'}`}>
        By submitting you agree to be contacted by MG Holidays. WhatsApp will open automatically to complete your enquiry.
      </p>
    </form>
  );
}
