import { analyticsCookieNames } from './consent';

const GA_ID = 'G-F86W87CQ3V';
const DISABLE_KEY = `ga-disable-${GA_ID}` as const;

declare global {
  interface Window {
    dataLayer?: unknown[];
    [DISABLE_KEY]?: boolean;
  }
}

let loaded = false;

const gtag: (...args: unknown[]) => void = function () {
  // gtag.js only accepts the real `arguments` object, not an array.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer?.push(arguments);
};

function load(): void {
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer ?? [];
  gtag('js', new Date());
  gtag('config', GA_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function deleteCookies(): void {
  // Analytics sets its cookies on the widest domain it can, so try each level.
  const labels = window.location.hostname.split('.');
  const domains = labels.map(
    (_, i) => `; domain=.${labels.slice(i).join('.')}`
  );
  for (const name of analyticsCookieNames(document.cookie))
    for (const domain of ['', ...domains])
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
}

/** Google Analytics runs only while the visitor allows it. */
export function applyAnalytics(allowed: boolean): void {
  window[DISABLE_KEY] = !allowed;
  if (allowed) load();
  else deleteCookies();
}
