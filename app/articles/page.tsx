"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowRightLeft,
  Bell,
  BriefcaseBusiness,
  Calendar,
  Clock3,
  Leaf,
  Search,
  ShieldCheck,
  Smartphone,
  UserRoundCheck,
  Upload,
  X,
} from "lucide-react";

const categories = [
  "All",
  "Case Studies",
  "Guides",
  "Business Advice",
  "App Ideas",
] as const;

type Category = (typeof categories)[number];

interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<Category, "All">;
  tags: string[];
  author: string;
  date: string;
  readTime: string;
  icon: typeof ShieldCheck;
  featured?: boolean;
  bannerGradient: string;
}

const ARTICLES: ArticleItem[] = [
  {
    id: "voting-app",
    slug: "/articles/voting-app",
    title: "How I Designed and Built a Secure Digital Voting App",
    excerpt:
      "Explore the design decisions behind voter verification, vote privacy, duplicate-vote prevention, election timing, and a trustworthy voting experience.",
    category: "Case Studies",
    tags: ["Architecture", "Security", "Case Study"],
    author: "Hiren Masaliya",
    date: "Oct 2, 2026",
    readTime: "10 min read",
    icon: ShieldCheck,
    featured: true,
    bannerGradient: "from-slate-900 via-blue-950 to-indigo-950",
  },
  {
    id: "aptro-app-case-study",
    slug: "/articles/aptro-app-case-study",
    title: "Introducing Aptro: A Modern B2B Trading & Bidding App",
    excerpt:
      "A look at the product thinking and architecture behind Aptro, designed to simplify business operations and make B2B workflows easier to manage.",
    category: "Case Studies",
    tags: ["Aptro", "Flutter", "B2B"],
    author: "Hiren Masaliya",
    date: "Oct 28, 2026",
    readTime: "6 min read",
    icon: ArrowRightLeft,
    bannerGradient: "from-blue-900 via-slate-900 to-slate-800",
  },
  {
    id: "fcm-notification-guide",
    slug: "/articles/fcm-notification-guide",
    title: "Step-by-Step Guide to FCM Push Notifications",
    excerpt:
      "Integrate Firebase Cloud Messaging, manage device tokens, and handle foreground and background notification flows in your app.",
    category: "Guides",
    tags: ["Firebase", "FCM", "Mobile"],
    author: "Hiren Masaliya",
    date: "Oct 27, 2026",
    readTime: "7 min read",
    icon: Bell,
    bannerGradient: "from-indigo-900 via-slate-900 to-blue-950",
  },
  {
    id: "create-google-play-developer-account",
    slug: "/articles/create-google-play-developer-account",
    title: "How to Create a Google Play Developer Account",
    excerpt:
      "Understand the account setup process, registration fee, identity verification, and the essentials to prepare before publishing.",
    category: "Guides",
    tags: ["Play Console", "Android", "Setup"],
    author: "Hiren Masaliya",
    date: "Oct 26, 2026",
    readTime: "5 min read",
    icon: UserRoundCheck,
    bannerGradient: "from-emerald-950 via-slate-900 to-blue-950",
  },
  {
    id: "create-apple-developer-account",
    slug: "/articles/create-apple-developer-account",
    title: "How to Enroll in the Apple Developer Program",
    excerpt:
      "Learn about enrollment, organization requirements, D-U-N-S numbers, and the annual membership needed to distribute Apple apps.",
    category: "Guides",
    tags: ["Apple", "iOS", "Enrollment"],
    author: "Hiren Masaliya",
    date: "Oct 25, 2026",
    readTime: "6 min read",
    icon: BriefcaseBusiness,
    bannerGradient: "from-slate-900 via-zinc-800 to-blue-950",
  },
  {
    id: "apple-app-store-upload",
    slug: "/articles/apple-app-store-upload",
    title: "Apple App Store Submission Requirements",
    excerpt:
      "Prepare App Store Connect, certificates, provisioning profiles, and your app listing while avoiding common review issues.",
    category: "Guides",
    tags: ["App Store", "Xcode", "Release"],
    author: "Hiren Masaliya",
    date: "Oct 24, 2026",
    readTime: "8 min read",
    icon: Upload,
    bannerGradient: "from-violet-950 via-slate-900 to-slate-800",
  },
  {
    id: "google-play-store-upload",
    slug: "/articles/google-play-store-upload",
    title: "Google Play Store Submission Requirements",
    excerpt:
      "A practical guide to app signing, keystores, Play Console setup, store listings, and preparing an Android app for release.",
    category: "Guides",
    tags: ["Android", "Keystore", "Publishing"],
    author: "Hiren Masaliya",
    date: "Oct 22, 2026",
    readTime: "7 min read",
    icon: Smartphone,
    bannerGradient: "from-blue-950 via-slate-900 to-cyan-950",
  },
  {
    id: "eco-temple-waste-app",
    slug: "/articles/eco-temple-waste-app",
    title: "App Idea: Upcycling Temple & Household Offerings",
    excerpt:
      "A concept connecting temples and homes with collection systems that can turn floral and organic offerings into useful sustainable products.",
    category: "App Ideas",
    tags: ["Sustainability", "Concept", "Product"],
    author: "Hiren Masaliya",
    date: "Oct 5, 2026",
    readTime: "4 min read",
    icon: Leaf,
    bannerGradient: "from-teal-950 via-slate-900 to-emerald-950",
  },
];

