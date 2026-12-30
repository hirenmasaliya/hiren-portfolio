"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Copy,
  FolderKanban,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
} from "lucide-react";
import { push, ref, serverTimestamp } from "firebase/database";
import { database } from "@/lib/firebase";

const easeCurve = [0.2, 0, 0, 1] as const;
const CONTACT_EMAIL = "hirenmasliya14@gmail.com";

const budgetRanges = {
  USD: [
    "Under $5,000",
    "$5,000 - $10,000",
    "$10,000 - $25,000",
    "$25,000+",
  ],
  INR: [
    "Under ₹50,000",
    "₹50,000 - ₹2,00,000",
    "₹2,00,000 - ₹5,00,000",
    "₹5,00,000+",
  ],
  EUR: [
    "Under €5,000",
    "€5,000 - €10,000",
    "€10,000 - €25,000",
    "€25,000+",
  ],
  GBP: [
    "Under £4,000",
    "£4,000 - £8,000",
    "£8,000 - £20,000",
    "£20,000+",
  ],
} as const;

type CurrencyKey = keyof typeof budgetRanges;

const SERVICE_QUERY_MAP: Record<string, string> = {
  mobile: "Mobile App",
  web: "Website",
  systems: "App + Website",
  delivery: "App + Website",
};

const QUICK_CARDS = [
  {
    num: "01",
    icon: FolderKanban,
    title: "Explore projects",
    desc: "Browse shipped Flutter apps, Next.js storefronts, and Figma UI systems.",
    cta: "View projects",
    href: "/projects",
  },
  {
    num: "02",
    icon: Code2,
    title: "Services & workflow",
    desc: "See how mobile apps, web platforms, and custom business tools are built.",
    cta: "See services",
    href: "/services",
  },
  {
    num: "03",
    icon: Briefcase,
    title: "Aptro platform",
    desc: "Learn about Aptro—billing, inventory, orders, and business management.",
    cta: "Explore Aptro",
    href: "/founder",
  },
] as const;

