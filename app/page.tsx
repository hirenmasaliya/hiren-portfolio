"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Globe2,
  Layers3,
  Mail,
  MapPin,
  Smartphone,
  Workflow,
} from "lucide-react";

const EMAIL = "hirenmasliya14@gmail.com";
const WORDS = ["MOBILE & WEB", "APPS & ERP", "FULL-STACK"];
const ease = [0.2, 0, 0, 1] as const;

const projects = [
  {
    index: "01",
    title: "Aptro",
    category: "Business Management · Mobile & Web",
    description:
      "All-in-one GST billing, inventory, B2B order management, digital khata, and staff payroll platform built for small businesses and wholesalers.",
    image: "/images/projects/aptro.png",
    link: "https://aptro.vercel.app/",
    label: "Explore Aptro",
    featured: true,
  },
  {
    index: "02",
    title: "Clothiva Elite",
    category: "E-Commerce · Web",
    description:
      "A fast online shopping experience engineered for clear product discovery, structured SEO, and effortless browsing across devices.",
    image: "/images/projects/clothiva-thumbnail.png",
    link: "https://clothivaelite.vercel.app/",
    label: "Visit website",
  },
  {
    index: "03",
    title: "Buildart Industries",
    category: "Business Website · Web",
    description:
      "A clean, structured corporate website presenting industrial capabilities, offerings, and direct client inquiry flows.",
    image: "/images/projects/buildart-website.png",
    link: "https://buildartind.com",
    label: "Visit website",
  },
];

const experience = [
  {
    company: "Aptro",
    role: "Founder & Lead Developer",
    date: "Oct 2025 – Present",
    location: "Jetpur, India",
    tags: ["Flutter", "Firebase", "Web dashboard"],
  },
  {
    company: "Buildart Industries",
    role: "Freelance Web Developer",
    date: "Jan 2026 – Present",
    location: "Remote",
    tags: ["Next.js", "React"],
  },
  {
    company: "50% App",
    role: "Mobile App Developer",
    date: "Jan 2026",
    location: "Remote",
    tags: ["Flutter", "Firebase", "Android & iOS"],
  },
  {
    company: "DIRA Infratech",
    role: "Web Developer",
    date: "Aug 2025 – Sep 2025",
    location: "Remote",
    tags: ["Web development"],
  },
  {
    company: "Wallzer",
    role: "Founder",
    date: "May 2025 – Jul 2025",
    location: "Jetpur, India",
    tags: ["Product design", "Mobile app"],
  },
];

const services = [
  {
    num: "01",
    icon: Smartphone,
    title: "Mobile app development",
    description:
      "Cross-platform Android and iOS apps built with Flutter, from the first screen to store release.",
    tags: ["Flutter", "Android", "iOS"],
  },
  {
    num: "02",
    icon: Globe2,
    title: "Websites & web apps",
    description:
      "Fast, responsive websites and dashboards that help customers understand your business and get things done.",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    num: "03",
    icon: Workflow,
    title: "Business systems",
    description:
      "Useful tools that simplify daily workflows, connect data, and reduce repetitive manual work.",
    tags: ["Firebase", "APIs", "Automation"],
  },
  {
    num: "04",
    icon: Layers3,
    title: "Product delivery",
    description:
      "Practical support across UI implementation, backend integration, testing, and deployment.",
    tags: ["UI/UX", "Integration", "Launch"],
  },
];

const processSteps = [
  {
    n: "01",
    title: "Understand",
    text: "We discuss your goals, users, and biggest pain points before choosing a technical approach.",
  },
  {
    n: "02",
    title: "Design & build",
    text: "I shape clean user flows and develop the product in clear, testable milestones.",
  },
  {
    n: "03",
    title: "Test & launch",
    text: "We verify edge cases, prepare the release, and launch your product ready for real users.",
  },
];

const stackStrip = ["Flutter", "Next.js", "React", "TypeScript", "Firebase"];

