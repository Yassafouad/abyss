"use client";

import { useMemo } from "react";
import * as THREE from "three";

export function Fin({
  width,
  height,
  color,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  opacity = 1,
  curve = 0.15,
}: {
  width: number;
  height: number;
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  opacity?: number;
  curve?: number;
}) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-width * 0.2, 0);
    shape.quadraticCurveTo(width * 0.35, height * 0.25, width * 0.35, height);
    shape.quadraticCurveTo(width * 0.05, height * 0.7, -width * 0.35, height * 0.12);
    shape.quadraticCurveTo(-width * 0.2, height * curve, -width * 0.2, 0);
    return new THREE.ShapeGeometry(shape, 5);
  }, [curve, height, width]);

  return (
    <mesh geometry={geometry} position={position} rotation={rotation}>
      <meshStandardMaterial
        color={color}
        roughness={0.72}
        metalness={0.02}
        side={THREE.DoubleSide}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  );
}

export function TailFan({
  color,
  position = [0, 0, 0],
  size = 0.5,
  rotation = [0, 0, 0],
}: {
  color: string;
  position?: [number, number, number];
  size?: number;
  rotation?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh rotation={[0, 0, 0.55]} position={[0, 0.05, 0]}>
        <coneGeometry args={[size * 0.45, size, 3]} />
        <meshStandardMaterial color={color} roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[0, 0, -0.55]} position={[0, -0.05, 0]}>
        <coneGeometry args={[size * 0.45, size, 3]} />
        <meshStandardMaterial color={color} roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export function Eye({
  position,
  size = 0.055,
  pupil = "#061116",
  iris = "#c9eef2",
}: {
  position: [number, number, number];
  size?: number;
  pupil?: string;
  iris?: string;
}) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[size, 12, 10]} />
        <meshStandardMaterial color={iris} roughness={0.25} metalness={0.15} />
      </mesh>
      <mesh position={[size * 0.62, 0, 0]}>
        <sphereGeometry args={[size * 0.56, 10, 8]} />
        <meshStandardMaterial color={pupil} roughness={0.15} />
      </mesh>
      <mesh position={[size * 0.82, size * 0.22, size * 0.25]}>
        <sphereGeometry args={[size * 0.18, 6, 5]} />
        <meshBasicMaterial color="#eafffa" />
      </mesh>
    </group>
  );
}

export function EyePair({
  x,
  y,
  z,
  size = 0.055,
  iris,
}: {
  x: number;
  y: number;
  z: number;
  size?: number;
  iris?: string;
}) {
  return (
    <>
      <Eye position={[x, y, z]} size={size} iris={iris} />
      <Eye position={[x, y, -z]} size={size} iris={iris} />
    </>
  );
}

export function GlowSpot({
  position,
  color,
  size = 0.035,
  opacity = 0.9,
}: {
  position: [number, number, number];
  color: string;
  size?: number;
  opacity?: number;
}) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[size, 8, 6]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        toneMapped={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export function Teeth({
  count = 6,
  radius = 0.32,
  start = -1.25,
  end = 1.25,
  color = "#e7e2d4",
  y = 0,
  z = 0,
}: {
  count?: number;
  radius?: number;
  start?: number;
  end?: number;
  color?: string;
  y?: number;
  z?: number;
}) {
  return (
    <group position={[0, y, z]}>
      {Array.from({ length: count }).map((_, index) => {
        const angle = start + ((end - start) * index) / Math.max(1, count - 1);
        return (
          <mesh
            key={index}
            position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
            rotation={[0, -angle, Math.PI]}
          >
            <coneGeometry args={[0.026, 0.12, 4]} />
            <meshStandardMaterial color={color} roughness={0.35} />
          </mesh>
        );
      })}
    </group>
  );
}

export function usePulse(amount: number, speed: number) {
  return useMemo(() => {
    let time = 0;
    return {
      value: () => 1 + Math.sin(time * speed) * amount,
      update: (delta: number) => {
        time += delta;
      },
    };
  }, [amount, speed]);
}
