import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Compass,
  FlaskConical,
  Sparkles,
} from "lucide-react";
import { HomeHero } from "@/components/home/HomeHero";
import { ZoneLadder } from "@/components/home/ZoneLadder";
import { FeaturedSpecies } from "@/components/home/FeaturedSpecies";
import { SCIENTIFIC_FACTS } from "@/data/scientificFacts";

const EXPERIENCE_PATHS = [
  {
    href: "/explorer",
    icon: Compass,
    label: "Dive",
    title: "The 3D explorer",
    description:
      "Move through five depth zones, find 24 species and record them in your journal. Procedural visuals, real taxonomy.",
    meta: "Interactive · 5 zones",
  },
  {
    href: "/encyclopedia",
    icon: BookOpen,
    label: "Read",
    title: "The field guide",
    description:
      "Depth ranges, habitats, conservation status and the facts behind each animal — with the sources beside them.",
    meta: "24 species · Sourced",
  },
  {
    href: "/quizzes",
    icon: FlaskConical,
    label: "Test",
    title: "Field challenges",
    description:
      "Three quizzes on light, pressure, migration and adaptation. Every answer comes with an explanation.",
    meta: "3 quizzes · 15 questions",
  },
];

const FEATURED_FACTS = ["fact-pressure", "fact-marine-snow", "zone-fact-twilight"];

export default function HomePage() {
  const facts = FEATURED_FACTS.map((id) =>
    SCIENTIFIC_FACTS.find((fact) => fact.id === id),
  ).filter((fact): fact is NonNullable<typeof fact> => Boolean(fact));

  return (
    <>
      <HomeHero />
      <ZoneLadder />

      <section className="border-t border-white/[0.07]">
        <div className="mx-auto w-[min(100%-2rem,1380px)] py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div>
              <p className="eyebrow">Why the deep matters</p>
              <p className="mt-6 font-display text-3xl font-light leading-[1.15] text-foam sm:text-4xl">
                The deep sea is the largest habitat on Earth — and one of the
                least directly observed.
              </p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-mist/60">
                Every dive here begins with published science: zone boundaries,
                species records, pressure physics and taxonomy. The atmosphere
                is interpreted; the references are not.
              </p>
              <Link
                href="/science"
                className="group mt-7 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.17em] text-aqua/70 transition-colors hover:text-aqua"
              >
                Explore the science
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
              {[
                { value: "5", label: "Ocean depth zones", detail: "Surface to hadal trench" },
                { value: "24", label: "Marine species", detail: "From reefs to Challenger Deep" },
                { value: "15", label: "Science facts", detail: "Pressure, light, carbon, adaptation" },
                { value: "10", label: "Achievements", detail: "Recorded as you explore" },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#04111a] p-6 sm:p-8">
                  <p className="font-display text-5xl font-light tracking-tight text-foam">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-xs font-medium text-foam/80">{stat.label}</p>
                  <p className="mt-1 text-[10px] leading-relaxed text-mist/40">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FeaturedSpecies />

      <section className="border-t border-white/[0.07]">
        <div className="mx-auto w-[min(100%-2rem,1380px)] py-20 sm:py-28">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Field notes</p>
              <h2 className="display-title mt-4 text-[clamp(2.6rem,5vw,4.6rem)] text-foam">
                Three things worth knowing.
              </h2>
            </div>
            <Link
              href="/science"
              className="group inline-flex items-center gap-2 self-start font-mono text-[9px] uppercase tracking-[0.17em] text-mist/50 transition-colors hover:text-foam"
            >
              All scientific references
              <ArrowUpRight
                size={13}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {facts.map((fact, index) => (
              <article
                key={fact.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#04131b]/70 p-6 transition-colors hover:border-white/[0.16] sm:p-7"
              >
                <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-mist/35">
                  0{index + 1} · {fact.category}
                </span>
                <p className="mt-5 font-display text-2xl font-light leading-snug text-foam/95">
                  {fact.statement}
                </p>
                <p className="mt-4 text-[11px] leading-relaxed text-mist/55">
                  {fact.detail}
                </p>
                <a
                  href={fact.source.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-[7.5px] uppercase tracking-[0.14em] text-mist/35 transition-colors hover:text-aqua/80"
                >
                  {fact.source.label}
                  <ArrowUpRight size={9} />
                </a>
                <span
                  className="absolute right-0 top-0 h-24 w-24 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "radial-gradient(circle, rgba(92,242,214,0.14), transparent 70%)" }}
                  aria-hidden="true"
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.07]">
        <div className="mx-auto w-[min(100%-2rem,1380px)] py-20 sm:py-28">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Choose your current</p>
              <h2 className="display-title mt-4 text-[clamp(2.6rem,5vw,4.6rem)] text-foam">
                Three ways to go deeper.
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-mist/45">
              Your progress is stored locally on this device. No account, no
              tracking, no shortcuts.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {EXPERIENCE_PATHS.map((path) => {
              const Icon = path.icon;
              return (
                <Link
                  key={path.href}
                  href={path.href}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#04131b]/70 p-7 transition-colors hover:border-aqua/25"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-aqua/70">
                      <Icon size={17} strokeWidth={1.3} />
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-mist/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-aqua"
                    />
                  </div>
                  <p className="mt-8 font-mono text-[8px] uppercase tracking-[0.2em] text-mist/35">
                    {path.label}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-light text-foam">
                    {path.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-mist/55">
                    {path.description}
                  </p>
                  <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <span className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-mist/30">
                      {path.meta}
                    </span>
                    <span className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-aqua/55">
                      Enter
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.07]">
        <div className="mx-auto w-[min(100%-2rem,1380px)] py-16">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.09]">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 20% 0%, rgba(29,112,115,0.32), transparent 55%), radial-gradient(ellipse at 88% 100%, rgba(86,69,160,0.22), transparent 50%), linear-gradient(150deg, #071b24, #02080d)",
              }}
              aria-hidden="true"
            />
            <div className="relative grid gap-8 p-7 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:p-16">
              <div>
                <p className="eyebrow">Your expedition</p>
                <h2 className="display-title mt-5 max-w-2xl text-[clamp(2.8rem,6vw,5.4rem)] text-foam">
                  The water is
                  <br />
                  <span className="italic text-[#b8fff3]">waiting.</span>
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-mist/60">
                  Begin at the surface. Descend at your own pace. Record what
                  you find, then take the field challenges when you are ready.
                </p>
              </div>
              <div className="flex flex-col items-start gap-4 lg:items-end">
                <Link href="/explorer" className="btn-primary group">
                  <Sparkles size={13} strokeWidth={1.4} />
                  Enter the explorer
                  <ArrowDown
                    size={13}
                    className="transition-transform group-hover:translate-y-0.5"
                  />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-mist/40 transition-colors hover:text-foam"
                >
                  About this project
                  <ArrowUpRight size={11} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
