"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { OceanZone } from "@/types";
import { ZONE_LIGHTING } from "@/three/sceneConfig";

export function Lighting({ zone }: { zone: OceanZone }) {
  const settings = ZONE_LIGHTING[zone.id];
  const sun = useRef<THREE.DirectionalLight>(null);
  const rim = useRef<THREE.PointLight>(null);

  useEffect(() => {
    if (sun.current) {
      sun.current.color.set(zone.gradient.light);
    }
    if (rim.current) {
      rim.current.color.set(zone.accent);
    }
  }, [zone.accent, zone.gradient.light]);

  useFrame((state) => {
    if (rim.current) {
      const t = state.clock.elapsedTime;
      rim.current.position.x = Math.sin(t * 0.18) * 6;
      rim.current.position.z = 3 + Math.cos(t * 0.14) * 4;
    }
  });

  return (
    <>
      <ambientLight intensity={settings.ambient} color={zone.gradient.light} />
      <hemisphereLight
        intensity={settings.ambient * 0.5}
        color={zone.gradient.light}
        groundColor={zone.gradient.terrain}
      />
      <directionalLight
        ref={sun}
        position={[6, 16, 8]}
        intensity={settings.sun}
        color={zone.gradient.light}
      />
      <pointLight
        ref={rim}
        position={[-5, 4, 2]}
        intensity={settings.accent * 2.2}
        distance={26}
        decay={1.6}
        color={zone.accent}
      />
      <pointLight
        position={[0, 1.6, 11]}
        intensity={settings.cameraLight * 3}
        distance={24}
        decay={1.4}
        color={zone.id === "hadal" ? "#a4d6ff" : "#bdf5f0"}
      />
    </>
  );
}
