/**
 * Prefixes a root-absolute URL with the configured site base path
 * (import.meta.env.BASE_URL), so links and assets work when the site is
 * served under a subpath such as https://keeojxexod.github.io/AppCatalog/.
 *
 * External URLs (http/https/protocol-relative), data: and mailto: URLs,
 * and relative URLs are returned unchanged.
 */
export function withBase(url: string): string {
  if (!url) return url;
  if (/^(https?:)?\/\//i.test(url)) return url;
  if (/^(data|mailto|tel|javascript):/i.test(url)) return url;
  if (!url.startsWith('/')) return url;

  const base = import.meta.env.BASE_URL || '/';
  // BASE_URL always ends with a slash; normalize to avoid double slashes.
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  return normalizedBase + url;
}
