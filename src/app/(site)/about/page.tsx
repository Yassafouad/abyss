import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUpRight,
  AudioLines,
  BookOpen,
  Compass,
  Database,
  Eye,
  FlaskConical,
  Gauge,
  Globe2,
  HeartHandshake,
  Layers,
  LockKeyhole,
  Microscope,
  ShieldCheck,
  Sparkles,
  Waves,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CREATURES } from "@/data/creatures";
import { SCIENTIFIC_FACTS } from "@/data/scientificFacts";
import { QUIZZES } from "@/data/quizQuestions";
import { SOURCES } from "@/data/sources";

export const metadata: Metadata = {
  title: "The Mission",
  description:
    "Why ABYSS exists, how its marine science is sourced, what is modelled rather than measured, and the limits of an educational deep-sea experience.",
};

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Science before spectacle",
    body: "Depth boundaries, species records and physical explanations are checked against published institutional sources. The atmosphere may be interpretive; the facts are not invented.",
  },
  {
    icon: Eye,
    title: "Say what is modelled",
    body: "Pressure, temperature, sunlight and visibility are mathematical models. They are labelled as models wherever they appear and are never presented as live sensor data.",
  },
  {
    icon: HeartHandshake,
    title: "Curiosity over completion",
    body: "XP and achievements reward exploration and learning, but the point is the field note you remember. Every quiz answer carries an explanation, not just a score.",
  },
  {
    icon: LockKeyhole,
    title: "Respect the visitor",
    body: "No account, no tracking, no autoplaying sound. Progress stays in your browser, audio is opt-in, and reduced-motion preferences are honoured.",
  },
];

const SOURCED = [
  {
    title: "Species records",
    body: "Common names, scientific names, taxonomy, habitat summaries, depth ranges and conservation assessments are drawn from museum, taxonomic and ocean-science sources. Every field-guide entry lists its own references.",
    icon: Microscope,
  },
  {
    title: "Depth zones",
    body: "The five pelagic divisions follow the commonly used NOAA scheme: 0–200 m, 200–1,000 m, 1,000–4,000 m, 4,000–6,000 m and below 6,000 m. The interface notes that these boundaries are conventions.",
    icon: Layers,
  },
  {
    title: "Physical explanations",
    body: "Pressure, light attenuation, temperature structure and the caveats around each are described in the Ocean Science section. The hydrostatic pressure approximation and its assumptions are shown explicitly.",
    icon: FlaskConical,
  },
  {
    title: "Challenge explanations",
    body: "Quiz rationales summarise established science and point back to the field guide or Ocean Science section. They are short educational summaries, not primary literature.",
    icon: BookOpen,
  },
];

const SIMULATED = [
  {
    title: "The 3D ocean",
    body: "The explorer is a procedural, stylised interpretation built from geometry and code. It is not a photograph, a sonar scan or a to-scale vertical slice of the ocean.",
    icon: Waves,
  },
  {
    title: "Environmental readings",
    body: "Readouts such as pressure, temperature, sunlight percentage and visibility are generated from illustrative models. Real conditions vary with location, depth, season and water mass.",
    icon: Gauge,
  },
  {
    title: "Creature illustrations",
    body: "The 2D glyphs and 3D models are interpretive reconstructions based on general anatomy. They are designed to communicate form and ecology, not to be exact scientific models.",
    icon: Sparkles,
  },
  {
    title: "The expedition layer",
    body: "Dive sequences, XP, ranks, field-journal records and achievements are game-like structures built for learning and motivation. They are not scientific measurements or certifications.",
    icon: Compass,
  },
];

const LIMITS = [
  "The field guide is a curated sample of species, not an exhaustive catalogue of marine life. A missing species is not a claim that it does not exist.",
  "Conservation statuses refer to global IUCN Red List assessments where available. Regional populations can differ, and assessments can change after publication.",
  "Depth ranges are broad guides. Many animals move through multiple zones, and observed ranges can extend beyond the bands used in this experience.",
  "The 3D environment is not to scale. Camera movement and zone transitions are compressed for usability and atmosphere.",
  "Educational models are simplified and are not suitable for dive planning, engineering, navigation or safety-critical decisions.",
  "Taxonomy is revised continuously. Scientific names here reflect the cited sources at the time of writing and may change.",
];

