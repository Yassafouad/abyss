import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Droplets,
  FlaskConical,
  Gauge,
  Sun,
  Thermometer,
  Waves,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ScienceCharts } from "@/components/science/ScienceCharts";
import { OCEAN_ZONES } from "@/data/oceanZones";
import { SCIENCE_TOPICS } from "@/data/scientificFacts";
import { SOURCES } from "@/data/sources";

export const metadata: Metadata = {
  title: "Ocean Science",
  description:
    "How depth, light, pressure, temperature and ocean circulation shape life in the sea. Sourced explanations and clearly labelled scientific models.",
};

const DRIVERS = [
  {
    icon: Sun,
    title: "Light",
    value: "100% → <1% by 200 m",
    body: "Seawater absorbs light strongly, and red wavelengths disappear first. Photosynthesis is concentrated in the upper, sunlit ocean. Below that, animals rely on sinking food, predation or chemical energy.",
    accent: "#c9fbff",
  },
  {
    icon: Gauge,
    title: "Pressure",
    value: "≈1 atm per 10 m",
    body: "Pressure rises with the weight of water above. At hadal depths it exceeds 1,000 atmospheres. Many deep-sea animals avoid gas-filled spaces and use pressure-protecting molecules in their cells.",
    accent: "#b9a6ff",
  },
  {
    icon: Thermometer,
    title: "Temperature",
    value: "often 1–4 °C deep",
    body: "Sunlight warms the surface mixed layer. Below the thermocline, much of the deep ocean stays near freezing. Hydrothermal vents are local exceptions, heated by geological activity.",
    accent: "#7fe7dc",
  },
];

const SOURCE_LIST = [
  SOURCES.noaaZones,
  SOURCES.noaaPressure,
  SOURCES.noaaExploration,
  SOURCES.smithsonianDeepSea,
  SOURCES.whoi,
  SOURCES.mbari,
  SOURCES.worms,
];

