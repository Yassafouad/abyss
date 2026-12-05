"use client";

import { ArrowDown, ArrowUp, Anchor } from "lucide-react";
import { formatDepth } from "@/lib/format";
import { cn } from "@/lib/format";

export function DiveControls({
  step,
  canAscend,
  canDescend,
  disabled = false,
  onAscend,
  onDescend,
}: {
  step: number;
  canAscend: boolean;
  canDescend: boolean;
  disabled?: boolean;
  onAscend: () => void;
  onDescend: () => void;
}) {
  return (
    <div className="pointer-events-auto flex flex-col items-center gap-2">
      <div className="glass flex items-center gap-1 rounded-full p-1.5">
        <button
          type="button"
          onClick={onAscend}
          disabled={disabled || !canAscend}
          className={cn(
            "flex items-center gap-2 rounded-full px-3.5 py-2.5 font-mono text-[8px] uppercase tracking-[0.15em] transition-colors sm:px-5",
            disabled || !canAscend
              ? "cursor-not-allowed text-mist/20"
              : "text-mist/65 hover:bg-white/[0.06] hover:text-foam",
          )}
          aria-label={`Ascend ${step} metres`}
        >
          <ArrowUp size={14} strokeWidth={1.5} />
          <span className="hidden sm:inline">Ascend</span>
        </button>
        <div className="flex min-w-[74px] flex-col items-center border-x border-white/[0.08] px-3 py-1.5">
          <span className="font-mono text-[6px] uppercase tracking-[0.18em] text-mist/30">
            Step
          </span>
          <span className="data-value mt-0.5 text-[10px] text-foam/70">
            {formatDepth(step)} m
          </span>
        </div>
        <button
          type="button"
          onClick={onDescend}
          disabled={disabled || !canDescend}
          className={cn(
            "flex items-center gap-2 rounded-full px-3.5 py-2.5 font-mono text-[8px] uppercase tracking-[0.15em] transition-colors sm:px-5",
            disabled || !canDescend
              ? "cursor-not-allowed text-mist/20"
              : "text-aqua/85 hover:bg-aqua/[0.08] hover:text-aqua",
          )}
          aria-label={`Descend ${step} metres`}
        >
          <span className="hidden sm:inline">Descend</span>
          <ArrowDown size={14} strokeWidth={1.5} />
        </button>
      </div>
      <p className="hidden items-center gap-1.5 font-mono text-[6.5px] uppercase tracking-[0.14em] text-mist/25 sm:flex">
        <Anchor size={8} />
        Use ↑ ↓ keys · drag to look · scroll to zoom
      </p>
    </div>
  );
}
