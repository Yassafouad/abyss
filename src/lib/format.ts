export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}

export function formatDepth(depth: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(depth);
}

export function formatNumber(value: number, fractionDigits = 0): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: fractionDigits,
    minimumFractionDigits: fractionDigits,
  }).format(value);
}

export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "—";
  }
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function percent(value: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((value / total) * 100);
}

export function titleCase(value: string): string {
  return value.replace(/(^|[-_\s])(\w)/g, (_, prefix: string, letter: string) => {
    return `${prefix === "-" || prefix === "_" ? " " : prefix}${letter.toUpperCase()}`;
  });
}
