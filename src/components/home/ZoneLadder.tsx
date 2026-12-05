import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { OCEAN_ZONES } from "@/data/oceanZones";
import { getCreaturesByZone } from "@/data/creatures";

export function ZoneLadder() {
  return (
    <section id="expedition" className="relative border-t border-white/[0.07]">
      <div className="mx-auto w-[min(100%-2rem,1380px)] py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">The expedition</p>
            <h2 className="display-title mt-5 text-[clamp(2.8rem,5.4vw,5.2rem)] text-foam">
              Five zones.
              <br />
              <span className="italic text-mist/60">One ocean.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-mist/60">
              The ocean is not a single place. Light, pressure and temperature
              change with depth, and life changes with them. Choose a layer to
              enter the 3D explorer at that depth.
            </p>
            <div className="mt-8 flex items-center gap-6">
              <div>
                <p className="data-value text-3xl text-foam">5</p>
                <p className="micro-label mt-1">Depth zones</p>
              </div>
              <div className="h-10 w-px bg-white/10" />
              <div>
                <p className="data-value text-3xl text-foam">24</p>
                <p className="micro-label mt-1">Field species</p>
              </div>
              <div className="h-10 w-px bg-white/10" />
              <div>
                <p className="data-value text-3xl text-foam">11</p>
                <p className="micro-label mt-1">Kilometres deep</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10">
            {OCEAN_ZONES.map((zone) => {
              const species = getCreaturesByZone(zone.id);
              return (
                <Link
                  key={zone.id}
                  href={`/explorer?zone=${zone.id}`}
                  className="group relative block overflow-hidden border-b border-white/10 py-7 transition-colors sm:py-8"
                >
                  <span
                    className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(90deg, ${zone.accent}0f, transparent 65%)`,
                    }}
                    aria-hidden="true"
                  />
                  <span
                    className="absolute bottom-0 left-0 h-px w-0 transition-all duration-700 group-hover:w-full"
                    style={{ backgroundColor: zone.accent }}
                    aria-hidden="true"
                  />
                  <div className="relative grid grid-cols-[auto_1fr_auto] items-center gap-5 sm:gap-8">
                    <span className="font-mono text-[9px] tracking-[0.18em] text-mist/30">
                      0{zone.index}
                    </span>
                    <div className="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
                      <div>
                        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                          <h3 className="font-display text-3xl font-light text-foam/90 transition-colors group-hover:text-white sm:text-4xl">
                            {zone.name}
                          </h3>
                          <span className="font-display text-sm italic text-mist/35">
                            {zone.scientificName}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-mist/45">
                          {zone.tagline}
                        </p>
                      </div>
                      <div className="flex items-center gap-6 text-right">
                        <div>
                          <p className="data-value text-[11px] text-foam/70">
                            {zone.range}
                          </p>
                          <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.15em] text-mist/30">
                            {species.length} species
                          </p>
                        </div>
                      </div>
                    </div>
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-mist/40 transition-all duration-300 group-hover:border-white/25 group-hover:text-foam"
                      aria-hidden="true"
                    >
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                  <span
                    className="absolute right-0 top-1/2 hidden h-28 w-52 -translate-y-1/2 opacity-[0.06] transition-opacity duration-500 group-hover:opacity-[0.13] lg:block"
                    style={{
                      background: `radial-gradient(ellipse at 70% 50%, ${zone.accent}, transparent 68%)`,
                    }}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
