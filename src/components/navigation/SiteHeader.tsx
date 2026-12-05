"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { SoundToggle } from "@/components/controls/SoundToggle";
import { SettingsButton } from "@/components/controls/SettingsButton";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/format";

const NAV_ITEMS = [
  { href: "/explorer", label: "Explore" },
  { href: "/encyclopedia", label: "Field Guide" },
  { href: "/science", label: "Ocean Science" },
  { href: "/quizzes", label: "Challenges" },
  { href: "/journal", label: "Journal" },
];

const MOBILE_ITEMS = [
  ...NAV_ITEMS,
  { href: "/about", label: "The Mission" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(href));
}

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { xp, summary } = useProgress();
  const overlayEnabled = overlay || pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          scrolled || !overlayEnabled || menuOpen
            ? "border-b border-abyssborder/70 bg-ink/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[72px] w-[min(100%-2rem,1380px)] items-center justify-between gap-8">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3"
            aria-label="ABYSS home"
          >
            <span className="relative flex h-7 w-7 items-center justify-center">
              <span className="absolute inset-0 rounded-full border border-aqua/30 transition-transform duration-500 group-hover:scale-110" />
              <span className="absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-aqua/60" />
              <span className="h-1 w-1 rounded-full bg-aqua shadow-[0_0_10px_rgba(127,231,220,0.8)]" />
            </span>
            <span className="flex flex-col">
              <span className="font-display text-[22px] font-medium leading-none tracking-[0.25em] text-foam">
                ABYSS
              </span>
              <span className="mt-1 hidden font-mono text-[9.5px] uppercase tracking-[0.2em] text-mist/45 sm:block">
                A field guide to the ocean
              </span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                data-active={isActive(pathname, item.href)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="mr-2 hidden items-center gap-3 border-r border-white/[0.08] pr-5 xl:flex">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-mist/40">
                Field progress
              </span>
              <span className="data-value text-[10px] text-aqua/80">
                {summary.overallPercent}%
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-mist/35">
                {xp} XP
              </span>
            </div>
            <SoundToggle />
            <SettingsButton className="hidden sm:inline-flex" />
            <Link
              href="/explorer"
              className="btn-primary ml-1 hidden !px-4 !py-2.5 md:inline-flex"
            >
              Dive
              <ArrowDown size={12} />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              className="icon-button lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink/95 pb-10 pt-24 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto w-[min(100%-2rem,1380px)]">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                <div>
                  <p className="eyebrow">Expedition menu</p>
                  <p className="mt-2 font-display text-3xl font-light text-foam">
                    Choose a horizon.
                  </p>
                </div>
                <div className="flex gap-2">
                  <SoundToggle />
                  <SettingsButton />
                </div>
              </div>
              <nav className="mt-4" aria-label="Mobile navigation">
                {MOBILE_ITEMS.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + index * 0.045 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between border-b border-white/[0.07] py-5"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] tracking-[0.15em] text-mist/30">
                          0{index + 1}
                        </span>
                        <span className="font-display text-3xl font-light text-foam/90 transition-colors group-hover:text-aqua">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={17}
                        className="text-mist/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-aqua"
                      />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="glass-soft rounded-2xl p-4">
                  <p className="micro-label">Field progress</p>
                  <p className="mt-3 font-display text-4xl font-light text-foam">
                    {summary.overallPercent}%
                  </p>
                </div>
                <div className="glass-soft rounded-2xl p-4">
                  <p className="micro-label">Species recorded</p>
                  <p className="mt-3 font-display text-4xl font-light text-foam">
                    {summary.discoveredCount}
                    <span className="ml-1 font-sans text-xs text-mist/40">
                      / {summary.totalSpecies}
                    </span>
                  </p>
                </div>
              </div>
              <Link
                href="/explorer"
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-6 w-full"
              >
                Continue diving
                <ArrowDown size={13} />
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
