import { SectionLabel } from "./About";
import { Icon } from "./Icons";
import { posts, formatDate } from "@/lib/blogs";

export default function BlogTeaser() {
  return (
    <section id="blog" className="relative py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="07" title="From the blog" />
            <h2 className="mt-5 font-display tracking-tightest text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.02] text-ink-900 text-balance">
              Notes on ENT health,
              <span className="font-light text-brand-600"> in plain language.</span>
            </h2>
          </div>
          <a href="/blog" className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-paper-50 px-5 py-2.5 text-[13px] text-brand-700 hover:bg-brand-50 transition-colors">
            <Icon name="book" className="w-4 h-4" />
            All articles
          </a>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {posts.map((p) => (
            <PostCard key={p.slug} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function PostCard({ p }: { p: (typeof posts)[number] }) {
  return (
    <a
      href={`/blog/${p.slug}`}
      className="group flex flex-col rounded-2xl border border-brand-100 bg-paper-50 overflow-hidden hover:border-brand-300 hover:shadow-[0_18px_40px_-24px_rgba(11,125,186,0.45)] transition-all"
    >
      <div className="relative h-36 bg-gradient-to-br from-brand-500 to-brand-700 text-paper-50 overflow-hidden">
        <svg aria-hidden className="absolute -right-8 -bottom-10 w-48 h-48 text-paper-50/10">
          <circle cx="96" cy="96" r="40" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="96" cy="96" r="70" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="96" cy="96" r="95" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
        <span className="absolute left-6 top-6 grid place-items-center w-12 h-12 rounded-xl bg-paper-50/15 backdrop-blur">
          <Icon name={p.icon} className="w-6 h-6" />
        </span>
        <span className="absolute left-6 bottom-5 font-mono text-[10px] uppercase tracking-ultra text-paper-50/85">{p.category}</span>
      </div>
      <div className="flex flex-col flex-1 p-6">
        <h3 className="font-display text-[19px] leading-[1.25] tracking-tightest text-ink-900 group-hover:text-brand-700 transition-colors">
          {p.title}
        </h3>
        <p className="mt-2 text-[14px] leading-[1.6] text-ink-700 flex-1">{p.description}</p>
        <div className="mt-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-ultra text-ink-500">
          <span>{formatDate(p.date)}</span>
          <span>{p.readMinutes} min read</span>
        </div>
      </div>
    </a>
  );
}
