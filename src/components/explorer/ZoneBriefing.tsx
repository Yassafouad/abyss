"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useExplorationStore } from "@/store/explorationStore";
import { ZONE_BY_ID } from "@/data/oceanZones";
import { getCreaturesByZone } from "@/data/creatures";
import { playInterface } from "@/lib/audio";

export function ZoneBriefing({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const zone = ZONE_BY_ID[useExplorationStore((state) => state.zoneId)];
  const closeRef = useRef<HTMLButtonElement>(null);
  const species = getCreaturesByZone(zone.id);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timeout = window.setTimeout(() => closeRef.current?.focus(), 100);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timeout);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="zone-briefing-title"
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.99 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="glass relative max-h-[90svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-3xl scrollbar-none"
          >
            <div
              className="relative overflow-hidden border-b border-white/[0.08] px-5 py-7 sm:px-8 sm:py-9"
              style={{
                background: `radial-gradient(ellipse at 82% 20%, ${zone.accent}20, transparent 55%), linear-gradient(150deg, #071d27, #030c13 70%)`,
              }}
            >
              <span
                className="pointer-events-none absolute -right-4 -top-8 select-none font-display text-[10rem] font-light leading-none text-white/[0.03]"
                aria-hidden="true"
              >
                0{zone.index}
              </span>
              <div className="relative flex items-start justify-between gap-6">
                <div>
                  <p className="font-mono text-[7.5px] uppercase tracking-[0.2em] text-mist/40">
                    Zone briefing · {zone.range}
                  </p>
                  <h2
                    id="zone-briefing-title"
                    className="mt-3 font-display text-4xl font-light leading-none text-foam sm:text-5xl"
                  >
                    {zone.name}
                  </h2>
                  <p className="mt-2 font-display text-base italic text-mist/45">
                    {zone.scientificName}
                  </p>
                  <p className="mt-3 max-w-md text-xs leading-relaxed text-mist/60">
                    {zone.tagline}
                  </p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  className="icon-button shrink-0"
                  aria-label="Close zone briefing"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            <div className="px-5 py-6 sm:px-8 sm:py-7">
              <p className="max-w-xl text-sm leading-relaxed text-mist/65">
                {zone.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.07] sm:grid-cols-4">
                {[
                  { label: "Depth", value: zone.range },
                  { label: "Temperature", value: zone.modeled.temperatureC },
                  { label: "Visibility", value: zone.modeled.visibilityM },
                  { label: "Light", value: zone.modeled.light },
                ].map((item) => (
                  <div key={item.label} className="bg-[#04131b] px-3 py-3.5">
                    <p className="font-mono text-[6px] uppercase tracking-[0.15em] text-mist/30">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-[9.5px] leading-relaxed text-foam/70">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-right font-mono text-[6px] uppercase tracking-[0.15em] text-mist/20">
                Modelled / typical values — not live readings
              </p>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="micro-label">What defines this zone</p>
                  <ul className="mt-3 space-y-2.5">
                    {zone.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5 text-[11px] leading-relaxed text-mist/60">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                          style={{ backgroundColor: zone.accent }}
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="micro-label">Concepts in this layer</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {zone.education.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[9px] text-mist/50"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 text-[10px] leading-relaxed text-mist/35">
                    {species.length} field-guide species are associated with
                    this layer in the experience.
                  </p>
                </div>
              </div>

              <p className="mt-6 border-t border-white/[0.07] pt-4 text-[9.5px] leading-relaxed text-mist/30">
                {zone.scientificNote}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/science"
                  className="inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-mist/40 transition-colors hover:text-aqua"
                >
                  Ocean science
                  <ArrowUpRight size={11} />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    playInterface();
                    onClose();
                  }}
                  className="btn-primary"
                >
                  Continue exploring
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
