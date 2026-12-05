import * as THREE from "three";

export function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296;
  };
}

interface TerrainOptions {
  width: number;
  depth: number;
  segmentsX: number;
  segmentsZ: number;
  seed?: number;
  baseY?: number;
  amplitude?: number;
  frequency?: number;
  colorA: string;
  colorB: string;
  centerZ?: number;
  ridge?: number;
}

export function createTerrainGeometry({
  width,
  depth,
  segmentsX,
  segmentsZ,
  seed = 1,
  baseY = -4,
  amplitude = 1,
  frequency = 1,
  colorA,
  colorB,
  centerZ = -12,
  ridge = 0,
}: TerrainOptions): THREE.BufferGeometry {
  const random = mulberry32(seed);
  const positions: number[] = [];
  const colors: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const colorLow = new THREE.Color(colorB);
  const colorHigh = new THREE.Color(colorA);
  const tint = new THREE.Color();

  for (let zIndex = 0; zIndex <= segmentsZ; zIndex += 1) {
    const v = zIndex / segmentsZ;
    const z = centerZ + depth * (0.5 - v);
    for (let xIndex = 0; xIndex <= segmentsX; xIndex += 1) {
      const u = xIndex / segmentsX;
      const x = width * (u - 0.5);
      const rolling =
        Math.sin((x / width) * Math.PI * 4 * frequency + seed) * 0.45 +
        Math.cos((z / depth) * Math.PI * 5 * frequency - seed * 0.4) * 0.32 +
        Math.sin((x + z) * 0.23 * frequency) * 0.17;
      const ridgeValue = ridge
        ? Math.pow(Math.abs(Math.sin((x / width) * Math.PI * 3.2)), 2) *
          Math.max(0, -z / depth) *
          ridge
        : 0;
      const y = baseY + rolling * amplitude + ridgeValue + (random() - 0.5) * 0.16;

      positions.push(x, y, z);
      uvs.push(u, v);

      const mix = THREE.MathUtils.clamp(
        0.45 + (y - baseY) * 0.08 + (random() - 0.5) * 0.14,
        0,
        1,
      );
      tint.copy(colorLow).lerp(colorHigh, mix);
      tint.offsetHSL((random() - 0.5) * 0.01, 0, (random() - 0.5) * 0.035);
      colors.push(tint.r, tint.g, tint.b);
    }
  }

  const row = segmentsX + 1;
  for (let zIndex = 0; zIndex < segmentsZ; zIndex += 1) {
    for (let xIndex = 0; xIndex < segmentsX; xIndex += 1) {
      const a = zIndex * row + xIndex;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function createTrenchWallGeometry(
  width: number,
  height: number,
  segmentsX: number,
  segmentsY: number,
  seed: number,
): THREE.BufferGeometry {
  const random = mulberry32(seed);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let yIndex = 0; yIndex <= segmentsY; yIndex += 1) {
    const v = yIndex / segmentsY;
    for (let xIndex = 0; xIndex <= segmentsX; xIndex += 1) {
      const u = xIndex / segmentsX;
      const x = width * (u - 0.5);
      const y = height * v;
      const ripple =
        Math.sin(u * Math.PI * 6 + seed) * 1.6 +
        Math.sin(v * Math.PI * 7 + seed * 0.8) * 1.2 +
        Math.cos((u + v) * 11) * 0.6 +
        random() * 0.8;
      const z = ripple;
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  const row = segmentsX + 1;
  for (let yIndex = 0; yIndex < segmentsY; yIndex += 1) {
    for (let xIndex = 0; xIndex < segmentsX; xIndex += 1) {
      const a = yIndex * row + xIndex;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
