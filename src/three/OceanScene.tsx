"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { AdaptiveDpr } from "@react-three/drei";
import { Atmosphere } from "@/three/scene/Atmosphere";
import { CameraRig } from "@/three/scene/CameraRig";
import { Environment } from "@/three/scene/Environment";
import { Lighting } from "@/three/scene/Lighting";
import { MarineLife } from "@/three/scene/MarineLife";
import { useSceneQuality } from "@/hooks/useSceneQuality";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import { useExplorationStore } from "@/store/explorationStore";
import { ZONE_BY_ID } from "@/data/oceanZones";
import { ZONE_CAMERA } from "@/three/sceneConfig";

function SceneFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#04121b]">
      <div className="max-w-sm px-6 text-center">
        <p className="eyebrow">WebGL unavailable</p>
        <p className="mt-3 font-display text-2xl font-light text-foam">
          The 3D ocean cannot be rendered on this device.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-mist/60">
          Every species and scientific reference is still available in the
          Field Guide and Ocean Science sections.
        </p>
      </div>
    </div>
  );
}

export default function OceanScene({
  mode = "explorer",
}: {
  mode?: "explorer" | "hero";
}) {
  const zoneId = useExplorationStore((state) => state.zoneId);
  const setSelectedCreature = useExplorationStore(
    (state) => state.setSelectedCreature,
  );
  const reducedMotion = useReducedMotionPreference();
  const quality = useSceneQuality();
  const zone = mode === "hero" ? ZONE_BY_ID.sunlight : ZONE_BY_ID[zoneId];
  const preset = ZONE_CAMERA[zone.id];

  return (
    <div
      className="h-full w-full"
      role="img"
      aria-label={`Interactive 3D illustration of the ${zone.name}. Procedural, stylised marine life shown for exploration.`}
    >
      <Canvas
        dpr={quality.dpr}
        camera={{ position: preset.position, fov: preset.fov, near: 0.1, far: 90 }}
        gl={{
          antialias: quality.antialias,
          alpha: false,
          powerPreference: "high-performance",
          stencil: false,
        }}
        shadows={false}
        fallback={<SceneFallback />}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          gl.outputColorSpace = THREE.SRGBColorSpace;
        }}
        onPointerMissed={() => {
          if (mode === "explorer") setSelectedCreature(null);
        }}
        className="touch-none"
      >
        <Suspense fallback={null}>
          <Atmosphere zone={zone} />
          <Lighting zone={zone} />
          <Environment
            zone={zone}
            reducedMotion={reducedMotion}
            particleDensity={quality.marineSnow}
            fishCount={quality.fishCount}
          />
          <MarineLife
            zone={zone}
            reducedMotion={reducedMotion}
            showMarkers={mode === "explorer"}
          />
          <CameraRig mode={mode} />
          <AdaptiveDpr pixelated />
        </Suspense>
      </Canvas>
    </div>
  );
}
