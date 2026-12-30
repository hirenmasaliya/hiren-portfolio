"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Figma,
  Layers,
  Lightbulb,
  Menu,
  MessageCircle,
  Smartphone,
  X,
} from "lucide-react";

const materialEase = [0.2, 0, 0, 1] as const;

const serviceItems = [
  {
    index: "01",
    title: "Mobile App Development",
    description: "Cross-platform iOS & Android apps with Flutter & Dart",
    href: "/services#mobile",
    icon: Smartphone,
  },
  {
    index: "02",
    title: "Full-Stack Web Apps",
    description: "Next.js, React, TypeScript, PHP & scalable APIs",
    href: "/services#web",
    icon: Code2,
  },
  {
    index: "03",
    title: "UI/UX & Product Design",
    description: "Material 3 design systems, prototypes & Figma assets",
    href: "/services#design",
    icon: Figma,
  },
  {
    index: "04",
    title: "Custom Billing & ERP",
    description: "GST invoicing, inventory & workflow automation",
    href: "/services#erp",
    icon: Layers,
  },
] as const;

const navLinks = [
  { name: "Home", href: "/", hasDropdown: false },
  { name: "About", href: "/about", hasDropdown: false },
  { name: "Projects", href: "/projects", hasDropdown: false },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Articles", href: "/articles", hasDropdown: false },
] as const;

