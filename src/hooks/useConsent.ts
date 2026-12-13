import { useSyncExternalStore } from 'react';
import { applyAnalytics } from '../lib/analytics';
import {
  CONSENT_KEY,
  parseConsent,
  serialiseConsent,
  type Consent,
} from '../lib/consent';

interface ConsentState {
  /** null until the visitor chooses; nothing optional runs before that. */
  consent: Consent | null;
  settingsOpen: boolean;
}

function readSaved(): Consent | null {
  try {
    return parseConsent(localStorage.getItem(CONSENT_KEY));
  } catch {
    return null; // Storage is blocked.
  }
}

const saved = readSaved();
let state: ConsentState = { consent: saved, settingsOpen: saved === null };
const listeners = new Set<() => void>();

function update(next: Partial<ConsentState>): void {
  state = { ...state, ...next };
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Call once at startup: applies the choice saved on an earlier visit. */
export function initConsent(): void {
  applyAnalytics(state.consent?.analytics ?? false);
}

export function saveConsent(consent: Consent): void {
  try {
    localStorage.setItem(CONSENT_KEY, serialiseConsent(consent));
  } catch {
    // Storage is blocked: the choice still applies until the page is closed.
  }
  applyAnalytics(consent.analytics);
  update({ consent, settingsOpen: false });
}

export function openCookieSettings(): void {
  update({ settingsOpen: true });
}

export function closeCookieSettings(): void {
  update({ settingsOpen: false });
}

export function useConsent(): ConsentState {
  return useSyncExternalStore(subscribe, () => state);
}