export default function ContactPage() {
  const reduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    company: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currency, setCurrency] = useState<CurrencyKey>("USD");

  const activeBudgets = budgetRanges[currency];

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const serviceParam = params.get("service")?.toLowerCase();
      if (serviceParam && SERVICE_QUERY_MAP[serviceParam]) {
        setFormData((prev) =>
          prev.projectType
            ? prev
            : { ...prev, projectType: SERVICE_QUERY_MAP[serviceParam] }
        );
      }
    } catch {
      // Ignore invalid query parameters
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const detectCurrency = async () => {
      try {
        const res = await fetch("https://ipapi.co/json/", {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = await res.json();
        const code = String(data?.currency || "").toUpperCase();
        if (
          code === "INR" ||
          code === "EUR" ||
          code === "GBP" ||
          code === "USD"
        ) {
          setCurrency(code);
        }
      } catch {
        // Keep USD default
      }
    };

    detectCurrency();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!copiedEmail) return;
    const t = setTimeout(() => setCopiedEmail(false), 2000);
    return () => clearTimeout(t);
  }, [copiedEmail]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsSubmitting(true);

    const fullName = `${formData.firstName} ${formData.lastName}`.trim();

    try {
      const inquiriesRef = ref(database, "inquiries");
      await push(inquiriesRef, {
        name: fullName,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        mobile: formData.mobile.trim() || "N/A",
        company: formData.company.trim() || "N/A",
        projectType: formData.projectType,
        budget: formData.budget || "Not specified",
        currency,
        message: formData.message.trim(),
        timestamp: serverTimestamp(),
      });

      setSubmitted(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        mobile: "",
        company: "",
        projectType: "",
        budget: "",
        message: "",
      });
    } catch {
      setErrorMsg(
        "Unable to send your message right now. Please try again or email directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-white pb-12 pt-20 font-sans text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900 md:pt-24">
      {/* 1. EDITORIAL HEADER + SPLIT FORM */}
      <section className="w-full border-b border-slate-200/80 bg-white pb-16 pt-8 sm:pb-20 sm:pt-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 border-b border-slate-200/80 pb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
              Contact · Direct Inquiry
            </p>
            <h1 className="mt-2 select-none text-[clamp(2.5rem,8vw,6.25rem)] font-black leading-[0.96] tracking-[-0.045em] text-slate-950">
              Let&apos;s build something.
            </h1>
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Direct Channels */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, ease: easeCurve }}
              className="lg:col-span-5 lg:pt-2"
            >
              <p className="max-w-md text-base leading-7 text-slate-600">
                Need a Flutter app, Next.js storefront, or custom billing &amp;
                ERP workflow? Share your scope and timeline—I respond directly.
              </p>

              <div className="mt-8 divide-y divide-slate-200/80 border-y border-slate-200/80 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail
                      size={16}
                      className="shrink-0 text-blue-600"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="truncate font-semibold text-slate-950 hover:text-blue-600"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-8 items-center gap-1.5 border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
                  >
                    {copiedEmail ? (
                      <>
                        <Check
                          size={12}
                          className="text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 py-4 text-slate-600">
                  <MessageSquare
                    size={16}
                    className="shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <span>Direct founder &amp; full-stack engineering response</span>
                </div>

                <div className="flex items-center gap-3 py-4 text-slate-600">
                  <Clock
                    size={16}
                    className="shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <span>Mon – Sat · Typical reply within 24 hours (IST)</span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-semibold">
                <a
                  href="https://github.com/hirenmasaliya"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 border border-slate-200 bg-white px-3.5 text-slate-800 transition hover:border-slate-950"
                >
                  <Github size={14} aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
                <a
                  href="https://linkedin.com/in/hiren-masaliya"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 border border-slate-200 bg-white px-3.5 text-slate-800 transition hover:border-slate-950"
                >
                  <Linkedin size={14} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            {/* Right Column: Form */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                delay: 0.06,
                ease: easeCurve,
              }}
              className="lg:col-span-7"
            >
              <div className="border border-slate-200/90 bg-white p-6 sm:p-9">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={
                        reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.25,
                        ease: easeCurve,
                      }}
                      className="py-12 text-center"
                    >
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                        <CheckCircle2 size={28} aria-hidden="true" />
                      </div>
                      <h2 className="mt-4 text-2xl font-bold text-slate-950">
                        Message sent
                      </h2>
                      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                        Thanks for reaching out. I&apos;ve received your details
                        and will get back to you soon.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-6 inline-flex h-10 items-center justify-center border border-slate-950 bg-white px-5 text-xs font-semibold text-slate-950 transition hover:bg-slate-950 hover:text-white"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                        <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-950">
                          Project brief
                        </h2>
                        <div className="flex items-center gap-1">
                          {(Object.keys(budgetRanges) as CurrencyKey[]).map(
                            (code) => (
                              <button
                                key={code}
                                type="button"
                                onClick={() => {
                                  setCurrency(code);
                                  setFormData((prev) => ({
                                    ...prev,
                                    budget: "",
                                  }));
                                }}
                                className={`h-7 px-2.5 font-mono text-[11px] font-semibold transition ${
                                  currency === code
                                    ? "bg-blue-600 text-white"
                                    : "border border-slate-200 bg-white text-slate-500 hover:border-slate-950 hover:text-slate-950"
                                }`}
                              >
                                {code}
                              </button>
                            )
                          )}
                        </div>
                      </div>

                      {errorMsg && (
                        <div
                          role="alert"
                          className="flex items-center gap-2 border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle
                            size={15}
                            className="shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errorMsg}</span>
                        </div>
                      )}

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="firstName"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            First name
                          </label>
                          <input
                            required
                            id="firstName"
                            name="firstName"
                            type="text"
                            autoComplete="given-name"
                            placeholder="First name"
                            value={formData.firstName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                firstName: e.target.value,
                              })
                            }
                            className="mt-1.5 w-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="lastName"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Last name
                          </label>
                          <input
                            required
                            id="lastName"
                            name="lastName"
                            type="text"
                            autoComplete="family-name"
                            placeholder="Last name"
                            value={formData.lastName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                lastName: e.target.value,
                              })
                            }
                            className="mt-1.5 w-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Email
                          </label>
                          <input
                            required
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            className="mt-1.5 w-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="mobile"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Phone number
                          </label>
                          <input
                            required
                            id="mobile"
                            name="mobile"
                            type="tel"
                            autoComplete="tel"
                            placeholder="+91 98XXX XXXXX"
                            value={formData.mobile}
                            onChange={(e) =>
                              setFormData({ ...formData, mobile: e.target.value })
                            }
                            className="mt-1.5 w-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="projectType"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Project type
                          </label>
                          <div className="relative mt-1.5">
                            <select
                              required
                              id="projectType"
                              name="projectType"
                              value={formData.projectType}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  projectType: e.target.value,
                                })
                              }
                              className="w-full cursor-pointer appearance-none border border-slate-200 bg-white px-3.5 py-2.5 pr-9 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                            >
                              <option value="" disabled>
                                Select service...
                              </option>
                              <option value="Mobile App">
                                Mobile App (Flutter)
                              </option>
                              <option value="Website">
                                Website / Storefront (Next.js)
                              </option>
                              <option value="App + Website">
                                App + Website / ERP
                              </option>
                              <option value="Question">
                                Consultation / Question
                              </option>
                            </select>
                            <ChevronDown
                              size={16}
                              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                              aria-hidden="true"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="budget"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Budget ({currency})
                          </label>
                          <div className="relative mt-1.5">
                            <select
                              required
                              id="budget"
                              name="budget"
                              value={formData.budget}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  budget: e.target.value,
                                })
                              }
                              className="w-full cursor-pointer appearance-none border border-slate-200 bg-white px-3.5 py-2.5 pr-9 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                            >
                              <option value="" disabled>
                                Select range...
                              </option>
                              {activeBudgets.map((tier) => (
                                <option key={tier} value={tier}>
                                  {tier}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              size={16}
                              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                              aria-hidden="true"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="message"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Project details
                          </label>
                          <span className="font-mono text-[11px] text-slate-400">
                            {formData.message.length} chars
                          </span>
                        </div>
                        <textarea
                          required
                          id="message"
                          name="message"
                          rows={4}
                          placeholder="Tell me about your product, goals, and timeline..."
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              message: e.target.value,
                            })
                          }
                          className="mt-1.5 w-full resize-none border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex h-11 w-full items-center justify-center gap-2 bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <span>
                          {isSubmitting ? "Sending message..." : "Send message"}
                        </span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>

                      <p className="text-center text-[11px] text-slate-400">
                        Your details are kept private and used only to respond to
                        your inquiry.
                      </p>
                    </form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. LOCATION SPLIT */}
      <section className="w-full border-b border-slate-200/80 bg-slate-50/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden border border-slate-200/90 bg-white p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-50"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />
                <div className="relative z-10 flex min-h-[220px] flex-col justify-between">
                  <div className="w-fit border border-slate-200 bg-white px-4 py-3 shadow-2xs">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-950">
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                      <span>Jetpur, Gujarat</span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-slate-500">
                      India · IST (UTC+5:30)
                    </p>
                    <p className="text-xs text-slate-500">Remote worldwide</p>
                  </div>

                  <div className="mt-8 flex items-center gap-2 text-xs font-medium text-slate-600">
                    <MapPin
                      size={15}
                      className="text-blue-600"
                      aria-hidden="true"
                    />
                    <span>
                      Working with local businesses &amp; global teams
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-l-2 border-slate-950 pl-6 lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Our location
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                Find us in Jetpur, Gujarat
              </h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
                Based in Jetpur, Gujarat, India—collaborating closely with
                regional merchants, textile and trade businesses, and remote
                clients worldwide.
              </p>

              <div className="mt-6 flex items-start gap-2.5 text-sm">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-blue-600"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-bold text-slate-950">
                    Hiren Masaliya Studio
                  </p>
                  <p className="text-slate-500">Jetpur, Gujarat, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HAIRLINE RESOURCE ROWS */}
      <section className="w-full border-b border-slate-200/80 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Resources
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                We&apos;re here to help
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-500">
              Explore more details across recent work, services, and products.
            </p>
          </div>

          <div className="grid border-l border-t border-slate-200/80 md:grid-cols-3">
            {QUICK_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex flex-col justify-between border-b border-r border-slate-200/80 p-7 transition-colors hover:bg-slate-50/60"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-blue-600">
                        {card.num}
                      </span>
                      <Icon
                        size={18}
                        className="text-slate-400"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-5 text-lg font-bold tracking-[-0.02em] text-slate-950">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {card.desc}
                    </p>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={card.href}
                      className="inline-flex h-10 items-center gap-1.5 bg-slate-950 px-4 text-xs font-semibold text-white transition hover:bg-blue-600"
                    >
                      <span>{card.cta}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. EDITORIAL CTA */}
      <section className="w-full bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Start a build
              </p>
              <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,4.5rem)] font-black leading-[1] tracking-[-0.04em] text-slate-950">
                Start your next app or web build today.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-6 text-slate-500 sm:text-base">
                Clean engineering, clear milestones, and practical software built
                around how your business works.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="group flex h-32 w-32 shrink-0 flex-col items-center justify-center rounded-full bg-blue-600 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-600/20 transition hover:scale-105 hover:bg-blue-700 sm:h-36 sm:w-36"
              >
                <span>View</span>
                <span>work</span>
                <ArrowUpRight
                  size={16}
                  className="mt-1 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/services"
                className="inline-flex h-11 items-center border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-900 transition hover:border-slate-950"
              >
                Explore services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MULTI-COLUMN FOOTER */}
      <footer className="w-full border-t border-slate-200/80 bg-white pt-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-1">
              <Link
                href="/"
                className="inline-flex items-center text-2xl font-black tracking-tight text-slate-950"
              >
                <span>HM</span>
                <span className="text-blue-600">.</span>
              </Link>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                Hiren Masaliya · Full-Stack &amp; Mobile Developer
              </p>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-950">Pages</p>
              <ul className="mt-3 space-y-2 text-xs text-slate-500">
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
              <p className="text-xs font-bold text-slate-950">Services</p>
              <ul className="mt-3 space-y-2 text-xs text-slate-500">
                <li>
                  <Link
                    href="/services#mobile"
                    className="hover:text-slate-950"
                  >
                    Flutter Mobile Apps
                  </Link>
                </li>
                <li>
                  <Link href="/services#web" className="hover:text-slate-950">
                    Next.js Web Apps
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services#design"
                    className="hover:text-slate-950"
                  >
                    UI/UX &amp; Figma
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
              <p className="text-xs font-bold text-slate-950">Products</p>
              <ul className="mt-3 space-y-2 text-xs text-slate-500">
                <li>
                  <Link href="/founder" className="hover:text-slate-950">
                    Aptro
                  </Link>
                </li>
                <li>
                  <a
                    href="https://clothivaelite.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-slate-950"
                  >
                    Clothiva Elite
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-950">Connect</p>
              <ul className="mt-3 space-y-2 text-xs text-slate-500">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="hover:text-slate-950"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/hirenmasaliya"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-slate-950"
                  >
                    <Github size={13} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/in/hiren-masaliya"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-slate-950"
                  >
                    <Linkedin size={13} aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} Hiren Masaliya. All rights reserved.</p>
            <p>Jetpur, Gujarat, India</p>
          </div>
        </div>
      </footer>
    </main>
  );
}