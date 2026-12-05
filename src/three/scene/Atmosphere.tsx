"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { OceanZone } from "@/types";

const vertexShader = /* glsl */ `
  varying vec3 vWorldPosition;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uTop;
  uniform vec3 uBottom;
  uniform vec3 uGlow;
  uniform float uTime;
  uniform float uLight;
  varying vec3 vWorldPosition;

  void main() {
    float h = clamp((normalize(vWorldPosition).y + 1.0) * 0.5, 0.0, 1.0);
    vec3 colour = mix(uBottom, uTop, pow(h, 1.6));
    float aurora = sin(vWorldPosition.x * 0.12 + uTime * 0.07) *
      sin(vWorldPosition.z * 0.1 - uTime * 0.05);
    colour += uGlow * aurora * 0.035 * uLight;
    float surface = smoothstep(0.62, 1.0, h);
    colour += uGlow * surface * uLight * 0.22;
    gl_FragColor = vec4(colour, 1.0);
  }
`;

export function Atmosphere({ zone }: { zone: OceanZone }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const lightLevel = zone.id === "sunlight" ? 1 : zone.id === "twilight" ? 0.55 : 0.18;

  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color(zone.gradient.top) },
      uBottom: { value: new THREE.Color(zone.gradient.bottom) },
      uGlow: { value: new THREE.Color(zone.gradient.light) },
      uTime: { value: 0 },
      uLight: { value: lightLevel },
    }),
    [lightLevel, zone.gradient.bottom, zone.gradient.light, zone.gradient.top],
  );

  useFrame((state) => {
    if (material.current) {
      material.current.uniforms.uTime!.value = state.clock.elapsedTime;
    }
  });

  return (
    <>
      <color attach="background" args={[zone.gradient.fog]} />
      <fogExp2 attach="fog" args={[zone.gradient.fog, 0.036]} />
      <mesh scale={[1, 1, 1]} frustumCulled={false} renderOrder={-10}>
        <sphereGeometry args={[55, 32, 24]} />
        <shaderMaterial
          ref={material}
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          side={THREE.BackSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </>
  );
}
