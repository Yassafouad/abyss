"use client";

import { Check, Compass } from "lucide-react";
import { useDiscoveryStore } from "@/store/discoveryStore";
import { recordSighting } from "@/lib/sightings";
import { cn } from "@/lib/format";

export function RecordSightingButton({
  creatureId,
  compact = false,
}: {
  creatureId: string;
  compact?: boolean;
}) {
  const discovered = useDiscoveryStore((state) =>
    state.discoveredCreatureIds.includes(creatureId),
  );

  if (discovered) {
    return (
      <span
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full border border-aqua/30 bg-aqua/[0.07] font-mono uppercase tracking-[0.16em] text-aqua/80",
          compact ? "px-4 py-2 text-[10px]" : "px-5 py-3 text-[10.5px]",
        )}
      >
        <Check size={12} strokeWidth={1.6} />
        Recorded in journal
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={() => recordSighting(creatureId)}
      className={cn("btn-primary", compact && "!px-4 !py-2 !text-[10px]")}
    >
      <Compass size={13} strokeWidth={1.5} />
      Record sighting
    </button>
  );
}
