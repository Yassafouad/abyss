"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { OceanZone } from "@/types";
import { createTerrainGeometry, createTrenchWallGeometry, mulberry32 } from "@/three/geometry";

function useRadialTexture() {
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const context = canvas.getContext("2d");
    if (!context) return null;
    const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.32, "rgba(255,255,255,0.85)");
    gradient.addColorStop(0.7, "rgba(255,255,255,0.2)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 64, 64);
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }, []);
}

function Terrain({ zone }: { zone: OceanZone }) {
  const geometry = useMemo(
    () =>
      createTerrainGeometry({
        width: 48,
        depth: 78,
        segmentsX: zone.id === "hadal" ? 36 : 42,
        segmentsZ: 54,
        seed: zone.index * 7 + 3,
        baseY: zone.id === "hadal" ? -5.2 : -4.4,
        amplitude: zone.id === "sunlight" ? 1.05 : zone.id === "hadal" ? 0.7 : 0.85,
        frequency: zone.id === "sunlight" ? 1.1 : 0.8,
        colorA: zone.gradient.terrain,
        colorB: zone.id === "sunlight" ? "#5e604d" : zone.id === "hadal" ? "#151415" : "#252b2c",
        centerZ: -16,
        ridge: zone.id === "hadal" ? 5.5 : 0.6,
      }),
    [zone],
  );

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial
        vertexColors
        roughness={0.98}
        metalness={0}
        flatShading
      />
    </mesh>
  );
}

function Rocks({ zone }: { zone: OceanZone }) {
  const rocks = useMemo(() => {
    const random = mulberry32(zone.index * 91 + 17);
    return Array.from({ length: zone.id === "sunlight" ? 16 : 22 }).map(() => ({
      position: [
        (random() - 0.5) * 24,
        -4.5 + random() * 0.5,
        -24 + random() * 27,
      ] as [number, number, number],
      rotation: [random() * Math.PI, random() * Math.PI, random() * Math.PI] as [
        number,
        number,
        number,
      ],
      scale: 0.3 + random() * (zone.id === "hadal" ? 1.8 : 1.1),
      tint: random(),
    }));
  }, [zone]);

  return (
    <group>
      {rocks.map((rock, index) => (
        <mesh
          key={index}
          position={rock.position}
          rotation={rock.rotation}
          scale={[rock.scale * 1.15, rock.scale * 0.7, rock.scale]}
        >
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={
              new THREE.Color(zone.gradient.terrain)
                .offsetHSL(0, 0, (rock.tint - 0.5) * 0.09)
                .getStyle()
            }
            roughness={0.96}
            flatShading
          />
        </mesh>
      ))}
    </group>
  );
}

