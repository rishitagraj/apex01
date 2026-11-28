"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export function LandingHero({ signedIn }: { signedIn: boolean }) {
  const reduce = useReducedMotion();

  const fade = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, delay, ease: "easeOut" as const },
        };

  return (
    <section className="border-b border-[var(--gov-line)]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-3xl">
          <motion.p className="gov-kicker" {...fade(0)}>
            Public information
          </motion.p>

          <motion.h1
            className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-[var(--gov-fg)] sm:text-5xl"
            {...fade(0.05)}
          >
            Plan study time. Track progress. Stay accountable.
          </motion.h1>

          <motion.p
            className="mt-5 max-w-2xl text-base leading-7 text-[var(--gov-muted)] sm:text-lg"
            {...fade(0.1)}
          >
            Apex01 provides tools for study planning, focus sessions, syllabus tracking, resources, and collaborative study rooms. This page outlines the available services and current platform information.
          </motion.p>

          <motion.div className="mt-8 flex flex-col gap-3 sm:flex-row" {...fade(0.15)}>
            <Link href={signedIn ? "/dashboard" : "/signup"} className="gov-btn gov-btn-primary">
              {signedIn ? "Open dashboard" : "Create an account"}
            </Link>
            <a href="#services" className="gov-btn gov-btn-secondary">
              View services
            </a>
          </motion.div>

          <motion.div
            className="mt-10 border-t border-[var(--gov-line)] pt-6"
            {...fade(0.2)}
          >
            <dl className="grid gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="font-medium text-[var(--gov-fg)]">Purpose</dt>
                <dd className="mt-1 text-[var(--gov-muted)]">Organize study work and track completion.</dd>
              </div>
              <div>
                <dt className="font-medium text-[var(--gov-fg)]">Access</dt>
                <dd className="mt-1 text-[var(--gov-muted)]">Available through web account sign-in.</dd>
              </div>
              <div>
                <dt className="font-medium text-[var(--gov-fg)]">Scope</dt>
                <dd className="mt-1 text-[var(--gov-muted)]">Planning, focus, resources, and collaboration.</dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
