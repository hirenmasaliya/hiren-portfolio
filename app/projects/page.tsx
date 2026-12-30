"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  ExternalLink,
  Figma,
  Globe,
  Layers,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
} from "lucide-react";

const easeCurve = [0.2, 0, 0, 1] as const;
const DISPLAY_WORDS = ["PROJECTS", "CASE STUDIES", "UI SYSTEMS"];

type CategoryFilter = "All" | "App" | "Website" | "Figma";

interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<CategoryFilter, "All">;
  description: string;
  tech: string[];
  role: string;
  year: string;
  statusLabel: string;
  link?: string;
  figmaUrl?: string;
  playStore?: string;
  image: string;
  featured?: boolean;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "01",
    title: "Aptro",
    category: "App",
    statusLabel: "Active · Production",
    description:
      "All-in-one billing, inventory, B2B order management, digital khata, and staff payroll platform built for small businesses and wholesalers.",
    tech: ["Flutter", "Next.js", "Firebase"],
    role: "Founder & Lead Developer",
    year: "2025 — Present",
    link: "https://aptro.vercel.app/",
    figmaUrl: "https://www.figma.com/",
    image: "/images/projects/aptro.png",
    playStore:
      "https://play.google.com/store/apps/details?id=com.hirenmasaliya.aptro",
    featured: true,
  },
  {
    id: "02",
    title: "Clothiva Elite",
    category: "Website",
    statusLabel: "Live · Storefront",
    description:
      "Fast e-commerce storefront designed for clear product discovery, structured SEO, and smooth browsing across mobile and desktop.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    role: "Full-Stack Developer",
    year: "2026",
    link: "https://clothivaelite.vercel.app/",
    image: "/images/projects/clothiva-thumbnail.png",
    featured: true,
  },
  {
    id: "03",
    title: "Buildart Industries",
    category: "Website",
    statusLabel: "Live · Corporate",
    description:
      "Structured corporate website presenting industrial capabilities, service lines, and direct client inquiry touchpoints.",
    tech: ["React", "Tailwind CSS", "Firebase"],
    role: "Frontend Developer",
    year: "2026",
    link: "https://buildartind.com",
    image: "/images/projects/buildart-website.png",
  },
  {
    id: "04",
    title: "Dira Infratech",
    category: "Website",
    statusLabel: "Live · Company Site",
    description:
      "Clean, responsive website built for an infrastructure business to showcase completed work and core service offerings.",
    tech: ["HTML", "CSS", "JavaScript"],
    role: "Lead Developer",
    year: "2026",
    link: "https://www.dirainfratech.com/",
    image: "/images/projects/dira-website.png",
  },
  {
    id: "05",
    title: "Aptro Store Showcase & UI System",
    category: "Figma",
    statusLabel: "Design System",
    description:
      "Multi-screen mobile UI system, store showcase screens, and compact Material layouts crafted for billing, orders, and ledger flows.",
    tech: ["Figma", "Material 3", "Store Assets"],
    role: "UI/UX Designer",
    year: "2026",
    figmaUrl: "https://www.figma.com/",
    link: "https://aptro.vercel.app/",
    image: "/images/projects/AptroUI.png",
    featured: true,
  },
  {
    id: "06",
    title: "Pet Shop App UI Design",
    category: "Figma",
    statusLabel: "UI Prototype",
    description:
      "Mobile shopping screens, pet care product cards, and checkout flows designed in Figma with clean auto-layout hierarchy.",
    tech: ["Figma", "Auto Layout", "Mobile UI"],
    role: "UI/UX Designer",
    year: "2026",
    figmaUrl: "https://www.figma.com/",
    image: "/images/projects/PetShopUI.png",
  },
  {
    id: "07",
    title: "WhatsApp UI Redesign Concept",
    category: "Figma",
    statusLabel: "Concept Study",
    description:
      "Messaging UI exploration in Figma focusing on chat list density, thread headers, and fast one-handed action controls.",
    tech: ["Figma", "Components", "UI Concept"],
    role: "UI/UX Designer",
    year: "2026",
    figmaUrl: "https://www.figma.com/",
    image: "/images/projects/WhatsappUI.png",
  },
];