function KelpBlade({
  position,
  height,
  phase,
  color,
  reducedMotion,
}: {
  position: [number, number, number];
  height: number;
  phase: number;
  color: string;
  reducedMotion: boolean;
}) {
  const segments = useRef<Array<THREE.Group | null>>([]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    segments.current.forEach((segment, index) => {
      if (!segment) return;
      segment.rotation.z = Math.sin(t * 0.55 + phase + index * 0.55) * 0.13;
      segment.rotation.x = Math.cos(t * 0.4 + phase + index * 0.4) * 0.07;
    });
  });

  const segmentCount = 7;

  return (
    <group position={position} rotation={[0, phase, 0]}>
      {Array.from({ length: segmentCount }).map((_, index) => {
        const width = 0.34 * (1 - index / (segmentCount + 2));
        return (
          <group
            key={index}
            position={[0, index === 0 ? 0 : height / segmentCount, 0]}
            ref={(element) => {
              segments.current[index] = element;
            }}
          >
            <mesh position={[0, height / segmentCount / 2, 0]}>
              <planeGeometry args={[width, height / segmentCount, 1, 1]} />
              <meshStandardMaterial
                color={new THREE.Color(color).offsetHSL(0, 0, index * 0.008).getStyle()}
                side={THREE.DoubleSide}
                roughness={0.72}
                transparent
                opacity={0.85}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function KelpForest({ reducedMotion }: { reducedMotion: boolean }) {
  const plants = useMemo(() => {
    const random = mulberry32(51);
    return Array.from({ length: 14 }).map((_, index) => {
      const side = index % 2 === 0 ? -1 : 1;
      return {
        position: [
          side * (7.5 + random() * 5),
          -4.1,
          -2 - random() * 14,
        ] as [number, number, number],
        height: 4.5 + random() * 5,
        phase: random() * Math.PI * 2,
        color: index % 3 === 0 ? "#4f8a55" : index % 3 === 1 ? "#6f9a55" : "#3f7356",
      };
    });
  }, []);

  return (
    <group>
      {plants.map((plant, index) => (
        <KelpBlade key={index} {...plant} reducedMotion={reducedMotion} />
      ))}
    </group>
  );
}

function CoralHead({
  position,
  scale,
  hue,
  rotation,
}: {
  position: [number, number, number];
  scale: number;
  hue: string;
  rotation: number;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={scale}>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.14, 0.3, 0.8, 6]} />
        <meshStandardMaterial color={hue} roughness={0.8} flatShading />
      </mesh>
      {[0, 1, 2, 3, 4].map((branch) => {
        const angle = (branch / 5) * Math.PI * 2 + rotation;
        const tilt = 0.35 + (branch % 2) * 0.2;
        return (
          <group key={branch} rotation={[0, angle, 0]}>
            <mesh
              position={[0, 1.1 + (branch % 3) * 0.12, 0]}
              rotation={[tilt, 0, 0]}
            >
              <cylinderGeometry args={[0.05, 0.11, 1.15, 5]} />
              <meshStandardMaterial color={hue} roughness={0.78} flatShading />
            </mesh>
            <mesh position={[0, 1.62 + (branch % 3) * 0.12, 0.2]}>
              <sphereGeometry args={[0.19, 7, 5]} />
              <meshStandardMaterial
                color={new THREE.Color(hue).offsetHSL(0.02, 0, 0.08).getStyle()}
                roughness={0.7}
              />
            </mesh>
          </group>
        );
      })}
      {[0, 1, 2].map((tube) => (
        <mesh
          key={`tube-${tube}`}
          position={[0.45 + tube * 0.16, 0.65 + tube * 0.2, -0.25]}
        >
          <cylinderGeometry args={[0.1, 0.14, 0.9 + tube * 0.35, 8, 1, true]} />
          <meshStandardMaterial
            color="#d6a778"
            side={THREE.DoubleSide}
            roughness={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

function CoralGarden() {
  const corals = useMemo(() => {
    const random = mulberry32(77);
    const palette = ["#d88b7b", "#c4a16a", "#9b7fb4", "#78a68f", "#d6b98c"];
    return Array.from({ length: 13 }).map((_, index) => {
      const side = index % 2 === 0 ? -1 : 1;
      return {
        position: [
          side * (4.8 + random() * 6.5),
          -4.25,
          -1 - random() * 12,
        ] as [number, number, number],
        scale: 0.45 + random() * 0.8,
        hue: palette[index % palette.length] ?? "#d88b7b",
        rotation: random() * Math.PI * 2,
      };
    });
  }, []);

  return (
    <group>
      {corals.map((coral, index) => (
        <CoralHead key={index} {...coral} />
      ))}
      {Array.from({ length: 8 }).map((_, index) => {
        const random = mulberry32(index + 300);
        return (
          <group
            key={`fan-${index}`}
            position={[
              (index % 2 === 0 ? -1 : 1) * (5.5 + random() * 5),
              -3.7,
              -4 - random() * 9,
            ]}
            rotation={[0, random() * Math.PI, 0]}
          >
            {[0, 1, 2, 3].map((rib) => (
              <mesh
                key={rib}
                rotation={[0, 0, -0.65 + rib * 0.42]}
                position={[0, 0.8, 0]}
              >
                <torusGeometry args={[0.72, 0.018, 4, 14, Math.PI * 0.72]} />
                <meshStandardMaterial
                  color={rib % 2 === 0 ? "#b8798f" : "#d39aa0"}
                  roughness={0.82}
                  transparent
                  opacity={0.8}
                />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}

function Seagrass() {
  const groups = useMemo(() => {
    const random = mulberry32(103);
    return Array.from({ length: 26 }).map(() => ({
      position: [
        (random() - 0.5) * 10,
        -4.2,
        -1.5 - random() * 8,
      ] as [number, number, number],
      rotation: random() * Math.PI,
      height: 0.5 + random() * 0.9,
      phase: random() * 6,
    }));
  }, []);

  return (
    <group>
      {groups.map((grass, index) => (
        <mesh
          key={index}
          position={grass.position}
          rotation={[0, grass.rotation, Math.sin(index) * 0.12]}
        >
          <planeGeometry args={[0.05, grass.height]} />
          <meshStandardMaterial
            color={index % 3 === 0 ? "#759b5a" : "#5d8b58"}
            side={THREE.DoubleSide}
            transparent
            opacity={0.75}
          />
        </mesh>
      ))}
    </group>
  );
}

function VentField() {
  const chimneys = [
    { position: [-3.8, -4.2, -7.5] as [number, number, number], scale: 1.6 },
    { position: [4.6, -4.3, -10.5] as [number, number, number], scale: 2.1 },
    { position: [1.1, -4.3, -14] as [number, number, number], scale: 1.25 },
  ];

  return (
    <group>
      {chimneys.map((chimney, chimneyIndex) => (
        <group key={chimneyIndex} position={chimney.position} scale={chimney.scale}>
          {[0, 1, 2, 3].map((segment) => (
            <mesh
              key={segment}
              position={[segment * 0.06, 0.22 + segment * 0.38, segment * 0.03]}
              rotation={[0, segment * 0.45, segment * 0.05]}
            >
              <cylinderGeometry
                args={[
                  0.18 + segment * 0.12,
                  0.26 + segment * 0.16,
                  0.45,
                  7,
                ]}
              />
              <meshStandardMaterial
                color={segment > 2 ? "#35302d" : "#1d2022"}
                roughness={0.98}
                flatShading
              />
            </mesh>
          ))}
          <mesh position={[0.28, 1.82, 0.12]}>
            <cylinderGeometry args={[0.13, 0.25, 0.28, 8]} />
            <meshStandardMaterial
              color="#1a1714"
              emissive="#ff7a36"
              emissiveIntensity={2.4}
              roughness={0.7}
            />
          </mesh>
          <pointLight
            position={[0.28, 1.9, 0.12]}
            color="#ff8a46"
            intensity={3.2}
            distance={5.5}
            decay={1.8}
          />
          <mesh position={[0.28, 2.75, 0.12]}>
            <coneGeometry args={[0.62, 2.1, 9, 1, true]} />
            <meshBasicMaterial
              color="#9c6749"
              transparent
              opacity={0.09}
              depthWrite={false}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function TrenchWalls({ zone }: { zone: OceanZone }) {
  const left = useMemo(
    () => createTrenchWallGeometry(28, 22, 26, 18, 9),
    [],
  );
  const right = useMemo(
    () => createTrenchWallGeometry(28, 22, 26, 18, 21),
    [],
  );

  return (
    <group>
      <mesh
        geometry={left}
        position={[-11.5, -8.5, -15]}
        rotation={[0, 0.42, 0.04]}
      >
        <meshStandardMaterial
          color={zone.gradient.terrain}
          roughness={1}
          flatShading
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh
        geometry={right}
        position={[11.5, -8.5, -15]}
        rotation={[0, -0.42, -0.04]}
      >
        <meshStandardMaterial
          color={zone.gradient.terrain}
          roughness={1}
          flatShading
          side={THREE.DoubleSide}
        />
      </mesh>
      {[-7.5, -3.5, 2.5].map((x, index) => (
        <mesh
          key={index}
          position={[x, -4.2 + index * 0.2, -9 - index * 2.4]}
          rotation={[0.25, index * 0.7, 0.15]}
          scale={[2.8, 0.5, 1.9]}
        >
          <sphereGeometry args={[1, 9, 6]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#332f31" : "#282629"}
            roughness={0.98}
            flatShading
          />
        </mesh>
      ))}
    </group>
  );
}

function WaterSurface({ zone }: { zone: OceanZone }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(zone.gradient.light) },
    }),
    [zone.gradient.light],
  );

  useFrame((state) => {
    if (material.current) {
      material.current.uniforms.uTime!.value = state.clock.elapsedTime;
    }
  });

  return (
    <group>
      <mesh position={[0, 10.5, -8]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[70, 70, 1, 1]} />
        <shaderMaterial
          ref={material}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          vertexShader={/* glsl */ `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={/* glsl */ `
            uniform float uTime;
            uniform vec3 uColor;
            varying vec2 vUv;
            void main() {
              vec2 p = vUv * 11.0;
              float wave = sin(p.x * 2.1 + uTime * 0.5) * sin(p.y * 1.7 - uTime * 0.34);
              float fine = sin((p.x + p.y) * 3.4 + uTime * 0.8) * 0.4;
              float caustic = smoothstep(0.62, 1.0, (wave + fine) * 0.5 + 0.5);
              float edge = smoothstep(0.0, 0.24, vUv.x) * smoothstep(1.0, 0.76, vUv.y);
              gl_FragColor = vec4(uColor, caustic * 0.16 * edge);
            }
          `}
        />
      </mesh>
      {[-7, -1, 6].map((x, index) => (
        <mesh
          key={index}
          position={[x, 3.3, -9 - index * 3.5]}
          rotation={[0, 0, index === 1 ? 0.13 : -0.08]}
        >
          <coneGeometry args={[4.4 + index, 20, 16, 1, true]} />
          <meshBasicMaterial
            color={zone.gradient.light}
            transparent
            opacity={0.032}
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

function MarineSnow({ zone, count }: { zone: OceanZone; count: number }) {
  const texture = useRadialTexture();
  const ref = useRef<THREE.Points>(null);
  const data = useMemo(() => {
    const random = mulberry32(zone.index * 300 + 12);
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (random() - 0.5) * 32;
      positions[i * 3 + 1] = -4 + random() * 16;
      positions[i * 3 + 2] = -26 + random() * 36;
      speeds[i] = 0.07 + random() * 0.22;
    }
    return { positions, speeds };
  }, [count, zone.index]);

  useFrame((state, delta) => {
    const points = ref.current;
    if (!points) return;
    const attribute = points.geometry.getAttribute("position") as THREE.BufferAttribute;
    const array = attribute.array as Float32Array;
    const elapsed = state.clock.elapsedTime;
    for (let i = 0; i < count; i += 1) {
      const currentY = array[i * 3 + 1] ?? 0;
      const currentX = array[i * 3] ?? 0;
      array[i * 3 + 1] = currentY - (data.speeds[i] ?? 0.1) * delta * 4;
      array[i * 3] =
        currentX + Math.sin(elapsed * 0.2 + i * 0.7) * delta * 0.03;
      if ((array[i * 3 + 1] ?? 0) < -4.6) {
        array[i * 3 + 1] = 11.5;
      }
    }
    attribute.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={texture ?? undefined}
        color={zone.id === "sunlight" ? "#dffbf6" : "#c5e9ee"}
        size={zone.id === "hadal" ? 0.03 : 0.045}
        sizeAttenuation
        transparent
        opacity={zone.id === "sunlight" ? 0.45 : 0.58}
        depthWrite={false}
        alphaTest={0.01}
      />
    </points>
  );
}

function GlowParticles({ zone, count }: { zone: OceanZone; count: number }) {
  const texture = useRadialTexture();
  const material = useRef<THREE.PointsMaterial>(null);
  const data = useMemo(() => {
    const random = mulberry32(zone.index * 650 + 40);
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (random() - 0.5) * 30;
      positions[i * 3 + 1] = -3.5 + random() * 12;
      positions[i * 3 + 2] = -24 + random() * 32;
    }
    return positions;
  }, [count, zone.index]);

  useFrame((state) => {
    if (material.current) {
      material.current.opacity = 0.45 + Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    }
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={material}
        map={texture ?? undefined}
        color={zone.accent}
        size={0.085}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}

function Bubbles({ count }: { count: number }) {
  const texture = useRadialTexture();
  const ref = useRef<THREE.Points>(null);
  const data = useMemo(() => {
    const random = mulberry32(8);
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const angle = random() * Math.PI * 2;
      const radius = 5 + random() * 6;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = -2 + random() * 11;
      positions[i * 3 + 2] = Math.sin(angle) * radius - 4;
    }
    return positions;
  }, [count]);

  useFrame((_, delta) => {
    const points = ref.current;
    if (!points) return;
    const attribute = points.geometry.getAttribute("position") as THREE.BufferAttribute;
    const array = attribute.array as Float32Array;
    for (let i = 0; i < count; i += 1) {
      array[i * 3 + 1] = (array[i * 3 + 1] ?? 0) + delta * (0.25 + (i % 5) * 0.06);
      if ((array[i * 3 + 1] ?? 0) > 10.5) array[i * 3 + 1] = -2;
    }
    attribute.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={texture ?? undefined}
        color="#c8fff8"
        size={0.16}
        sizeAttenuation
        transparent
        opacity={0.22}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function AmbientSchool({
  count,
  zone,
}: {
  count: number;
  zone: OceanZone;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => {
    const shape = new THREE.ConeGeometry(0.09, 0.34, 4);
    shape.rotateZ(-Math.PI / 2);
    return shape;
  }, []);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const mesh = ref.current;
    if (!mesh) return;
    const time = state.clock.elapsedTime;
    for (let i = 0; i < count; i += 1) {
      const lane = i % 5;
      const angle = time * (0.12 + lane * 0.012) + i * 0.72;
      const radius = 4.5 + lane * 1.5;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius - 7 + lane * 0.7;
      const y = (zone.id === "midnight" ? 0.4 : 2.2) + Math.sin(time * 0.5 + i * 0.5) * 0.5 - lane * 0.35;
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, Math.sin(angle) * 0.25, 0);
      const scale = 0.7 + (i % 4) * 0.12;
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[geometry, undefined, count]} frustumCulled={false}>
      <meshStandardMaterial
        color={zone.id === "midnight" ? "#7e93a5" : "#9fc6c3"}
        roughness={0.62}
        metalness={0.25}
        transparent
        opacity={zone.id === "midnight" ? 0.55 : 0.4}
      />
    </instancedMesh>
  );
}

function BioluminescentSpecks({ zone }: { zone: OceanZone }) {
  const group = useRef<THREE.Group>(null);
  const specks = useMemo(() => {
    const random = mulberry32(zone.index * 44 + 5);
    return Array.from({ length: zone.id === "hadal" ? 26 : 18 }).map(() => ({
      position: [
        (random() - 0.5) * 20,
        -3 + random() * 10,
        -6 - random() * 16,
      ] as [number, number, number],
      size: 0.014 + random() * 0.02,
      phase: random() * Math.PI * 2,
    }));
  }, [zone]);

  useFrame((state) => {
    if (!group.current) return;
    group.current.children.forEach((child, index) => {
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = 0.35 + Math.sin(state.clock.elapsedTime * 1.2 + index) * 0.3;
    });
  });

  return (
    <group ref={group}>
      {specks.map((speck, index) => (
        <mesh key={index} position={speck.position}>
          <sphereGeometry args={[speck.size, 6, 5]} />
          <meshBasicMaterial
            color={index % 3 === 0 ? "#8bffe9" : zone.accent}
            transparent
            opacity={0.6}
            depthWrite={false}
            toneMapped={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

export function Environment({
  zone,
  reducedMotion,
  particleDensity,
  fishCount,
}: {
  zone: OceanZone;
  reducedMotion: boolean;
  particleDensity: number;
  fishCount: number;
}) {
  const isHadal = zone.id === "hadal";
  const isVentZone = zone.id === "midnight" || zone.id === "abyssal";

  return (
    <group>
      <Terrain zone={zone} />
      <Rocks zone={zone} />
      {zone.id === "sunlight" ? (
        <>
          <WaterSurface zone={zone} />
          <KelpForest reducedMotion={reducedMotion} />
          <Seagrass />
          <CoralGarden />
          <Bubbles count={22} />
        </>
      ) : null}
      {isVentZone ? <VentField /> : null}
      {isHadal ? <TrenchWalls zone={zone} /> : null}
      <MarineSnow zone={zone} count={particleDensity} />
      {zone.id !== "sunlight" ? (
        <GlowParticles zone={zone} count={Math.round(particleDensity * 0.28)} />
      ) : null}
      {zone.id !== "sunlight" ? <AmbientSchool count={fishCount} zone={zone} /> : null}
      {zone.id === "midnight" || zone.id === "abyssal" || zone.id === "hadal" ? (
        <BioluminescentSpecks zone={zone} />
      ) : null}
    </group>
  );
}
