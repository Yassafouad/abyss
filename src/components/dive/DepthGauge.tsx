"use client";

import { useEffect, useState } from "react";
import { OCEAN_ZONES } from "@/data/oceanZones";
import { useExplorationStore } from "@/store/explorationStore";
import { formatNumber, cn } from "@/lib/format";

/**
 * Reads the scroll position through the zone sections, converts it into a
 * modelled depth and shows it in a fixed gauge. Depth is also written to the
 * exploration store so zone visits and the deepest-dive record still count.
 */
export function DepthGauge() {
  const depth = useExplorationStore((state) => state.depth);
  const zoneId = useExplorationStore((state) => state.zoneId);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-zone-min]"));
      const firstSection = sections[0];
      if (!firstSection) return;
      const probe = window.innerHeight * 0.45;
      const first = firstSection.getBoundingClientRect();
      setVisible(first.top < probe);
      let next = 0;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        const min = Number(section.dataset.zoneMin);
        const max = Number(section.dataset.zoneMax);
        if (rect.top > probe) break;
        const progress = Math.min(1, Math.max(0, (probe - rect.top) / rect.height));
        next = min + (max - min) * progress;
      }
      useExplorationStore.getState().setDepth(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <aside
      aria-label="Depth gauge"
      className={cn(
        "fixed bottom-4 right-4 z-30 transition-opacity duration-500 lg:bottom-auto lg:left-6 lg:right-auto lg:top-1/2 lg:-translate-y-1/2",
        visible ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <div className="flex items-center gap-3 rounded-full border border-white/10 bg-ink/80 px-4 py-2 backdrop-blur-md lg:flex-col lg:items-start lg:gap-5 lg:rounded-2xl lg:px-4 lg:py-5">
        <div>
          <p className="micro-label hidden lg:block">Depth</p>
          <p className="data-value text-base text-foam lg:mt-1 lg:text-2xl" aria-live="off">
            {formatNumber(Math.round(depth))} m
          </p>
        </div>
        <nav aria-label="Jump to zone" className="hidden lg:flex lg:flex-col lg:gap-2">
          {OCEAN_ZONES.map((zone) => (
            <a
              key={zone.id}
              href={`#${zone.id}`}
              className="group flex items-center gap-2"
              aria-current={zone.id === zoneId ? "location" : undefined}
            >
              <span
                className={cn(
                  "h-2 w-2 rounded-full border transition-colors",
                  zone.id === zoneId ? "border-aqua bg-aqua" : "border-white/30 group-hover:border-white/70",
                )}
              />
              <span
                className={cn(
                  "hidden font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors lg:inline",
                  zone.id === zoneId ? "text-foam" : "text-mist/45 group-hover:text-mist/80",
                )}
              >
                {zone.name.replace(" Zone", "")}
              </span>
              <span className="sr-only lg:hidden">{zone.name}</span>
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
