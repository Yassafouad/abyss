import { SiteHeader } from "@/components/navigation/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="relative min-h-screen">
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-70"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 20% -10%, rgba(27, 120, 128, 0.12), transparent 40%), radial-gradient(ellipse at 85% 10%, rgba(78, 66, 150, 0.08), transparent 45%)",
        }}
      />
      <SiteHeader />
      <main id="main-content" className="relative z-10">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
