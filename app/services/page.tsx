"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Compass,
  Database,
  Figma,
  FileSpreadsheet,
  FolderGit2,
  Layers,
  Play,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";

const easeCurve = [0.2, 0, 0, 1] as const;

type ServiceOffering = {
  id: string;
  code: string;
  title: string;
  shortSummary: string;
  fullDescription: string;
  deliverables: string[];
  architectureNotes: string;
  stack: string[];
  timeline: string;
  idealFor: string;
  icon: typeof Compass;
};

const offerings: ServiceOffering[] = [
  {
    id: "strategy",
    code: "01",
    title: "Ideation & System Architecture",
    shortSummary:
      "Turning raw business workflows into clear technical scopes, database schemas & roadmaps.",
    fullDescription:
      "Before writing production code, we map user roles, edge cases, API contracts, and data structures—preventing costly rewrites and keeping development predictable from day one.",
    deliverables: [
      "Complete feature specification & user role permission matrix",
      "Normalized Firebase Realtime DB, Firestore, or MySQL schema design",
      "Third-party API integration plan (GST verification, payments, barcodes)",
      "Milestone-by-milestone delivery schedule with clear estimates",
    ],
    architectureNotes:
      "Designed for offline resilience, multi-tenant business isolation, and clean horizontal scaling.",
    stack: ["System Design", "Firebase", "MySQL", "REST APIs", "UML / Flows"],
    timeline: "3 – 7 days",
    idealFor: "New SaaS products, complex ERP workflows & legacy replacements",
    icon: Compass,
  },
  {
    id: "design",
    code: "02",
    title: "Product UI/UX & Figma Systems",
    shortSummary:
      "Compact Material 3 interfaces, clickable prototypes & store launch graphics.",
    fullDescription:
      "High-clarity interfaces designed for speed and daily operational comfort—combining Google Material Design 3 standards with clean typography, Indian Rupee formatting, and bilingual English/Gujarati support.",
    deliverables: [
      "Interactive Figma wireframes & end-to-end clickable prototypes",
      "Compact Material 3 component library with spacing & color tokens",
      "App Store & Google Play promotional screenshots and feature graphics",
      "Bilingual English & Gujarati layouts tailored for regional merchants",
    ],
    architectureNotes:
      "Every component is structured with developer-ready auto-layout and responsive breakpoints.",
    stack: ["Figma", "Material 3", "Design Tokens", "Prototyping", "EN / GU UI"],
    timeline: "1 – 2 weeks",
    idealFor: "Mobile apps, SaaS dashboards, redesigns & store launches",
    icon: Figma,
  },
  {
    id: "mobile",
    code: "03",
    title: "Flutter Mobile App Development",
    shortSummary:
      "Cross-platform iOS & Android apps with offline sync, barcode scanning & PDF tools.",
    fullDescription:
      "Native-feel cross-platform mobile applications engineered in Flutter and Dart—equipped with local caching, hardware barcode/camera scanning, thermal receipt printing, and store-compliant releases.",
    deliverables: [
      "Single-codebase iOS & Android builds with smooth 60/120fps animations",
      "Offline-first data sync with Firebase, SQLite & custom REST APIs",
      "EAN-13 barcode lookup, WhatsApp sharing & Tally-style PDF generators",
      "End-to-end Google Play Console & Apple App Store submission",
    ],
    architectureNotes:
      "Modular state management with strict separation between UI widgets, services, and data models.",
    stack: ["Flutter", "Dart", "Firebase", "SQLite", "Play & App Store"],
    timeline: "3 – 6 weeks",
    idealFor: "B2B field apps, retail POS tools, consumer apps & utilities",
    icon: Smartphone,
  },
  {
    id: "web",
    code: "04",
    title: "Next.js Web Apps & Admin Portals",
    shortSummary:
      "Fast SEO-ready websites, e-commerce storefronts & role-based admin dashboards.",
    fullDescription:
      "Modern full-stack web platforms built on Next.js App Router, React, and TypeScript—paired with structured PHP/MySQL or serverless APIs, rich data tables, and automated cloud deployments.",
    deliverables: [
      "High-speed Next.js & TypeScript web apps with structured JSON-LD SEO",
      "Role-based admin dashboards for orders, inventory & customer analytics",
      "Secure backend API routes, webhooks & payment gateway integrations",
      "Production hosting & CI/CD setup on Vercel or Firebase Hosting",
    ],
    architectureNotes:
      "Server-rendered where SEO matters, edge-cached for speed, and protected with token-based auth.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PHP & MySQL"],
    timeline: "2 – 5 weeks",
    idealFor: "Company platforms, e-commerce stores, SaaS & admin portals",
    icon: Code2,
  },
  {
    id: "erp",
    code: "05",
    title: "Custom Billing, Khata & ERP",
    shortSummary:
      "GST invoicing, GSTR-1 reports, party ledgers & textile job-work tracking.",
    fullDescription:
      "Domain-specific operational software modeled after real-world platforms like Aptro and Bill Match—replacing error-prone spreadsheets with automated GST compliance, ledger allocation, and stock control.",
    deliverables: [
      "GST tax invoices, estimates, sales/purchase returns & GSTR-1 exports",
      "Customer & supplier digital khata with bill-by-bill credit/debit allocation",
      "Batch/roll inventory, piece-rate job-work & leftover fabric calculators",
      "Staff attendance, payroll tracking & automated payment reminders",
    ],
    architectureNotes:
      "Built with strict tax rounding, GSTIN validation checks, and audit-ready PDF/CSV exports.",
    stack: ["Flutter", "Next.js", "Firebase", "MySQL", "GST / Ledger Engine"],
    timeline: "4 – 8 weeks",
    idealFor: "Wholesalers, textile manufacturers, traders & growing SMEs",
    icon: Layers,
  },
  {
    id: "maintenance",
    code: "06",
    title: "App Scaling & Dedicated Support",
    shortSummary:
      "Continuous feature sprints, performance audits, bug fixes & store updates.",
    fullDescription:
      "Reliable ongoing engineering for live applications—handling SDK upgrades, database query optimization, new module rollouts, and rapid issue resolution as your user base grows.",
    deliverables: [
      "Weekly feature shipping & UI/UX refinements based on user feedback",
      "Flutter / Next.js dependency upgrades & Apple/Google policy compliance",
      "Database indexing, load-time reduction & crash-free rate improvements",
      "Direct async collaboration via WhatsApp, GitHub & staging previews",
    ],
    architectureNotes:
      "Clean Git pull requests, zero-downtime deployments, and documented release notes.",
    stack: ["Git / CI", "Play Console", "TestFlight", "Performance Audits"],
    timeline: "Monthly / Sprint",
    idealFor: "Live products needing a reliable full-stack technical partner",
    icon: Wrench,
  },
];

