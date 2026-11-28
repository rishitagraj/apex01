"use client";

import Link from "next/link";
import { LandingHero } from "./landing-hero";
import { LandingSections, type LandingStats } from "./landing-sections";

export function LandingPage({
  signedIn,
  stats,
}: {
  signedIn: boolean;
  stats: LandingStats;
}) {
  return (
    <div className="landing-gov min-h-screen">
      <a
        href="#main-content"
        className="gov-skip sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:text-black"
      >
        Skip to main content
      </a>

      <header className="border-b border-[var(--gov-line-strong)]">
        <div className="border-b border-[var(--gov-line)] bg-[var(--gov-surface)]">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-xs text-[var(--gov-muted)] sm:px-6">
            <p>Official study platform information and services</p>
            <p className="hidden sm:block">Apex01 Public Portal</p>
          </div>
        </div>
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="inline-flex flex-col" aria-label="Apex01 home">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--gov-muted)]">
              Study Management System
            </span>
            <span className="text-2xl font-semibold tracking-tight text-[var(--gov-fg)]">
              Apex01
            </span>
          </Link>

          <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a href="#services" className="gov-link">Services</a>
            <a href="#how-it-works" className="gov-link">How it works</a>
            <a href="#statistics" className="gov-link">Statistics</a>
            <Link href="/blog" className="gov-link">Blog</Link>
            <Link href="/leaderboard" className="gov-link">Leaderboard</Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/login" className="gov-btn gov-btn-secondary">
              Sign in
            </Link>
            <Link href={signedIn ? "/dashboard" : "/signup"} className="gov-btn gov-btn-primary">
              {signedIn ? "Open dashboard" : "Create account"}
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content">
        <LandingHero signedIn={signedIn} />
        <LandingSections stats={stats} />
      </main>

      <footer className="border-t border-[var(--gov-line-strong)] bg-[var(--gov-surface)]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="text-sm font-semibold text-[var(--gov-fg)]">Apex01</p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--gov-muted)]">
              A public-facing study planning and focus platform. This page provides an overview of available services and information.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--gov-muted)]">Information</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/blog" className="gov-link">Blog</Link></li>
              <li><Link href="/leaderboard" className="gov-link">Leaderboard</Link></li>
              <li><a href="#services" className="gov-link">Services</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--gov-muted)]">Account</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/login" className="gov-link">Sign in</Link></li>
              <li><Link href="/signup" className="gov-link">Create account</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[var(--gov-line)]">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-[var(--gov-muted)] sm:px-6 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Apex01. All rights reserved.</p>
            <p>Accessibility and service information available on request.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
