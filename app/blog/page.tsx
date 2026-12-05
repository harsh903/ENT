import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { PostCard } from "@/components/BlogTeaser";
import { posts } from "@/lib/blogs";

export const metadata: Metadata = {
  title: "Blog · Jagvani Health & Wellness Clinic · ENT Specialist in Old Goa",
  description:
    "Articles on ear, nose and throat health, vertigo and balance from Jagvani Health & Wellness Clinic, Old Goa.",
};

export default function BlogIndex() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <main className="relative grain overflow-x-clip">
      <Nav />
      <section className="pt-36 pb-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="font-mono text-[11px] uppercase tracking-ultra text-brand-600">Blog</div>
          <h1 className="mt-4 font-display tracking-tightest text-[38px] sm:text-[52px] leading-[1.04] text-ink-900 max-w-[20ch] text-balance">
            ENT health, explained simply.
          </h1>
          <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.7] text-ink-700">
            Practical articles from Jagvani Health &amp; Wellness Clinic about ear, nose and throat problems, what causes
            them, and when to get them checked.
          </p>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {sorted.map((p) => (
              <PostCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