export default function ArticlesPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const reduceMotion = useReducedMotion();

  const featuredArticle = ARTICLES.find((item) => item.featured) ?? ARTICLES[0];
  const FeaturedIcon = featuredArticle.icon;

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return ARTICLES.filter((article) => {
      const matchesCategory =
        activeCategory === "All" || article.category === activeCategory;

      const matchesSearch =
        !query ||
        `${article.title} ${article.excerpt} ${article.category} ${article.tags.join(" ")}`
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const showHeroFeatured =
    activeCategory === "All" && !searchQuery.trim() && Boolean(featuredArticle);

  const gridArticles = filteredArticles.filter(
    (article) => !showHeroFeatured || article.id !== featuredArticle.id
  );

  return (
    <main className="min-h-screen overflow-x-clip bg-white pb-20 pt-24 font-sans text-slate-900 antialiased md:pt-28">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        {/* 1. Editorial Header ("Read Our Blog / Browse Our Resources" style from image_ab3fe6.jpg) */}
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.35 }}
          className="pt-4 sm:pt-6"
        >
          <p className="text-xs font-semibold text-blue-600">
            Read Developer Notes
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-[-0.03em] text-slate-950 sm:text-5xl sm:leading-[1.12]">
            Browse Our Resources
          </h1>
          <p className="mt-2.5 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
            Practical guides, project case studies, and product ideas across
            Flutter, Next.js, Firebase, and UI engineering.
          </p>
        </motion.header>

        {/* 2. Large Featured Article Banner Card (matches image_ab3fe6.jpg hero card) */}
        {showHeroFeatured && (
          <motion.section
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, delay: 0.05 }}
            aria-label="Featured article"
            className="mt-8"
          >
            <Link
              href={featuredArticle.slug}
              className={`group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br ${featuredArticle.bannerGradient} p-6 text-white shadow-md transition-all duration-300 hover:shadow-xl sm:min-h-[410px] sm:p-9`}
            >
              {/* Subtle Geometric Backdrop Pattern */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(#93c5fd 1.25px, transparent 1.25px)",
                  backgroundSize: "18px 18px",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 flex h-52 w-52 items-center justify-center rounded-full bg-blue-500/15 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-6 top-6 hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-blue-200 backdrop-blur-xs sm:flex"
              >
                <FeaturedIcon size={26} aria-hidden="true" />
              </div>

              {/* Gradient Scrim for Crisp Text Contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-950/20"
              />

              {/* Bottom Overlay Content + Right Tag Pills (matches reference image) */}
              <div className="relative z-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <h2 className="text-2xl font-bold leading-snug tracking-[-0.025em] text-white sm:text-3xl lg:text-[34px]">
                    {featuredArticle.title}
                  </h2>
                  <p className="mt-2.5 line-clamp-2 text-xs leading-5 text-slate-200 sm:text-sm sm:leading-6">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                    <span className="font-medium text-white">
                      {featuredArticle.author}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} aria-hidden="true" />
                      <span>{featuredArticle.date}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 size={13} aria-hidden="true" />
                      <span>{featuredArticle.readTime}</span>
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                  {featuredArticle.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-md bg-white/15 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.section>
        )}

        {/* 3. Underlined Category Tabs + Right Search Bar (matches image_ab3fe6.jpg filter bar) */}
        <section
          aria-label="Filter and search articles"
          className="mt-10 border-b border-slate-200/80 pb-3"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            {/* Underlined Tabs */}
            <div
              role="tablist"
              aria-label="Article categories"
              className="flex gap-5 overflow-x-auto pb-1 scrollbar-hide"
            >
              {categories.map((category) => {
                const isSelected = activeCategory === category;
                const count =
                  category === "All"
                    ? ARTICLES.length
                    : ARTICLES.filter((a) => a.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`relative inline-flex shrink-0 items-center gap-1.5 pb-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                      isSelected
                        ? "text-slate-950"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <span>{category}</span>
                    <span className="text-[11px] font-normal text-slate-400">
                      {count}
                    </span>
                    {isSelected && (
                      <motion.span
                        layoutId="articles-tab-underline"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-slate-950"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Compact Search Input on Right */}
            <div className="relative w-full md:w-64">
              <Search
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blog..."
                aria-label="Search articles"
                className="h-9 w-full rounded-md border border-slate-200 bg-white pl-9 pr-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700"
                >
                  <X size={13} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Active Filter Status */}
        <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
          <p aria-live="polite">
            Showing <strong className="text-slate-800">{filteredArticles.length}</strong>{" "}
            {filteredArticles.length === 1 ? "article" : "articles"}
            {searchQuery.trim() ? ` for “${searchQuery.trim()}”` : ""}
          </p>
          {(searchQuery || activeCategory !== "All") && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="font-semibold text-blue-600 hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* 4. 3-Column Clean Editorial Post Grid (matches image_ab3fe6.jpg lower grid) */}
        <section aria-label="Articles list" className="mt-6">
          {gridArticles.length > 0 ? (
            <motion.div
              layout={!reduceMotion}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {gridArticles.map((article) => {
                  const Icon = article.icon;

                  return (
                    <motion.article
                      layout={!reduceMotion}
                      key={article.id}
                      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={{ duration: reduceMotion ? 0 : 0.25 }}
                      className="h-full"
                    >
                      <Link
                        href={article.slug}
                        className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                      >
                        {/* Top Visual Header Block */}
                        <div
                          className={`relative flex aspect-[16/10] w-full items-center justify-between overflow-hidden bg-gradient-to-br ${article.bannerGradient} p-5 text-white`}
                        >
                          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-blue-200 backdrop-blur-xs transition-transform duration-300 group-hover:scale-105">
                            <Icon size={19} aria-hidden="true" />
                          </span>
                          <span className="font-mono text-[11px] text-slate-300">
                            {article.readTime}
                          </span>
                        </div>

                        {/* Card Body */}
                        <div className="flex flex-1 flex-col p-5">
                          <span className="text-[11px] font-semibold text-blue-600">
                            {article.category}
                          </span>

                          <h2 className="mt-1.5 text-base font-bold leading-snug text-slate-950 transition-colors group-hover:text-blue-600">
                            {article.title}
                          </h2>

                          <p className="mt-2 line-clamp-2 flex-1 text-xs leading-5 text-slate-500">
                            {article.excerpt}
                          </p>

                          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
                            <span>{article.date}</span>
                            <span className="inline-flex items-center gap-1 font-semibold text-slate-700 group-hover:text-blue-600">
                              <span>Read</span>
                              <ArrowRight
                                size={12}
                                className="transition-transform group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 px-6 py-14 text-center">
              <p className="text-sm font-semibold text-slate-900">
                No matching articles
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try clearing your search term or switching categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="mt-4 inline-flex h-9 items-center justify-center rounded-md bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700"
              >
                Show all articles
              </button>
            </div>
          )}
        </section>

        {/* 5. Bottom CTA Strip */}
        <section className="mt-16 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-6 py-8 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold text-blue-600">
                Building something?
              </p>
              <h2 className="mt-1 text-lg font-bold text-slate-950 sm:text-xl">
                Want help implementing an app, API, or web platform?
              </h2>
            </div>

            <Link
              href="/contact"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-md bg-blue-600 px-5 text-xs font-semibold text-white transition hover:bg-blue-700"
            >
              <span>Start a conversation</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}