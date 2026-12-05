"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { ZoneId } from "@/types";
import { CREATURES, CONSERVATION_FILTERS } from "@/data/creatures";
import { OCEAN_ZONES, ZONE_BY_ID } from "@/data/oceanZones";
import { useDiscoveryStore } from "@/store/discoveryStore";
import { CreatureCard } from "@/components/creatures/CreatureCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { cn } from "@/lib/format";

type SortMode = "zone" | "alphabetical" | "deepest";

const SORT_OPTIONS: Array<{ value: SortMode; label: string }> = [
  { value: "zone", label: "By depth zone" },
  { value: "alphabetical", label: "A–Z" },
  { value: "deepest", label: "Deepest first" },
];

const STATUS_FILTERS = ["All statuses", ...CONSERVATION_FILTERS] as const;
type StatusFilter = (typeof STATUS_FILTERS)[number];

export function EncyclopediaBrowser() {
  const [query, setQuery] = useState("");
  const [zoneFilter, setZoneFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All statuses");
  const [sort, setSort] = useState<SortMode>("zone");
  const [onlyRecorded, setOnlyRecorded] = useState(false);
  const discoveredIds = useDiscoveryStore((state) => state.discoveredCreatureIds);
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const filtered = useMemo(() => {
    const matches = CREATURES.filter((creature) => {
      if (
        zoneFilter !== "all" &&
        creature.zoneId !== zoneFilter &&
        !creature.additionalZoneIds?.includes(zoneFilter as ZoneId)
      ) {
        return false;
      }
      if (statusFilter !== "All statuses" && creature.conservation.status !== statusFilter) {
        return false;
      }
      if (onlyRecorded && !discoveredIds.includes(creature.id)) return false;
      if (!deferredQuery) return true;
      return (
        creature.commonName.toLowerCase().includes(deferredQuery) ||
        creature.scientificName.toLowerCase().includes(deferredQuery) ||
        creature.habitat.toLowerCase().includes(deferredQuery) ||
        creature.summary.toLowerCase().includes(deferredQuery)
      );
    });

    return matches.sort((a, b) => {
      if (sort === "alphabetical") return a.commonName.localeCompare(b.commonName);
      if (sort === "deepest") return b.depthRange.max - a.depthRange.max;
      const zoneA = ZONE_BY_ID[a.zoneId].index;
      const zoneB = ZONE_BY_ID[b.zoneId].index;
      return zoneA === zoneB
        ? a.commonName.localeCompare(b.commonName)
        : zoneA - zoneB;
    });
  }, [deferredQuery, discoveredIds, onlyRecorded, sort, statusFilter, zoneFilter]);

  const hasFilters =
    query.trim().length > 0 ||
    zoneFilter !== "all" ||
    statusFilter !== "All statuses" ||
    onlyRecorded;

  const reset = () => {
    setQuery("");
    setZoneFilter("all");
    setStatusFilter("All statuses");
    setOnlyRecorded(false);
    setSort("zone");
  };

  return (
    <>
      <PageHeader
        eyebrow="Field guide · Marine life A–Z"
        title="Every animal"
        italic="has a depth."
        description="Twenty-four marine species from the surface to the hadal trenches. Each entry carries its taxonomy, habitat, depth range, conservation assessment and the scientific sources behind it."
        aside={
          <div className="glass-soft w-full rounded-2xl p-5 lg:w-[300px]">
            <p className="micro-label">Your field journal</p>
            <p className="mt-3 flex items-baseline gap-2">
              <span className="data-value text-4xl text-foam">
                {discoveredIds.length}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist/35">
                / {CREATURES.length} recorded
              </span>
            </p>
            <div className="mt-3 h-px overflow-hidden bg-white/[0.09]">
              <div
                className="h-full bg-aqua"
                style={{ width: `${(discoveredIds.length / CREATURES.length) * 100}%` }}
              />
            </div>
            <p className="mt-3 text-[10px] leading-relaxed text-mist/40">
              Record species from their field entry or while you scroll through
              the dive.
            </p>
          </div>
        }
      >
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.15em] text-mist/35">
          <span>Taxonomy · WoRMS / FishBase</span>
          <span>Conservation · IUCN Red List</span>
          <span>Photos · NOAA &amp; Wikimedia Commons</span>
        </div>
      </PageHeader>

      <div className="mx-auto w-[min(100%-2rem,1380px)] pb-24">
        <div className="sticky top-[72px] z-30 -mx-4 border-b border-white/[0.08] bg-ink/80 px-4 py-4 backdrop-blur-xl sm:mx-0 sm:rounded-b-2xl sm:px-5">
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="relative flex-1">
                <span className="sr-only">Search species</span>
                <Search
                  size={15}
                  strokeWidth={1.5}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mist/35"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search species, scientific names or habitat…"
                  className="h-11 w-full rounded-full border border-white/10 bg-white/[0.035] pl-10 pr-10 text-xs text-foam outline-none transition-colors placeholder:text-mist/30 focus:border-aqua/40"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-mist/40 transition-colors hover:text-foam"
                    aria-label="Clear search"
                  >
                    <X size={12} />
                  </button>
                ) : null}
              </label>

              <div className="flex flex-wrap items-center gap-2">
                <label className="relative">
                  <span className="sr-only">Conservation status</span>
                  <select
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
                    className="h-11 appearance-none rounded-full border border-white/10 bg-[#061822] pl-4 pr-8 text-[11px] font-mono uppercase tracking-[0.1em] text-mist/60 outline-none transition-colors focus:border-aqua/40"
                  >
                    {STATUS_FILTERS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-mist/30">
                    ▾
                  </span>
                </label>

                <label className="relative">
                  <span className="sr-only">Sort species</span>
                  <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value as SortMode)}
                    className="h-11 appearance-none rounded-full border border-white/10 bg-[#061822] pl-4 pr-8 text-[11px] font-mono uppercase tracking-[0.1em] text-mist/60 outline-none transition-colors focus:border-aqua/40"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-mist/30">
                    ▾
                  </span>
                </label>

                <button
                  type="button"
                  onClick={() => setOnlyRecorded((current) => !current)}
                  aria-pressed={onlyRecorded}
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-full border px-4 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors",
                    onlyRecorded
                      ? "border-aqua/40 bg-aqua/10 text-aqua"
                      : "border-white/10 bg-white/[0.02] text-mist/45 hover:text-foam",
                  )}
                >
                  <SlidersHorizontal size={11} />
                  Recorded
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <button
                type="button"
                onClick={() => setZoneFilter("all")}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.13em] transition-colors",
                  zoneFilter === "all"
                    ? "border-white/25 bg-white/[0.08] text-foam"
                    : "border-white/[0.07] text-mist/40 hover:text-foam",
                )}
              >
                All zones
              </button>
              {OCEAN_ZONES.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setZoneFilter(zone.id)}
                  className={cn(
                    "shrink-0 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.13em] transition-colors",
                    zoneFilter === zone.id
                      ? "text-foam"
                      : "border-white/[0.07] text-mist/40 hover:text-foam",
                  )}
                  style={
                    zoneFilter === zone.id
                      ? {
                          borderColor: `${zone.accent}55`,
                          backgroundColor: `${zone.accent}12`,
                        }
                      : undefined
                  }
                >
                  {zone.name.replace(" Zone", "")}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-mist/35" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "entry" : "entries"}
            {zoneFilter !== "all" ? ` · ${ZONE_BY_ID[zoneFilter as ZoneId].name}` : ""}
            {deferredQuery ? ` · “${query.trim()}”` : ""}
          </p>
          {hasFilters ? (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-mist/40 transition-colors hover:text-foam"
            >
              <X size={10} />
              Clear filters
            </button>
          ) : (
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-mist/25">
              Grid view · {SORT_OPTIONS.find((option) => option.value === sort)?.label}
            </p>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((creature) => (
              <CreatureCard
                key={creature.id}
                creature={creature}
                discovered={discoveredIds.includes(creature.id)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.015] px-6 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-mist/30">
              <Search size={18} />
            </span>
            <p className="mt-5 font-display text-3xl font-light text-foam">
              No species match this net.
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-mist/45">
              Try a broader search, another depth zone, or clear the conservation
              filter.
            </p>
            <button type="button" onClick={reset} className="btn-quiet mt-6">
              Reset filters
            </button>
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
          <p className="max-w-2xl font-mono text-[10px] leading-relaxed tracking-[0.08em] text-mist/25">
            Scientific names follow accepted taxonomic databases where possible.
            Conservation statuses refer to global IUCN Red List assessments and
            may differ regionally. Photos are credited on each field entry; where
            the exact species is not available, a close relative is shown.
          </p>
          <a
            href="https://www.iucnredlist.org/"
            target="_blank"
            rel="noreferrer noopener"
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-mist/35 transition-colors hover:text-aqua"
          >
            IUCN Red List ↗
          </a>
        </div>
      </div>
    </>
  );
}