const specializations = [
  {
    title: "Retail & Wholesale Distribution",
    subtitle: "Experience in:",
    points: [
      "GST billing & GSTR-1 filing exports",
      "Multi-tier wholesale/retail price lists",
      "Barcode scanning & stock management",
      "Digital khata & bill-to-bill settlement",
    ],
  },
  {
    title: "Textile & Job-Work Manufacturing",
    subtitle: "Experience in:",
    points: [
      "Raw fabric roll & meter tracking",
      "Artisan piece-rate job-work ledgers",
      "Top, Salwar & Chunari cut calculations",
      "Bilingual English & Gujarati interfaces",
    ],
  },
  {
    title: "Startups & SaaS MVPs",
    subtitle: "Experience in:",
    points: [
      "Rapid clickable Figma prototypes",
      "Cross-platform iOS, Android & Web",
      "Role-based multi-tenant dashboards",
      "App Store & Play Store compliance",
    ],
  },
  {
    title: "Commerce & Service Operations",
    subtitle: "Experience in:",
    points: [
      "SEO-optimized D2C storefronts",
      "Staff attendance & payroll modules",
      "Automated monthly billing reminders",
      "Tally-style PDF financial statements",
    ],
  },
];

const featuredProof = [
  {
    name: "Aptro",
    category: "Flagship SaaS · Flutter & Next.js",
    summary:
      "All-in-one GST billing, B2B order management, inventory, digital khata, and staff payroll platform with web admin portal.",
    tags: ["Flutter", "Next.js", "Firebase", "GSTR-1"],
    href: "/founder",
  },
  {
    name: "Bill Match",
    category: "Financial Ledger · Flutter & Firebase",
    summary:
      "Credit receipt and debit payment allocation engine featuring Day Book tracking and Tally-style PDF ledger exports.",
    tags: ["Flutter", "Dart", "PDF Engine", "Accounting"],
    href: "/projects",
  },
  {
    name: "Clothiva Elite",
    category: "E-Commerce · Next.js & TypeScript",
    summary:
      "High-speed women's ethnic wear storefront engineered with structured JSON-LD SEO schema and Vercel edge deployment.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "SEO"],
    href: "/projects",
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Discovery & Technical Spec",
    description:
      "We define core user journeys, database models, integrations, and a milestone schedule—eliminating ambiguity before coding starts.",
    deliverable: "Scope Doc & Schema",
    icon: Compass,
  },
  {
    step: "02",
    title: "Figma UI & Prototype",
    description:
      "You inspect compact, realistic screens in Figma early so layout density, navigation, and edge cases feel effortless.",
    deliverable: "Clickable Prototype",
    icon: Figma,
  },
  {
    step: "03",
    title: "Iterative Engineering",
    description:
      "Weekly staging builds via Vercel preview URLs, Android APKs, or iOS TestFlight—keeping feedback loops fast and transparent.",
    deliverable: "Weekly Staging Builds",
    icon: Code2,
  },
  {
    step: "04",
    title: "Launch, Handover & Support",
    description:
      "Production deployment, Google Play & App Store publishing, full repository handover, and post-launch feature support.",
    deliverable: "Live App & Source Code",
    icon: Rocket,
  },
];

