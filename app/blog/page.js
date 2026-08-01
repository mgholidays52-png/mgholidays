import Link from 'next/link';
import Image from 'next/image';
import { blogPosts } from '@/data/blog';

export const metadata = {
  title: 'Travel Blog',
  description: 'Travel guides, destination tips, honeymoon ideas and holiday inspiration from MG Holidays.',
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;
  return (
    <>
      <section className="section-y">
        <div className="container-max">
          <div className="eyebrow">MG Holidays Journal</div>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl font-bold text-primary">Travel Stories & Guides</h1>
          <p className="mt-3 text-muted-foreground max-w-2xl">Destination guides, honeymoon inspiration and expert tips to plan smarter, memorable trips.</p>

          {featured && (
            <Link href={`/blog/${featured.slug}`} className="mt-10 group grid lg:grid-cols-2 gap-8 rounded-2xl overflow-hidden border border-border bg-card">
              <div className="relative aspect-[16/10] lg:aspect-auto">
                <Image src={featured.image} alt={featured.title} fill className="object-cover group-hover:scale-105 transition duration-700" />
                <span className="absolute top-4 left-4 bg-accent text-white text-[10px] uppercase tracking-wider font-semibold px-3 py-1 rounded-full">Featured</span>
              </div>
              <div className="p-6 md:p-10 flex flex-col justify-center">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold">{featured.category}</span>
                <h2 className="mt-3 font-serif text-2xl md:text-3xl font-bold text-primary group-hover:text-accent transition">{featured.title}</h2>
                <p className="mt-3 text-muted-foreground">{featured.excerpt}</p>
                <div className="mt-6 text-xs text-muted-foreground">{featured.author} • {featured.date} • {featured.readTime}</div>
              </div>
            </Link>
          )}

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group rounded-2xl overflow-hidden border border-border bg-card card-hover">
                <div className="relative aspect-[16/10]">
                  <Image src={p.image} alt={p.title} fill className="object-cover group-hover:scale-105 transition duration-700" />
                </div>
                <div className="p-5">
                  <span className="text-[10px] uppercase tracking-widest text-accent font-semibold">{p.category}</span>
                  <h3 className="mt-2 font-serif text-lg font-bold text-primary group-hover:text-accent leading-snug">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
                  <div className="mt-4 text-xs text-muted-foreground">{p.date} • {p.readTime}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
