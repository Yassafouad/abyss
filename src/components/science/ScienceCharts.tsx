"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  LIGHT_PROFILE_DATA,
  PRESSURE_PROFILE_DATA,
  TEMPERATURE_PROFILE_DATA,
} from "@/lib/science";

const axisStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: 8,
  fill: "rgba(155,184,187,0.45)",
};

const gridStroke = "rgba(174,224,221,0.08)";

const tooltipStyle = {
  backgroundColor: "rgba(4,18,27,0.95)",
  border: "1px solid rgba(174,224,221,0.18)",
  borderRadius: 10,
  padding: "8px 10px",
  fontFamily: "var(--font-mono)",
  fontSize: 9,
  color: "#e8f5f2",
  boxShadow: "0 16px 40px rgba(0,0,0,0.4)",
};

const lightData = LIGHT_PROFILE_DATA.filter((point) => point.depth <= 200);

function ChartFrame({
  title,
  value,
  note,
  children,
  id,
}: {
  title: string;
  value: string;
  note: string;
  children: React.ReactNode;
  id: string;
}) {
  return (
    <figure className="rounded-2xl border border-white/[0.08] bg-[#04131b]/70 p-4 sm:p-5">
      <figcaption>
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist/35">
            {title}
          </p>
          <p className="data-value text-[11px] text-aqua/65">{value}</p>
        </div>
        <div className="mt-4 h-[210px] w-full" id={id}>
          {children}
        </div>
        <p className="mt-3 border-t border-white/[0.06] pt-3 text-[11px] leading-relaxed text-mist/30">
          {note}
        </p>
      </figcaption>
    </figure>
  );
}

export function ScienceCharts() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="grid gap-4 xl:grid-cols-3">
        {["Pressure", "Temperature", "Sunlight"].map((label) => (
          <div
            key={label}
            className="flex h-[310px] items-center justify-center rounded-2xl border border-white/[0.08] bg-[#04131b]/70"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist/25">
              Loading {label} model…
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <ChartFrame
        id="pressure-chart"
        title="Pressure with depth"
        value="≈1 atm / 10 m"
        note="Hydrostatic approximation: P = 1 atm + ρgh, with ρ = 1,025 kg/m³ and g = 9.80665 m/s². Real seawater density varies slightly with temperature and salinity."
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={PRESSURE_PROFILE_DATA} margin={{ top: 6, right: 8, bottom: 0, left: -18 }}>
            <defs>
              <linearGradient id="pressureFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7fe7dc" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#7fe7dc" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={gridStroke} vertical={false} />
            <XAxis
              dataKey="label"
              tick={axisStyle}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={axisStyle}
              axisLine={false}
              tickLine={false}
              width={44}
              tickFormatter={(value: number) => `${new Intl.NumberFormat("en-US").format(value)}`}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              labelStyle={{ color: "rgba(232,245,242,0.55)" }}
              formatter={(value: number) => [`${new Intl.NumberFormat("en-US").format(value)} atm`, "Pressure"]}
              labelFormatter={(label: string) => `Depth ${label}`}
            />
            <Area
              type="monotone"
              dataKey="pressure"
              stroke="#7fe7dc"
              strokeWidth={1.6}
              fill="url(#pressureFill)"
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartFrame>

      <ChartFrame
        id="temperature-chart"
        title="Temperature profile"
        value="Schematic"
        note="An illustrative open-ocean profile, not a global average. Temperature falls sharply through the thermocline, then remains cold below about 1,000 m. Polar and vent environments differ."
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={TEMPERATURE_PROFILE_DATA} margin={{ top: 6, right: 8, bottom: 0, left: -16 }}>
            <CartesianGrid stroke={gridStroke} vertical={false} />
            <XAxis
              dataKey="depth"
              tick={axisStyle}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value: number) => (value >= 1000 ? `${value / 1000}k` : String(value))}
            />
            <YAxis
              tick={axisStyle}
              axisLine={false}
              tickLine={false}
              width={40}
              domain={[0, 26]}
              tickFormatter={(value: number) => `${value}°`}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              labelStyle={{ color: "rgba(232,245,242,0.55)" }}
              formatter={(value: number) => [`${value} °C`, "Temperature"]}
              labelFormatter={(value: number) => `${new Intl.NumberFormat("en-US").format(value)} m`}
            />
            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#b9a6ff"
              strokeWidth={1.6}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartFrame>

      <ChartFrame
        id="light-chart"
        title="Sunlight in the upper 200 m"
        value="Model · 0–200 m"
        note="Illustrative diffuse attenuation using I = 100·e^(−0.023·depth). Actual light penetration varies strongly with water clarity, season, latitude and wavelength. Below 200 m, too little light remains for net photosynthesis."
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={lightData} margin={{ top: 6, right: 8, bottom: 0, left: -18 }}>
            <defs>
              <linearGradient id="lightFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c9fbff" stopOpacity={0.26} />
                <stop offset="100%" stopColor="#c9fbff" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={gridStroke} vertical={false} />
            <XAxis
              dataKey="depth"
              tick={axisStyle}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value: number) => `${value} m`}
            />
            <YAxis
              tick={axisStyle}
              axisLine={false}
              tickLine={false}
              width={40}
              tickFormatter={(value: number) => `${value}%`}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              labelStyle={{ color: "rgba(232,245,242,0.55)" }}
              formatter={(value: number) => [`${value}% of surface irradiance`, "Modelled light"]}
              labelFormatter={(value: number) => `${value} m`}
            />
            <Area
              type="monotone"
              dataKey="light"
              stroke="#c9fbff"
              strokeWidth={1.6}
              fill="url(#lightFill)"
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartFrame>
    </div>
  );
}
