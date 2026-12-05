"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CREATURE_BY_ID } from "@/data/creatures";
import { useDiscoveryStore } from "@/store/discoveryStore";
import { CreatureCard } from "@/components/creatures/CreatureCard";

const FEATURED_IDS = ["blue-whale", "vampire-squid", "mariana-snailfish"];

export function FeaturedSpecies() {
  const discoveredIds = useDiscoveryStore((state) => state.discoveredCreatureIds);
  const creatures = FEATURED_IDS.map((id) => CREATURE_BY_ID[id]).filter(
    (creature): creature is NonNullable<typeof creature> => Boolean(creature),
  );

  return (
    <section className="border-t border-white/[0.07]">
      <div className="mx-auto w-[min(100%-2rem,1380px)] py-20 sm:py-28">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">From the field guide</p>
            <h2 className="display-title mt-4 text-[clamp(2.6rem,5vw,4.6rem)] text-foam">
              Meet the residents.
            </h2>
          </div>
          <Link
            href="/encyclopedia"
            className="group inline-flex items-center gap-2 self-start font-mono text-[11px] uppercase tracking-[0.17em] text-mist/50 transition-colors hover:text-foam sm:self-auto"
          >
            All 24 field entries
            <ArrowUpRight
              size={13}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {creatures.map((creature) => (
            <CreatureCard
              key={creature.id}
              creature={creature}
              discovered={discoveredIds.includes(creature.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
