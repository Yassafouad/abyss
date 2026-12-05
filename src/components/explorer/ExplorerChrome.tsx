"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Maximize2, Minimize2, RotateCcw } from "lucide-react";
import { SoundToggle } from "@/components/controls/SoundToggle";
import { SettingsButton } from "@/components/controls/SettingsButton";
import { useExplorationStore } from "@/store/explorationStore";
import { ZONE_BY_ID } from "@/data/oceanZones";

function FullscreenToggle() {
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggle = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      setFullscreen(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void toggle()}
      className="icon-button hidden sm:inline-flex"
      aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
      title={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
    >
      {fullscreen ? (
        <Minimize2 size={15} strokeWidth={1.5} />
      ) : (
        <Maximize2 size={15} strokeWidth={1.5} />
      )}
    </button>
  );
}

export function ExplorerChrome() {
  const zoneId = useExplorationStore((state) => state.zoneId);
  const zone = ZONE_BY_ID[zoneId];

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-auto flex h-[68px] items-center justify-between gap-4 border-b border-white/[0.08] bg-ink/55 px-4 backdrop-blur-xl sm:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="ABYSS home">
            <span className="relative flex h-6 w-6 items-center justify-center">
              <span className="absolute inset-0 rounded-full border border-aqua/30 transition-transform duration-500 group-hover:scale-110" />
              <span className="h-1 w-1 rounded-full bg-aqua shadow-[0_0_10px_rgba(127,231,220,0.8)]" />
            </span>
            <span className="font-display text-lg font-medium tracking-[0.24em] text-foam">
              ABYSS
            </span>
          </Link>
          <span className="hidden h-4 w-px bg-white/10 sm:block" />
          <span className="hidden font-mono text-[8px] uppercase tracking-[0.2em] text-mist/40 sm:block">
            Explorer / {zone.name}
          </span>
          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-mist/40 sm:hidden">
            {zone.name}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("abyss:reset-view"))}
            className="icon-button"
            aria-label="Reset camera view"
            title="Reset camera view"
          >
            <RotateCcw size={15} strokeWidth={1.5} />
          </button>
          <SoundToggle />
          <SettingsButton />
          <FullscreenToggle />
          <Link
            href="/encyclopedia"
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-[8px] uppercase tracking-[0.16em] text-mist/60 transition-colors hover:border-white/20 hover:text-foam md:inline-flex"
          >
            Field guide
            <ArrowUpRight size={11} />
          </Link>
        </div>
      </div>
    </header>
  );
}
