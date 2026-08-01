import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, getBlogBySlug } from '@/data/blog';
import { ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getBlogBySlug(slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, openGraph: { images: [p.image] } };
}

function renderContent(md) {
  return md.split('\n').map((line, i) => {
    if (line.startsWith('### ')) return <h3 key={i} className="font-serif text-xl font-bold text-primary mt-8 mb-2">{line.slice(4)}</h3>;
    if (line.startsWith('## ')) return <h2 key={i} className="font-serif text-2xl md:text-3xl font-bold text-primary mt-10 mb-3">{line.slice(3)}</h2>;
    if (line.startsWith('- ')) return <li key={i} className="ml-6 list-disc text-muted-foreground">{line.slice(2)}</li>;
    if (!line.trim()) return null;
    return <p key={i} className="text-muted-foreground leading-relaxed mt-3">{line}</p>;
  });
}

export default async function BlogDetail({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  return (
    <article>
      <section className="relative -mt-16 md:-mt-20 h-[60vh] flex items-end overflow-hidden">
        <Image src={post.image} alt={post.title} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
        <div className="container-max relative pb-12 text-white">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white mb-4"><ArrowLeft className="h-4 w-4" /> All articles</Link>
          <div className="eyebrow text-accent">{post.category}</div>
          <h1 className="mt-3 font-serif text-3xl md:text-5xl font-bold max-w-3xl">{post.title}</h1>
          <div className="mt-4 text-sm text-white/70">{post.author} • {post.date} • {post.readTime}</div>
        </div>
      </section>
      <div className="container-max py-14 md:py-20 max-w-3xl">
        {renderContent(post.content)}
      </div>
    </article>
  );
}
