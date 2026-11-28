"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion } from "motion/react";
import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  FileText,
  FileUp,
  Gauge,
  GraduationCap,
  Layers,
  ListTodo,
  PenLine,
  Share2,
  Video,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export type LandingStats = {
  users: number;
  minutes: number;
  rooms: number;
  tasks: number;
};

const SERVICES = [
  { icon: FileUp, title: "Syllabus import", desc: "Upload syllabus documents and convert them into structured subjects, chapters, and concepts." },
  { icon: GraduationCap, title: "Coverage tracking", desc: "Track concept progress, revision status, and completion across your syllabus." },
  { icon: Layers, title: "Manual syllabus entry", desc: "Create syllabus structures manually or from templates when a document is unavailable." },
  { icon: Gauge, title: "Pomodoro timer", desc: "Run timed focus and break sessions with recorded study duration." },
  { icon: ListTodo, title: "Task planner", desc: "Manage tasks with priorities, due dates, and notes." },
  { icon: CalendarDays, title: "Timetable", desc: "Maintain a weekly schedule for recurring study activities." },
  { icon: ClipboardList, title: "Assessments", desc: "Record exams, quizzes, assignments, and readiness information." },
  { icon: Video, title: "Focus rooms", desc: "Join shared study rooms for collaborative focus sessions." },
  { icon: PenLine, title: "Handwriting to text", desc: "Convert handwritten task input into text for planning workflows." },
  { icon: FileText, title: "Resources library", desc: "Store and access study files, documents, and links." },
  { icon: BookOpen, title: "PDF reader and annotations", desc: "Open PDFs and keep annotations for study reference." },
  { icon: Share2, title: "File sharing", desc: "Share study materials through accessible links where enabled." },
];

const STEPS = [
  { num: "1", title: "Create a plan", desc: "Add tasks, syllabus items, and schedule information." },
  { num: "2", title: "Record focus time", desc: "Use Pomodoro sessions and study rooms to track time spent studying." },
  { num: "3", title: "Review progress", desc: "Check completion, statistics, and leaderboard standing." },
];

function SectionHeading({
  kicker,
  title,
  description,
  id,
}: {
  kicker: string;
  title: string;
  description: string;
  id?: string;
}) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="gov-kicker">{kicker}</p>
      <h2 id={id} className="mt-3 text-2xl font-semibold tracking-tight text-[var(--gov-fg)] sm:text-3xl">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-6 text-[var(--gov-muted)] sm:text-base">
        {description}
      </p>
    </div>
  );
}

function StatValue({ value, compact }: { value: number; compact?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);

  useEffect(() => {
    if (!inView) return;
    const format = (n: number) => {
      if (compact) {
        return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
      }
      return Math.round(n).toLocaleString("en");
    };
    if (reduce) {
      if (ref.current) ref.current.textContent = format(value);
      return;
    }
    const controls = animate(mv, value, {
      duration: 1.1,
      ease: EASE,
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = format(latest);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, compact, mv]);

  return <span ref={ref}>0</span>;
}

export function LandingSections({ stats }: { stats: LandingStats }) {
  const reduce = useReducedMotion();
  const fadeUp = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
  };

  const statItems = [
    { label: "Registered users", value: stats.users },
    { label: "Focus minutes recorded", value: stats.minutes, compact: stats.minutes >= 1_000_000 },
    { label: "Study rooms created", value: stats.rooms },
    { label: "Tasks planned", value: stats.tasks },
  ];

  return (
    <>
      <section id="services" className="border-b border-[var(--gov-line)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <SectionHeading
            kicker="Services"
            title="Available platform services"
            description="The following services are available to registered users through the Apex01 platform."
          />

          <motion.div
            variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.03 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-px border border-[var(--gov-line)] bg-[var(--gov-line)] sm:grid-cols-2 lg:grid-cols-3"
          >
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <motion.article key={service.title} variants={fadeUp} className="bg-white p-5">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 border border-[var(--gov-line)] p-2 text-[var(--gov-fg)]">
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--gov-fg)]">{service.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-[var(--gov-muted)]">{service.desc}</p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section id="statistics" className="border-b border-[var(--gov-line)] bg-[var(--gov-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <SectionHeading
            kicker="Statistics"
            title="Platform statistics"
            description="Summary figures based on currently recorded platform data."
          />

          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statItems.map((item) => (
              <div key={item.label} className="gov-card p-5">
                <dt className="text-sm text-[var(--gov-muted)]">{item.label}</dt>
                <dd className="mt-2 text-3xl font-semibold tracking-tight text-[var(--gov-fg)]">
                  <StatValue value={item.value} compact={item.compact} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="how-it-works" className="border-b border-[var(--gov-line)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <SectionHeading
            kicker="Process"
            title="How it works"
            description="A simple process for planning, studying, and reviewing progress."
          />

          <ol className="grid gap-4 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <motion.li
                key={step.num}
                initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: reduce ? 0 : i * 0.05, ease: EASE }}
                className="gov-card p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--gov-muted)]">Step {step.num}</p>
                <h3 className="mt-2 text-base font-semibold text-[var(--gov-fg)]">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--gov-muted)]">{step.desc}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-[var(--gov-line)] bg-[var(--gov-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="gov-card p-6 sm:p-8">
            <p className="gov-kicker">Account access</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--gov-fg)]">
              Create an account to use the platform
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--gov-muted)] sm:text-base">
              Registered users can access planning, focus, resource, and room features from their dashboard.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/signup" className="gov-btn gov-btn-primary">Create account</Link>
              <Link href="/login" className="gov-btn gov-btn-secondary">Sign in</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