function isLinkActive(pathname: string, href: string) {
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  if (href === "/") return cleanPath === "/";
  return cleanPath === href || cleanPath.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [trackedPath, setTrackedPath] = useState(pathname);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus on route change without a secondary render effect
  if (pathname !== trackedPath) {
    setTrackedPath(pathname);
    if (isOpen) setIsOpen(false);
    if (servicesOpen) setServicesOpen(false);
    if (mobileServicesOpen) setMobileServicesOpen(false);
  }

  const clearHoverTimer = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const closeAllMenus = useCallback(() => {
    clearHoverTimer();
    setIsOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [clearHoverTimer]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => clearHoverTimer();
  }, [clearHoverTimer]);

  // Scroll-aware hairline & compact height
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Global keyboard shortcuts (Escape + Cmd/Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeAllMenus();
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        const target = event.target as HTMLElement | null;
        const isTyping =
          target?.tagName === "INPUT" ||
          target?.tagName === "TEXTAREA" ||
          target?.isContentEditable;
        if (isTyping) return;
        event.preventDefault();
        closeAllMenus();
        router.push("/contact");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeAllMenus, router]);

  // Lock body scroll & focus close button when mobile drawer opens
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Close desktop services popover on outside click
  useEffect(() => {
    if (!servicesOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [servicesOpen]);

  const handleMouseEnterServices = () => {
    clearHoverTimer();
    setServicesOpen(true);
  };

  const handleMouseLeaveServices = () => {
    clearHoverTimer();
    closeTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 150);
  };

  const motionTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.22, ease: materialEase };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40">
        <nav
          aria-label="Main navigation"
          className={`transition-all duration-200 ${
            scrolled
              ? "border-b border-slate-200/90 bg-white/95 backdrop-blur-xl"
              : "border-b border-slate-200/70 bg-white/90 backdrop-blur-md"
          }`}
        >
          <div
            className={`mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 transition-[height] duration-200 sm:px-6 lg:px-10 ${
              scrolled ? "h-[60px] lg:h-[64px]" : "h-[66px] lg:h-[72px]"
            }`}
          >
            {/* Brand Wordmark */}
            <Link
              href="/"
              onClick={closeAllMenus}
              aria-label="Hiren Masaliya — home"
              className="group inline-flex shrink-0 items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4 focus-visible:ring-offset-white"
            >
              <span className="text-[24px] font-black tracking-[-0.06em] text-slate-950 transition-opacity group-hover:opacity-75">
                HM<span className="text-blue-600">.</span>
              </span>
            </Link>

            {/* Desktop Navigation — Editorial Underline Links */}
            <div className="hidden h-full items-center gap-6 lg:flex">
              {navLinks.map((link) => {
                const active = isLinkActive(pathname, link.href);

                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.href}
                      ref={dropdownRef}
                      className="relative flex h-full items-center"
                      onMouseEnter={handleMouseEnterServices}
                      onMouseLeave={handleMouseLeaveServices}
                    >
                      <div className="relative flex h-full items-center">
                        <Link
                          href={link.href}
                          onClick={closeAllMenus}
                          aria-current={active ? "page" : undefined}
                          className={`inline-flex h-full items-center text-[13px] font-semibold tracking-[-0.01em] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                            active
                              ? "text-slate-950"
                              : "text-slate-500 hover:text-slate-950"
                          }`}
                        >
                          {link.name}
                        </Link>

                        <button
                          type="button"
                          onClick={() => setServicesOpen((prev) => !prev)}
                          aria-haspopup="menu"
                          aria-expanded={servicesOpen}
                          aria-label="Toggle services menu"
                          className="ml-1 inline-flex h-7 w-5 items-center justify-center text-slate-400 outline-none transition-colors hover:text-slate-950 focus-visible:ring-2 focus-visible:ring-blue-600"
                        >
                          <ChevronDown
                            size={14}
                            aria-hidden="true"
                            className={`transition-transform duration-200 ${
                              servicesOpen ? "rotate-180 text-blue-600" : ""
                            }`}
                          />
                        </button>

                        {active && (
                          <motion.span
                            layoutId="navbar-active-underline"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 36,
                            }}
                            className="absolute inset-x-0 bottom-0 h-[2px] bg-blue-600"
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            role="menu"
                            aria-label="Services"
                            initial={
                              reduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: 6 }
                            }
                            animate={
                              reduceMotion
                                ? { opacity: 1 }
                                : { opacity: 1, y: 0 }
                            }
                            exit={
                              reduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: 4 }
                            }
                            transition={{ duration: 0.16, ease: materialEase }}
                            className="absolute left-1/2 top-full w-[380px] -translate-x-1/2 border border-slate-200/90 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
                          >
                            <div className="divide-y divide-slate-100">
                              {serviceItems.map((service) => {
                                const Icon = service.icon;
                                return (
                                  <Link
                                    key={service.href}
                                    role="menuitem"
                                    href={service.href}
                                    onClick={closeAllMenus}
                                    className="group flex items-start gap-3.5 px-4 py-3.5 transition-colors hover:bg-slate-50/80 focus-visible:bg-slate-50/80 focus-visible:outline-none"
                                  >
                                    <span className="mt-0.5 font-mono text-[11px] font-semibold text-blue-600">
                                      {service.index}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                      <p className="text-[13px] font-bold tracking-[-0.01em] text-slate-950 group-hover:text-blue-600">
                                        {service.title}
                                      </p>
                                      <p className="mt-0.5 text-[12px] leading-4 text-slate-500">
                                        {service.description}
                                      </p>
                                    </div>
                                    <Icon
                                      size={15}
                                      className="mt-1 shrink-0 text-slate-300 transition-colors group-hover:text-blue-600"
                                      aria-hidden="true"
                                    />
                                  </Link>
                                );
                              })}
                            </div>
                            <Link
                              role="menuitem"
                              href="/services"
                              onClick={closeAllMenus}
                              className="flex items-center justify-between border-t border-slate-200/80 bg-slate-50/70 px-4 py-3 text-[12px] font-bold text-slate-950 transition-colors hover:bg-blue-600 hover:text-white focus-visible:outline-none"
                            >
                              <span>Explore all services &amp; workflow</span>
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </Link>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeAllMenus}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-flex h-full items-center text-[13px] font-semibold tracking-[-0.01em] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                      active
                        ? "text-slate-950"
                        : "text-slate-500 hover:text-slate-950"
                    }`}
                  >
                    {link.name}
                    {active && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 36,
                        }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-blue-600"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Desktop Actions */}
            <div className="hidden shrink-0 items-center gap-3 lg:flex">
              <Link
                href="/founder"
                onClick={closeAllMenus}
                aria-current={
                  isLinkActive(pathname, "/founder") ? "page" : undefined
                }
                className="inline-flex h-9 items-center gap-1.5 border border-slate-200 bg-white px-3.5 text-[12px] font-semibold text-slate-800 transition-colors hover:border-slate-950 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                <Lightbulb
                  size={14}
                  className="text-amber-600"
                  aria-hidden="true"
                />
                <span>Aptro</span>
                <ArrowUpRight
                  size={13}
                  className="text-slate-400"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/contact"
                onClick={closeAllMenus}
                aria-current={
                  isLinkActive(pathname, "/contact") ? "page" : undefined
                }
                className="inline-flex h-9 items-center justify-center rounded-full bg-blue-600 px-5 text-[12px] font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-blue-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                Let&apos;s talk
              </Link>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href="/contact"
                onClick={closeAllMenus}
                aria-label="Contact Hiren"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                <MessageCircle size={17} aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
                className="inline-flex h-10 w-10 items-center justify-center border border-slate-200 bg-white text-slate-900 transition-colors hover:border-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                <Menu size={19} aria-hidden="true" />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              onClick={closeAllMenus}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={motionTransition}
              className="fixed inset-0 z-50 cursor-default bg-slate-950/35 backdrop-blur-xs lg:hidden"
            />

            <motion.aside
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={reduceMotion ? { opacity: 0 } : { x: "-100%" }}
              animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { x: "-100%" }}
              transition={motionTransition}
              className="fixed inset-y-0 left-0 z-[60] flex w-[min(88vw,380px)] flex-col overflow-hidden border-r border-slate-200 bg-white shadow-2xl lg:hidden"
            >
              <div className="flex h-[66px] shrink-0 items-center justify-between border-b border-slate-200/80 px-5">
                <Link
                  href="/"
                  onClick={closeAllMenus}
                  className="inline-flex items-center text-[24px] font-black tracking-[-0.06em] text-slate-950"
                >
                  HM<span className="text-blue-600">.</span>
                </Link>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeAllMenus}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center border border-slate-200 text-slate-700 transition-colors hover:border-slate-950 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <X size={19} aria-hidden="true" />
                </button>
              </div>

              <div className="border-b border-slate-100 px-5 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                  Navigation
                </p>
                <p className="mt-1 text-[13px] leading-5 text-slate-500">
                  Full-stack apps, UI/UX design &amp; products by Hiren Masaliya.
                </p>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-2">
                <div className="divide-y divide-slate-100">
                  {navLinks.map((link, index) => {
                    const active = isLinkActive(pathname, link.href);

                    if (link.hasDropdown) {
                      return (
                        <motion.div
                          key={link.href}
                          initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            ...motionTransition,
                            delay: reduceMotion ? 0 : index * 0.03,
                          }}
                          className="py-1"
                        >
                          <div className="flex min-h-[48px] items-center justify-between">
                            <Link
                              href={link.href}
                              onClick={closeAllMenus}
                              aria-current={active ? "page" : undefined}
                              className={`flex-1 py-2.5 text-[15px] font-bold tracking-[-0.015em] transition-colors ${
                                active
                                  ? "text-blue-600"
                                  : "text-slate-900 hover:text-blue-600"
                              }`}
                            >
                              {link.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() =>
                                setMobileServicesOpen((prev) => !prev)
                              }
                              aria-label="Toggle services submenu"
                              aria-expanded={mobileServicesOpen}
                              className="inline-flex h-9 w-9 items-center justify-center text-slate-500 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                            >
                              <ChevronDown
                                size={17}
                                aria-hidden="true"
                                className={`transition-transform duration-200 ${
                                  mobileServicesOpen
                                    ? "rotate-180 text-blue-600"
                                    : ""
                                }`}
                              />
                            </button>
                          </div>

                          <AnimatePresence initial={false}>
                            {mobileServicesOpen && (
                              <motion.div
                                initial={
                                  reduceMotion
                                    ? { opacity: 0 }
                                    : { height: 0, opacity: 0 }
                                }
                                animate={
                                  reduceMotion
                                    ? { opacity: 1 }
                                    : { height: "auto", opacity: 1 }
                                }
                                exit={
                                  reduceMotion
                                    ? { opacity: 0 }
                                    : { height: 0, opacity: 0 }
                                }
                                transition={{ duration: 0.2, ease: materialEase }}
                                className="overflow-hidden pb-3 pl-2"
                              >
                                <div className="space-y-1 border-l-2 border-slate-950 pl-3.5">
                                  {serviceItems.map((service) => (
                                    <Link
                                      key={service.href}
                                      href={service.href}
                                      onClick={closeAllMenus}
                                      className="flex items-center gap-2.5 py-1.5 text-[13px] font-medium text-slate-600 transition-colors hover:text-blue-600"
                                    >
                                      <span className="font-mono text-[10px] font-semibold text-blue-600">
                                        {service.index}
                                      </span>
                                      <span>{service.title}</span>
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    }

                    return (
                      <motion.div
                        key={link.href}
                        initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          ...motionTransition,
                          delay: reduceMotion ? 0 : index * 0.03,
                        }}
                      >
                        <Link
                          href={link.href}
                          onClick={closeAllMenus}
                          aria-current={active ? "page" : undefined}
                          className={`flex min-h-[52px] items-center justify-between text-[15px] font-bold tracking-[-0.015em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                            active
                              ? "text-blue-600"
                              : "text-slate-900 hover:text-blue-600"
                          }`}
                        >
                          <span>{link.name}</span>
                          {active ? (
                            <Check size={16} aria-hidden="true" />
                          ) : (
                            <ArrowUpRight
                              size={15}
                              className="text-slate-300"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                <Link
                  href="/founder"
                  onClick={closeAllMenus}
                  aria-current={
                    isLinkActive(pathname, "/founder") ? "page" : undefined
                  }
                  className="mt-5 flex min-h-[54px] items-center gap-3 border border-slate-200 bg-slate-50/70 px-3.5 text-[14px] font-medium text-slate-900 transition-colors hover:border-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <Lightbulb
                    size={17}
                    className="shrink-0 text-amber-600"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <p className="font-bold leading-tight">Aptro</p>
                    <p className="text-[11px] text-slate-500">
                      GST Billing &amp; Business App
                    </p>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="text-slate-400"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="shrink-0 border-t border-slate-200/80 bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <Link
                  href="/contact"
                  onClick={closeAllMenus}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-5 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-blue-700 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>Start a project</span>
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}