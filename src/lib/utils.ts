/**
 * Simple, dependency-free utility to conditionally join classNames.
 * Replaces clsx/tailwind-merge for lightweight Next.js builds.
 */
export function cn(...inputs: any[]) {
  return inputs
    .flat(Infinity)
    .filter((val) => val != null && val !== "" && val !== false)
    .join(" ");
}
