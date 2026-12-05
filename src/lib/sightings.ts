import { CREATURE_BY_ID } from "@/data/creatures";
import { useDiscoveryStore } from "@/store/discoveryStore";
import { useExplorationStore } from "@/store/explorationStore";
import { useUIStore } from "@/store/uiStore";
import { playDiscovery } from "@/lib/audio";

/**
 * Selects a species and records it in the field journal the first time it is
 * encountered. Returns true when this was a new record.
 */
export function recordSighting(creatureId: string): boolean {
  const creature = CREATURE_BY_ID[creatureId];
  if (!creature) return false;

  useExplorationStore.getState().setSelectedCreature(creatureId);
  useExplorationStore.getState().setCameraMode("focus");

  const isNew = useDiscoveryStore.getState().discoverCreature(creatureId);
  if (isNew) {
    playDiscovery();
    useUIStore.getState().pushNotification({
      title: `Recorded: ${creature.commonName}`,
      message: `+${creature.discoveryPoints} XP · Added to your field journal`,
      kind: "discovery",
      accent: creature.accent,
    });
  }
  return isNew;
}

export function clearSighting() {
  useExplorationStore.getState().setSelectedCreature(null);
  useExplorationStore.getState().setCameraMode("free");
}
