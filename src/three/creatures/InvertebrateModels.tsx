"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GlowSpot } from "./common";

interface ModelProps {
  accent: string;
}

function CurvedTendril({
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
    return new THREE.TubeGeometry(curve, 14, radius, 5, false);
  }, [points, radius]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        color={color}
        roughness={0.6}
        transparent
        opacity={opacity}
        depthWrite={opacity >= 1}
      />
    </mesh>
  );
}

export function JellyfishModel({ accent }: ModelProps) {
  const bell = useRef<THREE.Group>(null);
  const tendrils = useMemo(
    () =>
      Array.from({ length: 10 }).map((_, index) => {
        const angle = (index / 10) * Math.PI * 2;
        return {
          key: index,
          points: [
            [Math.cos(angle) * 0.48, -0.05, Math.sin(angle) * 0.48],
            [Math.cos(angle) * 0.57, -0.55, Math.sin(angle) * 0.57],
            [Math.cos(angle) * 0.42, -1.15, Math.sin(angle) * 0.42],
            [Math.cos(angle) * 0.58, -1.9, Math.sin(angle) * 0.58],
          ] as Array<[number, number, number]>,
        };
      }),
    [],
  );

  useFrame((state) => {
    if (!bell.current) return;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 0.85) * 0.055;
    bell.current.scale.set(pulse, 1 / pulse, pulse);
    bell.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
  });

  return (
    <group>
      <group ref={bell}>
        <mesh scale={[0.68, 0.48, 0.68]}>
          <sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
          <meshStandardMaterial
            color="#b44758"
            emissive={accent}
            emissiveIntensity={0.1}
            roughness={0.24}
            metalness={0.05}
            transparent
            opacity={0.58}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[0, -0.08, 0]} scale={[0.62, 0.18, 0.62]}>
          <sphereGeometry args={[1, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={0.8}
            transparent
            opacity={0.2}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.59, 0.015, 6, 32]} />
          <meshBasicMaterial color={accent} transparent opacity={0.55} toneMapped={false} />
        </mesh>
        {Array.from({ length: 10 }).map((_, index) => {
          const angle = (index / 10) * Math.PI * 2;
          return (
            <GlowSpot
              key={index}
              position={[Math.cos(angle) * 0.5, -0.03, Math.sin(angle) * 0.5]}
              color={accent}
              size={0.022}
              opacity={0.7}
            />
          );
        })}
      </group>
      {tendrils.map((tendril) => (
        <CurvedTendril
          key={tendril.key}
          points={tendril.points}
          radius={0.009}
          color="#d57f8c"
          opacity={0.55}
        />
      ))}
      <pointLight color={accent} intensity={0.55} distance={3.4} decay={2} />
    </group>
  );
}

export function SiphonophoreModel({ accent }: ModelProps) {
  const colony = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (colony.current) {
      colony.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.035;
      colony.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.23) * 0.025;
    }
  });

  return (
    <group ref={colony}>
      <mesh position={[0, 2.5, 0]} scale={[0.22, 0.35, 0.22]}>
        <sphereGeometry args={[1, 16, 10]} />
        <meshPhysicalMaterial
          color="#9f8aff"
          emissive={accent}
          emissiveIntensity={0.25}
          roughness={0.2}
          transparent
          opacity={0.62}
        />
      </mesh>
      <mesh position={[0, 1.8, 0]} scale={[0.06, 1.6, 0.06]}>
        <cylinderGeometry args={[0.8, 1, 1, 8]} />
        <meshStandardMaterial color="#715ac6" transparent opacity={0.65} />
      </mesh>
      {Array.from({ length: 12 }).map((_, index) => {
        const y = 2.2 - index * 0.38;
        const side = index % 2 === 0 ? 1 : -1;
        const x = side * (0.12 + (index % 3) * 0.04);
        return (
          <group key={index} position={[x, y, 0]}>
            <mesh rotation={[0, 0, side * 0.5]} scale={[0.15, 0.09, 0.12]}>
              <coneGeometry args={[1, 1.8, 8]} />
              <meshStandardMaterial
                color={index % 3 === 0 ? "#b4a6ff" : "#806bd4"}
                emissive={accent}
                emissiveIntensity={0.2}
                transparent
                opacity={0.68}
              />
            </mesh>
            <CurvedTendril
              points={[
                [0, 0, 0],
                [side * 0.22, -0.18, 0.08],
                [side * 0.3, -0.5, -0.05],
                [side * 0.18, -0.9, 0.12],
              ]}
              radius={0.006}
              color="#b8a3ff"
              opacity={0.45}
            />
            <GlowSpot
              position={[x > 0 ? 0.12 : -0.12, -0.05, 0]}
              color={accent}
              size={0.022}
              opacity={0.8}
            />
          </group>
        );
      })}
      <CurvedTendril
        points={[
          [0, 1.6, 0],
          [0.18, 0.2, -0.15],
          [-0.12, -1.1, 0.18],
          [0.22, -2.1, -0.12],
        ]}
        radius={0.006}
        color="#b6a4ff"
        opacity={0.4}
      />
      <pointLight color={accent} intensity={0.7} distance={4.5} decay={2} />
    </group>
  );
}

