import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const EXPLORE_LINKS = [
  { href: "/explorer", label: "Ocean Explorer" },
  { href: "/encyclopedia", label: "Marine Life A–Z" },
  { href: "/science", label: "Ocean Science" },
  { href: "/quizzes", label: "Knowledge Challenges" },
  { href: "/journal", label: "Discovery Journal" },
];

const SOURCES = [
  { href: "https://oceanexplorer.noaa.gov/", label: "NOAA Ocean Exploration" },
  { href: "https://oceanservice.noaa.gov/", label: "NOAA Ocean Service" },
  { href: "https://ocean.si.edu/", label: "Smithsonian Ocean" },
  { href: "https://www.mbari.org/", label: "MBARI" },
  { href: "https://www.marinespecies.org/", label: "WoRMS" },
];

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#02080d]">
      <div className="mx-auto w-[min(100%-2rem,1380px)] py-14">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.65fr_0.7fr_0.8fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label="ABYSS home">
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-aqua/30">
                <span className="h-1 w-1 rounded-full bg-aqua shadow-[0_0_10px_rgba(127,231,220,0.8)]" />
              </span>
              <span className="font-display text-2xl font-medium tracking-[0.24em] text-foam">
                ABYSS
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist/55">
              An interactive field guide to the ocean&apos;s depth zones — built
              for curiosity, grounded in published marine science.
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-aqua/70 transition-colors hover:text-aqua"
            >
              Read the mission
              <ArrowUpRight size={12} />
            </Link>
          </div>

          <div>
            <p className="micro-label">Explore</p>
            <ul className="mt-4 space-y-3">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-mist/55 transition-colors hover:text-foam"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="micro-label">Primary sources</p>
            <ul className="mt-4 space-y-3">
              {SOURCES.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-xs text-mist/55 transition-colors hover:text-foam"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="micro-label">Scientific integrity</p>
            <p className="mt-4 text-xs leading-relaxed text-mist/50">
              Depth, pressure and temperature readings are clearly labelled
              models or simulated context, never live measurements. Species
              data is sourced from museums, taxonomic registers and ocean
              science institutions.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[0.08] px-3 py-1.5">
              <span className="h-1 w-1 rounded-full bg-aqua/70" />
              <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-mist/45">
                Educational experience
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-mist/30">
            © 2026 ABYSS · Into the Unknown
          </p>
          <p className="max-w-xl font-mono text-[8px] leading-relaxed tracking-[0.08em] text-mist/30">
            Procedural visualisations are stylised interpretations, not
            photographs. Environmental readings are modelled for atmosphere and
            learning.
          </p>
        </div>
      </div>
    </footer>
  );
}
