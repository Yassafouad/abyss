"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import type { ThreeEvent } from "@react-three/fiber";
import { Billboard, Html } from "@react-three/drei";
import * as THREE from "three";
import type { Creature, OceanZone } from "@/types";
import { getCreaturesByZone } from "@/data/creatures";
import { CREATURE_PLACEMENTS } from "@/three/sceneConfig";
import { useDiscoveryStore } from "@/store/discoveryStore";
import { useExplorationStore } from "@/store/explorationStore";
import { playInterface } from "@/lib/audio";
import { recordSighting } from "@/lib/sightings";
import { CreatureModel } from "../creatures/CreatureModel";

function CreatureToken({
  creature,
  zone,
  selected,
  reducedMotion,
  showMarkers,
}: {
  creature: Creature;
  zone: OceanZone;
  selected: boolean;
  reducedMotion: boolean;
  showMarkers: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const discovered = useDiscoveryStore((state) =>
    state.discoveredCreatureIds.includes(creature.id),
  );
  const placement = CREATURE_PLACEMENTS[creature.id] ?? {
    position: [0, -2, -2] as [number, number, number],
    rotation: 0,
    scale: 1,
    motion: "hover" as const,
    phase: 0,
  };

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = "pointer";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  useFrame((state) => {
    const object = group.current;
    if (!object) return;
    const time = state.clock.elapsedTime;
    const motionScale = reducedMotion ? 0.15 : 1;
    const base = placement.position;

    object.position.x = base[0];
    object.position.y = base[1];
    object.position.z = base[2];
    object.rotation.set(0, placement.rotation, 0);

    switch (placement.motion) {
      case "swim":
        object.position.y += Math.sin(time * 0.55 + placement.phase) * 0.28 * motionScale;
        object.position.x += Math.cos(time * 0.3 + placement.phase) * 0.38 * motionScale;
        object.rotation.y += Math.sin(time * 0.4 + placement.phase) * 0.16 * motionScale;
        object.rotation.z = Math.sin(time * 0.7 + placement.phase) * 0.04 * motionScale;
        break;
      case "drift":
        object.position.y += Math.sin(time * 0.42 + placement.phase) * 0.4 * motionScale;
        object.position.x += Math.sin(time * 0.22 + placement.phase) * 0.22 * motionScale;
        object.rotation.y += Math.sin(time * 0.18 + placement.phase) * 0.18 * motionScale;
        break;
      case "hover":
        object.position.y += Math.sin(time * 0.5 + placement.phase) * 0.18 * motionScale;
        object.rotation.y += Math.sin(time * 0.35 + placement.phase) * 0.1 * motionScale;
        break;
      case "crawl":
        object.position.x += Math.sin(time * 0.4 + placement.phase) * 0.12 * motionScale;
        object.rotation.z = Math.sin(time * 0.9 + placement.phase) * 0.025 * motionScale;
        break;
      case "floor":
      default:
        object.rotation.y += Math.sin(time * 0.25 + placement.phase) * 0.04 * motionScale;
        break;
    }

    if (hovered || selected) {
      object.position.y += 0.06;
    }
  });

  const handleSelect = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    playInterface();
    recordSighting(creature.id);
  };

  return (
    <group ref={group} position={placement.position} rotation={[0, placement.rotation, 0]}>
      <group
        scale={placement.scale}
        onClick={handleSelect}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={(event) => {
          event.stopPropagation();
          setHovered(false);
        }}
      >
        <CreatureModel model={creature.model} accent={creature.accent} />
        <mesh visible={false}>
          <sphereGeometry args={[1.1, 8, 6]} />
          <meshBasicMaterial />
        </mesh>
      </group>

      {(hovered || selected) && (
        <Billboard position={[0, 1.35, 0]}>
          <mesh>
            <ringGeometry args={[0.92, 0.95, 48]} />
            <meshBasicMaterial
              color={creature.accent}
              transparent
              opacity={selected ? 0.7 : 0.45}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 4]}>
            <ringGeometry args={[1.0, 1.03, 4]} />
            <meshBasicMaterial
              color={creature.accent}
              transparent
              opacity={0.4}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        </Billboard>
      )}

      {showMarkers && !discovered ? (
        <Billboard position={[0, 1.15, 0]}>
          <mesh>
            <circleGeometry args={[0.028, 8]} />
            <meshBasicMaterial
              color={zone.accent}
              transparent
              opacity={0.55}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
          <mesh>
            <ringGeometry args={[0.05, 0.058, 16]} />
            <meshBasicMaterial
              color={zone.accent}
              transparent
              opacity={0.3}
              depthWrite={false}
              side={THREE.DoubleSide}
              toneMapped={false}
            />
          </mesh>
        </Billboard>
      ) : null}

      {hovered && !selected ? (
        <Html
          center
          position={[0, 1.8, 0]}
          distanceFactor={11}
          zIndexRange={[20, 0]}
          style={{ pointerEvents: "none", userSelect: "none" }}
        >
          <div className="pointer-events-none flex -translate-y-2 flex-col items-center gap-1 whitespace-nowrap rounded-full border border-white/15 bg-ink/80 px-4 py-2 text-center backdrop-blur-md">
            <span className="font-display text-lg font-light leading-none text-foam">
              {creature.commonName}
            </span>
            <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-mist/60">
              {discovered ? "Recorded" : "Click to record"} · {creature.depthRange.display}
            </span>
          </div>
        </Html>
      ) : null}
    </group>
  );
}

export function MarineLife({
  zone,
  reducedMotion,
  showMarkers = true,
}: {
  zone: OceanZone;
  reducedMotion: boolean;
  showMarkers?: boolean;
}) {
  const selectedId = useExplorationStore((state) => state.selectedCreatureId);
  const creatures = getCreaturesByZone(zone.id);

  return (
    <group>
      {creatures.map((creature) => (
        <CreatureToken
          key={creature.id}
          creature={creature}
          zone={zone}
          selected={selectedId === creature.id}
          reducedMotion={reducedMotion}
          showMarkers={showMarkers}
        />
      ))}
    </group>
  );
}