function MobileAppVectorArt() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-20 w-20 text-blue-600"
      aria-hidden="true"
    >
      <rect
        x="32"
        y="12"
        width="56"
        height="96"
        rx="14"
        fill="white"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        d="M50 20H70"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="40" y="30" width="40" height="22" rx="5" fill="#DBEAFE" />
      <rect x="40" y="58" width="18" height="18" rx="4" fill="#2563EB" />
      <rect
        x="62"
        y="58"
        width="18"
        height="18"
        rx="4"
        fill="#EFF6FF"
        stroke="#93C5FD"
        strokeWidth="1.5"
      />
      <circle cx="60" cy="92" r="4" fill="#2563EB" />
    </svg>
  );
}

export default function HomeContent() {
  const reduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [copied, setCopied] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setTypedText(WORDS[0]);
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;
    const current = typedText;
    const target = WORDS[wordIndex];

    if (current === target) {
      timeout = setTimeout(() => {
        setTypedText("");
        setWordIndex((index) => (index + 1) % WORDS.length);
      }, 1900);
    } else {
      timeout = setTimeout(() => {
        setTypedText(target.slice(0, current.length + 1));
      }, 75);
    }

    return () => clearTimeout(timeout);
  }, [typedText, wordIndex, reduceMotion]);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-white pb-12 pt-20 font-sans text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900 md:pt-24">
      {/* 1. FULL-WIDTH EDITORIAL HERO */}
      <section className="relative w-full border-b border-slate-200/80 bg-white pb-12 pt-8 sm:pb-16 sm:pt-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
            {/* Left Column */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, ease }}
              className="flex flex-col items-center text-center lg:col-span-3 lg:items-start lg:text-left"
            >
              <p className="text-xl font-semibold leading-snug tracking-[-0.02em] text-slate-950 sm:text-2xl">
                Hey there, I&apos;m
                <span className="block font-bold">Hiren Masaliya</span>
              </p>
            </motion.div>

            {/* Center Circular Portrait */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.42, ease }}
              className="relative flex justify-center lg:col-span-6"
            >
              <div className="relative flex h-[280px] w-[280px] items-end justify-center overflow-hidden rounded-full bg-gradient-to-b from-zinc-950 via-black to-blue-950/60 ring-1 ring-white/10 sm:h-[360px] sm:w-[360px] lg:h-[400px] lg:w-[400px]">
                {!heroImgFailed ? (
                  <img
                    src="/images/heroImg.png"
                    alt="Hiren Masaliya — Flutter and full-stack developer"
                    className="h-[94%] w-full object-cover object-top"
                    style={{
                      maskImage:
                        "linear-gradient(to bottom, #000 78%, transparent 100%)",
                      WebkitMaskImage:
                        "linear-gradient(to bottom, #000 78%, transparent 100%)",
                    }}
                    onError={() => setHeroImgFailed(true)}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                    <MobileAppVectorArt />
                    <p className="text-sm font-bold text-white">
                      Hiren Masaliya
                    </p>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Right Column: Bio + Circular Action Badge */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.38,
                delay: 0.08,
                ease,
              }}
              className="flex flex-col items-center gap-6 text-center lg:col-span-3 lg:items-start lg:text-left"
            >
              <p className="max-w-xs text-xs leading-6 text-slate-500 sm:text-[13px]">
                A full-stack &amp; Flutter developer dedicated to bridging
                product design with reliable engineering. Building{" "}
                <Link
                  href="/founder"
                  className="font-semibold text-slate-900 underline decoration-blue-600/40 underline-offset-4 hover:text-blue-600"
                >
                  Aptro
                </Link>{" "}
                and custom business tools from idea to launch.
              </p>

              <div className="flex items-center gap-3">
                <a
                  href="#contact"
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold uppercase tracking-wider text-white shadow-md shadow-blue-600/20 transition hover:scale-105 hover:bg-blue-700"
                >
                  Let&apos;s chat
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <span>Work</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Full-Width Oversized Display Title */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, delay: 0.12, ease }}
            className="mt-6 text-center sm:mt-8"
          >
            <h1
              className="select-none text-[clamp(2.5rem,9.5vw,7.5rem)] font-black leading-[0.95] tracking-[-0.045em] text-slate-950"
              aria-label={`Hiren Masaliya — ${WORDS[wordIndex]}`}
            >
              <span aria-hidden="true">
                {reduceMotion ? WORDS[0] : typedText || "\u00A0"}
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
      <section className="border-b border-slate-200/80 bg-white py-7">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-4 px-4 sm:px-6 md:flex-row lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            Core Technologies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-bold tracking-tight text-slate-900 sm:gap-x-10">
            {stackStrip.map((item) => (
              <span key={item} className="transition-colors hover:text-blue-600">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. RECENT PROJECTS — Editorial 2-Column Featured + Split Grid */}
      <section
        id="portfolio"
        className="w-full scroll-mt-24 border-b border-slate-200/80 bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-4xl font-black tracking-[-0.04em] text-slate-950 sm:text-5xl">
              Recent projects
            </h2>
            <Link
              href="/projects"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-slate-900 bg-white px-5 text-xs font-semibold text-slate-950 transition hover:bg-slate-950 hover:text-white"
            >
              <span>View all projects</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project, idx) => (
              <article
                key={project.title}
                className={`group flex flex-col justify-between ${
                  idx === 0 ? "md:col-span-2" : ""
                }`}
              >
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.label}: ${project.title}`}
                  className={`relative block overflow-hidden border border-slate-200/90 bg-slate-100 ${
                    idx === 0 ? "aspect-[16/9] md:aspect-[21/9]" : "aspect-[16/10]"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                  {idx === 0 && (
                    <div className="pointer-events-none flex h-full w-full items-center justify-center p-4">
                      <MobileAppVectorArt />
                    </div>
                  )}
                </a>

                <div className="mt-4 flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end">
                  <div className="max-w-xl">
                    <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                      <span className="font-mono text-blue-600">
                        {project.index}
                      </span>
                      <span>·</span>
                      <span>{project.category}</span>
                    </div>
                    <h3 className="mt-1.5 text-2xl font-bold tracking-[-0.025em] text-slate-950">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-slate-500">
                      {project.description}
                    </p>
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex h-10 shrink-0 items-center gap-2 px-5 text-xs font-semibold transition ${
                      project.featured
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "border border-slate-200 bg-white text-slate-900 hover:border-slate-900"
                    }`}
                  >
                    <span>{project.label}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES — Full-Width Editorial Split + Hairline Rows */}
      <section
        id="about"
        className="w-full scroll-mt-24 border-b border-slate-200/80 bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Services
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                Good technology should make work easier.
              </h2>
              <p className="mt-4 text-sm leading-6 text-slate-500">
                I work with founders and businesses to turn rough ideas into
                reliable digital products—understanding the problem first, then
                choosing the right tools to solve it cleanly.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/services"
                  className="inline-flex h-10 items-center justify-center bg-slate-950 px-5 text-xs font-semibold text-white transition hover:bg-blue-600"
                >
                  Explore services
                </Link>
                <a
                  href="#contact"
                  className="inline-flex h-10 items-center justify-center border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-900 transition hover:border-slate-900"
                >
                  Get in touch
                </a>
              </div>
            </div>

            <div className="grid gap-x-8 gap-y-0 border-t border-slate-200/80 sm:grid-cols-2 lg:col-span-8">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.title}
                    className="flex flex-col justify-between border-b border-slate-200/80 py-7 transition-colors hover:bg-slate-50/50 sm:px-2"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-blue-600">
                          {service.num}
                        </span>
                        <Icon
                          size={18}
                          className="text-slate-400"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-slate-950">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {service.description}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-medium text-slate-500">
                      {service.tags.map((tag) => (
                        <span key={tag}>#{tag}</span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. PROCESS — Clean 3-Column Editorial Columns */}
      <section className="w-full border-b border-slate-200/80 bg-slate-50/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Process
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                From idea to launch, step by step.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-500">
              You&apos;ll know what we&apos;re building, why it matters, and what
              comes next.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {processSteps.map((step) => (
              <div
                key={step.n}
                className="flex flex-col justify-between border-l-2 border-slate-950 pl-5"
              >
                <span className="font-mono text-xs font-bold text-blue-600">
                  STEP {step.n}
                </span>
                <h3 className="mt-4 text-xl font-bold tracking-[-0.02em] text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EXPERIENCE — Minimal Editorial List */}
      <section
        id="experience"
        className="w-full scroll-mt-24 border-b border-slate-200/80 bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Experience
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                Product, mobile &amp; web journey
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-500">
              Selected roles and ventures across independent products and client
              builds.
            </p>
          </div>

          <div className="border-t border-slate-200/80">
            {experience.map((job) => (
              <article
                key={job.company}
                className="grid gap-3 border-b border-slate-200/80 py-6 transition-colors hover:bg-slate-50/60 md:grid-cols-[1fr_1.2fr_1fr] md:items-center md:px-2"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-950">
                    {job.company}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {job.location}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {job.role}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-slate-400">
                    {job.date}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 md:justify-end">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-white px-3 py-0.5 text-[11px] font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FULL-WIDTH EDITORIAL CTA + CONTACT */}
      <section
        id="contact"
        className="w-full scroll-mt-24 bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Let&apos;s work together
              </p>
              <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,4.5rem)] font-black leading-[1] tracking-[-0.04em] text-slate-950">
                Let&apos;s make something useful.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-6 text-slate-500 sm:text-base">
                Tell me what you&apos;re trying to build or improve. We can talk
                through the idea, users, and next steps clearly.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex h-11 items-center gap-2 bg-blue-600 px-5 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  <Mail size={14} aria-hidden="true" />
                  <span>{EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-11 items-center gap-1.5 border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition hover:border-slate-900"
                >
                  {copied ? (
                    <>
                      <Check
                        size={14}
                        className="text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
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

      {/* 8. EDITORIAL MULTI-COLUMN FOOTER */}
      <footer className="w-full border-t border-slate-200/80 bg-white pt-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Link
                href="/"
                className="inline-flex items-center text-2xl font-black tracking-tight text-slate-950"
              >
                <span>HM</span>
                <span className="text-blue-600">.</span>
              </Link>
              <p className="mt-2.5 max-w-xs text-xs leading-5 text-slate-500">
                Practical mobile apps, web platforms, and business tools crafted
                with care by Hiren Masaliya.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 text-xs lg:col-span-7">
              <div>
                <p className="font-bold text-slate-900">Pages</p>
                <ul className="mt-3 space-y-2 text-slate-500">
                  <li>
                    <Link href="/" className="hover:text-slate-950">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-slate-950">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/projects" className="hover:text-slate-950">
                      Projects
                    </Link>
                  </li>
                  <li>
                    <Link href="/services" className="hover:text-slate-950">
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link href="/articles" className="hover:text-slate-950">
                      Articles
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-bold text-slate-900">Services</p>
                <ul className="mt-3 space-y-2 text-slate-500">
                  <li>
                    <Link
                      href="/services#mobile"
                      className="hover:text-slate-950"
                    >
                      Mobile Apps
                    </Link>
                  </li>
                  <li>
                    <Link href="/services#web" className="hover:text-slate-950">
                      Web &amp; APIs
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services#design"
                      className="hover:text-slate-950"
                    >
                      UI/UX Design
                    </Link>
                  </li>
                  <li>
                    <Link href="/services#erp" className="hover:text-slate-950">
                      Billing &amp; ERP
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-bold text-slate-900">Contact</p>
                <ul className="mt-3 space-y-2 text-slate-500">
                  <li>
                    <Link href="/contact" className="hover:text-slate-950">
                      Project Form
                    </Link>
                  </li>
                  <li>
                    <Link href="/founder" className="hover:text-slate-950">
                      Aptro
                    </Link>
                  </li>
                  <li className="inline-flex items-center gap-1 text-slate-500">
                    <MapPin
                      size={12}
                      className="text-blue-600"
                      aria-hidden="true"
                    />
                    <span>Jetpur, Gujarat</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
            <p className="inline-flex items-center gap-1.5">
              <Code2 size={13} aria-hidden="true" />
              <span>
                © {new Date().getFullYear()} Hiren Masaliya. Built with care.
              </span>
            </p>
            <p>Jetpur, Gujarat, India</p>
          </div>
        </div>
      </footer>
    </main>
  );
}