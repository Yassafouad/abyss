"use client";

import { useState } from "react";
import { ArrowUpRight, BookOpen, Check, Plus } from "lucide-react";
import { SCIENTIFIC_FACTS } from "@/data/scientificFacts";
import { useDiscoveryStore } from "@/store/discoveryStore";
import { cn } from "@/lib/format";

type Filter = "all" | "collected" | "uncollected";

const FILTERS: Array<{ value: Filter; label: string }> = [
  { value: "all", label: "All references" },
  { value: "collected", label: "In journal" },
  { value: "uncollected", label: "To read" },
];

export function ReferenceLibrary() {
  const [filter, setFilter] = useState<Filter>("all");
  const collectedFactIds = useDiscoveryStore((state) => state.collectedFactIds);
  const collectFact = useDiscoveryStore((state) => state.collectFact);
  const collected = new Set(collectedFactIds);

  const facts = SCIENTIFIC_FACTS.filter((fact) => {
    if (filter === "collected") return collected.has(fact.id);
    if (filter === "uncollected") return !collected.has(fact.id);
    return true;
  });

  return (
    <section aria-labelledby="references-heading">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Reference library</p>
          <h2
            id="references-heading"
            className="display-title mt-3 text-[clamp(2.2rem,4vw,3.5rem)] text-foam"
          >
            Facts worth keeping.
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-mist/35">
            {collectedFactIds.length} / {SCIENTIFIC_FACTS.length} collected
          </span>
          <div className="flex gap-1.5">
            {FILTERS.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                aria-pressed={filter === item.value}
                className={cn(
                  "rounded-full border px-2.5 py-1.5 font-mono text-[6.5px] uppercase tracking-[0.12em] transition-colors",
                  filter === item.value
                    ? "border-aqua/35 bg-aqua/[0.07] text-aqua"
                    : "border-white/[0.08] text-mist/35 hover:text-foam",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-4 max-w-2xl text-[11px] leading-relaxed text-mist/40">
        Add a reference to your journal for +10 XP. These are curated summaries
        with a primary institution link, not reproduced articles. A reference can
        only be collected once.
      </p>

      {facts.length > 0 ? (
        <div className="mt-7 grid gap-3 lg:grid-cols-2">
          {facts.map((fact) => {
            const isCollected = collected.has(fact.id);
            return (
              <article
                key={fact.id}
                className={cn(
                  "flex flex-col rounded-2xl border p-4 transition-colors sm:p-5",
                  isCollected
                    ? "border-aqua/20 bg-aqua/[0.025]"
                    : "border-white/[0.08] bg-white/[0.015]",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[6.5px] uppercase tracking-[0.17em] text-mist/30">
                    {fact.category}
                  </span>
                  {isCollected ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[6.5px] uppercase tracking-[0.13em] text-aqua/65">
                      <Check size={9} />
                      Collected
                    </span>
                  ) : (
                    <span className="h-1 w-1 rounded-full bg-mist/25" />
                  )}
                </div>
                <h3 className="mt-3 font-display text-xl font-light leading-snug text-foam/90">
                  {fact.statement}
                </h3>
                <p className="mt-2 text-[10px] leading-relaxed text-mist/45">
                  {fact.detail}
                </p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                  <a
                    href={fact.source.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 font-mono text-[6.5px] uppercase tracking-[0.12em] text-mist/30 transition-colors hover:text-aqua/80"
                  >
                    {fact.source.label}
                    <ArrowUpRight size={9} />
                  </a>
                  <button
                    type="button"
                    onClick={() => collectFact(fact.id)}
                    disabled={isCollected}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[6.5px] uppercase tracking-[0.12em] transition-colors",
                      isCollected
                        ? "border-aqua/20 bg-aqua/[0.04] text-aqua/55"
                        : "border-white/10 text-mist/45 hover:border-aqua/30 hover:text-aqua",
                    )}
                  >
                    {isCollected ? (
                      <>
                        <BookOpen size={9} />
                        In journal
                      </>
                    ) : (
                      <>
                        <Plus size={9} />
                        Add to journal
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-7 rounded-2xl border border-dashed border-white/10 bg-white/[0.015] px-6 py-12 text-center">
          <p className="font-display text-2xl font-light text-foam">
            {filter === "collected"
              ? "No references collected yet."
              : "You have collected every reference."}
          </p>
          <p className="mt-2 text-[11px] text-mist/40">
            {filter === "collected"
              ? "Open the library and add a note to begin."
              : "Your field journal is up to date."}
          </p>
        </div>
      )}
    </section>
  );
}
