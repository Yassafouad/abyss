import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  italic,
  description,
  aside,
  children,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  description: string;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="relative border-b border-white/[0.08]">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 18% 0%, rgba(42,138,144,0.18), transparent 46%), radial-gradient(ellipse at 82% 4%, rgba(90,74,168,0.12), transparent 42%)",
        }}
      />
      <div className="relative mx-auto w-[min(100%-2rem,1380px)] pb-10 pt-32 sm:pb-14 sm:pt-40">
        <div className="grid gap-10 lg:grid-cols-[1.45fr_0.55fr] lg:items-end">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="display-title mt-5 text-[clamp(3.1rem,7vw,6.7rem)] text-foam">
              {title}
              {italic ? (
                <>
                  {" "}
                  <span className="italic text-mist/55">{italic}</span>
                </>
              ) : null}
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-mist/60">
              {description}
            </p>
            {children ? <div className="mt-7">{children}</div> : null}
          </div>
          {aside ? <div className="lg:justify-self-end">{aside}</div> : null}
        </div>
      </div>
    </header>
  );
}
