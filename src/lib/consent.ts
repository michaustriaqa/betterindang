/** Optional features a visitor can allow. Everything else is necessary. */
export interface Consent {
  /** Google Analytics */
  analytics: boolean;
  /** Embedded OpenStreetMap map */
  map: boolean;
}

export const CONSENT_KEY = 'bi_consent';

// Raise this when a new optional feature is added, so visitors are asked again.
const VERSION = 1;
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

/** The saved choice, or null if the visitor still has to be asked. */
export function parseConsent(
  raw: string | null,
  now: number = Date.now()
): Consent | null {
  try {
    const saved = JSON.parse(raw ?? 'null');
    if (saved?.version !== VERSION || typeof saved.savedAt !== 'number')
      return null;
    if (now - saved.savedAt > MAX_AGE_MS) return null;
    return { analytics: saved.analytics === true, map: saved.map === true };
  } catch {
    return null;
  }
}

export function serialiseConsent(
  consent: Consent,
  now: number = Date.now()
): string {
  return JSON.stringify({ version: VERSION, savedAt: now, ...consent });
}

/** Names of the Google Analytics cookies in a `document.cookie` string. */
export function analyticsCookieNames(cookies: string): string[] {
  return cookies
    .split(';')
    .map(cookie => cookie.split('=')[0].trim())
    .filter(name => name === '_ga' || name.startsWith('_ga_'));
}
