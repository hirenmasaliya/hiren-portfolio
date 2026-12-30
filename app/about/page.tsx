"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Layers3,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";

const easeCurve = [0.2, 0, 0, 1] as const;
const DISPLAY_WORDS = ["ABOUT HIREN", "CRAFT & CODE", "JETPUR · INDIA"];

const TRUST_STACK = [
  "Flutter & Dart",
  "Next.js & React",
  "TypeScript & Tailwind",
  "Firebase & Supabase",
  "Figma & Material 3",
];

const METRICS = [
  {
    value: "6+",
    label: "Live apps & web builds",
    detail: "Mobile, web & utilities",
  },
  {
    value: "100%",
    label: "Code & asset ownership",
    detail: "Clean repo & store handover",
  },
  {
    value: "iOS · Web",
    label: "Cross-platform delivery",
    detail: "Shared logic, native feel",
  },
  {
    value: "24h",
    label: "Typical response time",
    detail: "Jetpur / Rajkot · IST",
  },
];

const PRODUCT_HIGHLIGHTS = [
  {
    index: "01",
    name: "Aptro",
    tag: "Flutter + Web",
    href: "/founder",
    summary:
      "GST billing, inventory, B2B orders, digital khata ledgers, and staff attendance & payroll for Indian merchants and wholesalers.",
  },
  {
    index: "02",
    name: "Bill Match & TakaMeter",
    tag: "Finance & Textile Tools",
    href: "/projects",
    summary:
      "Tally-style PDF ledger statements, credit/debit bill allocation, and fabric piece calculators built around real trade math.",
  },
  {
    index: "03",
    name: "Clothiva Elite & ToolMitra",
    tag: "E-Commerce & Web Utilities",
    href: "/projects",
    summary:
      "Storefront UX for Bandhani & dress collections alongside fast Next.js calculators and HSN/SAC lookup tools.",
  },
];

const JOURNEY = [
  {
    period: "2025 – 2026",
    title: "Founder & Full-Stack Builder · Aptro",
    note: "Shipped GST billing, multi-company switching, barcode lookup, and web/mobile workflows.",
  },
  {
    period: "Trade Roots",
    title: "Designed for Jetpur & Gujarat Commerce",
    note: "Compact low-height UI, tabular numeric alignment, and bilingual EN/GU clarity for daily operators.",
  },
  {
    period: "Release Ready",
    title: "Play Store, App Store & Cloud Delivery",
    note: "End-to-end signing, store declarations, REST/webhook integrations, and maintainable codebases.",
  },
];

const PRINCIPLES = [
  {
    num: "01",
    title: "Clarity in Every Action",
    description:
      "Every screen, ledger row, and state transition is structured so shopkeepers, teams, and customers never guess what happens next.",
  },
  {
    num: "02",
    title: "Practical Engineering That Scales",
    description:
      "Flutter, Next.js, TypeScript, Firebase, and Supabase wired with clean boundaries—fast today and straightforward to extend.",
  },
  {
    num: "03",
    title: "Reliability You Can Count On",
    description:
      "Offline-friendly mobile habits, accurate reconciliation, and disciplined store publishing built for everyday production.",
  },
];

