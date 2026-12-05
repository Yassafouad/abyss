import Link from "next/link";
import { Check, CircleDot } from "lucide-react";
import type { Creature, ConservationStatus } from "@/types";
import { ZONE_BY_ID } from "@/data/oceanZones";
import { CreatureGlyph } from "@/components/creatures/CreatureGlyph";
import { cn } from "@/lib/format";

const STATUS_STYLES: Record<ConservationStatus, string> = {
  "Least Concern": "border-emerald-300/25 bg-emerald-300/[0.07] text-emerald-100/80",
  "Near Threatened": "border-lime-300/25 bg-lime-300/[0.07] text-lime-100/80",
  Vulnerable: "border-amber-300/25 bg-amber-300/[0.07] text-amber-100/80",
  Endangered: "border-orange-400/30 bg-orange-400/[0.08] text-orange-100/85",
  "Critically Endangered": "border-rose-400/30 bg-rose-400/[0.08] text-rose-100/85",
  "Data Deficient": "border-sky-300/25 bg-sky-300/[0.07] text-sky-100/80",
  "Not assessed": "border-white/10 bg-white/[0.04] text-mist/60",
};

export function ConservationBadge({
  status,
  verified,
  compact = false,
}: {
  status: ConservationStatus;
  verified?: boolean;
  compact?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono uppercase tracking-[0.12em]",
        compact ? "text-[7px]" : "text-[8px]",
        STATUS_STYLES[status],
      )}
      title={
        verified
          ? "Status from the IUCN Red List global assessment"
          : "Not currently assessed by the IUCN Red List"
      }
    >
      {status === "Not assessed" ? (
        <CircleDot size={8} aria-hidden="true" />
      ) : (
        <span className="h-1 w-1 rounded-full bg-current" aria-hidden="true" />
      )}
      IUCN: {status}
    </span>
  );
}

export function CreatureCard({
  creature,
  discovered = false,
}: {
  creature: Creature;
  discovered?: boolean;
}) {
  const zone = ZONE_BY_ID[creature.zoneId];
  return (
    <Link
      href={`/encyclopedia/${creature.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#04131b]/70 transition-colors duration-300 hover:border-white/20 focus-visible:border-aqua/50"
    >
      <div
        className="relative flex h-40 items-center justify-center overflow-hidden border-b border-white/[0.06] px-6 py-3 sm:h-44"
        style={{
          background: `radial-gradient(ellipse at 50% 80%, ${creature.accent}16, transparent 65%), linear-gradient(160deg, #071d27, #030c13 70%)`,
        }}
      >
        <div
          className="absolute inset-x-0 bottom-0 h-20 opacity-25 blur-2xl"
          style={{ background: `radial-gradient(ellipse at 50% 100%, ${creature.accent}, transparent 70%)` }}
          aria-hidden="true"
        />
        <CreatureGlyph
          model={creature.model}
          accent={creature.accent}
          className="relative h-full w-full max-w-[260px] transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.03]"
          label={`Stylised illustration of ${creature.commonName}`}
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-ink/50 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.16em] text-mist/45 backdrop-blur-sm">
          Procedural illustration
        </span>
        {discovered ? (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-aqua/40 bg-aqua/10 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.16em] text-aqua">
            <Check size={8} aria-hidden="true" /> Recorded
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[7.5px] uppercase tracking-[0.18em] text-mist/45">
            Zone {zone.index} · {zone.name}
          </span>
          <span className="font-mono text-[8px] tracking-[0.08em] text-mist/40">
            {creature.depthRange.display}
          </span>
        </div>
        <h3 className="mt-2 font-display text-2xl font-light leading-tight text-foam transition-colors group-hover:text-white">
          {creature.commonName}
        </h3>
        <p className="mt-1 font-display text-sm italic text-mist/50">
          {creature.scientificName}
        </p>
        <p className="mt-3 line-clamp-2 text-[11px] leading-relaxed text-mist/60">
          {creature.summary}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <ConservationBadge
            status={creature.conservation.status}
            verified={creature.conservation.verified}
            compact
          />
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-mist/35 transition-colors group-hover:text-aqua/70">
            Field entry
          </span>
        </div>
      </div>
    </Link>
  );
}
