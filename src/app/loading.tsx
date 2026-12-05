export default function Loading() {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-ink"
      role="status"
      aria-label="Loading ABYSS"
    >
      <div className="flex flex-col items-center">
        <span className="relative flex h-11 w-11 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full border border-aqua/15" />
          <span className="h-1.5 w-1.5 rounded-full bg-aqua shadow-[0_0_18px_rgba(127,231,220,0.8)]" />
        </span>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.28em] text-mist/35">
          Entering the water column
        </p>
      </div>
    </div>
  );
}
