import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { BrandMark } from "@/components/brand";
import { MarkdownContent } from "@/components/markdown-content";
import { estimateReadMinutes, formatBlogDate } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await db.blogPost.findFirst({
    where: { slug, published: true },
    select: { title: true, excerpt: true },
  });
  if (!post) return { title: "Blog" };
  return {
    title: post.title,
    description: post.excerpt || undefined,
  };
}

export const dynamic = "force-dynamic";

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await db.blogPost.findFirst({
    where: { slug, published: true },
    include: { author: { select: { name: true } } },
  });
  if (!post) notFound();

  const date = formatBlogDate(post.publishedAt ?? post.createdAt);
  const minutes = estimateReadMinutes(post.content);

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
        <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
          <Link href="/blog" className="gov-link text-sm text-[var(--gov-muted)]">
            ← Back to blog
          </Link>

          <header className="mt-6 border-b border-[var(--gov-line)] pb-6">
            <p className="gov-kicker">Blog post</p>
            <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-[var(--gov-fg)] sm:text-4xl">
              {post.title}
            </h1>
            {post.excerpt ? (
              <p className="mt-4 text-base leading-7 text-[var(--gov-muted)]">{post.excerpt}</p>
            ) : null}
            <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--gov-muted)]">
              <div className="flex gap-1.5">
                <dt className="font-medium text-[var(--gov-fg)]">Author:</dt>
                <dd>{post.author?.name || "Apex01"}</dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="font-medium text-[var(--gov-fg)]">Date:</dt>
                <dd>{date}</dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="font-medium text-[var(--gov-fg)]">Reading time:</dt>
                <dd>{minutes} min</dd>
              </div>
            </dl>
          </header>

          {post.coverImage ? (
            <div className="mt-8 border border-[var(--gov-line)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.coverImage} alt="" className="max-h-[460px] w-full object-cover" />
            </div>
          ) : null}

          <div className="mt-8">
            <MarkdownContent content={post.content} />
          </div>

          <footer className="mt-12 border-t border-[var(--gov-line)] pt-6">
            <Link href="/blog" className="gov-link text-sm font-medium">
              ← More posts
            </Link>
          </footer>
        </article>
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