const CATEGORIES: CategoryFilter[] = ["All", "App", "Website", "Figma"];

const STEPS = [
  {
    step: "01",
    title: "Scope & Map Flows",
    desc: "Define core workflows, user roles, and screens in Figma so structure is clear before coding.",
  },
  {
    step: "02",
    title: "Build Modularly",
    desc: "Implement clean Flutter, Next.js, and backend/database modules with steady milestones.",
  },
  {
    step: "03",
    title: "Verify & Optimize",
    desc: "Test edge cases, responsive layouts, and performance across real devices and browsers.",
  },
  {
    step: "04",
    title: "Ship & Support",
    desc: "Deploy to production, publish to app stores, and iterate smoothly as real usage grows.",
  },
];

const FAQS = [
  {
    q: "How are these projects built and deployed?",
    a: "Mobile apps are built with Flutter & Dart (with Firebase/SQLite and store publishing), while web apps use Next.js, React, TypeScript, and Tailwind CSS deployed on Vercel or Firebase Hosting.",
  },
  {
    q: "Can you build a custom app or website with a similar structure?",
    a: "Yes. Whether you need a business management app like Aptro, a storefront like Clothiva Elite, or a Figma UI system, we start from your exact workflows and requirements.",
  },
  {
    q: "Do you provide Figma UI/UX design before development?",
    a: "Yes. We can start with clickable Figma screens and Material 3 components so you can review the layout and flow before full engineering begins.",
  },
  {
    q: "How can I request a project estimate?",
    a: "Click 'Start a project' to share what you want to build, your target timeline, and any reference links or feature notes.",
  },
];

