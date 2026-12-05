"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Eye, EyePair, Fin, GlowSpot } from "./common";

interface ModelProps {
  accent: string;
}

function Tube({
  points,
  radius,
  color,
  opacity = 1,
}: {
  points: Array<[number, number, number]>;
  radius: number;
  color: string;
  opacity?: number;
}) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      points.map((point) => new THREE.Vector3(...point)),
    );
    return new THREE.TubeGeometry(curve, 18, radius, 6, false);
  }, [points, radius]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        color={color}
        roughness={0.62}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  );
}

function OctopusArms({
  color,
  accent,
  count = 8,
  length = 1.1,
  spread = 0.6,
  startY = -0.05,
}: {
  color: string;
  accent: string;
  count?: number;
  length?: number;
  spread?: number;
  startY?: number;
}) {
  const arms = useMemo(
    () =>
      Array.from({ length: count }).map((_, index) => {
        const angle = (index / count) * Math.PI * 2;
        const startRadius = 0.16;
        const sx = Math.cos(angle) * startRadius;
        const sz = Math.sin(angle) * startRadius;
        return {
          key: index,
          points: [
            [sx, startY, sz],
            [Math.cos(angle) * spread * 0.55, startY - length * 0.36, Math.sin(angle) * spread * 0.55],
            [Math.cos(angle) * spread * 0.9, startY - length * 0.72, Math.sin(angle) * spread * 0.9],
            [Math.cos(angle) * spread * 1.1, startY - length, Math.sin(angle) * spread * 1.1],
          ] as Array<[number, number, number]>,
          color: index % 3 === 0 ? accent : color,
        };
      }),
    [accent, color, count, length, spread, startY],
  );

  return (
    <group>
      {arms.map((arm) => (
        <Tube
          key={arm.key}
          points={arm.points}
          radius={0.045}
          color={arm.color}
          opacity={0.96}
        />
      ))}
    </group>
  );
}

export function OctopusModel({ accent }: ModelProps) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.035;
    }
  });

  return (
    <group ref={group}>
      <mesh position={[0, 0.45, 0]} scale={[0.39, 0.5, 0.38]}>
        <sphereGeometry args={[1, 22, 16]} />
        <meshStandardMaterial color="#c16e64" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.16, 0]} scale={[0.47, 0.28, 0.44]}>
        <sphereGeometry args={[1, 22, 14]} />
        <meshStandardMaterial color="#b45e57" roughness={0.64} />
      </mesh>
      <Eye position={[-0.2, 0.5, 0.35]} size={0.055} />
      <Eye position={[0.2, 0.5, 0.35]} size={0.055} />
      <mesh position={[0, 0.37, 0.39]} rotation={[0, 0, 0]} scale={[0.18, 0.025, 0.04]}>
        <sphereGeometry args={[1, 10, 5]} />
        <meshStandardMaterial color="#6d3634" roughness={0.8} />
      </mesh>
      <OctopusArms color="#b45e57" accent={accent} length={1.05} spread={0.7} />
      <GlowSpot position={[-0.3, 0.3, 0.32]} color={accent} size={0.022} opacity={0.5} />
      <GlowSpot position={[0.3, 0.3, 0.32]} color={accent} size={0.022} opacity={0.5} />
    </group>
  );
}

export function VampireSquidModel({ accent }: ModelProps) {
  const cloak = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (cloak.current) {
      cloak.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.055;
    }
  });

  return (
    <group>
      <mesh scale={[0.46, 0.52, 0.4]}>
        <sphereGeometry args={[1, 20, 14]} />
        <meshStandardMaterial color="#4c1d37" roughness={0.6} />
      </mesh>
      <mesh position={[-0.08, 0.1, 0]} scale={[0.48, 0.62, 0.42]} rotation={[0, 0, 0.15]}>
        <sphereGeometry args={[1, 20, 14]} />
        <meshStandardMaterial color="#37152a" roughness={0.72} />
      </mesh>
      <group ref={cloak} position={[-0.1, -0.05, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} position={[-0.4, 0, 0]}>
          <coneGeometry args={[0.62, 1.3, 16, 1, true]} />
          <meshStandardMaterial
            color="#50233c"
            roughness={0.65}
            side={THREE.DoubleSide}
            transparent
            opacity={0.78}
          />
        </mesh>
        {Array.from({ length: 8 }).map((_, index) => {
          const angle = (index / 8) * Math.PI * 2;
          return (
            <mesh
              key={index}
              position={[-0.78, Math.cos(angle) * 0.31, Math.sin(angle) * 0.31]}
              rotation={[0, 0, -0.4]}
            >
              <coneGeometry args={[0.04, 0.85, 6]} />
              <meshStandardMaterial color="#5c2b46" roughness={0.65} />
            </mesh>
          );
        })}
      </group>
      <Eye position={[0.34, 0.11, 0.31]} size={0.09} iris="#a8e7ff" />
      <Eye position={[0.34, 0.11, -0.31]} size={0.09} iris="#a8e7ff" />
      <Fin width={0.34} height={0.4} color="#5f2a48" position={[-0.15, 0.35, 0]} rotation={[0, 0, -0.3]} opacity={0.85} />
      <GlowSpot position={[-0.02, -0.45, 0.5]} color={accent} size={0.045} />
      <GlowSpot position={[-0.48, -0.35, 0.38]} color={accent} size={0.035} />
      <GlowSpot position={[-0.48, -0.35, -0.38]} color={accent} size={0.035} />
    </group>
  );
}

