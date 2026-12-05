import Link from "next/link";
import { ArrowDown, Compass, Waves } from "lucide-react";
import { CreaturePhoto, PhotoCredit } from "@/components/creatures/CreaturePhoto";

const DEPTH_TICKS = [
  { label: "0", note: "Surface" },
  { label: "200", note: "Sunlight ends" },
  { label: "1,000", note: "Twilight ends" },
  { label: "4,000", note: "Midnight ends" },
  { label: "6,000", note: "Abyss ends" },
  { label: "11,000", note: "Hadal" },
];

export function HomeHero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="absolute inset-0">
        <CreaturePhoto id="bottlenose-dolphin" sizes="100vw" priority decorative className="object-[60%_center]" />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(2,7,11,0.82) 0%, rgba(2,7,11,0.45) 45%, rgba(2,7,11,0.1) 75%), linear-gradient(180deg, rgba(2,7,11,0.5) 0%, rgba(2,7,11,0) 30%, rgba(2,7,11,0) 60%, rgba(2,7,11,0.95) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent"
        aria-hidden="true"
      />

      <div className="pointer-events-none relative z-10 mx-auto flex w-[min(100%-2rem,1380px)] flex-1 flex-col justify-center pb-36 pt-36 sm:pb-28 lg:pt-40">
        <div className="grid items-end gap-14 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-aqua/20 bg-aqua/[0.04] px-3 py-1.5">
                <span className="h-1 w-1 animate-pulse-soft rounded-full bg-aqua shadow-[0_0_10px_rgba(127,231,220,0.9)]" />
                <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-aqua/80">
                  A marine science expedition
                </span>
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-mist/40">
                Vol. 01 · 2026
              </span>
            </div>

            <h1
              className="display-title mt-7 text-[clamp(3.6rem,10.5vw,9.75rem)] text-foam"
              aria-label="Life at every depth"
            >
              Life at
              <br />
              <span className="relative inline-block italic text-[#b7fff2]">
                every depth
                <span
                  className="absolute -bottom-4 left-0 h-px w-full bg-gradient-to-r from-aqua/60 via-aqua/20 to-transparent"
                  aria-hidden="true"
                />
              </span>
              <span className="text-aqua/60">.</span>
            </h1>

            <p className="mt-10 max-w-xl text-balance text-sm font-light sm:mt-12 leading-relaxed text-mist/75 sm:text-base">
              Descend through five depth zones, meet the animals that survive
              there and learn how the ocean works. A field guide and a living
              dive, built on published marine science.
            </p>

            <div className="pointer-events-auto mt-9 flex flex-wrap items-center gap-3">
              <Link href="/explorer" className="btn-primary group">
                <Compass size={14} strokeWidth={1.5} />
                Begin the descent
                <ArrowDown
                  size={13}
                  className="transition-transform group-hover:translate-y-0.5"
                />
              </Link>
              <Link href="/encyclopedia" className="btn-quiet !px-5 !py-3.5">
                Open the field guide
              </Link>
            </div>
          </div>

          <div className="hidden justify-end lg:flex">
            <div className="w-full max-w-[280px] border-l border-white/10 pl-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-mist/40">
                Depth profile
              </p>
              <div className="mt-5 space-y-4">
                {DEPTH_TICKS.map((tick, index) => (
                  <div key={tick.label} className="flex items-baseline gap-4">
                    <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
                      <span
                        className={`h-1 w-1 rounded-full ${
                          index === 0 ? "bg-aqua" : "bg-mist/30"
                        }`}
                      />
                    </span>
                    <span className="data-value text-[11px] text-foam/80">
                      {tick.label} m
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-mist/35">
                      {tick.note}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-6 border-t border-white/[0.08] pt-4 text-[10px] leading-relaxed text-mist/40">
                Boundaries follow commonly used NOAA pelagic zone
                divisions.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto w-[min(100%-2rem,1380px)]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.09] py-5">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-mist/40">
              <span className="inline-flex items-center gap-2">
                <Waves size={11} strokeWidth={1.4} className="text-aqua/60" />
                Sunlight zone · Epipelagic
              </span>
              <span className="hidden sm:inline">0–200 m</span>
              <PhotoCredit id="bottlenose-dolphin" className="pointer-events-auto normal-case tracking-normal" />
            </div>
            <Link
              href="#expedition"
              className="pointer-events-auto inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-mist/45 transition-colors hover:text-foam"
            >
              Scroll to explore
              <ArrowDown size={11} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
