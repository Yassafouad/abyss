"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { EyePair, Fin, TailFan } from "./common";

interface ModelProps {
  accent: string;
}

function Shell() {
  return (
    <group>
      <mesh scale={[0.74, 0.36, 0.56]} castShadow>
        <sphereGeometry args={[1, 20, 14]} />
        <meshStandardMaterial color="#4f6f4a" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.23, 0]} scale={[0.59, 0.18, 0.43]}>
        <sphereGeometry args={[1, 20, 10]} />
        <meshStandardMaterial color="#7c8d5f" roughness={0.82} />
      </mesh>
      {(
        [
          [0, 0.36, 0, 0.11],
          [0.27, 0.35, 0, 0.08],
          [-0.27, 0.35, 0, 0.08],
          [0.13, 0.33, 0.2, 0.07],
          [-0.13, 0.33, -0.2, 0.07],
        ] satisfies Array<[number, number, number, number]>
      ).map(([x, y, z, size], index) => (
        <mesh
          key={index}
          position={[x, y + 0.02, z]}
          rotation={[-Math.PI / 2, 0, index * 0.7]}
        >
          <circleGeometry args={[size, 6]} />
          <meshStandardMaterial
            color="#3d5139"
            side={THREE.DoubleSide}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

export function TurtleModel({ accent }: ModelProps) {
  const leftFlipper = useRef<THREE.Group>(null);
  const rightFlipper = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (leftFlipper.current) leftFlipper.current.rotation.z = 0.18 + Math.sin(time * 1.4) * 0.2;
    if (rightFlipper.current) rightFlipper.current.rotation.z = -0.18 - Math.sin(time * 1.4) * 0.2;
  });

  return (
    <group>
      <Shell />
      <group position={[0.74, 0.05, 0]}>
        <mesh position={[0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.13, 0.17, 0.28, 10]} />
          <meshStandardMaterial color="#6f8c63" roughness={0.8} />
        </mesh>
        <mesh position={[0.34, 0.07, 0]} scale={[0.24, 0.18, 0.21]}>
          <sphereGeometry args={[1, 14, 10]} />
          <meshStandardMaterial color="#78926a" roughness={0.72} />
        </mesh>
        <EyePair x={0.46} y={0.13} z={0.135} size={0.035} />
        <mesh position={[0.55, 0.03, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.105, 0.13, 8]} />
          <meshStandardMaterial color="#5c7352" roughness={0.8} />
        </mesh>
      </group>
      <group ref={rightFlipper} position={[0.3, -0.05, 0.42]}>
        <mesh rotation={[0.2, -0.35, -0.1]} scale={[0.52, 0.055, 0.21]}>
          <sphereGeometry args={[1, 12, 7]} />
          <meshStandardMaterial color="#58724e" roughness={0.8} />
        </mesh>
      </group>
      <group ref={leftFlipper} position={[0.3, -0.05, -0.42]}>
        <mesh rotation={[-0.2, -0.35, -0.1]} scale={[0.52, 0.055, 0.21]}>
          <sphereGeometry args={[1, 12, 7]} />
          <meshStandardMaterial color="#58724e" roughness={0.8} />
        </mesh>
      </group>
      <mesh position={[-0.35, -0.06, 0.33]} rotation={[0.1, 0.5, 0.1]} scale={[0.28, 0.045, 0.14]}>
        <sphereGeometry args={[1, 10, 6]} />
        <meshStandardMaterial color="#536d4a" roughness={0.82} />
      </mesh>
      <mesh position={[-0.35, -0.06, -0.33]} rotation={[-0.1, 0.5, 0.1]} scale={[0.28, 0.045, 0.14]}>
        <sphereGeometry args={[1, 10, 6]} />
        <meshStandardMaterial color="#536d4a" roughness={0.82} />
      </mesh>
      <mesh position={[-0.8, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.06, 0.22, 6]} />
        <meshStandardMaterial color={accent} roughness={0.7} />
      </mesh>
    </group>
  );
}

export function MantaModel({ accent }: ModelProps) {
  const leftWing = useRef<THREE.Group>(null);
  const rightWing = useRef<THREE.Group>(null);

  useFrame((state) => {
    const flap = Math.sin(state.clock.elapsedTime * 0.8) * 0.13;
    if (leftWing.current) leftWing.current.rotation.x = flap;
    if (rightWing.current) rightWing.current.rotation.x = -flap;
  });

  return (
    <group>
      <mesh scale={[1.25, 0.08, 0.64]}>
        <sphereGeometry args={[1, 20, 10]} />
        <meshStandardMaterial color="#223b4b" roughness={0.66} side={THREE.DoubleSide} />
      </mesh>
      <group ref={leftWing} position={[0, 0, 0.48]}>
        <mesh position={[0, 0, 0.68]} scale={[1.4, 0.06, 1.05]} rotation={[0, 0.1, 0]}>
          <sphereGeometry args={[1, 20, 8]} />
          <meshStandardMaterial color="#1d3341" roughness={0.7} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <group ref={rightWing} position={[0, 0, -0.48]}>
        <mesh position={[0, 0, -0.68]} scale={[1.4, 0.06, 1.05]} rotation={[0, -0.1, 0]}>
          <sphereGeometry args={[1, 20, 8]} />
          <meshStandardMaterial color="#1d3341" roughness={0.7} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <mesh position={[0.98, -0.01, 0]} scale={[0.23, 0.13, 0.38]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial color="#304b5b" roughness={0.68} />
      </mesh>
      <mesh position={[1.11, 0.02, 0.21]} rotation={[0, 0, -0.4]}>
        <coneGeometry args={[0.055, 0.3, 8]} />
        <meshStandardMaterial color="#2b4351" roughness={0.7} />
      </mesh>
      <mesh position={[1.11, 0.02, -0.21]} rotation={[0, 0, -0.4]}>
        <coneGeometry args={[0.055, 0.3, 8]} />
        <meshStandardMaterial color="#2b4351" roughness={0.7} />
      </mesh>
      <EyePair x={0.98} y={0.06} z={0.3} size={0.032} />
      <mesh position={[-1.3, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.012, 0.022, 2.7, 6]} />
        <meshStandardMaterial color="#2d4858" roughness={0.8} />
      </mesh>
      <mesh position={[0, -0.03, 0]} scale={[0.4, 0.03, 0.3]}>
        <sphereGeometry args={[1, 12, 6]} />
        <meshStandardMaterial color={accent} roughness={0.6} transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

export function SharkModel({ accent }: ModelProps) {
  return (
    <group>
      <mesh scale={[1.55, 0.43, 0.42]}>
        <sphereGeometry args={[1, 24, 14]} />
        <meshStandardMaterial color="#667f88" roughness={0.55} metalness={0.08} />
      </mesh>
      <mesh position={[0.15, -0.17, 0]} scale={[1.15, 0.23, 0.34]}>
        <sphereGeometry args={[1, 18, 10]} />
        <meshStandardMaterial color="#cfdcda" roughness={0.7} />
      </mesh>
      <mesh position={[1.24, -0.03, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1, 1, 0.85]}>
        <coneGeometry args={[0.31, 0.75, 12]} />
        <meshStandardMaterial color="#6f8891" roughness={0.54} />
      </mesh>
      <Fin width={0.56} height={0.62} color="#536e78" position={[-0.08, 0.28, 0]} rotation={[0, 0, 0]} />
      <Fin
        width={0.72}
        height={0.32}
        color="#526b74"
        position={[0.3, -0.16, 0.32]}
        rotation={[Math.PI / 2, 0, -0.32]}
      />
      <Fin
        width={0.72}
        height={0.32}
        color="#526b74"
        position={[0.3, -0.16, -0.32]}
        rotation={[Math.PI / 2, 0, 0.32]}
      />
      <TailFan color="#5d7680" position={[-1.48, 0.02, 0]} size={0.8} rotation={[0, 0, Math.PI / 2]} />
      <mesh position={[0.1, 0.15, 0.29]} rotation={[0, 0, -0.15]}>
        <boxGeometry args={[1.3, 0.025, 0.005]} />
        <meshBasicMaterial color="#91aeb4" transparent opacity={0.45} />
      </mesh>
      <EyePair x={1.0} y={0.13} z={0.28} size={0.048} />
      {[0.18, 0.05, -0.08, -0.22].map((y, index) => (
        <mesh key={index} position={[0.55 - index * 0.26, 0.33, 0.32]}>
          <boxGeometry args={[0.02, 0.004, 0.01]} />
          <meshBasicMaterial color="#1e2e34" />
        </mesh>
      ))}
      <mesh position={[0.58, -0.25, 0.33]} scale={[0.015, 0.13, 0.01]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={accent} transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

export function DolphinModel({ accent }: ModelProps) {
  return (
    <group>
      <mesh scale={[1.5, 0.42, 0.38]}>
        <sphereGeometry args={[1, 24, 14]} />
        <meshStandardMaterial color="#6c8f9b" roughness={0.45} metalness={0.03} />
      </mesh>
      <mesh position={[0.16, -0.14, 0]} scale={[1.2, 0.22, 0.3]}>
        <sphereGeometry args={[1, 18, 10]} />
        <meshStandardMaterial color="#b9d0d2" roughness={0.6} />
      </mesh>
      <mesh position={[1.22, 0.04, 0]} scale={[0.34, 0.2, 0.24]}>
        <sphereGeometry args={[1, 16, 10]} />
        <meshStandardMaterial color="#7196a2" roughness={0.44} />
      </mesh>
      <mesh position={[1.56, -0.02, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.14, 0.4, 10]} />
        <meshStandardMaterial color="#7599a4" roughness={0.45} />
      </mesh>
      <Fin width={0.42} height={0.58} color="#5a7e8b" position={[-0.08, 0.3, 0]} rotation={[0, 0, -0.3]} />
      <Fin
        width={0.62}
        height={0.26}
        color="#5c808d"
        position={[0.35, -0.15, 0.28]}
        rotation={[Math.PI / 2, 0.2, -0.35]}
      />
      <Fin
        width={0.62}
        height={0.26}
        color="#5c808d"
        position={[0.35, -0.15, -0.28]}
        rotation={[Math.PI / 2, -0.2, 0.35]}
      />
      <group position={[-1.43, 0.04, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.23]} scale={[0.52, 0.2, 0.06]}>
          <sphereGeometry args={[1, 10, 6]} />
          <meshStandardMaterial color="#5c808d" roughness={0.6} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.23]} scale={[0.52, 0.2, 0.06]}>
          <sphereGeometry args={[1, 10, 6]} />
          <meshStandardMaterial color="#5c808d" roughness={0.6} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <EyePair x={1.25} y={0.13} z={0.2} size={0.038} />
      <mesh position={[0.14, -0.12, 0.35]} scale={[0.015, 0.1, 0.005]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={accent} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export function WhaleModel({ accent }: ModelProps) {
  return (
    <group>
      <mesh scale={[2.2, 0.62, 0.58]}>
        <sphereGeometry args={[1, 28, 18]} />
        <meshStandardMaterial color="#4c7089" roughness={0.62} metalness={0.04} />
      </mesh>
      <mesh position={[0.2, -0.24, 0]} scale={[1.65, 0.33, 0.46]}>
        <sphereGeometry args={[1, 24, 12]} />
        <meshStandardMaterial color="#a8bec4" roughness={0.7} />
      </mesh>
      <mesh position={[1.75, -0.02, 0]} scale={[0.78, 0.46, 0.47]}>
        <sphereGeometry args={[1, 20, 14]} />
        <meshStandardMaterial color="#4d718a" roughness={0.6} />
      </mesh>
      <mesh position={[1.1, -0.38, 0.02]} scale={[0.72, 0.06, 0.3]} rotation={[0, 0, -0.06]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#243b4b" roughness={0.7} />
      </mesh>
      <Fin width={0.42} height={0.34} color="#4a6b82" position={[-0.55, 0.42, 0]} rotation={[0, 0, -0.45]} />
      <Fin
        width={1.15}
        height={0.25}
        color="#46657c"
        position={[0.68, -0.42, 0.34]}
        rotation={[Math.PI / 2, 0, -0.36]}
      />
      <Fin
        width={1.15}
        height={0.25}
        color="#46657c"
        position={[0.68, -0.42, -0.34]}
        rotation={[Math.PI / 2, 0, 0.36]}
      />
      <group position={[-2.16, 0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
        <mesh position={[0, 0, 0.52]} scale={[0.9, 0.38, 0.08]} rotation={[0, 0.3, 0]}>
          <sphereGeometry args={[1, 12, 8]} />
          <meshStandardMaterial color="#43647a" roughness={0.7} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0, -0.52]} scale={[0.9, 0.38, 0.08]} rotation={[0, -0.3, 0]}>
          <sphereGeometry args={[1, 12, 8]} />
          <meshStandardMaterial color="#43647a" roughness={0.7} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <EyePair x={1.9} y={0.23} z={0.36} size={0.045} />
      <mesh position={[0.7, -0.24, 0.54]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[1.6, 0.012, 0.012]} />
        <meshBasicMaterial color="#c7dada" transparent opacity={0.4} />
      </mesh>
      {[0.35, 0.24, 0.13].map((offset, index) => (
        <mesh key={index} position={[0.8 - index * 0.1, -0.35 - index * 0.04, 0.52]}>
          <boxGeometry args={[1.1, 0.008, 0.008]} />
          <meshBasicMaterial color="#1e3443" transparent opacity={0.4} />
        </mesh>
      ))}
      <mesh position={[1.55, -0.3, 0.4]} scale={[0.04, 0.08, 0.01]}>
        <sphereGeometry args={[1, 6, 5]} />
        <meshStandardMaterial color={accent} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}