const techMatrix = [
  {
    group: "Mobile Engineering",
    icon: Smartphone,
    items: ["Flutter", "Dart", "iOS (Xcode / TestFlight)", "Android (Play Console)", "SQLite / Hive"],
  },
  {
    group: "Web & Frontend",
    icon: Code2,
    items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    group: "Backend & Databases",
    icon: Database,
    items: ["Firebase (Auth / RTDB / Firestore)", "PHP 8", "MySQL", "REST APIs & Webhooks"],
  },
  {
    group: "Design & Business Tools",
    icon: FileSpreadsheet,
    items: ["Figma (Material 3)", "Tally-Style PDF Generation", "GST / GSTR-1 Reports", "Vercel & Firebase Hosting"],
  },
];

const faqs = [
  {
    question: "How do you estimate project timelines and pricing?",
    answer:
      "Every project starts with a concise feature breakdown. Once we confirm screens, user roles, and third-party integrations, you receive a fixed milestone quote with clear timelines—no surprise hourly overruns.",
  },
  {
    question: "Will I own 100% of the source code and cloud accounts?",
    answer:
      "Yes. All repositories, Figma design files, Firebase/MySQL databases, and Google Play or Apple Developer deployments are set up under your ownership with full documentation.",
  },
  {
    question: "Can you publish my app to both Google Play Store and Apple App Store?",
    answer:
      "Yes. I handle end-to-end store preparation including app icons, promotional screenshots, privacy compliance declarations, TestFlight beta testing, and production review submissions.",
  },
  {
    question: "Do you build custom ERP or billing features tailored to a specific trade?",
    answer:
      "Yes. Alongside standard web and mobile apps, I specialize in domain-specific workflows—such as GST invoicing, party khata ledgers, wholesale price tiers, barcode lookup, and textile job-work tracking.",
  },
];

