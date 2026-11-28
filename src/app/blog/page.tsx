import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { BrandMark } from "@/components/brand";
import { estimateReadMinutes, formatBlogDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Updates, study tips, and announcements from Apex01.",
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await db.blogPost
    .findMany({
      where: { published: true },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      include: { author: { select: { name: true } } },
    })
    .catch(() => [] as const);

  return (
    <div className="landing-gov min-h-screen">
      <header className="border-b border-[var(--gov-line-strong)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Apex01 home">
            <BrandMark size={36} className="shrink-0 grayscale contrast-125" />
            <span className="inline-flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--gov-muted)]">
                Study Management System
              </span>
              <span className="text-2xl font-semibold tracking-tight text-[var(--gov-fg)]">Apex01</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <Link href="/#services" className="gov-link">Services</Link>
            <Link href="/blog" className="gov-link font-medium">Blog</Link>
            <Link href="/leaderboard" className="gov-link">Leaderboard</Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/login" className="gov-btn gov-btn-secondary">Sign in</Link>
            <Link href="/signup" className="gov-btn gov-btn-primary">Create account</Link>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="border-b border-[var(--gov-line)]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <p className="gov-kicker">Public information</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--gov-fg)] sm:text-4xl">Blog</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--gov-muted)] sm:text-base">
              Updates, guides, and announcements from Apex01.
            </p>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
            {posts.length === 0 ? (
              <div className="gov-card px-6 py-12 text-center">
                <p className="text-base font-semibold text-[var(--gov-fg)]">No posts published yet</p>
                <p className="mt-2 text-sm text-[var(--gov-muted)]">Check back soon for new updates and articles.</p>
              </div>
            ) : (
              <div className="divide-y divide-[var(--gov-line)] border-y border-[var(--gov-line)]">
                {posts.map((post) => (
                  <article key={post.id} className="py-6 sm:py-7">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[var(--gov-muted)]">
                          {formatBlogDate(post.publishedAt ?? post.createdAt)}
                          <span className="px-2" aria-hidden="true">·</span>
                          {estimateReadMinutes(post.content)} min read
                          <span className="px-2" aria-hidden="true">·</span>
                          {post.author?.name || "Apex01"}
                        </p>
                        <h2 className="mt-2 text-xl font-semibold tracking-tight text-[var(--gov-fg)]">
                          <Link href={`/blog/${post.slug}`} className="gov-link">
                            {post.title}
                          </Link>
                        </h2>
                        {post.excerpt ? (
                          <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--gov-muted)]">{post.excerpt}</p>
                        ) : null}
                      </div>
                      <div className="shrink-0">
                        <Link href={`/blog/${post.slug}`} className="gov-btn gov-btn-secondary">
                          Read post
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--gov-line-strong)] bg-[var(--gov-surface)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-[var(--gov-muted)] sm:px-6 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Apex01. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/" className="gov-link">Home</Link>
            <Link href="/blog" className="gov-link">Blog</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
