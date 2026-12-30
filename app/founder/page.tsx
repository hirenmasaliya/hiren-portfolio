"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Building2,
  CheckCircle2,
  Download,
  Factory,
  LayoutDashboard,
  Package,
  PieChart,
  Receipt,
  ShieldCheck,
  Smartphone,
  Store,
  Truck,
  Users,
  XCircle,
} from "lucide-react";

const easeCurve = [0.2, 0, 0, 1] as const;
const DISPLAY_WORDS = ["APTR0 SUITE", "GST & KHATA", "FOR TRADE"];

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.hirenmasaliya.aptro";

const APTRO_LOGO_URL =
  "https://play-lh.googleusercontent.com/NGLIMqfdTLJPzeqRHJBAKmAOFucu9pzICIxzUKThGcQdg1e3FhGMBtPWNazC-gmxKrMGxCvRBkm0KvcqzcNn9w=s96-rw";

const BUSINESS_OWNERS = [
  {
    id: "retail",
    label: "Small Shops & Kirana",
    badge: "Small Business",
    icon: Store,
    headline: "Fast billing, stock & customer khata for everyday shops",
    description:
      "Built for local shopkeepers, retail counters, and neighborhood stores to generate GST/non-GST bills quickly, track daily cash & credit, and avoid stockouts.",
    highlights: [
      "Quick digital billing & receipt sharing",
      "Customer udhaar / khata balance tracking",
      "Low-stock alerts & daily profit view",
    ],
  },
  {
    id: "wholesale",
    label: "Wholesalers & Distributors",
    badge: "B2B & Trading",
    icon: Truck,
    headline: "Multi-party orders, dispatch status & ledger clarity",
    description:
      "Designed for wholesalers and distributors managing bulk orders, party ledgers, estimates, sales/purchase returns, and staff billing across busy hours.",
    highlights: [
      "B2B order tracking & invoice conversion",
      "Party-wise receivables & payables ledger",
      "Staff access with controlled profit visibility",
    ],
  },
  {
    id: "textile-manufacturing",
    label: "Textile, Job-Work & Units",
    badge: "Production & Trade",
    icon: Factory,
    headline: "Stock movement, job-work & material accountability",
    description:
      "Ideal for textile traders, garment & dress-material businesses, and workshops tracking raw/finished goods, challans, and recurring supplier/buyer bills.",
    highlights: [
      "Purchase & sales invoice + return records",
      "Item & batch/unit stock tracking",
      "Clean ledger summaries for accounting",
    ],
  },
  {
    id: "multi-branch",
    label: "Growing & Multi-Branch Businesses",
    badge: "All-Scale Operations",
    icon: Building2,
    headline: "One unified system as your team & volume scale",
    description:
      "Scales smoothly from a single counter to multiple business workflows, keeping team operations, inventory reports, and cloud records organized in one place.",
    highlights: [
      "Cloud-backed records across devices",
      "Team roles & daily operational logs",
      "Custom workflows & web/mobile support",
    ],
  },
] as const;

const PILLARS = [
  {
    num: "01",
    title: "Track orders & daily sales",
    summary:
      "See customer orders, status updates, and daily revenue clearly without flipping through paper registers.",
    metric: "Real-time order & sales view",
  },
  {
    num: "02",
    title: "Create quick GST & khata bills",
    summary:
      "Generate clean digital bills with tax calculations and track customer/party balances in one place.",
    metric: "Faster billing & ledger clarity",
  },
  {
    num: "03",
    title: "Keep stock accurate automatically",
    summary:
      "Update item quantities as orders and bills happen so you know what is available before promising stock.",
    metric: "Fewer stock mismatches",
  },
  {
    num: "04",
    title: "Manage staff & daily profits",
    summary:
      "Give team members practical operational access while keeping business summaries and profits clear for you.",
    metric: "Role-aware business control",
  },
] as const;