export default function ServicesPage() {
  const [selectedId, setSelectedId] = useState<string>("design");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [workflowModalOpen, setWorkflowModalOpen] = useState(false);

  const selectedService =
    offerings.find((item) => item.id === selectedId) ?? offerings[1];
  const SelectedIcon = selectedService.icon;

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen scroll-smooth bg-white pt-[74px] text-slate-900">
        {/* 1. HERO SECTION — Editorial Split with Geometric Blue/Navy Framing */}
        <section className="relative overflow-hidden bg-white">
          {/* Subtle Dot-Matrix Accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-10 hidden h-24 w-24 opacity-50 xl:block"
            style={{
              backgroundImage: "radial-gradient(#cbd5e1 1.5px, transparent 1.5px)",
              backgroundSize: "10px 10px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-14 hidden h-28 w-28 opacity-50 xl:block"
            style={{
              backgroundImage: "radial-gradient(#93c5fd 1.5px, transparent 1.5px)",
              backgroundSize: "10px 10px",
            }}
          />

          <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Copy Column */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: easeCurve }}
                className="lg:col-span-6"
              >
                <p className="text-xs font-semibold tracking-wide text-blue-600">
                  Full-stack software &amp; product engineering
                </p>

                <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-slate-950 sm:text-5xl sm:leading-[1.12]">
                  We help brands &amp; businesses build digital products
                </h1>

                <p className="mt-5 max-w-lg text-sm leading-6 text-slate-500 sm:text-[15px]">
                  Specializing in end-to-end Flutter mobile apps, Next.js web
                  platforms, compact Figma UI/UX systems, and custom billing/ERP
                  software built for everyday speed.
                </p>

                {/* Primary + Secondary Buttons */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex h-11 items-center justify-center rounded-md bg-blue-600 px-6 text-sm font-semibold text-white shadow-xs transition-all hover:bg-blue-700 active:scale-[0.99]"
                  >
                    Estimate project
                  </Link>
                  <Link
                    href="/projects"
                    className="inline-flex h-11 items-center justify-center rounded-md border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    Our portfolio
                  </Link>
                </div>

                {/* Process Walkthrough Trigger */}
                <button
                  type="button"
                  onClick={() => setWorkflowModalOpen(true)}
                  className="group mt-7 inline-flex items-center gap-3 text-left text-sm font-medium text-slate-700 transition-colors hover:text-slate-950"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-2xs transition-all group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                    <Play size={14} className="ml-0.5 fill-current" aria-hidden="true" />
                  </span>
                  <span>Watch how we take a project from idea to launch</span>
                </button>
              </motion.div>

              {/* Right Visual Showcase with Geometric Navy & Royal-Blue Blocks */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08, ease: easeCurve }}
                className="relative lg:col-span-6"
              >
                {/* Geometric Corner Blocks matching reference */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-5 -left-5 z-0 hidden h-24 w-24 bg-slate-900 sm:block"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-10 left-14 z-0 hidden h-16 w-20 bg-blue-600 sm:block"
                />
                <div
                  aria-hidden="true"
                  className="absolute -right-4 top-8 z-0 hidden h-20 w-20 bg-blue-600/90 sm:block"
                />

                <div className="relative z-10 overflow-hidden rounded-sm border border-slate-200/80 bg-slate-900 shadow-lg">
                  <div className="flex aspect-[16/10] w-full flex-col justify-between bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded bg-white/10 px-2.5 py-1 font-mono text-[11px] text-blue-200">
                        <Sparkles size={12} aria-hidden="true" />
                        Flutter · Next.js · TypeScript · Figma
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        END-TO-END BUILD
                      </span>
                    </div>

                    <div className="my-auto grid gap-3 sm:grid-cols-2">
                      <div className="rounded bg-white p-4 text-slate-900 shadow-md">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                          iOS &amp; Android + Web
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                          Production App Systems
                        </p>
                        <p className="mt-1 text-xs leading-4 text-slate-500">
                          Offline-ready mobile apps, admin dashboards &amp; cloud APIs.
                        </p>
                      </div>
                      <div className="rounded bg-blue-600 p-4 text-white shadow-md">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-100">
                          Billing &amp; Operations
                        </p>
                        <p className="mt-1 text-sm font-bold">
                          Custom ERP &amp; Ledgers
                        </p>
                        <p className="mt-1 text-xs leading-4 text-blue-100/90">
                          GST invoicing, party khata, barcode &amp; Tally PDF reports.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-300">
                      <span>Direct engineer collaboration · Clean source code</span>
                      <a
                        href="#offerings"
                        className="inline-flex items-center gap-1 font-semibold text-white hover:text-blue-300"
                      >
                        <span>Explore</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. "EXPLORE WHAT WE OFFER" — Interactive 6-Tile Strip + Deep Detail View */}
        <section
          id="offerings"
          className="scroll-mt-20 border-t border-slate-100 bg-white py-14 sm:py-20"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-md">
                <h2 className="text-2xl font-bold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                  Explore what we offer
                </h2>
              </div>
              <p className="text-xs font-medium text-slate-400">
                Select a discipline below to inspect deliverables &amp; stack
              </p>
            </div>

            {/* Horizontal 6-Tile Selector Strip */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {offerings.map((item) => {
                const Icon = item.icon;
                const isSelected = item.id === selectedId;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`group relative flex flex-col items-start rounded-lg border p-4 text-left transition-all duration-200 ${
                      isSelected
                        ? "border-slate-200/90 bg-white shadow-[0_12px_30px_rgba(15,23,42,0.08)]"
                        : "border-transparent bg-slate-50/70 hover:border-slate-200 hover:bg-white"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-md transition-colors ${
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "bg-blue-50 text-blue-600 group-hover:bg-blue-100"
                      }`}
                    >
                      <Icon size={18} aria-hidden="true" />
                    </span>

                    <span className="mt-4 text-[13px] font-bold leading-snug text-slate-900">
                      {item.title}
                    </span>

                    <span className="mt-1.5 line-clamp-2 text-[11px] leading-4 text-slate-500">
                      {item.shortSummary}
                    </span>

                    {isSelected && (
                      <motion.span
                        layoutId="active-offering-bar"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-x-0 bottom-0 h-[3px] rounded-b-lg bg-blue-600"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Expanded Detail Panel for Selected Service */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedService.id}
                id={selectedService.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: easeCurve }}
                className="mt-6 scroll-mt-28 rounded-xl border border-slate-200/90 bg-slate-50/60 p-6 sm:p-8"
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  {/* Left: Overview & Stack */}
                  <div className="flex flex-col justify-between lg:col-span-5">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
                          <SelectedIcon size={18} aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs font-semibold text-blue-700">
                          SERVICE {selectedService.code}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-bold tracking-[-0.02em] text-slate-950 sm:text-2xl">
                        {selectedService.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-6 text-slate-600">
                        {selectedService.fullDescription}
                      </p>

                      <p className="mt-3 rounded-lg border border-blue-100 bg-blue-50/60 px-3.5 py-2.5 text-xs leading-5 text-slate-700">
                        <strong className="font-semibold text-blue-800">
                          Engineering note:{" "}
                        </strong>
                        {selectedService.architectureNotes}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/70">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Technologies &amp; Tools
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selectedService.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Deliverables & Action */}
                  <div className="flex flex-col justify-between rounded-lg border border-slate-200/80 bg-white p-5 sm:p-6 lg:col-span-7">
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Included Deliverables
                        </h4>
                        <span className="rounded bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700">
                          Est. {selectedService.timeline}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-3">
                        {selectedService.deliverables.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-6 text-slate-700"
                          >
                            <CheckCircle2
                              size={16}
                              className="mt-1 shrink-0 text-blue-600"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-slate-500">
                        <strong className="font-semibold text-slate-800">
                          Best suited for:{" "}
                        </strong>
                        {selectedService.idealFor}
                      </p>

                      <Link
                        href={`/contact?service=${selectedService.id}`}
                        className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-md bg-blue-600 px-5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                      >
                        <span>Estimate this service</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* 3. "OUR INDUSTRY SPECIALIZATION" — Split Intro + 4 Reference-Style Columns */}
        <section className="border-t border-slate-100 bg-slate-50/50 py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <h2 className="text-2xl font-bold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                  Our industry specialization
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="max-w-2xl text-sm leading-6 text-slate-600">
                  Hiren Masaliya designs and builds software tailored to real-world
                  operational domains—combining clean Material 3 user interfaces with
                  accurate accounting, inventory, and multi-platform engineering.
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {specializations.map((spec) => (
                <div
                  key={spec.title}
                  className="rounded-lg border border-slate-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                >
                  <h3 className="text-base font-bold leading-snug text-slate-950">
                    {spec.title}
                  </h3>
                  <p className="mt-3 text-xs font-medium text-slate-400">
                    {spec.subtitle}
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {spec.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-xs leading-5 text-slate-600"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SHIPPED WORK & PROOF OF EXECUTION */}
        <section className="border-t border-slate-200/70 bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Proven Execution
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                  Built &amp; shipped in production
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                <span>View all case studies</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {featuredProof.map((project) => (
                <Link
                  key={project.name}
                  href={project.href}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-slate-50/40 p-6 transition-all duration-200 hover:border-blue-200 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium text-blue-700">
                        {project.category}
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-slate-950">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-slate-600 sm:text-[13px]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-white px-2 py-0.5 font-mono text-[11px] text-slate-600 border border-slate-200/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 5. HOW WE DELIVER — 4-Phase Engineering Process */}
        <section className="border-t border-slate-200/70 bg-slate-50/60 py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
                Delivery Process
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                How a project moves from idea to launch
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-slate-600">
                Transparent milestones, early clickable prototypes, and weekly working
                builds so you always see real progress.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {workflowSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                          <Icon size={18} aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs font-bold text-slate-300">
                          STEP {item.step}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-bold text-slate-950">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-5 text-slate-600">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-3">
                      <span className="font-mono text-[11px] font-medium text-blue-700">
                        Output: {item.deliverable}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. TECHNOLOGY STACK MATRIX */}
        <section className="border-t border-slate-200/70 bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Technology Stack
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                  Modern, maintainable tooling
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Proven technologies chosen for long-term maintainability, fast
                  iteration speed, and low hosting overhead.
                </p>
                <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-emerald-200/80 bg-emerald-50/70 px-3 py-2 text-xs font-medium text-emerald-800">
                  <ShieldCheck size={15} className="shrink-0" aria-hidden="true" />
                  <span>100% source code &amp; repository ownership</span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                {techMatrix.map((group) => {
                  const Icon = group.icon;
                  return (
                    <div
                      key={group.group}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-5"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon size={16} className="text-blue-600" aria-hidden="true" />
                        <h3 className="text-sm font-bold text-slate-950">
                          {group.group}
                        </h3>
                      </div>
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 7. FREQUENTLY ASKED QUESTIONS */}
        <section className="border-t border-slate-200/70 bg-slate-50/50 py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
                  FAQ
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                  Common questions before starting
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Need something specific not listed here? Reach out directly and
                  I&apos;ll reply within 24 hours.
                </p>
              </div>

              <div className="space-y-3 lg:col-span-8">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.question}
                      className="overflow-hidden rounded-xl border border-slate-200/90 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-950 transition-colors hover:bg-slate-50/70"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          size={17}
                          className={`shrink-0 text-slate-400 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-blue-600" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: easeCurve }}
                          >
                            <p className="border-t border-slate-100 px-5 pb-4 pt-3 text-xs leading-6 text-slate-600 sm:text-sm">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 8. BOTTOM PROJECT ESTIMATOR BANNER */}
        <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="relative overflow-hidden rounded-xl bg-slate-950 px-6 py-12 text-white shadow-xl sm:px-12 sm:py-14">
            {/* Geometric royal blue corner accent */}
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 h-28 w-28 bg-blue-600/90"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-0 right-28 h-16 w-20 bg-blue-600/40"
            />

            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                  <FolderGit2 size={14} aria-hidden="true" />
                  Ready to build
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] sm:text-3xl">
                  Have an app, website, or billing workflow in mind?
                </h2>
                <p className="mt-2.5 text-sm leading-6 text-slate-300">
                  Share your requirements or rough notes. I&apos;ll respond with a clear
                  technical recommendation, timeline, and project estimate.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-md bg-blue-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  Estimate project
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex h-11 items-center justify-center rounded-md border border-slate-700 bg-slate-900 px-6 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800"
                >
                  Our portfolio
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow Modal */}
        <AnimatePresence>
          {workflowModalOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Project delivery walkthrough"
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <motion.button
                type="button"
                aria-label="Close modal"
                onClick={() => setWorkflowModalOpen(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.2, ease: easeCurve }}
                className="relative z-10 w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="text-base font-bold text-slate-950">
                    Idea to Production Walkthrough
                  </h3>
                  <button
                    type="button"
                    onClick={() => setWorkflowModalOpen(false)}
                    aria-label="Close"
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  >
                    <X size={18} />
                  </button>
                </div>
                <ol className="mt-4 space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <Check size={16} className="mt-1 shrink-0 text-blue-600" />
                    <span>
                      <strong className="text-slate-900">1. Discovery &amp; Spec:</strong>{" "}
                      Define screens, roles, database schema &amp; milestones.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check size={16} className="mt-1 shrink-0 text-blue-600" />
                    <span>
                      <strong className="text-slate-900">2. Figma Prototype:</strong>{" "}
                      Validate compact Material 3 layouts before engineering.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check size={16} className="mt-1 shrink-0 text-blue-600" />
                    <span>
                      <strong className="text-slate-900">3. Weekly Staging Builds:</strong>{" "}
                      Test live web previews, Android APKs, or iOS TestFlight builds.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check size={16} className="mt-1 shrink-0 text-blue-600" />
                    <span>
                      <strong className="text-slate-900">4. Launch &amp; Handover:</strong>{" "}
                      Production deployment, Play/App Store publishing &amp; source code.
                    </span>
                  </li>
                </ol>
                <div className="mt-6 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setWorkflowModalOpen(false)}
                    className="rounded-md border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Close
                  </button>
                  <Link
                    href="/contact"
                    onClick={() => setWorkflowModalOpen(false)}
                    className="rounded-md bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    Estimate project
                  </Link>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}