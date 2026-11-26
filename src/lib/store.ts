/**
 * Canonical public links for the product.
 *
 * Android is live on Google Play; the iOS build is in review. Keeping these
 * in one place means the badges, footer and structured data can never drift
 * apart (or point at a dead "#").
 */

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.coptic_koogi.smart_study";

/** Set this once the App Store listing is approved. */
export const APP_STORE_URL = "";

export const IS_ON_APP_STORE = APP_STORE_URL.length > 0;

export const GITHUB_REPO_URL =
  "https://github.com/coptic-koogi/smart-study-companion";

/** Live GitHub Pages URL (project site, no trailing slash). */
export const SITE_URL = "https://coptic-koogi.github.io/smart-study-companion";

/** Absolute public URL for a file served from /public (for metadata/OG tags). */
export function siteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}
