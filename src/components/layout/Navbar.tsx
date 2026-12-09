"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { BrandLogo } from "@/components/ui/BrandLogo";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/ui/BrandIcons";
import { ResumeAction } from "@/components/ui/ResumeAction";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

interface NavItem {
  index: string;
  id: string;
  label: string;
  subtitle: string;
  homeHref: string;
  routeHref: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    index: "01",
    id: "home",
    label: "Home",
    subtitle: "Overview & Hero",
    homeHref: "/#home",
    routeHref: "/",
  },
  {
    index: "02",
    id: "about",
    label: "About",
    subtitle: "Engineering & Lens",
    homeHref: "/#about",
    routeHref: "/about",
  },
  {
    index: "03",
    id: "projects",
    label: "Projects",
    subtitle: "Selected Case Studies",
    homeHref: "/#projects",
    routeHref: "/projects",
  },
  {
    index: "04",
    id: "skills",
    label: "Skills",
    subtitle: "Core & Expanding Stack",
    homeHref: "/#skills",
    routeHref: "/#skills",
  },
  {
    index: "05",
    id: "experience",
    label: "Experience",
    subtitle: "KodNest & B.Tech CSE",
    homeHref: "/#experience",
    routeHref: "/#experience",
  },
  {
    index: "06",
    id: "contact",
    label: "Contact",
    subtitle: "Let's Build Together",
    homeHref: "/#contact",
    routeHref: "/contact",
  },
];

const socialIcons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
} as const;