export default function SciencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Ocean science · The physical ocean"
        title="How the ocean"
        italic="works."
        description="Light, pressure, temperature and circulation set the conditions for life at every depth. This is the science behind the expedition — with models clearly separated from measurements."
        aside={
          <div className="glass-soft rounded-2xl p-5 lg:w-[300px]">
            <p className="micro-label">The short version</p>
            <ul className="mt-4 space-y-3 text-[10px] leading-relaxed text-mist/55">
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-aqua" />
                Light powers almost all surface production.
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-aqua" />
                Pressure increases by about one atmosphere every 10 m.
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-aqua" />
                The deep ocean is cold, dark and largely unexplored.
              </li>
            </ul>
            <Link
              href="/explorer"
              className="mt-5 inline-flex items-center gap-2 font-mono text-[7.5px] uppercase tracking-[0.14em] text-aqua/65 transition-colors hover:text-aqua"
            >
              Apply it in the explorer
              <ArrowUpRight size={10} />
            </Link>
          </div>
        }
      >
        <p className="font-mono text-[7.5px] uppercase tracking-[0.15em] text-mist/30">
          Sources: NOAA · WHOI · Smithsonian · MBARI · WoRMS
        </p>
      </PageHeader>

      <div className="mx-auto w-[min(100%-2rem,1380px)] pb-24">
        <section className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="eyebrow">The water column</p>
            <h2 className="display-title mt-4 text-[clamp(2.4rem,4.6vw,4rem)] text-foam">
              Depth is a
              <br />
              <span className="italic text-mist/55">gradient, not a wall.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-mist/60">
              The ocean is commonly divided into five pelagic layers by light and
              depth. These boundaries are ecological conventions. In reality,
              conditions shift continuously across them.
            </p>
            <p className="mt-4 max-w-md text-[11px] leading-relaxed text-mist/40">
              The names and boundaries used here follow the commonly cited NOAA
              scheme: epipelagic 0–200 m, mesopelagic 200–1,000 m, bathypelagic
              1,000–4,000 m, abyssopelagic 4,000–6,000 m and hadal below 6,000 m.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
            {OCEAN_ZONES.map((zone) => (
              <Link
                key={zone.id}
                href={`/explorer?zone=${zone.id}`}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-white/[0.06] px-4 py-4 transition-colors last:border-0 hover:bg-white/[0.03] sm:gap-6 sm:px-5"
                style={{
                  background: `linear-gradient(90deg, ${zone.gradient.top}22, transparent 60%)`,
                }}
              >
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border font-mono text-[8px]"
                  style={{ borderColor: `${zone.accent}44`, color: zone.accent }}
                >
                  0{zone.index}
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <p className="font-display text-xl font-light text-foam/90">
                      {zone.name}
                    </p>
                    <p className="font-display text-xs italic text-mist/35">
                      {zone.scientificName}
                    </p>
                  </div>
                  <p className="mt-1 text-[10px] text-mist/45">{zone.tagline}</p>
                </div>
                <div className="text-right">
                  <p className="data-value text-[10px] text-foam/65">{zone.range}</p>
                  <p className="mt-1 font-mono text-[6.5px] uppercase tracking-[0.13em] text-mist/25">
                    Explore
                  </p>
                </div>
              </Link>
            ))}
            <div className="border-t border-white/[0.08] bg-black/20 px-5 py-3">
              <p className="font-mono text-[6.5px] uppercase tracking-[0.14em] text-mist/25">
                Boundaries are conventions · conditions vary by region and season
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.08] py-14 sm:py-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Three physical drivers</p>
              <h2 className="display-title mt-3 text-[clamp(2.3rem,4.2vw,3.8rem)] text-foam">
                What changes with depth.
              </h2>
            </div>
            <p className="max-w-sm text-[11px] leading-relaxed text-mist/40">
              These drivers do not act independently. Light, temperature and
              pressure interact with nutrients, oxygen and ocean circulation.
            </p>
          </div>

          <div className="mt-9 grid gap-4 lg:grid-cols-3">
            {DRIVERS.map((driver) => {
              const Icon = driver.icon;
              return (
                <article
                  key={driver.title}
                  className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#04131b]/70 p-6"
                >
                  <span
                    className="absolute right-0 top-0 h-32 w-32 opacity-[0.12] blur-2xl"
                    style={{ background: `radial-gradient(circle, ${driver.accent}, transparent 70%)` }}
                    aria-hidden="true"
                  />
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full border"
                    style={{ borderColor: `${driver.accent}33`, color: driver.accent }}
                  >
                    <Icon size={16} strokeWidth={1.3} />
                  </span>
                  <div className="mt-6 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-light text-foam">{driver.title}</h3>
                    <span className="data-value text-[8px] text-mist/40">{driver.value}</span>
                  </div>
                  <p className="mt-3 text-[11px] leading-relaxed text-mist/55">{driver.body}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="border-t border-white/[0.08] py-14 sm:py-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Models, not measurements</p>
              <h2 className="display-title mt-3 text-[clamp(2.3rem,4.2vw,3.8rem)] text-foam">
                Read the curves.
              </h2>
            </div>
            <p className="max-w-md text-[11px] leading-relaxed text-mist/40">
              The charts below are generated from the same illustrative models
              used in the explorer. They are labelled as models throughout and
              should not be read as live sensor data.
            </p>
          </div>
          <div className="mt-9">
            <ScienceCharts />
          </div>
        </section>

        <section className="border-t border-white/[0.08] py-14 sm:py-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Science briefs</p>
              <h2 className="display-title mt-3 text-[clamp(2.3rem,4.2vw,3.8rem)] text-foam">
                Ten ideas to carry with you.
              </h2>
            </div>
            <p className="max-w-sm text-[11px] leading-relaxed text-mist/40">
              Each brief is a summary, with a primary reference to read further.
              Taxonomic facts can change as new evidence arrives.
            </p>
          </div>

          <div className="mt-9 grid gap-4 lg:grid-cols-2">
            {SCIENCE_TOPICS.map((topic, index) => (
              <article
                key={topic.id}
                className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#04131b]/70 p-5 transition-colors hover:border-white/[0.16] sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-mist/30">
                    {String(index + 1).padStart(2, "0")} · {topic.category}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-aqua/50" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-light leading-snug text-foam/95">
                  {topic.title}
                </h3>
                <p className="mt-3 text-[11px] leading-relaxed text-mist/55">
                  {topic.summary}
                </p>
                <ul className="mt-4 space-y-2">
                  {topic.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[10px] leading-relaxed text-mist/45">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-mist/30" />
                      {point}
                    </li>
                  ))}
                </ul>
                <a
                  href={topic.source.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-5 inline-flex items-center gap-1.5 pt-3 font-mono text-[7px] uppercase tracking-[0.13em] text-mist/30 transition-colors hover:text-aqua/80"
                >
                  {topic.source.label}
                  <ArrowUpRight size={9} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-white/[0.08] py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.68fr_1.32fr] lg:gap-16">
            <div>
              <p className="eyebrow">The fine print</p>
              <h2 className="display-title mt-4 text-[clamp(2.3rem,4.2vw,3.6rem)] text-foam">
                What the numbers mean.
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist/55">
                A scientific model is a simplification. Pressure is calculated
                from a hydrostatic approximation, temperature follows a schematic
                profile and light uses an exponential attenuation coefficient.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="tag">
                  <FlaskConical size={9} /> Modelled readings
                </span>
                <span className="tag">
                  <Droplets size={9} /> ρ = 1,025 kg/m³
                </span>
                <span className="tag">
                  <Waves size={9} /> k = 0.023 m⁻¹
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <h3 className="text-sm font-medium text-foam">Pressure</h3>
                <p className="mt-2 font-mono text-[10px] leading-relaxed text-mist/55">
                  P<sub>abs</sub> = 1 + (1,025 × 9.80665 × depth) / 101,325 atm
                </p>
                <p className="mt-3 text-[10px] leading-relaxed text-mist/35">
                  This ignores small variations in gravity, salinity and
                  compressibility. It is accurate enough for educational context,
                  not for engineering or dive planning.
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <h3 className="text-sm font-medium text-foam">Temperature</h3>
                <p className="mt-2 text-[10px] leading-relaxed text-mist/35">
                  A schematic open-ocean profile interpolated between reference
                  depths. It is not a global average. Polar waters, marginal seas
                  and hydrothermal vent fields depart significantly.
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <h3 className="text-sm font-medium text-foam">Light</h3>
                <p className="mt-2 text-[10px] leading-relaxed text-mist/35">
                  An illustrative exponential attenuation with depth. Real
                  penetration depends on wavelength, turbidity, chlorophyll,
                  season and latitude. In this experience, the labelled
                  &ldquo;sunlight&rdquo; reading is relative to the surface.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.08] pt-14 sm:pt-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Primary references</p>
              <h2 className="display-title mt-3 text-[clamp(2.2rem,4vw,3.4rem)] text-foam">
                Read the source.
              </h2>
            </div>
            <p className="max-w-sm text-[10px] leading-relaxed text-mist/35">
              Species-specific references appear on each field-guide entry.
            </p>
          </div>
          <div className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
            {SOURCE_LIST.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-center justify-between gap-4 bg-[#04131b] px-5 py-4 transition-colors hover:bg-[#061a24]"
              >
                <span className="text-[11px] leading-relaxed text-mist/55 transition-colors group-hover:text-foam">
                  {source.label}
                </span>
                <ArrowUpRight size={12} className="shrink-0 text-mist/25 group-hover:text-aqua" />
              </a>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-aqua/15 bg-aqua/[0.03] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-2xl font-light text-foam">
                See the physics in the water.
              </p>
              <p className="mt-1 text-[11px] text-mist/45">
                Descend the column and watch pressure and light change with depth.
              </p>
            </div>
            <Link href="/explorer" className="btn-primary shrink-0">
              Open the explorer
              <ArrowDown size={12} />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
