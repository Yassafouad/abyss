"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Eye, EyePair, Fin, GlowSpot, TailFan } from "./common";

interface ModelProps {
  accent: string;
}

export function ClownfishModel({ accent }: ModelProps) {
  return (
    <group>
      <mesh scale={[0.56, 0.3, 0.23]}>
        <sphereGeometry args={[1, 20, 14]} />
        <meshStandardMaterial color="#f47b36" roughness={0.52} />
      </mesh>
      <mesh position={[-0.03, -0.05, 0]} scale={[0.5, 0.18, 0.22]}>
        <sphereGeometry args={[1, 16, 10]} />
        <meshStandardMaterial color="#f99a4b" roughness={0.55} />
      </mesh>
      {[0.18, -0.2].map((x, index) => (
        <mesh key={index} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.245, 0.032, 6, 22]} />
          <meshStandardMaterial color="#f7f0de" roughness={0.6} />
        </mesh>
      ))}
      <Fin width={0.26} height={0.3} color="#ef6e2f" position={[-0.05, 0.22, 0]} rotation={[0, 0, -0.2]} />
      <Fin width={0.2} height={0.2} color="#ef6e2f" position={[0.05, -0.2, 0]} rotation={[0, 0, Math.PI]} />
      <Fin
        width={0.25}
        height={0.15}
        color="#f4873f"
        position={[0.13, -0.08, 0.22]}
        rotation={[Math.PI / 2, 0.2, -0.5]}
      />
      <Fin
        width={0.25}
        height={0.15}
        color="#f4873f"
        position={[0.13, -0.08, -0.22]}
        rotation={[Math.PI / 2, -0.2, 0.5]}
      />
      <TailFan color="#f4863a" position={[-0.59, 0, 0]} size={0.4} />
      <EyePair x={0.4} y={0.09} z={0.185} size={0.045} />
      <mesh position={[0.55, 0.01, 0]} scale={[0.06, 0.02, 0.07]}>
        <sphereGeometry args={[1, 8, 5]} />
        <meshStandardMaterial color="#d75a29" roughness={0.7} />
      </mesh>
      <GlowSpot position={[0.25, -0.21, 0.15]} color={accent} size={0.015} opacity={0.35} />
    </group>
  );
}

