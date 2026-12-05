"use client";

import type { Creature } from "@/types";
import { CreatureCard } from "@/components/creatures/CreatureCard";
import { useDiscoveryStore } from "@/store/discoveryStore";

export function ZoneSpecies({ creatures }: { creatures: Creature[] }) {
  const discoveredIds = useDiscoveryStore((state) => state.discoveredCreatureIds);
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {creatures.map((creature) => (
        <li key={creature.id}>
          <CreatureCard creature={creature} discovered={discoveredIds.includes(creature.id)} />
        </li>
      ))}
    </ul>
  );
}
