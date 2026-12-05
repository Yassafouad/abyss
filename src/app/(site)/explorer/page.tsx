import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { OCEAN_ZONES } from "@/data/oceanZones";
import { getCreaturesByZone } from "@/data/creatures";
import { ZONE_PHOTO } from "@/data/photos";
import { CreaturePhoto, PhotoCredit } from "@/components/creatures/CreaturePhoto";
import { DepthGauge } from "@/components/dive/DepthGauge";
import { ZoneSpecies } from "@/components/dive/ZoneSpecies";
import { DEEPEST_OCEAN_DEPTH_M } from "@/data/oceanZones";

export const metadata: Metadata = {
  title: "The Dive",
  description:
    "Scroll from the surface to the hadal trenches. Five depth zones, real photographs of the animals that live there and the science of each layer.",
};

/** How much darker each zone's photo is shown, from the surface down. */
const SHADE = [0.35, 0.5, 0.6, 0.66, 0.72] as const;

export default function DivePage() {
  return (
    <>
      <header className="relative border-b border-white/[0.08]">
        <div className="relative mx-auto w-[min(100%-2rem,1380px)] pb-14 pt-32 sm:pt-40">
          <p className="eyebrow">The dive · 0 to {DEEPEST_OCEAN_DEPTH_M.toLocaleString("en-US")} m</p>
          <h1 className="display-title mt-5 max-w-4xl text-[clamp(3.1rem,7vw,6.7rem)] text-foam">
            From sunlight <span className="italic text-mist/55">to the trenches.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-mist/70">
            Scroll to descend. Each zone shows how light, pressure and temperature
            change, and the animals photographed living there. The gauge tracks
            your depth and your journal remembers the deepest point you reach.
          </p>
          <a href="#sunlight" className="btn-primary group mt-9 inline-flex">
            Start at the surface
            <ArrowDown size={13} className="transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </header>

      <DepthGauge />

      {OCEAN_ZONES.map((zone, index) => {
        const creatures = getCreaturesByZone(zone.id);
        const photoId = ZONE_PHOTO[zone.id];
        const shade = SHADE[index] ?? 0.7;
        const max = zone.id === "hadal" ? DEEPEST_OCEAN_DEPTH_M : zone.maxDepth;
        return (
          <section
            key={zone.id}
            id={zone.id}
            data-zone-min={zone.minDepth}
            data-zone-max={max}
            aria-labelledby={`${zone.id}-title`}
            className="scroll-mt-16 border-b border-white/[0.07]"
          >
            <div className="relative flex min-h-[78svh] items-end overflow-hidden">
              <div className="absolute inset-0">
                <CreaturePhoto id={photoId} sizes="100vw" decorative priority={index === 0} />
              </div>
              <div
                className="absolute inset-0"
                aria-hidden="true"
                style={{
                  background: `linear-gradient(180deg, rgba(2,7,11,${shade}) 0%, rgba(2,7,11,${shade + 0.1}) 45%, rgba(2,7,11,0.96) 100%)`,
                }}
              />
              <div className="relative mx-auto w-[min(100%-2rem,1380px)] pb-12 pt-32 lg:pl-40">
                <p className="eyebrow">
                  Zone {String(zone.index).padStart(2, "0")} · {zone.range}
                </p>
                <h2 id={`${zone.id}-title`} className="display-title mt-4 text-[clamp(3rem,8vw,7.5rem)] text-foam">
                  {zone.name.replace(" Zone", "")}
                  <span className="italic text-mist/60"> zone</span>
                </h2>
                <p className="mt-3 font-display text-xl italic text-mist/75">
                  {zone.scientificName} · {zone.tagline}
                </p>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-foam/80">{zone.description}</p>
                <dl className="mt-8 grid max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
                  {[
                    ["Temperature", zone.modeled.temperatureC],
                    ["Light", zone.modeled.light],
                    ["Species here", `${creatures.length} in the field guide`],
                  ].map(([label, value]) => (
                    <div key={label} className="bg-ink/70 px-4 py-3 backdrop-blur-sm">
                      <dt className="micro-label">{label}</dt>
                      <dd className="mt-1 text-sm text-foam/90">{value}</dd>
                    </div>
                  ))}
                </dl>
                <PhotoCredit id={photoId} className="mt-5 max-w-xl" />
              </div>
            </div>

            <div className="mx-auto w-[min(100%-2rem,1380px)] py-14 lg:pl-40">
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-display text-2xl font-light text-foam">Living in the {zone.name.toLowerCase()}</h3>
                <p className="micro-label">Select a species to read its field entry</p>
              </div>
              <ZoneSpecies creatures={creatures} />
            </div>
          </section>
        );
      })}

      <div className="mx-auto w-[min(100%-2rem,1380px)] py-20 text-center lg:pl-40">
        <p className="eyebrow">You reached the bottom of the Challenger Deep</p>
        <p className="mt-4 font-display text-3xl font-light text-foam">
          {DEEPEST_OCEAN_DEPTH_M.toLocaleString("en-US")} m below the surface.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/quizzes" className="btn-primary">Test what you learned</Link>
          <Link href="/journal" className="btn-quiet !px-5 !py-3.5">Open your journal</Link>
        </div>
      </div>
    </>
  );
}
