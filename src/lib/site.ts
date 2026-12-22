/**
 * Build-time site URL and base path for GitHub Pages (root or project site).
 *
 * NEXT_PUBLIC_BASE_PATH examples:
 *   "" or unset  → asset/router prefix empty (user site)
 *   "/portfolio" → project site under /portfolio
 *
 * NEXT_PUBLIC_SITE_URL should be the full public site root (including base path
 * when using a project site), e.g.:
 *   https://roshangamage01.github.io
 *   https://roshangamage01.github.io/portfolio
 */

export function normalizeBasePath(value: string | undefined): string {
  if (!value || value === "/") return "";
  const withLeading = value.startsWith("/") ? value : `/${value}`;
  return withLeading.replace(/\/+$/, "");
}

export const basePath = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

/** Origin used when NEXT_PUBLIC_SITE_URL is not set. */
const defaultOrigin = "https://roshangamage01.github.io";

export const siteUrl = configuredSiteUrl || defaultOrigin;

/**
 * Full public site root with no trailing slash.
 * Prefer NEXT_PUBLIC_SITE_URL when set; otherwise origin + basePath.
 */
export function absoluteSiteRoot(): string {
  if (configuredSiteUrl) return configuredSiteUrl;
  return basePath ? `${defaultOrigin}${basePath}` : defaultOrigin;
}

/** Prefix an app path with the configured base path (for rare raw URLs). */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  if (!basePath) return path;
  if (path === "/") return `${basePath}/`;
  return `${basePath}${path}`;
}
