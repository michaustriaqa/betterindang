const DEFAULT_SITE_URL = 'https://betterindang.org';

/** Site origin without a trailing slash; falls back if the value is unusable. */
export function normalizeSiteUrl(value?: string): string {
  return value && /^https?:\/\//.test(value)
    ? value.replace(/\/+$/, '')
    : DEFAULT_SITE_URL;
}

// `env` is undefined outside Vite, for example in the node tests.
export const SITE_URL = normalizeSiteUrl(import.meta.env?.VITE_WEBSITE_URL);

/** Absolute address of a page, used for canonical and social sharing tags. */
export function pageUrl(pathname: string, site: string = SITE_URL): string {
  return `${site}${pathname.replace(/\/+$/, '') || '/'}`;
}