export function GiantSquidModel({ accent }: ModelProps) {
  const arms = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (arms.current) {
      arms.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.35) * 0.045;
      arms.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.22) * 0.025;
    }
  });

  return (
    <group>
      <mesh position={[-0.3, 0, 0]} scale={[1.5, 0.4, 0.38]}>
        <sphereGeometry args={[1, 24, 14]} />
        <meshStandardMaterial color="#8a4552" roughness={0.6} />
      </mesh>
      <mesh position={[-1.6, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 0.72, 0.72]}>
        <coneGeometry args={[0.34, 1.5, 14]} />
        <meshStandardMaterial color="#7c3d49" roughness={0.62} />
      </mesh>
      <mesh position={[0.78, 0.01, 0]} scale={[0.48, 0.36, 0.34]}>
        <sphereGeometry args={[1, 18, 12]} />
        <meshStandardMaterial color="#925361" roughness={0.56} />
      </mesh>
      <Fin width={0.55} height={0.8} color="#874754" position={[-2.05, 0.1, 0]} rotation={[0, 0, -0.5]} opacity={0.9} />
      <Fin width={0.55} height={0.8} color="#874754" position={[-2.05, -0.1, 0]} rotation={[0, 0, 0.5]} opacity={0.9} />
      <Eye position={[0.88, 0.12, 0.28]} size={0.14} iris="#d7dcda" pupil="#101214" />
      <Eye position={[0.88, 0.12, -0.28]} size={0.14} iris="#d7dcda" pupil="#101214" />
      <group ref={arms} position={[1.05, -0.02, 0]}>
        {Array.from({ length: 8 }).map((_, index) => {
          const angle = (index / 8) * Math.PI * 2;
          const spread = index % 2 === 0 ? 0.6 : 0.35;
          return (
            <Tube
              key={index}
              points={[
                [0, Math.sin(angle) * 0.12, Math.cos(angle) * 0.12],
                [0.6, Math.sin(angle) * spread * 0.6, Math.cos(angle) * spread * 0.6],
                [1.2, Math.sin(angle) * spread, Math.cos(angle) * spread],
                [1.7, Math.sin(angle) * spread * 1.35, Math.cos(angle) * spread * 1.35],
              ]}
              radius={0.055}
              color="#9a5663"
            />
          );
        })}
        <Tube
          points={[
            [0, 0.06, -0.05],
            [0.65, -0.2, -0.22],
            [1.35, -0.5, -0.35],
            [2.2, -0.72, -0.4],
          ]}
          radius={0.032}
          color="#a76672"
        />
        <Tube
          points={[
            [0, -0.04, 0.06],
            [0.65, 0.25, 0.2],
            [1.35, 0.48, 0.3],
            [2.05, 0.7, 0.34],
          ]}
          radius={0.032}
          color="#a76672"
        />
      </group>
      {[0.5, 0.25, -0.5].map((x, index) => (
        <GlowSpot key={index} position={[x, 0.28, 0.33]} color={accent} size={0.022} opacity={0.65} />
      ))}
    </group>
  );
}

export function DumboOctopusModel({ accent }: ModelProps) {
  const leftFin = useRef<THREE.Group>(null);
  const rightFin = useRef<THREE.Group>(null);

  useFrame((state) => {
    const flap = Math.sin(state.clock.elapsedTime * 0.9) * 0.18;
    if (leftFin.current) leftFin.current.rotation.z = 0.15 + flap;
    if (rightFin.current) rightFin.current.rotation.z = -0.15 - flap;
  });

  return (
    <group>
      <mesh position={[0, 0.22, 0]} scale={[0.4, 0.47, 0.37]}>
        <sphereGeometry args={[1, 20, 14]} />
        <meshStandardMaterial color="#d9809d" roughness={0.68} transparent opacity={0.93} />
      </mesh>
      <group ref={leftFin} position={[-0.3, 0.38, 0]}>
        <mesh position={[-0.25, 0, 0]} scale={[0.28, 0.16, 0.06]} rotation={[0, 0, -0.4]}>
          <sphereGeometry args={[1, 14, 8]} />
          <meshStandardMaterial color="#e98ba8" roughness={0.7} transparent opacity={0.9} />
        </mesh>
      </group>
      <group ref={rightFin} position={[0.3, 0.38, 0]}>
        <mesh position={[0.25, 0, 0]} scale={[0.28, 0.16, 0.06]} rotation={[0, 0, 0.4]}>
          <sphereGeometry args={[1, 14, 8]} />
          <meshStandardMaterial color="#e98ba8" roughness={0.7} transparent opacity={0.9} />
        </mesh>
      </group>
      <Eye position={[-0.18, 0.27, 0.32]} size={0.055} iris="#eefcff" />
      <Eye position={[0.18, 0.27, 0.32]} size={0.055} iris="#eefcff" />
      <OctopusArms color="#d9809d" accent={accent} length={0.68} spread={0.48} startY={-0.18} />
      <GlowSpot position={[0, 0.17, 0.36]} color={accent} size={0.018} opacity={0.6} />
    </group>
  );
}

export function CephalopodModels({ model, accent }: { model: string; accent: string }) {
  if (model === "vampire-squid") return <VampireSquidModel accent={accent} />;
  if (model === "giant-squid") return <GiantSquidModel accent={accent} />;
  if (model === "dumbo-octopus") return <DumboOctopusModel accent={accent} />;
  if (model === "octopus") return <OctopusModel accent={accent} />;
  return null;
}