export function SeaCucumberModel({ accent }: ModelProps) {
  return (
    <group>
      <mesh rotation={[0, 0, 0.08]} scale={[1.0, 0.29, 0.31]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color="#c6a681" roughness={0.8} />
      </mesh>
      <mesh position={[0.35, 0.08, 0]} scale={[0.63, 0.24, 0.25]}>
        <sphereGeometry args={[1, 18, 10]} />
        <meshStandardMaterial color="#d7ba94" roughness={0.82} />
      </mesh>
      {Array.from({ length: 10 }).map((_, index) => (
        <mesh
          key={index}
          position={[-0.65 + index * 0.14, 0.23 + Math.sin(index * 1.7) * 0.05, Math.cos(index * 2) * 0.18]}
          rotation={[0, 0, Math.sin(index) * 0.3]}
        >
          <coneGeometry args={[0.035, 0.14, 5]} />
          <meshStandardMaterial color="#a88968" roughness={0.84} />
        </mesh>
      ))}
      {Array.from({ length: 6 }).map((_, index) => {
        const angle = (index / 6) * Math.PI * 2;
        return (
          <CurvedTendril
            key={index}
            points={[
              [0.82, 0.08, Math.sin(angle) * 0.15],
              [0.96, -0.06, Math.sin(angle) * 0.26],
              [1.05, 0.01, Math.sin(angle) * 0.36],
            ]}
            radius={0.012}
            color="#a9d0c2"
          />
        );
      })}
      <GlowSpot position={[-0.1, 0.2, 0.27]} color={accent} size={0.014} opacity={0.18} />
    </group>
  );
}

export function BrittleStarModel({ accent }: ModelProps) {
  const group = useRef<THREE.Group>(null);
  const arms = useMemo(
    () =>
      Array.from({ length: 5 }).map((_, index) => {
        const angle = (index / 5) * Math.PI * 2 + 0.3;
        return {
          key: index,
          points: [
            [0, 0.05, 0],
            [Math.cos(angle) * 0.4, 0.06, Math.sin(angle) * 0.4],
            [Math.cos(angle + 0.08) * 0.75, 0.04 + (index % 2) * 0.05, Math.sin(angle + 0.08) * 0.75],
            [Math.cos(angle + 0.16) * 1.05, 0.02, Math.sin(angle + 0.16) * 1.05],
          ] as Array<[number, number, number]>,
        };
      }),
    [],
  );

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.06;
    }
  });

  return (
    <group ref={group}>
      <mesh scale={[0.2, 0.08, 0.2]}>
        <sphereGeometry args={[1, 16, 8]} />
        <meshStandardMaterial color="#a08b64" roughness={0.78} />
      </mesh>
      {arms.map((arm) => (
        <group key={arm.key}>
          <CurvedTendril points={arm.points} radius={0.035} color="#ad996f" />
          <GlowSpot
            position={arm.points[arm.points.length - 1] as [number, number, number]}
            color={accent}
            size={0.018}
            opacity={0.35}
          />
        </group>
      ))}
      <mesh position={[0, 0.08, 0]}>
        <torusGeometry args={[0.08, 0.02, 5, 12]} />
        <meshStandardMaterial color="#806e4e" roughness={0.7} />
      </mesh>
    </group>
  );
}