export function LanternfishModel({ accent }: ModelProps) {
  return (
    <group>
      <mesh scale={[0.56, 0.25, 0.19]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color="#213042" roughness={0.48} metalness={0.18} />
      </mesh>
      <mesh position={[-0.05, -0.08, 0]} scale={[0.46, 0.12, 0.13]}>
        <sphereGeometry args={[1, 16, 8]} />
        <meshStandardMaterial color="#adc3cf" roughness={0.36} metalness={0.42} />
      </mesh>
      <Fin width={0.2} height={0.24} color="#334b5e" position={[-0.08, 0.17, 0]} rotation={[0, 0, -0.25]} />
      <Fin
        width={0.2}
        height={0.13}
        color="#2b4052"
        position={[0.15, -0.08, 0.16]}
        rotation={[Math.PI / 2, 0, -0.5]}
      />
      <Fin
        width={0.2}
        height={0.13}
        color="#2b4052"
        position={[0.15, -0.08, -0.16]}
        rotation={[Math.PI / 2, 0, 0.5]}
      />
      <TailFan color="#375266" position={[-0.56, 0, 0]} size={0.35} />
      <EyePair x={0.38} y={0.06} z={0.16} size={0.064} iris="#d7e6e8" />
      {Array.from({ length: 7 }).map((_, index) => (
        <GlowSpot
          key={index}
          position={[-0.34 + index * 0.11, -0.19 - Math.sin(index * 0.8) * 0.01, 0.12]}
          color={accent}
          size={0.018 + (index % 2) * 0.004}
          opacity={0.8}
        />
      ))}
      {Array.from({ length: 6 }).map((_, index) => (
        <GlowSpot
          key={`side-${index}`}
          position={[-0.28 + index * 0.1, 0.01, 0.188]}
          color="#c8f8ff"
          size={0.008}
          opacity={0.6}
        />
      ))}
    </group>
  );
}

export function HatchetfishModel({ accent }: ModelProps) {
  return (
    <group>
      <mesh scale={[0.35, 0.46, 0.13]}>
        <sphereGeometry args={[1, 18, 12]} />
        <meshStandardMaterial color="#a9c2c9" roughness={0.32} metalness={0.48} />
      </mesh>
      <mesh position={[0, -0.12, 0]} scale={[0.31, 0.36, 0.135]}>
        <sphereGeometry args={[1, 18, 12]} />
        <meshStandardMaterial color="#d4e0df" roughness={0.38} metalness={0.36} transparent opacity={0.9} />
      </mesh>
      <Fin width={0.18} height={0.18} color="#92adb5" position={[-0.03, 0.3, 0]} rotation={[0, 0, -0.2]} />
      <Fin
        width={0.22}
        height={0.12}
        color="#93aeb6"
        position={[0.04, -0.2, 0.12]}
        rotation={[Math.PI / 2, 0, -0.3]}
      />
      <TailFan color="#8ba6ae" position={[-0.4, -0.06, 0]} size={0.25} />
      <Eye position={[0.23, 0.3, 0.1]} size={0.072} iris="#d9edf1" />
      <Eye position={[0.23, 0.3, -0.1]} size={0.072} iris="#d9edf1" />
      <mesh position={[0.33, 0.15, 0]} scale={[0.03, 0.04, 0.08]}>
        <sphereGeometry args={[1, 8, 5]} />
        <meshStandardMaterial color="#6f8790" roughness={0.6} />
      </mesh>
      {Array.from({ length: 7 }).map((_, index) => (
        <GlowSpot
          key={index}
          position={[-0.24 + index * 0.07, -0.38, 0.06]}
          color={index % 2 === 0 ? accent : "#d8fbff"}
          size={0.016}
          opacity={0.75}
        />
      ))}
    </group>
  );
}

export function SwordfishModel({ accent }: ModelProps) {
  return (
    <group>
      <mesh scale={[1.06, 0.29, 0.25]}>
        <sphereGeometry args={[1, 22, 14]} />
        <meshStandardMaterial color="#34566b" roughness={0.4} metalness={0.22} />
      </mesh>
      <mesh position={[0.15, -0.1, 0]} scale={[0.92, 0.14, 0.22]}>
        <sphereGeometry args={[1, 18, 10]} />
        <meshStandardMaterial color="#a9c4cf" roughness={0.35} metalness={0.28} />
      </mesh>
      <mesh position={[1.66, 0.01, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.055, 1.4, 7]} />
        <meshStandardMaterial color="#223c4d" roughness={0.42} metalness={0.2} />
      </mesh>
      <Fin width={0.58} height={0.7} color="#2e5063" position={[-0.18, 0.26, 0]} rotation={[0, 0, -0.4]} />
      <Fin width={0.28} height={0.45} color="#2d4b5d" position={[-0.5, -0.2, 0]} rotation={[0, 0, Math.PI + 0.35]} />
      <Fin
        width={0.48}
        height={0.16}
        color="#2c4c5f"
        position={[0.32, -0.16, 0.2]}
        rotation={[Math.PI / 2, 0, -0.38]}
      />
      <Fin
        width={0.48}
        height={0.16}
        color="#2c4c5f"
        position={[0.32, -0.16, -0.2]}
        rotation={[Math.PI / 2, 0, 0.38]}
      />
      <TailFan color="#29495b" position={[-1.1, 0, 0]} size={0.62} rotation={[0, 0, Math.PI / 2]} />
      <EyePair x={0.92} y={0.11} z={0.17} size={0.05} />
      <mesh position={[0.72, -0.03, 0]} scale={[0.14, 0.02, 0.1]}>
        <sphereGeometry args={[1, 8, 4]} />
        <meshStandardMaterial color="#182d3a" roughness={0.6} />
      </mesh>
      <GlowSpot position={[0.3, 0.15, 0.19]} color={accent} size={0.018} opacity={0.3} />
    </group>
  );
}

export function AnglerfishModel({ accent }: ModelProps) {
  const lure = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (lure.current) {
      lure.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
    }
  });

  return (
    <group>
      <mesh scale={[0.58, 0.52, 0.45]}>
        <sphereGeometry args={[1, 20, 14]} />
        <meshStandardMaterial color="#16141a" roughness={0.68} />
      </mesh>
      <mesh position={[0.18, -0.19, 0]} scale={[0.45, 0.27, 0.4]} rotation={[0, 0, -0.1]}>
        <sphereGeometry args={[1, 18, 12]} />
        <meshStandardMaterial color="#22141a" roughness={0.72} />
      </mesh>
      <mesh position={[0.63, -0.08, 0]} rotation={[0, Math.PI / 2, 0]} scale={[1, 0.9, 1]}>
        <circleGeometry args={[0.27, 24]} />
        <meshBasicMaterial color="#080508" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.64, -0.05, 0]} rotation={[0, Math.PI / 2, 0]} scale={[1, 0.85, 1]}>
        <torusGeometry args={[0.27, 0.022, 6, 22]} />
        <meshStandardMaterial color="#403136" roughness={0.7} />
      </mesh>
      {Array.from({ length: 10 }).map((_, index) => {
        const angle = (index / 10) * Math.PI * 2;
        return (
          <mesh
            key={index}
            position={[0.65, Math.sin(angle) * 0.22, Math.cos(angle) * 0.24]}
            rotation={[0, 0, -Math.PI / 2]}
          >
            <coneGeometry args={[0.022, 0.11, 4]} />
            <meshStandardMaterial color="#e9e2d2" roughness={0.4} />
          </mesh>
        );
      })}
      <Eye position={[0.33, 0.24, 0.31]} size={0.045} iris="#2d3d34" pupil="#d4f4df" />
      <Eye position={[0.33, 0.24, -0.31]} size={0.045} iris="#2d3d34" pupil="#d4f4df" />
      <Fin width={0.18} height={0.28} color="#1f1b20" position={[-0.36, 0.20, 0]} rotation={[0, 0, 0.6]} />
      <Fin
        width={0.22}
        height={0.14}
        color="#1f1b20"
        position={[-0.08, -0.28, 0.26]}
        rotation={[Math.PI / 2, 0, -0.4]}
      />
      <TailFan color="#18151a" position={[-0.58, -0.03, 0]} size={0.4} />
      <group ref={lure}>
        <mesh position={[0.16, 0.55, 0]} rotation={[0, 0, -0.7]}>
          <cylinderGeometry args={[0.012, 0.02, 0.62, 6]} />
          <meshStandardMaterial color="#2b2229" roughness={0.8} />
        </mesh>
        <mesh position={[0.38, 0.8, 0]}>
          <sphereGeometry args={[0.07, 12, 10]} />
          <meshBasicMaterial color={accent} toneMapped={false} />
        </mesh>
        <pointLight position={[0.38, 0.8, 0]} color={accent} intensity={0.8} distance={3} decay={2} />
      </group>
      <GlowSpot position={[-0.15, -0.22, 0.39]} color={accent} size={0.02} opacity={0.4} />
    </group>
  );
}