export default function AboutPage() {
  const sourceList = Object.values(SOURCES);

  return (
    <>
      <PageHeader
        eyebrow="The mission · Field standard"
        title="Look closer."
        italic="Then question."
        description="ABYSS is an independent, educational ocean experience. It exists to make the scale, strangeness and science of the deep sea tangible — without pretending a browser can replace an expedition."
        aside={
          <div className="glass-soft w-full rounded-2xl p-5 lg:w-[300px]">
            <p className="micro-label">The short version</p>
            <ul className="mt-4 space-y-3 text-[10px] leading-relaxed text-mist/55">
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-aqua" />
                Real species. Real depth boundaries. Cited sources.
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-aqua" />
                Procedural art and modelled readings, clearly labelled.
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-aqua" />
                Local progress. No account. No tracking.
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-2 border-t border-white/[0.07] pt-4">
              <Database size={10} className="text-aqua/55" />
              <span className="font-mono text-[6.5px] uppercase tracking-[0.13em] text-mist/30">
                {CREATURES.length} species · {SCIENTIFIC_FACTS.length} references
                · {QUIZZES.length} challenges
              </span>
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[7.5px] uppercase tracking-[0.15em] text-mist/35">
          <span>NOAA · Smithsonian · WHOI · MBARI · WoRMS · IUCN</span>
          <span>Independent educational project</span>
        </div>
      </PageHeader>

      <div className="mx-auto w-[min(100%-2rem,1380px)] pb-24">
        <section className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div>
            <p className="eyebrow">Why this exists</p>
            <h2 className="display-title mt-4 text-[clamp(2.5rem,5vw,4.4rem)] text-foam">
              The deep is
              <br />
              <span className="italic text-mist/55">not a backdrop.</span>
            </h2>
          </div>
          <div className="space-y-5 text-sm leading-relaxed text-mist/60">
            <p className="font-display text-2xl font-light leading-snug text-foam/85 sm:text-3xl">
              Most of the ocean&apos;s habitable space is dark, cold and far below
              the reach of sunlight. It is also one of the least observed places
              on Earth.
            </p>
            <p>
              ABYSS turns that distance into something you can move through. You
              descend a compressed water column, meet a curated set of species,
              read the physical conditions around them and test what you have
              learned. The experience is a doorway, not a substitute for the
              science itself.
            </p>
            <p>
              The design goal is a particular kind of honesty: let the atmosphere
              be cinematic, let the interactions be playful, and still be precise
              about what is observed, what is modelled and what is unknown.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="tag">
                <Globe2 size={9} /> Ocean literacy
              </span>
              <span className="tag">
                <BookOpen size={9} /> Source-first
              </span>
              <span className="tag">
                <AudioLines size={9} /> Audio optional
              </span>
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.08] py-14 sm:py-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">The standard</p>
              <h2 className="display-title mt-3 text-[clamp(2.3rem,4.2vw,3.8rem)] text-foam">
                Four working principles.
              </h2>
            </div>
            <p className="max-w-sm text-[11px] leading-relaxed text-mist/40">
              These principles shape the data model, the interface language and
              the way uncertainty is handled throughout the experience.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {PRINCIPLES.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <article
                  key={principle.title}
                  className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#04131b]/70 p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-aqua/20 bg-aqua/[0.04] text-aqua/70">
                      <Icon size={16} strokeWidth={1.4} />
                    </span>
                    <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-mist/25">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-light text-foam">
                    {principle.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-[11px] leading-relaxed text-mist/55">
                    {principle.body}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="border-t border-white/[0.08] py-14 sm:py-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">What is sourced</p>
              <h2 className="display-title mt-3 text-[clamp(2.3rem,4.2vw,3.8rem)] text-foam">
                Evidence, then interpretation.
              </h2>
            </div>
            <p className="max-w-md text-[11px] leading-relaxed text-mist/40">
              Where a claim can be checked, it carries a source. Where a visual or
              reading is a model, it says so. The distinction is deliberate.
            </p>
          </div>

          <div className="mt-9 grid gap-4 lg:grid-cols-2">
            {SOURCED.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-aqua/15 bg-aqua/[0.025] p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-aqua/20 text-aqua/65">
                      <Icon size={14} strokeWidth={1.4} />
                    </span>
                    <h3 className="font-display text-2xl font-light text-foam">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-[11px] leading-relaxed text-mist/55">
                    {item.body}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {SIMULATED.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.015] p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-mist/40">
                      <Icon size={14} strokeWidth={1.4} />
                    </span>
                    <h3 className="font-display text-2xl font-light text-foam/85">
                      {item.title}
                    </h3>
                    <span className="ml-auto rounded-full border border-white/10 px-2 py-0.5 font-mono text-[6px] uppercase tracking-[0.13em] text-mist/30">
                      Interpretive
                    </span>
                  </div>
                  <p className="mt-3 text-[11px] leading-relaxed text-mist/45">
                    {item.body}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="border-t border-white/[0.08] py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="eyebrow">The limits</p>
              <h2 className="display-title mt-4 text-[clamp(2.3rem,4.4vw,3.9rem)] text-foam">
                What this
                <br />
                <span className="italic text-amber-100/55">is not.</span>
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist/50">
                An honest educational project has edges. These are the ones that
                matter most.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-amber-200/[0.035] px-3 py-1.5">
                <AlertTriangle size={10} className="text-amber-100/60" />
                <span className="font-mono text-[7px] uppercase tracking-[0.13em] text-amber-100/55">
                  Educational use only
                </span>
              </div>
            </div>

            <ul className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {LIMITS.map((limit, index) => (
                <li key={limit} className="flex gap-4 py-4">
                  <span className="font-mono text-[7px] text-mist/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[11px] leading-relaxed text-mist/50">
                    {limit}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-white/[0.08] py-14 sm:py-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Access & privacy</p>
              <h2 className="display-title mt-3 text-[clamp(2.3rem,4.2vw,3.8rem)] text-foam">
                Built to include, not extract.
              </h2>
            </div>
            <p className="max-w-md text-[11px] leading-relaxed text-mist/40">
              The expedition should be usable without an account, without sound
              and without motion that cannot be turned down.
            </p>
          </div>

          <div className="mt-9 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: AudioLines,
                title: "Optional audio",
                body: "Ambient sound is generated procedurally and off by default. Controls are available in the header and mobile menu.",
              },
              {
                icon: Waves,
                title: "Reduced motion",
                body: "A preference and operating-system setting shorten transitions and limit non-essential animation.",
              },
              {
                icon: LockKeyhole,
                title: "Local progress",
                body: "Species, facts, quiz results and XP are stored with browser local storage. Clearing site data removes them.",
              },
              {
                icon: Gauge,
                title: "Graceful fallback",
                body: "If WebGL is unavailable, the explorer shows a clear fallback rather than a blank canvas.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="bg-[#04111a] p-5">
                  <Icon size={16} className="text-aqua/55" strokeWidth={1.4} />
                  <h3 className="mt-5 font-display text-xl font-light text-foam">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[10px] leading-relaxed text-mist/40">
                    {item.body}
                  </p>
                </article>
              );
            })}
          </div>

          <p className="mt-5 max-w-3xl font-mono text-[6.5px] leading-relaxed tracking-[0.08em] text-mist/20">
            No analytics, advertising identifiers or third-party behavioural
            tracking are included in this experience. External source links open
            in new tabs and are governed by the destination site&apos;s policies.
          </p>
        </section>

        <section className="border-t border-white/[0.08] py-14 sm:py-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Primary references</p>
              <h2 className="display-title mt-3 text-[clamp(2.2rem,4vw,3.4rem)] text-foam">
                Go to the source.
              </h2>
            </div>
            <p className="max-w-sm text-[10px] leading-relaxed text-mist/35">
              Species-specific citations also appear on every field-guide entry.
              Scientific assessments are living documents and may be revised.
            </p>
          </div>

          <div className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
            {sourceList.map((source) => (
              <a
                key={`${source.label}-${source.url}`}
                href={source.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-center justify-between gap-4 bg-[#04131b] px-5 py-4 transition-colors hover:bg-[#061a24]"
              >
                <span className="text-[11px] leading-relaxed text-mist/55 transition-colors group-hover:text-foam">
                  {source.label}
                </span>
                <ArrowUpRight
                  size={12}
                  className="shrink-0 text-mist/25 group-hover:text-aqua"
                />
              </a>
            ))}
          </div>
        </section>

        <section className="border-t border-white/[0.08] pt-14 sm:pt-20">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.09]">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 20% 0%, rgba(29,112,115,0.32), transparent 55%), radial-gradient(ellipse at 88% 100%, rgba(86,69,160,0.22), transparent 50%), linear-gradient(150deg, #071b24, #02080d)",
              }}
              aria-hidden="true"
            />
            <div className="relative grid gap-8 p-7 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:p-14">
              <div>
                <p className="eyebrow">Continue the expedition</p>
                <h2 className="display-title mt-5 max-w-2xl text-[clamp(2.6rem,5.5vw,4.8rem)] text-foam">
                  Knowledge should
                  <br />
                  <span className="italic text-[#b8fff3]">change the view.</span>
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-mist/55">
                  Descend the water column, read the field notes and test what
                  you carried back. The sources are waiting below.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3 lg:items-end">
                <Link href="/explorer" className="btn-primary group">
                  <Compass size={13} />
                  Enter the explorer
                  <ArrowDown
                    size={13}
                    className="transition-transform group-hover:translate-y-0.5"
                  />
                </Link>
                <Link
                  href="/science"
                  className="inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-mist/40 transition-colors hover:text-foam"
                >
                  Read the science
                  <ArrowUpRight size={11} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
