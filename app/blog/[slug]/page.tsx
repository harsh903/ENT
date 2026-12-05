import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { PostCard } from "@/components/BlogTeaser";
import { Icon } from "@/components/Icons";
import { posts, getPost, formatDate, type Block } from "@/lib/blogs";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} · Jagvani Health & Wellness Clinic`,
    description: post.description,
    openGraph: { title: post.title, description: post.description, type: "article", locale: "en_IN" },
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();
  const others = posts.filter((p) => p.slug !== post.slug);

  return (
    <main className="relative grain overflow-x-clip">
      <Nav />
      <article className="pt-36 pb-20">
        <div className="mx-auto max-w-[760px] px-6">
          <a href="/blog" className="font-mono text-[11px] uppercase tracking-ultra text-brand-600 link-underline">
            ← All articles
          </a>
          <div className="mt-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-ultra text-ink-500">
            <span className="rounded-full bg-brand-50 text-brand-700 px-2.5 py-1">{post.category}</span>
            <span>{formatDate(post.date)}</span>
            <span>·</span>
            <span>{post.readMinutes} min read</span>
          </div>
          <h1 className="mt-5 font-display tracking-tightest text-[32px] sm:text-[44px] leading-[1.08] text-ink-900 text-balance">
            {post.title}
          </h1>
          <p className="mt-5 text-[18px] leading-[1.6] text-ink-600">{post.description}</p>

          <div className="mt-8 flex items-center gap-3 pb-8 border-b border-brand-100">
            <span className="grid place-items-center w-11 h-11 rounded-full bg-brand-600 text-paper-50">
              <Icon name="ear" className="w-5 h-5" />
            </span>
            <div className="leading-tight">
              <div className="text-[14px] font-medium text-ink-900">Jagvani Health &amp; Wellness Clinic</div>
              <div className="text-[12.5px] text-ink-500">ENT care with Dr. Anushri Mukhopadhyay, Old Goa</div>
            </div>
          </div>

          <div className="prose-article mt-4">
            {post.body.map((b, i) => (
              <BlockView key={i} b={b} />
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-brand-600 text-paper-50 p-7 sm:p-8">
            <div className="font-display text-[22px] leading-tight">Book a consultation with Dr. Anushri Mukhopadhyay</div>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-paper-50/85">
              Mon to Sat · 10:00–1:00 · 4:00–8:00 · A-215, Expat Vida, Kadamba Plateau, Old Goa · ₹500–₹700
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="/#book" className="inline-flex items-center gap-2 rounded-full bg-paper-50 text-brand-700 px-5 py-2.5 text-[14px] font-medium">
                <Icon name="chat" className="w-4 h-4" /> Book on WhatsApp
              </a>
              <a href="tel:+918554001561" className="inline-flex items-center gap-2 rounded-full border border-paper-50/40 px-5 py-2.5 text-[14px]">
                <Icon name="phone" className="w-4 h-4" /> +91 85540 01561
              </a>
            </div>
          </div>

          <p className="mt-6 text-[12.5px] text-ink-500">
            This article is for general information and is not a substitute for a medical consultation.
          </p>
        </div>

        {others.length > 0 && (
          <div className="mx-auto max-w-[1320px] px-6 lg:px-10 mt-20">
            <div className="font-mono text-[11px] uppercase tracking-ultra text-ink-600">Keep reading</div>
            <div className="mt-5 grid md:grid-cols-2 gap-5">
              {others.slice(0, 2).map((p) => (
                <PostCard key={p.slug} p={p} />
              ))}
            </div>
          </div>
        )}
      </article>
      <Footer />
    </main>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "p":
      return <p>{b.text}</p>;
    case "h2":
      return <h2>{b.text}</h2>;
    case "h3":
      return <h3>{b.text}</h3>;
    case "quote":
      return <blockquote>{b.text}</blockquote>;
    case "ul":
      return (
        <ul>
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
  }
}
