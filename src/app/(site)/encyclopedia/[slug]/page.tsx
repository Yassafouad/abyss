import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Gauge,
  Layers,
  MapPin,
  Ruler,
  Thermometer,
  Utensils,
  Waves,
} from "lucide-react";
import {
  CREATURES,
  CREATURE_BY_SLUG,
  getRelatedCreatures,
} from "@/data/creatures";
import { OCEAN_ZONES, ZONE_BY_ID } from "@/data/oceanZones";
import { CreatureGlyph } from "@/components/creatures/CreatureGlyph";
import { CreatureCard, ConservationBadge } from "@/components/creatures/CreatureCard";
import { RecordSightingButton } from "@/components/creatures/RecordSightingButton";
import { formatNumber } from "@/lib/format";
import { pressureAtDepth, temperatureAtDepth } from "@/lib/science";

export function generateStaticParams() {
  return CREATURES.map((creature) => ({ slug: creature.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const creature = CREATURE_BY_SLUG[slug];
  if (!creature) return { title: "Species not found" };
  return {
    title: `${creature.commonName} (${creature.scientificName})`,
    description: creature.summary,
    openGraph: {
      title: `${creature.commonName} — ABYSS field guide`,
      description: creature.summary,
      type: "article",
    },
  };
}

export default async function CreaturePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const creature = CREATURE_BY_SLUG[slug];
  if (!creature) notFound();

  const zone = ZONE_BY_ID[creature.zoneId];
  const related = getRelatedCreatures(creature);
  const index = CREATURES.findIndex((item) => item.id === creature.id);
  const previous = index > 0 ? CREATURES[index - 1] : undefined;
  const next = index < CREATURES.length - 1 ? CREATURES[index + 1] : undefined;
  const overlappingZones = OCEAN_ZONES.filter(
    (item) =>
      creature.depthRange.max > item.minDepth &&
      creature.depthRange.min < item.maxDepth,
  );

  return (
    <article className="pb-24">
      <header className="relative overflow-hidden border-b border-white/[0.08]">
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background: `radial-gradient(ellipse at 75% 15%, ${creature.accent}18, transparent 48%), radial-gradient(ellipse at 12% 0%, rgba(38,128,137,0.14), transparent 45%)`,
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto w-[min(100%-2rem,1380px)] pb-10 pt-28 sm:pb-14 sm:pt-36">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-[7.5px] uppercase tracking-[0.15em] text-mist/35">
            <Link href="/" className="transition-colors hover:text-foam">
              ABYSS
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/encyclopedia" className="transition-colors hover:text-foam">
              Field guide
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-mist/55">{creature.commonName}</span>
          </nav>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[7.5px] uppercase tracking-[0.15em]"
                  style={{
                    borderColor: `${zone.accent}44`,
                    backgroundColor: `${zone.accent}0d`,
                    color: zone.accent,
                  }}
                >
                  <span className="h-1 w-1 rounded-full bg-current" />
                  Zone {zone.index} · {zone.name}
                </span>
                <ConservationBadge
                  status={creature.conservation.status}
                  verified={creature.conservation.verified}
                />
              </div>

              <h1 className="display-title mt-6 text-[clamp(3.3rem,7.5vw,7rem)] text-foam">
                {creature.commonName}
              </h1>
              <p className="mt-2 font-display text-xl italic text-mist/45 sm:text-2xl">
                {creature.scientificName}
              </p>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-mist/65 sm:text-base">
                {creature.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <RecordSightingButton creatureId={creature.id} />
                <Link
                  href={`/explorer?zone=${creature.zoneId}`}
                  className="btn-quiet !px-5 !py-3"
                >
                  View in the 3D explorer
                  <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>

            <div
              className="relative flex h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.09] sm:h-[340px]"
              style={{
                background: `radial-gradient(ellipse at 50% 88%, ${creature.accent}20, transparent 62%), linear-gradient(160deg, #071d27, #030c13 75%)`,
              }}
            >
              <CreatureGlyph
                model={creature.model}
                accent={creature.accent}
                className="h-full w-full max-w-[430px] px-6"
                label={`Stylised illustration of ${creature.commonName}`}
              />
              <span className="absolute left-4 top-4 font-mono text-[6.5px] uppercase tracking-[0.15em] text-mist/30">
                Procedural illustration · not a photograph
              </span>
              <span className="absolute bottom-4 right-4 font-mono text-[6.5px] uppercase tracking-[0.15em] text-mist/25">
                Model · {creature.model}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto w-[min(100%-2rem,1380px)] pt-12">
        <div className="grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div className="min-w-0">
            <section aria-labelledby="notes-heading">
              <p className="eyebrow">Field notes</p>
              <h2
                id="notes-heading"
                className="mt-3 font-display text-3xl font-light text-foam sm:text-4xl"
              >
                What the record tells us.
              </h2>
              <ol className="mt-7 space-y-5">
                {creature.facts.map((fact, factIndex) => (
                  <li key={fact} className="flex gap-4 border-b border-white/[0.07] pb-5 last:border-0">
                    <span className="mt-1 font-mono text-[8px] tracking-[0.1em] text-mist/25">
                      0{factIndex + 1}
                    </span>
                    <p className="max-w-2xl text-sm leading-relaxed text-mist/65">{fact}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="habitat-heading" className="mt-12 border-t border-white/[0.08] pt-9">
              <p className="eyebrow">Habitat & ecology</p>
              <h2
                id="habitat-heading"
                className="mt-3 font-display text-3xl font-light text-foam"
              >
                Where it lives.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist/60">
                {creature.habitat}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {overlappingZones.map((item) => (
                  <span
                    key={item.id}
                    className="rounded-full border px-3 py-1.5 font-mono text-[7px] uppercase tracking-[0.13em]"
                    style={{
                      borderColor: `${item.accent}33`,
                      color: `${item.accent}cc`,
                      backgroundColor: `${item.accent}08`,
                    }}
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </section>

            <section aria-labelledby="depth-heading" className="mt-12 border-t border-white/[0.08] pt-9">
              <p className="eyebrow">Depth profile</p>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2
                  id="depth-heading"
                  className="mt-3 font-display text-3xl font-light text-foam"
                >
                  Position in the water column.
                </h2>
                <p className="data-value text-sm text-foam/70">{creature.depthRange.display}</p>
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-white/[0.09]">
                <div className="grid grid-cols-5">
                  {OCEAN_ZONES.map((item) => {
                    const active =
                      creature.depthRange.max > item.minDepth &&
                      creature.depthRange.min < item.maxDepth;
                    return (
                      <div
                        key={item.id}
                        className="relative min-h-[86px] border-r border-black/30 p-3 last:border-r-0"
                        style={{
                          background: active
                            ? `linear-gradient(180deg, ${item.accent}26, ${item.accent}08)`
                            : "rgba(255,255,255,0.015)",
                        }}
                      >
                        <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-mist/30">
                          0{item.index}
                        </p>
                        <p className="mt-2 font-display text-[13px] leading-tight text-foam/70">
                          {item.name.replace(" Zone", "")}
                        </p>
                        <p className="mt-1 font-mono text-[6px] tracking-[0.03em] text-mist/25">
                          {item.range}
                        </p>
                        {active ? (
                          <span
                            className="absolute bottom-2.5 left-3 h-1 w-1 rounded-full"
                            style={{ backgroundColor: item.accent }}
                          />
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
              <p className="mt-2 font-mono text-[6.5px] leading-relaxed tracking-[0.06em] text-mist/25">
                Schematic: zones are shown at equal visual width, not to scale.
                Highlighted zones overlap the recorded depth range.
                {creature.depthRange.note ? ` ${creature.depthRange.note}` : ""}
              </p>

              <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.07] sm:grid-cols-3">
                {[
                  {
                    icon: Ruler,
                    label: "Recorded range",
                    value: `${formatNumber(creature.depthRange.min)}–${formatNumber(creature.depthRange.max)} m`,
                  },
                  {
                    icon: Gauge,
                    label: "Pressure at deepest record",
                    value: `${formatNumber(pressureAtDepth(creature.depthRange.max))} atm`,
                  },
                  {
                    icon: Thermometer,
                    label: "Modelled temperature",
                    value: `${formatNumber(temperatureAtDepth(creature.depthRange.max), 1)} °C`,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="bg-[#04131b] p-4">
                      <Icon size={13} strokeWidth={1.4} className="text-mist/35" />
                      <p className="mt-3 font-mono text-[6px] uppercase tracking-[0.13em] text-mist/30">
                        {item.label}
                      </p>
                      <p className="data-value mt-1 text-[12px] text-foam/75">{item.value}</p>
                    </div>
                  );
                })}
              </div>
              <p className="mt-2 text-right font-mono text-[6px] uppercase tracking-[0.13em] text-mist/20">
                Pressure and temperature are calculated models, not live readings
              </p>
            </section>

            <section aria-labelledby="taxonomy-heading" className="mt-12 border-t border-white/[0.08] pt-9">
              <p className="eyebrow">Taxonomy</p>
              <h2
                id="taxonomy-heading"
                className="mt-3 font-display text-3xl font-light text-foam"
              >
                How it is classified.
              </h2>
              <dl className="mt-6 grid gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.07] sm:grid-cols-2">
                {[
                  ["Scientific name", creature.scientificName],
                  ["Phylum", creature.taxonomy.phylum],
                  ["Class", creature.taxonomy.class],
                  ["Order", creature.taxonomy.order ?? "—"],
                  ["Family", creature.taxonomy.family ?? "—"],
                  ["Zone", `${zone.name} · ${zone.range}`],
                ].map(([label, value]) => (
                  <div key={label} className="bg-[#04131b] px-4 py-3.5">
                    <dt className="font-mono text-[6px] uppercase tracking-[0.14em] text-mist/30">
                      {label}
                    </dt>
                    <dd className="mt-1 text-[11px] text-foam/70">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="sources-heading" className="mt-12 border-t border-white/[0.08] pt-9">
              <p className="eyebrow">References</p>
              <h2
                id="sources-heading"
                className="mt-3 font-display text-3xl font-light text-foam"
              >
                Where this comes from.
              </h2>
              <ul className="mt-6 space-y-3">
                {creature.sources.map((source) => (
                  <li key={`${source.url}-${source.label}`}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-start justify-between gap-4 border-b border-white/[0.06] pb-3 text-xs text-mist/55 transition-colors hover:text-foam"
                    >
                      <span>{source.label}</span>
                      <ArrowUpRight
                        size={12}
                        className="mt-0.5 shrink-0 text-mist/25 transition-colors group-hover:text-aqua"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="glass-soft rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <p className="micro-label">Field record</p>
                <span className="font-mono text-[7px] uppercase tracking-[0.13em] text-mist/30">
                  +{creature.discoveryPoints} XP
                </span>
              </div>
              <dl className="mt-4 space-y-4">
                {[
                  { icon: Waves, label: "Depth", value: creature.depthRange.display },
                  { icon: Ruler, label: "Size", value: creature.size },
                  { icon: Utensils, label: "Diet", value: creature.diet },
                  { icon: MapPin, label: "Primary zone", value: `${zone.name} · ${zone.range}` },
                  { icon: Layers, label: "Conservation", value: creature.conservation.status },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex gap-3">
                      <Icon size={13} strokeWidth={1.4} className="mt-0.5 shrink-0 text-mist/30" />
                      <div>
                        <dt className="font-mono text-[6px] uppercase tracking-[0.14em] text-mist/30">
                          {item.label}
                        </dt>
                        <dd className="mt-0.5 text-[10.5px] leading-relaxed text-foam/70">
                          {item.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
              {creature.conservation.note ? (
                <p className="mt-5 border-t border-white/[0.07] pt-4 text-[9px] leading-relaxed text-mist/35">
                  {creature.conservation.note}
                </p>
              ) : null}
              <div className="mt-5">
                <RecordSightingButton creatureId={creature.id} compact />
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <p className="micro-label">A note on the visuals</p>
              <p className="mt-3 text-[10px] leading-relaxed text-mist/40">
                The 3D animals and illustrations are stylised procedural
                reconstructions based on published descriptions. They are not
                photographs or scientific specimens. Depth, pressure and
                temperature values are models.
              </p>
              <Link
                href="/about"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.14em] text-aqua/55 transition-colors hover:text-aqua"
              >
                Scientific integrity
                <ArrowUpRight size={9} />
              </Link>
            </div>
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="mt-16 border-t border-white/[0.08] pt-9">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">Related species</p>
                <h2 className="mt-2 font-display text-3xl font-light text-foam">
                  Close neighbours.
                </h2>
              </div>
              <Link
                href="/encyclopedia"
                className="inline-flex items-center gap-1.5 font-mono text-[7.5px] uppercase tracking-[0.14em] text-mist/35 transition-colors hover:text-foam"
              >
                All entries
                <ArrowUpRight size={10} />
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {related.slice(0, 3).map((item) => (
                <CreatureCard key={item.id} creature={item} />
              ))}
            </div>
          </section>
        ) : null}

        <nav
          aria-label="Adjacent species"
          className="mt-12 grid gap-3 border-t border-white/[0.08] pt-7 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/encyclopedia/${previous.slug}`}
              className="group rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition-colors hover:border-white/20"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[6.5px] uppercase tracking-[0.14em] text-mist/30">
                <ArrowLeft size={9} />
                Previous entry
              </span>
              <span className="mt-2 block font-display text-2xl font-light text-foam/80 transition-colors group-hover:text-foam">
                {previous.commonName}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/encyclopedia/${next.slug}`}
              className="group rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 text-right transition-colors hover:border-white/20"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[6.5px] uppercase tracking-[0.14em] text-mist/30">
                Next entry
                <ArrowRight size={9} />
              </span>
              <span className="mt-2 block font-display text-2xl font-light text-foam/80 transition-colors group-hover:text-foam">
                {next.commonName}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </article>
  );
}
