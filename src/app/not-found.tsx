import Link from "next/link";
import { ArrowDown, ArrowLeft, Compass, Waves } from "lucide-react";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function NotFound() {
  return (
    <div className="relative min-h-screen">
      <SiteHeader />
      <main id="main-content" className="relative z-10">
        <section className="relative overflow-hidden border-b border-white/[0.08]">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 20%, rgba(42,138,144,0.16), transparent 56%), radial-gradient(ellipse at 80% 80%, rgba(90,74,168,0.1), transparent 45%)",
            }}
            aria-hidden="true"
          />
          <div className="relative mx-auto flex min-h-[70vh] w-[min(100%-2rem,1000px)] flex-col items-center justify-center py-28 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-aqua/20 bg-aqua/[0.035] text-aqua/65">
              <Compass size={25} strokeWidth={1.1} />
            </span>
            <p className="eyebrow mt-8">Error 404 · No signal</p>
            <h1 className="display-title mt-5 text-[clamp(3.6rem,10vw,8rem)] text-foam">
              Lost in the
              <br />
              <span className="italic text-mist/50">water column.</span>
            </h1>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-mist/55">
              This route does not appear on the chart. It may have moved, or the
              link may be incomplete. The expedition is still waiting below.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/" className="btn-primary">
                <ArrowLeft size={12} />
                Return to the surface
              </Link>
              <Link href="/explorer" className="btn-quiet">
                <Waves size={12} />
                Open the explorer
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-[7px] uppercase tracking-[0.15em] text-mist/25">
              <span>404</span>
              <span>Depth unknown</span>
              <span>Try the field guide</span>
              <Link href="/encyclopedia" className="inline-flex items-center gap-1 transition-colors hover:text-aqua">
                Browse species
                <ArrowDown size={9} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