const FEATURES = [
  {
    num: "01",
    icon: LayoutDashboard,
    title: "Track Orders Easily",
    desc: "See exactly which customer or buyer ordered what, and check pending vs. completed status in a tap.",
  },
  {
    num: "02",
    icon: Receipt,
    title: "Quick Digital Bills",
    desc: "Create clean digital bills with GST and share summaries smoothly for small and large transactions.",
  },
  {
    num: "03",
    icon: Package,
    title: "Know Your Stock",
    desc: "Keep product counts organized as items move so you can spot low stock before running out.",
  },
  {
    num: "04",
    icon: Users,
    title: "Manage Your Staff",
    desc: "Enable your team to handle day-to-day entries while keeping sensitive business insights clear.",
  },
  {
    num: "05",
    icon: PieChart,
    title: "See Your Profits",
    desc: "Review daily sales, expenses, and net totals at a glance instead of manual night-end tallying.",
  },
  {
    num: "06",
    icon: ShieldCheck,
    title: "Safe & Cloud Backed",
    desc: "Your business records stay synced and backed up so your data isn't tied to a single notebook.",
  },
] as const;

const BEFORE_POINTS = [
  {
    title: "Paper Notebooks",
    desc: "Writing daily entries in registers that get misplaced, damaged, or hard to search later.",
  },
  {
    title: "Guessing Stock",
    desc: "Checking shelves or godowns manually when a customer asks for availability or quantities.",
  },
  {
    title: "Late-Night Math",
    desc: "Spending extra time adding bills, khata balances, and totals by hand at the end of the day.",
  },
] as const;

const WITH_APTR_POINTS = [
  {
    title: "Everything in One System",
    desc: "Orders, bills, stock, and party records organized for small shops and growing businesses alike.",
  },
  {
    title: "Clear Stock Visibility",
    desc: "Track products and quantities with fewer surprises during busy retail or wholesale hours.",
  },
  {
    title: "Instant Daily Summaries",
    desc: "Check sales, orders, and business activity anytime without digging through pages.",
  },
] as const;

function BusinessOwnersVectorGraphic() {
  return (
    <svg
      viewBox="0 0 240 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-16 w-auto text-blue-600"
      aria-hidden="true"
    >
      <rect
        x="10"
        y="22"
        width="64"
        height="76"
        rx="10"
        fill="white"
        stroke="#2563EB"
        strokeWidth="2.2"
      />
      <path
        d="M18 38H66"
        stroke="#93C5FD"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <rect x="20" y="48" width="44" height="12" rx="4" fill="#DBEAFE" />
      <rect x="20" y="68" width="26" height="8" rx="3" fill="#2563EB" />

      <rect x="88" y="12" width="64" height="96" rx="10" fill="#2563EB" />
      <rect
        x="98"
        y="24"
        width="44"
        height="14"
        rx="4"
        fill="white"
        fillOpacity="0.2"
      />
      <rect
        x="98"
        y="46"
        width="44"
        height="10"
        rx="3"
        fill="white"
        fillOpacity="0.85"
      />
      <rect
        x="98"
        y="64"
        width="32"
        height="10"
        rx="3"
        fill="white"
        fillOpacity="0.55"
      />
      <circle cx="120" cy="90" r="6" fill="white" />

      <rect
        x="166"
        y="22"
        width="64"
        height="76"
        rx="10"
        fill="white"
        stroke="#0F172A"
        strokeWidth="2.2"
      />
      <rect x="176" y="34" width="18" height="18" rx="4" fill="#DBEAFE" />
      <rect x="200" y="34" width="20" height="18" rx="4" fill="#E0E7FF" />
      <rect x="176" y="60" width="44" height="8" rx="3" fill="#CBD5E1" />
      <rect x="176" y="74" width="30" height="8" rx="3" fill="#2563EB" />
    </svg>
  );
}

export default function AptroPage() {
  const reduceMotion = useReducedMotion();
  const [activePillar, setActivePillar] = useState<string>(PILLARS[0].num);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>(
    BUSINESS_OWNERS[0].id
  );
  const [logoError, setLogoError] = useState(false);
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

  const currentPillar =
    PILLARS.find((p) => p.num === activePillar) ?? PILLARS[0];

  const currentBusiness =
    BUSINESS_OWNERS.find((b) => b.id === selectedBusinessId) ??
    BUSINESS_OWNERS[0];
  const CurrentBusinessIcon = currentBusiness.icon;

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
                Daily clarity for
                <span className="block font-bold">every business</span>
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Smartphone
                  size={13}
                  className="text-blue-600"
                  aria-hidden="true"
                />
                <span>Billing · Stock · Orders · Khata</span>
              </p>
            </motion.div>

            {/* Center Circular Brand Emblem */}
            <motion.div
  initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: reduceMotion ? 0 : 0.42, ease: easeCurve }}
  className="relative flex justify-center lg:col-span-6"