export function AmphipodModel({ accent, variant = "abyssal" }: ModelProps & { variant?: "abyssal" | "hadal" }) {
  const legs = useRef<THREE.Group>(null);
  const baseColor = variant === "hadal" ? "#e5b08f" : "#d7c3a0";
  const darkColor = variant === "hadal" ? "#b47a5e" : "#a38e6d";

  useFrame((state) => {
    if (legs.current) {
      legs.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.2) * 0.035;
    }
  });

  return (
    <group>
      {Array.from({ length: 6 }).map((_, index) => (
        <mesh
          key={index}
          position={[0.38 - index * 0.18, 0.05 - Math.abs(index - 2.5) * 0.018, 0]}
          scale={[0.22, 0.17 - index * 0.012, 0.16 - index * 0.008]}
          rotation={[0, 0, -0.08 - index * 0.025]}
        >
          <sphereGeometry args={[1, 12, 8]} />
          <meshStandardMaterial color={index % 2 === 0 ? baseColor : darkColor} roughness={0.7} />
        </mesh>
      ))}
      <mesh position={[0.55, 0.08, 0]} scale={[0.18, 0.15, 0.17]}>
        <sphereGeometry args={[1, 14, 9]} />
        <meshStandardMaterial color={baseColor} roughness={0.68} />
      </mesh>
      <mesh position={[-0.78, 0.04, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.13, 0.35, 5]} />
        <meshStandardMaterial color={darkColor} roughness={0.72} />
      </mesh>
      <mesh position={[0.61, 0.13, 0.08]} scale={[0.025, 0.025, 0.025]}>
        <sphereGeometry args={[1, 8, 6]} />
        <meshStandardMaterial color="#090d0e" roughness={0.2} />
      </mesh>
      <mesh position={[0.61, 0.13, -0.08]} scale={[0.025, 0.025, 0.025]}>
        <sphereGeometry args={[1, 8, 6]} />
        <meshStandardMaterial color="#090d0e" roughness={0.2} />
      </mesh>
      <group ref={legs}>
        {Array.from({ length: 6 }).map((_, index) => (
          <group key={index} position={[0.28 - index * 0.18, -0.06, 0]}>
            <mesh position={[0, -0.11, 0.09]} rotation={[0.35, 0, 0.2]}>
              <cylinderGeometry args={[0.009, 0.013, 0.25, 5]} />
              <meshStandardMaterial color={darkColor} roughness={0.75} />
            </mesh>
            <mesh position={[0, -0.11, -0.09]} rotation={[-0.35, 0, -0.2]}>
              <cylinderGeometry args={[0.009, 0.013, 0.25, 5]} />
              <meshStandardMaterial color={darkColor} roughness={0.75} />
            </mesh>
          </group>
        ))}
      </group>
      <CurvedTendril
        points={[
          [0.66, 0.13, 0.08],
          [0.9, 0.3, 0.16],
          [1.06, 0.42, 0.1],
        ]}
        radius={0.006}
        color={darkColor}
      />
      <CurvedTendril
        points={[
          [0.66, 0.13, -0.08],
          [0.9, 0.28, -0.17],
          [1.04, 0.4, -0.11],
        ]}
        radius={0.006}
        color={darkColor}
      />
      <GlowSpot position={[0.2, -0.04, 0.15]} color={accent} size={0.012} opacity={0.4} />
    </group>
  );
}

export function XenophyophoreModel({ accent }: ModelProps) {
  const groups = useMemo(() => {
    return Array.from({ length: 9 }).map((_, index) => {
      const angle = (index / 9) * Math.PI * 2 + 0.4;
      const radius = 0.25 + (index % 3) * 0.15;
      return {
        angle,
        position: [Math.cos(angle) * radius, (index % 2) * 0.1 + 0.08, Math.sin(angle) * radius] as [
          number,
          number,
          number,
        ],
        scale: 0.16 + (index % 3) * 0.05,
      };
    });
  }, []);

  return (
    <group>
      <mesh scale={[0.34, 0.18, 0.34]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#b5a382" roughness={0.92} flatShading />
      </mesh>
      {groups.map((group, index) => (
        <group key={index}>
          <mesh position={group.position} scale={[group.scale, group.scale * 0.65, group.scale]}>
            <icosahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={index % 2 === 0 ? "#bda987" : "#988767"} roughness={0.94} flatShading />
          </mesh>
          <mesh
            position={[
              Math.cos(group.angle) * 0.46,
              0.04,
              Math.sin(group.angle) * 0.46,
            ]}
            rotation={[0.2, group.angle, 0.4]}
          >
            <cylinderGeometry args={[0.012, 0.028, 0.45, 4]} />
            <meshStandardMaterial color="#89795d" roughness={0.9} />
          </mesh>
          <GlowSpot
            position={[
              Math.cos(group.angle) * 0.32,
              0.18,
              Math.sin(group.angle) * 0.32,
            ]}
            color={accent}
            size={0.012}
            opacity={0.2}
          />
        </group>
      ))}
    </group>
  );
}

export function InvertebrateModels({ model, accent }: { model: string; accent: string }) {
  switch (model) {
    case "jellyfish":
      return <JellyfishModel accent={accent} />;
    case "siphonophore":
      return <SiphonophoreModel accent={accent} />;
    case "sea-cucumber":
      return <SeaCucumberModel accent={accent} />;
    case "brittle-star":
      return <BrittleStarModel accent={accent} />;
    case "amphipod":
      return <AmphipodModel accent={accent} variant="abyssal" />;
    case "hadal-amphipod":
      return <AmphipodModel accent={accent} variant="hadal" />;
    case "xenophyophore":
      return <XenophyophoreModel accent={accent} />;
    default:
      return null;
  }
}
