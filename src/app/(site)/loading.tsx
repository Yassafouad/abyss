export default function Loading() {
  return (
    <div className="mx-auto w-[min(100%-2rem,1380px)] pb-24 pt-32 sm:pt-40">
      <div className="animate-pulse">
        <div className="h-2 w-40 rounded-full bg-white/[0.06]" />
        <div className="mt-7 h-16 w-[min(100%,620px)] rounded-2xl bg-white/[0.04]" />
        <div className="mt-4 h-4 w-[min(100%,470px)] rounded-full bg-white/[0.035]" />
        <div className="mt-2 h-4 w-[min(100%,360px)] rounded-full bg-white/[0.03]" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-56 rounded-2xl border border-white/[0.05] bg-white/[0.02]"
            />
          ))}
        </div>
      </div>
      <span className="sr-only" role="status">
        Loading the next field note.
      </span>
    </div>
  );
}