>
  <div className="relative flex h-[280px] w-[280px] items-center justify-center overflow-hidden rounded-full bg-gradient-to-b from-zinc-950 via-black to-blue-950/70 ring-1 ring-slate-200 sm:h-[360px] sm:w-[360px] lg:h-[400px] lg:w-[400px]">
    {!logoError ? (
      <Image
        src={APTRO_LOGO_URL}
        alt="Aptro app logo"
        fill
        sizes="(max-width: 640px) 280px, (max-width: 1024px) 360px, 400px"
        className="h-full w-full object-cover"
        onError={() => setLogoError(true)}
      />
    ) : (
      <Smartphone size={64} className="text-blue-500" aria-hidden="true" />
    )}
  </div>
</motion.div>

            {/* Right Column: Copy + Circular Download Badge */}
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
                From local shops and traders to wholesalers, textile units, and
                multi-branch teams—manage bills, stock, orders, and ledgers in
                one app.
              </p>

              <div className="flex items-center gap-3">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold uppercase tracking-wider text-white shadow-md shadow-blue-600/20 transition hover:scale-105 hover:bg-blue-700"
                >
                  <Download size={14} aria-hidden="true" />
                  <span className="mt-0.5">Get App</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition hover:border-slate-900"
                >
                  <span>Custom setup</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Full-Width Oversized Display Title */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.45,
              delay: 0.12,
              ease: easeCurve,
            }}
            className="mt-6 text-center sm:mt-8"
          >
            <h1
              className="select-none text-[clamp(2.4rem,9vw,7.25rem)] font-black leading-[0.95] tracking-[-0.045em] text-slate-950"
              aria-label={`Aptro — ${DISPLAY_WORDS[wordIndex]}`}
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

      {/* 2. BUILT FOR EVERY BUSINESS OWNER */}
      <section className="w-full border-b border-slate-200/80 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Built for every business owner
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                From small businesses to all business types
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-500">
              Select a business type to see how Aptro adapts to daily operations.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 border-l border-t border-slate-200/80 lg:grid-cols-4">
            {BUSINESS_OWNERS.map((owner, idx) => {
              const Icon = owner.icon;
              const active = owner.id === selectedBusinessId;
              return (
                <button
                  key={owner.id}
                  type="button"
                  onClick={() => setSelectedBusinessId(owner.id)}
                  className={`flex flex-col items-start border-b border-r border-slate-200/80 p-5 text-left transition ${
                    active
                      ? "bg-blue-600 text-white"
                      : "bg-white text-slate-950 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono text-xs font-semibold opacity-75">
                      0{idx + 1}
                    </span>
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-sm font-bold">{owner.label}</p>
                  <p
                    className={`mt-1 text-[11px] ${
                      active ? "text-blue-100" : "text-slate-400"
                    }`}
                  >
                    {owner.badge}
                  </p>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentBusiness.id}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: easeCurve }}
              className="mt-8 grid items-center gap-8 border-b border-slate-200/80 pb-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-600">
                  <CurrentBusinessIcon size={14} aria-hidden="true" />
                  <span>{currentBusiness.badge}</span>
                </div>
                <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-slate-950">
                  {currentBusiness.headline}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {currentBusiness.description}
                </p>
              </div>

              <div className="border-l-2 border-blue-600 pl-5 lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Key Fit
                </p>
                <ul className="mt-3 space-y-2.5">
                  {currentBusiness.highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-2.5 text-sm font-medium text-slate-800"
                    >
                      <CheckCircle2
                        size={15}
                        className="shrink-0 text-blue-600"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 3. BEFORE VS WITH APTRO */}
      <section className="w-full border-b border-slate-200/80 bg-slate-50/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Why switch to Aptro
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                From scattered notebooks to organized operations
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-500">
              Small to all scale · Billing, stock, orders &amp; ledgers in one
              app.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            <div className="border-t-2 border-red-700 pt-6">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-red-700">
                Before Aptro
              </span>
              <ul className="mt-6 divide-y divide-slate-200/80 border-b border-slate-200/80">
                {BEFORE_POINTS.map((item) => (
                  <li key={item.title} className="flex items-start gap-3.5 py-5">
                    <XCircle
                      size={18}
                      className="mt-0.5 shrink-0 text-red-700"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-bold text-slate-950">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t-2 border-blue-600 pt-6">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-600">
                With Aptro
              </span>
              <ul className="mt-6 divide-y divide-slate-200/80 border-b border-slate-200/80">
                {WITH_APTR_POINTS.map((item) => (
                  <li key={item.title} className="flex items-start gap-3.5 py-5">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-blue-600"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-bold text-slate-950">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. NUMBERED 01–04 PILLARS + INSPECTOR */}
      <section className="w-full border-b border-slate-200/80 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                System Pillars
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                Everything you need all in one place
              </h2>
              <p className="mt-2.5 max-w-md text-sm leading-6 text-slate-500">
                Select any numbered area to see how Aptro supports daily shop
                and business work.
              </p>

              <div className="mt-8 divide-y divide-slate-200/80 border-y border-slate-200/80">
                {PILLARS.map((pillar) => {
                  const selected = pillar.num === activePillar;
                  return (
                    <button
                      key={pillar.num}
                      type="button"
                      onClick={() => setActivePillar(pillar.num)}
                      className={`flex w-full items-center justify-between gap-4 py-5 text-left transition ${
                        selected
                          ? "text-blue-600"
                          : "text-slate-900 hover:text-blue-600"
                      }`}
                    >
                      <div className="max-w-md">
                        <p className="text-base font-bold">{pillar.title}</p>
                        {selected && (
                          <p className="mt-1 text-sm leading-6 text-slate-500">
                            {pillar.summary}
                          </p>
                        )}
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-400">
                        {pillar.num}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPillar.num}
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.2,
                    ease: easeCurve,
                  }}
                  className="border border-slate-950 bg-slate-950 p-8 text-white sm:p-10"
                >
                  <span className="font-mono text-xs font-semibold text-blue-400">
                    PILLAR {currentPillar.num}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                    {currentPillar.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    {currentPillar.summary}
                  </p>
                  <div className="mt-6 border-t border-white/15 pt-4 text-xs font-medium text-blue-200">
                    Focus: {currentPillar.metric}
                  </div>
                  <div className="mt-7">
                    <a
                      href={PLAY_STORE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-2 bg-blue-600 px-5 text-xs font-semibold text-white transition hover:bg-blue-500"
                    >
                      <span>Try in Aptro</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CORE CAPABILITIES — Hairline Grid */}
      <section className="w-full border-b border-slate-200/80 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Core capabilities
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                Built for everyday business workflows
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-500">
              Practical tools designed to keep billing, stock, and team updates
              organized across businesses of any size.
            </p>
          </div>

          <div className="grid border-l border-t border-slate-200/80 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <article
                  key={feat.title}
                  className="border-b border-r border-slate-200/80 p-7 transition-colors hover:bg-slate-50/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-blue-600">
                      {feat.num}
                    </span>
                    <Icon
                      size={18}
                      className="text-slate-400"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 text-lg font-bold tracking-[-0.02em] text-slate-950">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {feat.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FOUNDER NOTE & CIRCULAR CTA */}
      <section className="w-full bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-14 border-l-2 border-slate-950 pl-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
              Founder note
            </p>
            <blockquote className="mt-2 max-w-3xl text-xl font-bold leading-snug tracking-[-0.02em] text-slate-950 sm:text-2xl">
              &ldquo;Aptro is built to help small business owners start simply and
              support all types of businesses as they grow—giving clear bills,
              stock, orders, and ledgers in one place.&rdquo;
            </blockquote>
            <p className="mt-3 text-xs font-semibold text-slate-500">
              Hiren Masaliya · Creator of Aptro
            </p>
          </div>

          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Get started
              </p>
              <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,4.5rem)] font-black leading-[1] tracking-[-0.04em] text-slate-950">
                Stop struggling with paper and pen.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-6 text-slate-500 sm:text-base">
                Download Aptro on Android for small shops, trading, and growing
                businesses—all in one clean app.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="group flex h-32 w-32 shrink-0 flex-col items-center justify-center rounded-full bg-blue-600 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-600/20 transition hover:scale-105 hover:bg-blue-700 sm:h-36 sm:w-36"
              >
                <Download size={16} aria-hidden="true" />
                <span className="mt-1">Download</span>
                <span>Aptro</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-900 transition hover:border-slate-900"
              >
                Talk to Hiren
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full border-t border-slate-200/80 bg-white pt-6 text-center text-xs text-slate-400">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <p>Aptro by Hiren Masaliya · Jetpur, Gujarat, India</p>
        </div>
      </footer>
    </main>
  );
}