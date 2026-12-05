import { PHOTOS, photoSrc, photoSrcSet } from "@/data/photos";
import { cn } from "@/lib/format";

/** Responsive photograph from /public/photos, cropped to fill its box. */
export function CreaturePhoto({
  id,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  className,
  priority = false,
  decorative = false,
}: {
  id: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  const photo = PHOTOS[id];
  if (!photo) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static, pre-sized WebP with srcset
    <img
      src={photoSrc(photo.id)}
      srcSet={photoSrcSet(photo)}
      sizes={sizes}
      alt={decorative ? "" : photo.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
      style={photo.position ? { objectPosition: photo.position } : undefined}
    />
  );
}

/** One-line credit for a photo, linking to its Commons page. */
export function PhotoCredit({ id, className }: { id: string; className?: string }) {
  const photo = PHOTOS[id];
  if (!photo) return null;
  return (
    <p className={cn("text-[10px] leading-relaxed text-mist/45", className)}>
      {photo.shown ? <span className="block text-mist/60">{photo.shown}</span> : null}
      Photo:{" "}
      <a href={photo.page} target="_blank" rel="noopener noreferrer" className="underline decoration-white/20 underline-offset-2 hover:text-foam">
        {photo.author}
      </a>
      {" · "}
      {photo.licenseUrl ? (
        <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-white/20 underline-offset-2 hover:text-foam">
          {photo.license}
        </a>
      ) : (
        photo.license
      )}
    </p>
  );
}