function ProjectShowcaseCard({
  project,
  isSelected,
  onSelect,
  reduceMotion,
}: {
  project: ProjectItem;
  isSelected: boolean;
  onSelect: () => void;
  reduceMotion: boolean | null;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const Icon =
    project.category === "Figma"
      ? Figma
      : project.category === "App"
        ? Smartphone
        : Globe;

  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
      transition={{ duration: reduceMotion ? 0 : 0.28, ease: easeCurve }}
      onClick={onSelect}
      className={`group flex h-full cursor-pointer flex-col border-b pb-6 transition-colors ${
        isSelected
          ? "border-blue-600"
          : "border-slate-200/80 hover:border-slate-900"
      }`}
    >
      {/* Framed Preview */}
      <div
        className={`relative aspect-[16/10] overflow-hidden border bg-slate-100 transition-colors ${
          isSelected
            ? "border-blue-600 ring-2 ring-blue-600/15"
            : "border-slate-200/90 group-hover:border-slate-400"
        }`}
      >
        {!imgFailed ? (
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-blue-50 via-white to-slate-100 p-4 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Icon size={18} aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold text-slate-800">
              {project.title}
            </span>
          </div>
        )}

        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-slate-900 shadow-2xs backdrop-blur-xs">
            {project.category}
          </span>
          {project.featured && (
            <span className="inline-flex items-center gap-1 bg-blue-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              <Sparkles size={10} aria-hidden="true" />
              <span>Featured</span>
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-mono font-semibold text-blue-600">
            {project.id} · {project.statusLabel}
          </span>
          <span className="font-mono text-slate-400">{project.year}</span>
        </div>

        <h3 className="mt-2 text-xl font-bold tracking-[-0.02em] text-slate-950 transition-colors group-hover:text-blue-600">
          {project.title}
        </h3>

        <p className="mt-0.5 text-xs font-medium text-slate-500">
          {project.role}
        </p>

        <p className="mt-2.5 flex-1 text-sm leading-6 text-slate-500">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] font-medium text-slate-500">
          {project.tech.map((item) => (
            <span key={item}>#{item}</span>
          ))}
        </div>

        {/* Action Row */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="mt-5 flex flex-wrap items-center gap-2"
        >
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 bg-blue-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <span>Visit</span>
              <ArrowRight size={13} aria-hidden="true" />
            </a>
          )}

          {project.figmaUrl && (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-900"
            >
              <Figma size={12} className="text-blue-600" aria-hidden="true" />
              <span>Figma</span>
              <ExternalLink size={11} aria-hidden="true" />
            </a>
          )}

          {project.playStore && (
            <a
              href={project.playStore}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-900"
            >
              Play Store
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsPage() {
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<CategoryFilter>("All");
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [spotlightImgFailed, setSpotlightImgFailed] = useState(false);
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

  const counts = useMemo(() => {
    const map: Record<CategoryFilter, number> = {
      All: PROJECTS.length,
      App: 0,
      Website: 0,
      Figma: 0,
    };
    for (const p of PROJECTS) map[p.category] += 1;
    return map;
  }, []);

  const visibleProjects = useMemo(() => {
    if (filter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const activeProject =
    PROJECTS.find((p) => p.id === selectedId) ?? visibleProjects[0] ?? PROJECTS[0];

  const handleSelectProject = (id: string) => {
    setSelectedId(id);
    setSpotlightImgFailed(false);
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-white pb-12 pt-20 font-sans text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900 md:pt-24">
      {/* 1. FULL-WIDTH EDITORIAL HERO — LEFT IMAGE, RIGHT DETAILS */}
      <section className="relative w-full border-b border-slate-200/80 bg-white pb-12 pt-8 sm:pb-16 sm:pt-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Side: Spotlight Image */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.42, ease: easeCurve }}
              className="lg:col-span-7"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-slate-200/90 bg-slate-100">
                {!spotlightImgFailed ? (
                  <Image
                    src={activeProject.image}
                    alt={`${activeProject.title} spotlight`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                    onError={() => setSpotlightImgFailed(true)}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-50 via-white to-slate-100 text-sm font-semibold text-slate-600">
                    {activeProject.title}
                  </div>
                )}

                <div className="absolute left-3 top-3 flex items-center gap-1.5">
                  <span className="bg-slate-950 px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                    SPOTLIGHT · #{activeProject.id}
                  </span>
                  <span className="bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 backdrop-blur-xs">
                    {activeProject.statusLabel}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Side: Project Details & Actions */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.38,
                delay: 0.08,
                ease: easeCurve,
              }}
              className="flex flex-col items-center gap-5 text-center lg:col-span-5 lg:items-start lg:text-left"
            >
              <div className="w-full">
                <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-600 lg:justify-start">
                  <span>{activeProject.category}</span>
                  <span className="text-slate-300">·</span>
                  <span className="text-slate-500">{activeProject.year}</span>
                </div>

                <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                  {activeProject.title}
                </h2>

                <p className="mt-1 text-xs font-medium text-slate-500">
                  {activeProject.role}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {activeProject.description}
                </p>

                <div className="mt-4 flex flex-wrap justify-center gap-1.5 lg:justify-start">
                  {activeProject.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-medium text-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                {activeProject.link ? (
                  <a
                    href={activeProject.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold uppercase tracking-wider text-white shadow-md shadow-blue-600/20 transition hover:scale-105 hover:bg-blue-700"
                  >
                    <span>Open</span>
                    <span>live</span>
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold uppercase tracking-wider text-white shadow-md shadow-blue-600/20 transition hover:scale-105 hover:bg-blue-700"
                  >
                    <span>Let&apos;s</span>
                    <span>talk</span>
                  </Link>
                )}

                <div className="flex flex-col items-start gap-2">
                  <a
                    href="#projects-grid"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition hover:border-slate-900"
                  >
                    <span>Browse all ({PROJECTS.length})</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex h-9 items-center gap-1.5 px-2 text-xs font-semibold text-blue-600 hover:text-blue-700"
                  >
                    <span>Start a similar project</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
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
            className="mt-8 text-center sm:mt-10"
          >
            <h1
              className="select-none text-[clamp(2.5rem,9.5vw,7.5rem)] font-black leading-[0.95] tracking-[-0.045em] text-slate-950"
              aria-label={`Projects — ${DISPLAY_WORDS[wordIndex]}`}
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

      {/* 2. FILTER BAR & 3-COLUMN GRID */}
      <section
        id="projects-grid"
        className="w-full scroll-mt-24 border-b border-slate-200/80 bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="Filter projects"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`inline-flex h-9 items-center gap-2 rounded-full px-4 text-xs font-semibold transition-all sm:text-sm ${
                      active
                        ? "bg-blue-600 text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-slate-900 hover:text-slate-950"
                    }`}
                  >
                    {cat === "Figma" && <Figma size={14} aria-hidden="true" />}
                    <span>{cat}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {counts[cat]}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-slate-400">
              Select any project to preview it in the spotlight above
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <ProjectShowcaseCard
                  key={project.id}
                  project={project}
                  isSelected={project.id === activeProject.id}
                  onSelect={() => handleSelectProject(project.id)}
                  reduceMotion={reduceMotion}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. WORKFLOW — 4-Column Editorial Strip */}
      <section className="w-full border-b border-slate-200/80 bg-slate-50/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                How It Works
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                How each build moves forward
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-500">
              Clear milestones from initial screen flow to production launch.
            </p>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item, idx) => {
              const Icons = [Layers, Code2, Wrench, Rocket];
              const StepIcon = Icons[idx] ?? Rocket;
              return (
                <div
                  key={item.step}
                  className="flex flex-col justify-between border-l-2 border-slate-950 pl-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-blue-600">
                      STEP {item.step}
                    </span>
                    <StepIcon
                      size={17}
                      className="text-slate-400"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. STANDARDS & FAQ */}
      <section className="w-full border-b border-slate-200/80 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] space-y-20 px-4 sm:px-6 lg:px-10">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Standards
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                Built for speed &amp; clean handover
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Every app, storefront, and UI kit is structured for
                maintainability, responsive layouts, and full client ownership.
              </p>
            </div>

            <div className="grid gap-8 border-t border-slate-200/80 sm:grid-cols-2 lg:col-span-8">
              <div className="border-b border-slate-200/80 py-6">
                <div className="flex items-center gap-2.5 text-base font-bold text-slate-950">
                  <ShieldCheck
                    size={18}
                    className="text-blue-600"
                    aria-hidden="true"
                  />
                  <span>Full Source &amp; Asset Ownership</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Clean repositories, Figma files, and cloud deployments set up
                  under your accounts.
                </p>
              </div>
              <div className="border-b border-slate-200/80 py-6">
                <div className="flex items-center gap-2.5 text-base font-bold text-slate-950">
                  <Code2
                    size={18}
                    className="text-blue-600"
                    aria-hidden="true"
                  />
                  <span>Cross-Platform Readiness</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Consistent experience across Android, iOS, desktop browsers,
                  and compact mobile screens.
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200/80 pt-16">
            <div className="mb-10 max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                FAQ
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="grid gap-x-10 border-t border-slate-200/80 md:grid-cols-2">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="border-b border-slate-200/80">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-bold text-slate-950 transition hover:text-blue-600"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={16}
                        className={`shrink-0 text-slate-400 transition-transform ${
                          isOpen ? "rotate-180 text-blue-600" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm leading-6 text-slate-500">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL CTA */}
      <section className="w-full bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Start a build
              </p>
              <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,4.5rem)] font-black leading-[1] tracking-[-0.04em] text-slate-950">
                Have a project in mind?
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-6 text-slate-500 sm:text-base">
                Share your requirements, target timeline, or reference links and
                we&apos;ll map out the right next steps.
              </p>
            </div>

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
          </div>
        </div>
      </section>
    </main>
  );
}