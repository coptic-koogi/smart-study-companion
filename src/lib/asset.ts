/**
 * Public-asset path helper. In dev/preview the site is served from the
 * root (empty base). When statically exported for GitHub Pages project
 * sites, NEXT_PUBLIC_BASE_PATH carries the "/<repo-name>" prefix so every
 * public asset resolves correctly.
 */
export const ASSET_BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${ASSET_BASE}${path}`;
}
