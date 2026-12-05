"use client";

import { useCallback, useEffect, useRef } from "react";
import { OrbitControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import type * as THREE from "three";
import gsap from "gsap";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { ZoneId } from "@/types";
import { ZONE_CAMERA } from "@/three/sceneConfig";
import { useExplorationStore } from "@/store/explorationStore";
import { usePreferencesStore } from "@/store/preferencesStore";
import { ZONE_BY_ID } from "@/data/oceanZones";

export function CameraRig({ mode = "explorer" }: { mode?: "explorer" | "hero" }) {
  const controls = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const zoneId = useExplorationStore((state) => state.zoneId);
  const reducedMotion = usePreferencesStore((state) => state.reducedMotion);
  const activeZone = mode === "hero" ? ZONE_BY_ID.sunlight : ZONE_BY_ID[zoneId];

  const moveToPreset = useCallback(
    (targetZone: ZoneId, immediate = false) => {
      const control = controls.current;
      if (!control) return;
      const preset = ZONE_CAMERA[targetZone];
      const duration = immediate
        ? 0
        : reducedMotion
          ? 0.15
          : mode === "hero"
            ? 2.4
            : 2.1;

      gsap.killTweensOf(camera.position);
      gsap.killTweensOf(control.target);
      gsap.to(camera.position, {
        x: preset.position[0],
        y: preset.position[1],
        z: preset.position[2],
        duration,
        ease: "power2.inOut",
        onUpdate: () => control.update(),
      });
      gsap.to(control.target, {
        x: preset.target[0],
        y: preset.target[1],
        z: preset.target[2],
        duration,
        ease: "power2.inOut",
        onUpdate: () => control.update(),
      });
      gsap.to(camera, {
        fov: preset.fov,
        duration,
        ease: "power2.inOut",
        onUpdate: () => {
          if ("updateProjectionMatrix" in camera) {
            (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
          }
        },
      });
    },
    [camera, mode, reducedMotion],
  );

  useEffect(() => {
    moveToPreset(activeZone.id);
    return () => {
      const control = controls.current;
      gsap.killTweensOf(camera.position);
      if (control) gsap.killTweensOf(control.target);
    };
  }, [activeZone.id, camera, moveToPreset]);

  useEffect(() => {
    const handleReset = () => moveToPreset(activeZone.id);
    window.addEventListener("abyss:reset-view", handleReset);
    return () => window.removeEventListener("abyss:reset-view", handleReset);
  }, [activeZone.id, moveToPreset]);

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableZoom={mode === "explorer"}
      enableRotate
      autoRotate={mode === "hero" && !reducedMotion}
      autoRotateSpeed={0.28}
      minDistance={mode === "hero" ? 11 : 7}
      maxDistance={mode === "hero" ? 24 : 22}
      minPolarAngle={Math.PI * 0.27}
      maxPolarAngle={Math.PI * 0.68}
      enableDamping
      dampingFactor={0.055}
      rotateSpeed={0.45}
      zoomSpeed={0.55}
      target={ZONE_CAMERA[activeZone.id].target}
    />
  );
}