export default function AboutPage() {
  const reduceMotion = useReducedMotion();
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    if (reduceMotion) {
      setTypedText(DISPLAY_WORDS[0]);
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;
    const current = typedText;
    const target = DISPLAY_WORDS[wordIndex];

    if (current === target) {
      timeout = setTimeout(() => {
        setTypedText("");
        setWordIndex((index) => (index + 1) % DISPLAY_WORDS.length);
      }, 1900);
    } else {
      timeout = setTimeout(() => {
        setTypedText(target.slice(0, current.length + 1));
      }, 75);
    }

    return () => clearTimeout(timeout);
  }, [typedText, wordIndex, reduceMotion]);

  return (
    <main className="min-h-screen overflow-x-clip bg-white pb-12 pt-20 font-sans text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900 md:pt-24">
      {/* 1. FULL-WIDTH EDITORIAL HERO */}
      <section className="relative w-full border-b border-slate-200/80 bg-white pb-12 pt-8 sm:pb-16 sm:pt-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
            {/* Left Column */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, ease: easeCurve }}
              className="flex flex-col items-center text-center lg:col-span-3 lg:items-start lg:text-left"
            >
              <p className="text-xl font-semibold leading-snug tracking-[-0.02em] text-slate-950 sm:text-2xl">
                Software for
                <span className="block font-bold">real operators</span>
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-500">
                <MapPin size={13} className="text-blue-600" aria-hidden="true" />
                <span>Jetpur &amp; Rajkot, Gujarat</span>
              </p>
            </motion.div>

            {/* Center Circular Portrait */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.42, ease: easeCurve }}
              className="relative flex justify-center lg:col-span-6"
            >
              <div className="relative flex h-[280px] w-[280px] items-end justify-center overflow-hidden rounded-full bg-gradient-to-b from-zinc-950 via-black to-blue-950/60 ring-1 ring-slate-200 sm:h-[360px] sm:w-[360px] lg:h-[400px] lg:w-[400px]">
                {!portraitFailed ? (
                  <Image
                    src="/images/hiro.png"
                    alt="Portrait of Hiren Masaliya"
                    fill
                    priority
                    sizes="(max-width: 1024px) 360px, 400px"
                    className="object-cover object-top"
                    style={{
                      maskImage:
                        "linear-gradient(to bottom, #000 82%, transparent 100%)",
                      WebkitMaskImage:
                        "linear-gradient(to bottom, #000 82%, transparent 100%)",
                    }}
                    onError={() => setPortraitFailed(true)}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-950 p-6 text-center">
                    <span className="text-xl font-bold text-white">
                      Hiren Masaliya
                    </span>
                    <span className="mt-1 text-xs text-zinc-400">
                      Jetpur, Gujarat
                    </span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Right Column: Bio + Circular Action Badge */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.38,
                delay: 0.08,
                ease: easeCurve,
              }}
              className="flex flex-col items-center gap-6 text-center lg:col-span-3 lg:items-start lg:text-left"
            >
              <p className="max-w-xs text-xs leading-6 text-slate-500 sm:text-[13px]">
                Full-stack and mobile developer building Flutter apps, Next.js
                web platforms, and compact Material 3 interfaces. Growing up
                around trade and textile workflows shaped how I write code: fast
                screens and exact numbers.
              </p>

              <div className="flex items-center gap-3">
                <Link
                  href="/contact"
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold uppercase tracking-wider text-white shadow-md shadow-blue-600/20 transition hover:scale-105 hover:bg-blue-700"
                >
                  Let&apos;s talk
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <span>Work</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Full-Width Oversized Display Title */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, delay: 0.12, ease: easeCurve }}
            className="mt-6 text-center sm:mt-8"
          >
            <h1
              className="select-none text-[clamp(2.4rem,9vw,7.25rem)] font-black leading-[0.95] tracking-[-0.045em] text-slate-950"
              aria-label={`About Hiren Masaliya — ${DISPLAY_WORDS[wordIndex]}`}
            >
              <span aria-hidden="true">
                {reduceMotion ? DISPLAY_WORDS[0] : typedText || "\u00A0"}
              </span>
              {!reduceMotion && (
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-[0.78em] w-[0.05em] translate-y-[0.06em] animate-pulse bg-blue-600"
                />
              )}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* 2. MINIMAL EDITORIAL STACK STRIP */}
      <section className="w-full border-b border-slate-200/80 bg-white py-7">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-4 px-4 sm:px-6 md:flex-row lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            Daily Stack
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-bold tracking-tight text-slate-900 sm:gap-x-10">
            {TRUST_STACK.map((item) => (
              <span key={item} className="transition-colors hover:text-blue-600">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRODUCTS & METRICS — Editorial Split */}
      <section className="w-full border-b border-slate-200/80 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Shipped Products
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                Built for billing, ledgers, and commerce.
              </h2>
              <p className="mt-4 text-sm leading-6 text-slate-500">
                Instead of generic templates, I build focused tools that match how
                Indian businesses actually invoice, reconcile, and sell.
              </p>

              <div className="mt-8 grid grid-cols-2 border-l border-t border-slate-200/80">
                {METRICS.map((m) => (
                  <div
                    key={m.label}
                    className="border-b border-r border-slate-200/80 p-5"
                  >
                    <p className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                      {m.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-800">
                      {m.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {m.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between border-t border-slate-200/80 lg:col-span-7">
              <div>
                {PRODUCT_HIGHLIGHTS.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="group flex flex-col justify-between gap-3 border-b border-slate-200/80 py-7 transition-colors hover:bg-slate-50/60 sm:flex-row sm:items-center sm:px-3"
                  >
                    <div className="max-w-xl">
                      <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                        <span className="font-mono text-blue-600">
                          {item.index}
                        </span>
                        <span>·</span>
                        <span>{item.tag}</span>
                      </div>
                      <h3 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-slate-950 group-hover:text-blue-600">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-slate-500">
                        {item.summary}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Smartphone size={15} className="text-blue-600" aria-hidden="true" />
                  <Code2 size={15} className="text-slate-700" aria-hidden="true" />
                  <Layers3 size={15} className="text-blue-600" aria-hidden="true" />
                  <span>One codebase mindset, compact Material 3 spacing</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    href="/services"
                    className="inline-flex h-10 items-center bg-slate-950 px-5 text-xs font-semibold text-white transition hover:bg-blue-600"
                  >
                    Services
                  </Link>
                  <Link
                    href="/articles"
                    className="inline-flex h-10 items-center border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-900 transition hover:border-slate-900"
                  >
                    Articles
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. JOURNEY — 3-Column Editorial Timeline */}
      <section className="w-full border-b border-slate-200/80 bg-slate-50/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Background
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                Rooted in craft, built for shipping.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-500">
              Every engagement stays direct: clear milestones, working builds,
              and honest technical trade-offs.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {JOURNEY.map((step, i) => (
              <div
                key={step.title}
                className="flex flex-col justify-between border-l-2 border-slate-950 pl-5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-blue-600">
                    0{i + 1}
                  </span>
                  <span className="text-slate-400">{step.period}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {step.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRINCIPLES — Editorial Quote + Hairline List */}
      <section className="w-full border-b border-slate-200/80 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex min-h-[280px] flex-col justify-between border border-slate-950 bg-slate-950 p-8 text-white">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-400">
                    <Sparkles size={13} aria-hidden="true" />
                    <span>Design Ethos</span>
                  </span>
                  <ShieldCheck
                    size={19}
                    className="text-blue-400"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <p className="text-2xl font-bold leading-snug tracking-[-0.02em]">
                    &ldquo;Complex systems should create simple experiences.&rdquo;
                  </p>
                  <p className="mt-3 text-xs text-slate-400">
                    Hiren Masaliya · Founder, Aptro
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Principles
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                Guided by principles, not trends.
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Good software earns trust on the tenth thousand invoice, not just
                the first demo.
              </p>

              <div className="mt-8 border-t border-slate-200/80">
                {PRINCIPLES.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 border-b border-slate-200/80 py-6"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-blue-600"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-blue-600">
                          {item.num}
                        </span>
                        <h3 className="text-base font-bold text-slate-950">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-6 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FULL-WIDTH EDITORIAL CTA + FOOTER */}
      <section className="w-full bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Let&apos;s work together
              </p>
              <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,4.5rem)] font-black leading-[1] tracking-[-0.04em] text-slate-950">
                Let&apos;s build something useful together.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-6 text-slate-500 sm:text-base">
                Share your scope, timeline, or product bottleneck—we&apos;ll map
                out a practical path forward.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group flex h-32 w-32 shrink-0 flex-col items-center justify-center rounded-full bg-blue-600 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-600/20 transition hover:scale-105 hover:bg-blue-700 sm:h-36 sm:w-36"
              >
                <span>Start a</span>
                <span>project</span>
                <ArrowUpRight
                  size={16}
                  className="mt-1 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/projects"
                className="inline-flex h-11 items-center border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-900 transition hover:border-slate-900"
              >
                View projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full border-t border-slate-200/80 bg-white pt-6 text-center text-xs text-slate-400">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <p>
            © {new Date().getFullYear()} Hiren Masaliya · Jetpur, Gujarat, India
          </p>
        </div>
      </footer>
    </main>
  );
}