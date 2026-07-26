type ClassValue = string | number | boolean | undefined | null;

/** Tiny className joiner — filters out falsy values. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