const AWWWARDS_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Navbar({ hasResume }: { hasResume: boolean }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollTo, stop, start } = useSmoothScroll();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [hoveredDrawerId, setHoveredDrawerId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 18);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (mobileOpen) {
      stop();
      document.body.style.overflow = "hidden";
    } else {
      start();
      document.body.style.overflow = "";
    }

    return () => {
      start();
      document.body.style.overflow = "";
    };
  }, [mobileOpen, stop, start]);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenForPath(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  function getActiveId(): string {
    if (isHome) return activeSection;
    if (pathname.startsWith("/projects")) return "projects";
    if (pathname.startsWith("/about")) return "about";
    if (pathname.startsWith("/contact")) return "contact";
    return "home";
  }

  function handleNavClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) {
    setOpenForPath(null);
    if (isHome && item.homeHref.startsWith("/#")) {
      e.preventDefault();
      setActiveSection(item.id);
      start();
      scrollTo(`#${item.id}`, -76);
    }
  }

  const currentActive = getActiveId();

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled || mobileOpen
            ? "border-b border-border-subtle bg-bg-primary/90 backdrop-blur-xl"
            : "border-b border-transparent bg-bg-primary/70 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <BrandLogo onClick={() => setOpenForPath(null)} />

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-border-subtle bg-bg-card/85 p-1 shadow-xs md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const href = isHome ? item.homeHref : item.routeHref;
              const isActive = currentActive === item.id;

              return (
                <Link
                  key={item.id}
                  href={href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={cn(
                    "font-display relative rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-300",
                    isActive
                      ? "text-text-primary"
                      : "text-text-secondary hover:text-text-primary"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full border border-border-strong bg-bg-elevated"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <ResumeAction hasResume={hasResume} variant="nav" />
            </div>
            <ThemeToggle />

            {/* Smooth, interactive two-bar morphing hamburger pill */}
            <button
              type="button"
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={cn(
                "group inline-flex h-9 items-center gap-2.5 rounded-full border px-3.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden cursor-pointer",
                mobileOpen
                  ? "border-accent bg-accent text-white shadow-[0_8px_24px_-6px_var(--accent)]"
                  : "border-border-strong bg-bg-card text-text-primary hover:border-accent"
              )}
            >
              <span className="font-display text-xs font-medium tracking-tight">
                {mobileOpen ? "Close" : "Menu"}
              </span>
              <span
                className="relative flex h-3.5 w-4 flex-col items-end justify-center"
                aria-hidden="true"
              >
                <span
                  className={cn(
                    "absolute h-[1.75px] rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    mobileOpen
                      ? "w-4 translate-y-0 rotate-45"
                      : "w-4 -translate-y-[3.5px] group-hover:w-3"
                  )}
                />
                <span
                  className={cn(
                    "absolute h-[1.75px] rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    mobileOpen
                      ? "w-4 translate-y-0 -rotate-45"
                      : "w-2.5 translate-y-[3.5px] group-hover:w-4"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Silky Awwwards-style full-height interactive drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: AWWWARDS_EASE }}
            className="fixed inset-x-0 top-[4.25rem] bottom-0 z-40 overflow-y-auto bg-bg-primary/98 backdrop-blur-2xl md:hidden"
          >
            <div
              className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-25"
              aria-hidden="true"
            />
            <div className="relative mx-auto flex min-h-full max-w-6xl flex-col justify-between px-5 py-8 sm:px-8">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.12, ease: AWWWARDS_EASE }}
                  className="mb-4 font-mono text-[11px] tracking-[0.18em] text-text-muted uppercase"
                >
                  Navigation
                </motion.p>

                <nav
                  aria-label="Mobile navigation"
                  className="divide-y divide-border-subtle"
                  onMouseLeave={() => setHoveredDrawerId(null)}
                >
                  {NAV_ITEMS.map((item, idx) => {
                    const href = isHome ? item.homeHref : item.routeHref;
                    const isActive = currentActive === item.id;
                    const isDimmed =
                      hoveredDrawerId !== null && hoveredDrawerId !== item.id;

                    return (
                      <div key={item.id} className="overflow-hidden">
                        <motion.div
                          initial={{ y: "100%", opacity: 0 }}
                          animate={{ y: "0%", opacity: 1 }}
                          exit={{ y: "60%", opacity: 0 }}
                          transition={{
                            duration: 0.58,
                            delay: 0.14 + idx * 0.06,
                            ease: AWWWARDS_EASE,
                          }}
                        >
                          <Link
                            href={href}
                            onMouseEnter={() => setHoveredDrawerId(item.id)}
                            onClick={(e) => handleNavClick(e, item)}
                            className={cn(
                              "group relative flex items-center justify-between rounded-xl px-2 py-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                              isActive
                                ? "text-text-primary"
                                : "text-text-secondary hover:text-text-primary",
                              isDimmed && "opacity-45"
                            )}
                          >
                            <div className="flex items-baseline gap-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2.5">
                              <span
                                className={cn(
                                  "font-mono text-xs transition-colors duration-300",
                                  isActive
                                    ? "text-accent-ink"
                                    : "text-text-muted group-hover:text-accent-ink"
                                )}
                              >
                                {item.index}
                              </span>
                              <div>
                                <span className="font-display block text-3xl font-semibold tracking-[-0.03em]">
                                  {item.label}
                                </span>
                                <span className="mt-0.5 block text-xs text-text-muted">
                                  {item.subtitle}
                                </span>
                              </div>
                            </div>

                            <span
                              className={cn(
                                "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                                isActive
                                  ? "border-accent bg-accent-soft text-accent-ink"
                                  : "border-border-subtle bg-bg-card text-text-muted group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                              )}
                            >
                              <ArrowUpRight
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            </span>
                          </Link>
                        </motion.div>
                      </div>
                    );
                  })}
                </nav>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.42, ease: AWWWARDS_EASE }}
                className="mt-8 space-y-4 border-t border-border-subtle pt-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-text-muted uppercase">
                      Based in
                    </p>
                    <p className="font-display text-sm font-medium text-text-primary">
                      {PROFILE.location}
                    </p>
                  </div>
                  <ResumeAction
                    hasResume={hasResume}
                    variant="primary"
                    label={hasResume ? "Download Resume" : "Resume"}
                    className="h-10 px-5 text-xs"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {PROFILE.socials.map((social) => {
                    const Icon =
                      socialIcons[social.platform as keyof typeof socialIcons];
                    return (
                      <a
                        key={social.platform}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-card px-3.5 py-2 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                      >
                        {Icon ? (
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : null}
                        <span>{social.label}</span>
                      </a>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