export function GulperEelModel({ accent }: ModelProps) {
  const tail = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (tail.current) {
      tail.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.7) * 0.08;
    }
  });

  return (
    <group>
      <mesh position={[0.18, 0.05, 0]} scale={[0.46, 0.35, 0.34]} rotation={[0, 0, -0.12]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color="#262131" roughness={0.64} transparent opacity={0.94} />
      </mesh>
      <mesh position={[0.55, 0.02, 0]} rotation={[0, Math.PI / 2, 0]} scale={[1.15, 0.82, 1]}>
        <circleGeometry args={[0.36, 26]} />
        <meshBasicMaterial color="#08060b" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.56, 0.02, 0]} rotation={[0, Math.PI / 2, 0]} scale={[1.1, 0.82, 1]}>
        <torusGeometry args={[0.36, 0.03, 6, 28]} />
        <meshStandardMaterial color="#443849" roughness={0.72} />
      </mesh>
      <mesh position={[0.76, -0.14, 0]} scale={[0.35, 0.34, 0.35]}>
        <sphereGeometry args={[1, 18, 12]} />
        <meshStandardMaterial color="#1f1a28" roughness={0.72} />
      </mesh>
      <Eye position={[0.48, 0.24, 0.22]} size={0.04} iris="#aabac2" />
      <group ref={tail}>
        <mesh position={[-1.1, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.17, 2.5, 10]} />
          <meshStandardMaterial color="#292334" roughness={0.7} transparent opacity={0.92} />
        </mesh>
        <Fin width={0.22} height={0.2} color="#2a2433" position={[-1.8, 0.06, 0]} rotation={[0, 0, -0.4]} opacity={0.75} />
      </group>
      <GlowSpot position={[-2.34, -0.01, 0]} color={accent} size={0.065} opacity={0.95} />
      <pointLight position={[-2.34, 0, 0]} color={accent} intensity={0.4} distance={2.5} decay={2} />
      <mesh position={[0.3, -0.23, 0.31]} scale={[0.015, 0.09, 0.005]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={accent} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export function GrenadierModel({ accent }: ModelProps) {
  return (
    <group>
      <mesh position={[0.85, 0.02, 0]} scale={[0.5, 0.38, 0.34]}>
        <sphereGeometry args={[1, 18, 12]} />
        <meshStandardMaterial color="#9a8f7e" roughness={0.66} />
      </mesh>
      <mesh position={[0.15, -0.01, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 1]}>
        <coneGeometry args={[0.28, 2.3, 12]} />
        <meshStandardMaterial color="#897f70" roughness={0.68} />
      </mesh>
      <mesh position={[0.25, 0.07, 0]} scale={[1.15, 0.18, 0.2]}>
        <sphereGeometry args={[1, 16, 8]} />
        <meshStandardMaterial color="#a79d8d" roughness={0.64} />
      </mesh>
      <Eye position={[1.12, 0.16, 0.24]} size={0.08} iris="#d2e5e4" pupil="#101619" />
      <Eye position={[1.12, 0.16, -0.24]} size={0.08} iris="#d2e5e4" pupil="#101619" />
      <Fin width={0.3} height={0.5} color="#756d60" position={[0.45, 0.3, 0]} rotation={[0, 0, -0.5]} />
      <Fin
        width={0.32}
        height={0.3}
        color="#756d60"
        position={[-0.55, -0.14, 0.18]}
        rotation={[Math.PI / 2, 0, -0.25]}
      />
      <TailFan color="#736b5f" position={[-1.65, -0.01, 0]} size={0.3} />
      <mesh position={[1.12, -0.32, 0]} rotation={[0, 0, 0.2]}>
        <cylinderGeometry args={[0.008, 0.01, 0.3, 5]} />
        <meshStandardMaterial color="#6e6559" roughness={0.8} />
      </mesh>
      <mesh position={[1.25, -0.04, 0]} scale={[0.08, 0.025, 0.12]}>
        <sphereGeometry args={[1, 8, 5]} />
        <meshStandardMaterial color="#5c5248" roughness={0.8} />
      </mesh>
      <GlowSpot position={[0.45, -0.24, 0.3]} color={accent} size={0.015} opacity={0.35} />
    </group>
  );
}

export function SnailfishModel({ accent }: ModelProps) {
  return (
    <group>
      <mesh position={[0.3, 0.02, 0]} scale={[0.62, 0.36, 0.3]}>
        <sphereGeometry args={[1, 20, 14]} />
        <meshStandardMaterial color="#cdaeba" roughness={0.68} transparent opacity={0.88} />
      </mesh>
      <mesh position={[-0.55, -0.01, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.24, 1.25, 12]} />
        <meshStandardMaterial color="#bd9caa" roughness={0.68} transparent opacity={0.86} />
      </mesh>
      <mesh position={[0.35, -0.06, 0]} scale={[0.48, 0.17, 0.28]}>
        <sphereGeometry args={[1, 18, 10]} />
        <meshStandardMaterial color="#e3c8d2" roughness={0.64} transparent opacity={0.82} />
      </mesh>
      <Eye position={[0.63, 0.12, 0.23]} size={0.035} iris="#d5e8e8" pupil="#131719" />
      <Eye position={[0.63, 0.12, -0.23]} size={0.035} iris="#d5e8e8" pupil="#131719" />
      <Fin width={0.24} height={0.26} color="#d5b6c2" position={[0.12, 0.3, 0]} rotation={[0, 0, -0.2]} opacity={0.8} />
      <Fin
        width={0.35}
        height={0.18}
        color="#d5b6c2"
        position={[-0.1, -0.16, 0.22]}
        rotation={[Math.PI / 2, 0, -0.3]}
        opacity={0.8}
      />
      <TailFan color="#d0b0bc" position={[-1.2, 0, 0]} size={0.3} rotation={[0, 0, Math.PI / 2]} />
      <mesh position={[0.88, -0.01, 0]} scale={[0.04, 0.025, 0.09]}>
        <sphereGeometry args={[1, 8, 5]} />
        <meshStandardMaterial color="#8c6979" roughness={0.7} />
      </mesh>
      <GlowSpot position={[0.2, -0.22, 0.28]} color={accent} size={0.015} opacity={0.4} />
      <GlowSpot position={[-0.2, -0.16, 0.2]} color={accent} size={0.012} opacity={0.3} />
    </group>
  );
}

export function FishModels({ model, accent }: { model: string; accent: string }) {
  switch (model) {
    case "clownfish":
      return <ClownfishModel accent={accent} />;
    case "lanternfish":
      return <LanternfishModel accent={accent} />;
    case "hatchetfish":
      return <HatchetfishModel accent={accent} />;
    case "swordfish":
      return <SwordfishModel accent={accent} />;
    case "anglerfish":
      return <AnglerfishModel accent={accent} />;
    case "gulper-eel":
      return <GulperEelModel accent={accent} />;
    case "grenadier":
      return <GrenadierModel accent={accent} />;
    case "snailfish":
      return <SnailfishModel accent={accent} />;
    default:
      return null;
  }
}
