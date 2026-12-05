/**
 * Scientific models used by the ABYSS interface.
 *
 * These are clearly labelled models, not live sensor readings.
 * Pressure uses the hydrostatic approximation for seawater:
 *   P_abs = P_surface + rho * g * h
 * where rho = 1025 kg/m³, g = 9.80665 m/s² and h is depth in metres.
 */
export const SEAWATER_DENSITY_KG_M3 = 1025;
export const STANDARD_GRAVITY_M_S2 = 9.80665;
export const SURFACE_PRESSURE_ATM = 1;
export const PASCALS_PER_ATMOSPHERE = 101_325;

export const pressureAtDepth = (depthM: number): number => {
  const depth = Math.max(0, depthM);
  const hydrostaticPa =
    SEAWATER_DENSITY_KG_M3 * STANDARD_GRAVITY_M_S2 * depth;
  return SURFACE_PRESSURE_ATM + hydrostaticPa / PASCALS_PER_ATMOSPHERE;
};

export const pressureBarAtDepth = (depthM: number): number => {
  const depth = Math.max(0, depthM);
  return 1.01325 + (SEAWATER_DENSITY_KG_M3 * STANDARD_GRAVITY_M_S2 * depth) / 100_000;
};

/** Schematic open-ocean temperature profile. Illustrative, not a measurement. */
const TEMPERATURE_PROFILE: Array<{ depth: number; temperature: number }> = [
  { depth: 0, temperature: 24 },
  { depth: 50, temperature: 23 },
  { depth: 100, temperature: 20 },
  { depth: 200, temperature: 16 },
  { depth: 500, temperature: 8 },
  { depth: 1_000, temperature: 4.5 },
  { depth: 2_000, temperature: 3 },
  { depth: 3_000, temperature: 2.3 },
  { depth: 4_000, temperature: 2 },
  { depth: 6_000, temperature: 1.6 },
  { depth: 11_000, temperature: 1.4 },
];

export const temperatureAtDepth = (depthM: number): number => {
  const depth = Math.max(0, depthM);
  for (let i = 1; i < TEMPERATURE_PROFILE.length; i += 1) {
    const previous = TEMPERATURE_PROFILE[i - 1];
    const next = TEMPERATURE_PROFILE[i];
    if (!previous || !next) continue;
    if (depth <= next.depth) {
      const span = next.depth - previous.depth;
      const ratio = span === 0 ? 0 : (depth - previous.depth) / span;
      return previous.temperature + ratio * (next.temperature - previous.temperature);
    }
  }
  return TEMPERATURE_PROFILE[TEMPERATURE_PROFILE.length - 1]?.temperature ?? 1.4;
};

/** Illustrative diffuse attenuation model. Surface value = 100%. */
export const lightAtDepth = (depthM: number): number => {
  const depth = Math.max(0, depthM);
  return 100 * Math.exp(-0.023 * depth);
};

const VISIBILITY_PROFILE: Array<[number, number]> = [
  [0, 30],
  [100, 22],
  [200, 12],
  [500, 8],
  [1_000, 4],
  [4_000, 2],
  [11_000, 0.5],
];

export const visibilityAtDepth = (depthM: number): number => {
  const depth = Math.max(0, depthM);
  for (let i = 1; i < VISIBILITY_PROFILE.length; i += 1) {
    const previous = VISIBILITY_PROFILE[i - 1];
    const next = VISIBILITY_PROFILE[i];
    if (!previous || !next) continue;
    if (depth <= next[0]) {
      const span = next[0] - previous[0];
      const ratio = span === 0 ? 0 : (depth - previous[0]) / span;
      return previous[1] + ratio * (next[1] - previous[1]);
    }
  }
  return 0.5;
};

/** In this experience, one deep-dive descent step is chosen per zone. */
export const diveStepForZone = (maxDepth: number): number => {
  if (maxDepth <= 200) return 25;
  if (maxDepth <= 1_000) return 100;
  if (maxDepth <= 4_000) return 250;
  if (maxDepth <= 6_000) return 500;
  return 750;
};

export const TEMPERATURE_PROFILE_DATA = TEMPERATURE_PROFILE.map((point) => ({
  depth: point.depth,
  temperature: point.temperature,
}));

export const PRESSURE_PROFILE_DATA = [0, 100, 500, 1_000, 2_000, 4_000, 6_000, 8_000, 10_000].map(
  (depth) => ({
    depth,
    pressure: Math.round(pressureAtDepth(depth)),
    label: depth >= 1_000 ? `${depth / 1_000}k m` : `${depth} m`,
  }),
);

export const LIGHT_PROFILE_DATA = [0, 10, 25, 50, 100, 150, 200, 500, 1_000].map(
  (depth) => ({
    depth,
    light: Number(lightAtDepth(depth).toPrecision(3)),
  }),
);
