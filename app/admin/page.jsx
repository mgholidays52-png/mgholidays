'use client';
import { useEffect, useState, useMemo } from 'react';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Loader2, LogOut, RefreshCcw, MessageCircle, Phone, Mail, Search, ShieldCheck, Download } from 'lucide-react';
import { waLink } from '@/config/site';

const STORAGE_KEY = 'mgh_admin_pwd';

export default function AdminPage() {
  const [pwd, setPwd] = useState('');
  const [authed, setAuthed] = useState(false);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? sessionStorage.getItem(STORAGE_KEY) : null;
    if (saved) { setPwd(saved); loadWith(saved); }
  }, []);

  const loadWith = async (password) => {
    setLoading(true); setError('');
    try {
      const res = await fetch(`/api/admin/enquiries?p=${encodeURIComponent(password)}`);
      if (res.status === 401) { setError('Invalid password'); setAuthed(false); return; }
      const data = await res.json();
      setItems(data.items || []);
      setAuthed(true);
      sessionStorage.setItem(STORAGE_KEY, password);
    } catch (e) {
      setError('Failed to load. Check MongoDB configuration.');
    } finally { setLoading(false); }
  };

  const login = async (e) => {
    e?.preventDefault();
    if (!pwd) return;
    loadWith(pwd);
  };

  const logout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setPwd(''); setAuthed(false); setItems([]);
  };

  const filtered = useMemo(() => {
    if (!query) return items;
    const q = query.toLowerCase();
    return items.filter((i) => `${i.name} ${i.mobile} ${i.email} ${i.destination} ${i.message}`.toLowerCase().includes(q));
  }, [items, query]);

  const exportCsv = () => {
    const headers = ['createdAt','name','mobile','email','destination','travelDate','travellers','budget','message'];
    const rows = filtered.map((r) => headers.map((h) => `"${String(r[h] || '').replace(/"/g, '""')}"`).join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `mgholidays-enquiries-${new Date().toISOString().slice(0,10)}.csv`;
    a.click(); URL.revokeObjectURL(url);
    toast.success('CSV exported');
  };

  if (!authed) {
    return (
      <div className="min-h-[70vh] grid place-items-center px-4">
        <form onSubmit={login} className="w-full max-w-sm bg-card border border-border rounded-2xl p-8 shadow-sm">
          <div className="h-12 w-12 rounded-xl bg-primary text-white grid place-items-center mx-auto">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-serif text-2xl font-bold text-primary text-center">Admin Sign-in</h1>
          <p className="mt-1 text-sm text-muted-foreground text-center">Enter the admin password to view enquiries.</p>
          <Input type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="Password" className="mt-6 h-11" autoFocus />
          {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
          <button type="submit" disabled={loading} className="btn-gold w-full mt-4 justify-center disabled:opacity-60">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sign in'}
          </button>
          <p className="mt-4 text-[11px] text-muted-foreground text-center">
            Set <code className="font-mono">ADMIN_PASSWORD</code> in your Netlify environment variables.
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="container-max py-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <div className="eyebrow">MG Holidays</div>
          <h1 className="mt-2 font-serif text-3xl font-bold text-primary">Enquiries Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">{items.length} total enquiries • {filtered.length} shown</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => loadWith(pwd)} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:bg-secondary transition">
            <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
          </button>
          <button onClick={exportCsv} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:bg-secondary transition">
            <Download className="h-4 w-4" /> Export CSV
          </button>
          <button onClick={logout} className="inline-flex items-center gap-2 rounded-full border border-destructive/30 text-destructive px-4 py-2 text-sm hover:bg-destructive hover:text-white transition">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </div>

      <div className="relative mb-6">
        <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, mobile, destination..." className="pl-9 h-11 max-w-md" />
      </div>

      {loading ? (
        <div className="text-center py-16"><Loader2 className="h-6 w-6 animate-spin mx-auto text-primary" /></div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-dashed border-border">
          <p className="text-muted-foreground">No enquiries {items.length ? 'match your search.' : 'yet.'}</p>
          {!items.length && <p className="text-xs text-muted-foreground mt-2">Enquiries will appear here when customers submit the form.</p>}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((it) => (
            <div key={it.id} className="rounded-2xl border border-border bg-card p-5 hover:border-accent transition">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-serif text-lg font-bold text-primary">{it.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{new Date(it.createdAt).toLocaleString('en-IN')}</div>
                </div>
                {it.destination && <span className="text-[10px] uppercase tracking-wider bg-accent/10 text-accent font-semibold px-2 py-1 rounded-full whitespace-nowrap">{it.destination}</span>}
              </div>
              <div className="mt-4 space-y-1.5 text-sm">
                <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-muted-foreground" /> <a href={`tel:${it.mobile}`} className="text-primary font-medium">{it.mobile}</a></div>
                {it.email && <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-muted-foreground" /> <a href={`mailto:${it.email}`} className="text-primary">{it.email}</a></div>}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                {it.travelDate && <div><span className="text-muted-foreground">Travel:</span> <span className="text-foreground/90">{it.travelDate}</span></div>}
                {it.travellers && <div><span className="text-muted-foreground">Pax:</span> <span className="text-foreground/90">{it.travellers}</span></div>}
                {it.budget && <div className="col-span-2"><span className="text-muted-foreground">Budget:</span> <span className="text-foreground/90">{it.budget}</span></div>}
              </div>
              {it.message && <p className="mt-3 text-sm text-foreground/70 italic border-l-2 border-accent pl-3">&ldquo;{it.message}&rdquo;</p>}
              <div className="mt-4 pt-4 border-t border-border flex gap-2">
                <a href={waLink(`Hi ${it.name}, thanks for your enquiry with MG Holidays about ${it.destination || 'your trip'}. Sharing details shortly!`)} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] text-white text-xs font-semibold py-2">
                  <MessageCircle className="h-3.5 w-3.5" /> Reply
                </a>
                <a href={`tel:${it.mobile}`} className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-primary text-primary text-xs font-semibold py-2 hover:bg-primary hover:text-white transition">
                  <Phone className="h-3.5 w-3.5" /> Call
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
