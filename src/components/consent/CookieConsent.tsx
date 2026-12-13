import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  closeCookieSettings,
  saveConsent,
  useConsent,
} from '../../hooks/useConsent';
import { useTranslation } from '../../hooks/useTranslation';
import type { Consent } from '../../lib/consent';

const REJECT_ALL: Consent = { analytics: false, map: false };
const ALLOW_ALL: Consent = { analytics: true, map: true };

const solidButton =
  'min-h-11 rounded-full border-2 border-primary-700 bg-primary-700 px-5 text-sm font-semibold text-white transition-colors hover:border-primary-800 hover:bg-primary-800';
const outlineButton =
  'min-h-11 rounded-full border-2 border-primary-700 bg-white px-5 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50';

interface OptionProps {
  label: string;
  description: string;
  checked: boolean;
  onChange?: (checked: boolean) => void;
}

function Option({ label, description, checked, onChange }: OptionProps) {
  return (
    <label className="flex items-start gap-3 py-1.5">
      <input
        type="checkbox"
        className="mt-0.5 h-5 w-5 shrink-0 accent-primary-700"
        checked={checked}
        disabled={!onChange}
        onChange={e => onChange?.(e.target.checked)}
      />
      <span className="text-sm leading-5 text-gray-600">
        <span className="font-semibold text-gray-900">{label}</span>{' '}
        {description}
      </span>
    </label>
  );
}

function Panel({ className = '' }: { className?: string }) {
  const { currentLanguage } = useTranslation();
  const isFil = currentLanguage?.startsWith('fil');
  const { consent } = useConsent();
  const [choice, setChoice] = useState<Consent>(consent ?? REJECT_ALL);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const reopened = consent !== null;

  // When opened from a link, move the keyboard here and back again on close.
  // On a first visit the banner must not take focus away from the page.
  useEffect(() => {
    if (!reopened) return;
    const opener = document.activeElement;
    titleRef.current?.focus();
    return () => {
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, [reopened]);

  return (
    <section
      aria-labelledby="cookie-title"
      className={`fixed inset-x-0 z-[45] max-h-[70vh] overflow-y-auto border-t border-gray-200 bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.12)] ${className}`}
    >
      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
        <div>
          <div className="flex items-start justify-between gap-4">
            <h2
              id="cookie-title"
              ref={titleRef}
              tabIndex={-1}
              className="text-lg font-bold text-gray-900 outline-none"
            >
              {isFil ? 'Ang iyong pagpili sa cookies' : 'Your cookie choices'}
            </h2>
            {reopened && (
              <button
                type="button"
                onClick={closeCookieSettings}
                aria-label={
                  isFil ? 'Isara ang cookie settings' : 'Close cookie settings'
                }
                className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            )}
          </div>
          <p className="mt-1 text-sm leading-6 text-gray-600">
            {isFil
              ? 'Hindi namin gagamitin ang mga opsyonal hangga’t hindi ka pumapayag. Gumagana ang site kahit tumanggi ka.'
              : 'We leave the optional ones off unless you allow them. The site works either way.'}{' '}
            <Link
              to="/cookies"
              className="font-medium text-primary-700 underline underline-offset-4"
            >
              {isFil ? 'Patakaran sa Cookies' : 'Cookie Policy'}
            </Link>
          </p>
          <fieldset className="mt-2 lg:grid lg:grid-cols-3 lg:gap-6">
            <legend className="sr-only">
              {isFil ? 'Mga uri ng cookies' : 'Types of cookies'}
            </legend>
            <Option
              label={isFil ? 'Kailangan' : 'Necessary'}
              description={
                isFil
                  ? 'Wika, pagpiling ito, at kopya ng panahon at palitan. Laging naka-on.'
                  : 'Language, this choice, and saved weather and exchange rates. Always on.'
              }
              checked
            />
            <Option
              label={isFil ? 'Bilang ng bisita' : 'Visitor statistics'}
              description={
                isFil
                  ? 'Google Analytics, para malaman kung aling pahina ang nakakatulong.'
                  : 'Google Analytics, to see which pages are useful.'
              }
              checked={choice.analytics}
              onChange={analytics => setChoice({ ...choice, analytics })}
            />
            <Option
              label={isFil ? 'Mapa' : 'Map'}
              description={
                isFil
                  ? 'Ang mapa ng OpenStreetMap sa home page.'
                  : 'The OpenStreetMap map on the home page.'
              }
              checked={choice.map}
              onChange={map => setChoice({ ...choice, map })}
            />
          </fieldset>
        </div>

        {/* Rejecting must be as easy as allowing: same size, same style. */}
        <div className="grid grid-cols-2 gap-2 lg:w-56 lg:grid-cols-1">
          <button
            type="button"
            className={solidButton}
            onClick={() => saveConsent(ALLOW_ALL)}
          >
            {isFil ? 'Payagan lahat' : 'Allow all'}
          </button>
          <button
            type="button"
            className={solidButton}
            onClick={() => saveConsent(REJECT_ALL)}
          >
            {isFil ? 'Tanggihan' : 'Reject'}
          </button>
          <button
            type="button"
            className={`${outlineButton} col-span-2 lg:col-span-1`}
            onClick={() => saveConsent(choice)}
          >
            {isFil ? 'Payagan ang napili' : 'Allow selected'}
          </button>
        </div>
      </div>
    </section>
  );
}

/** Cookie banner. Shown until the visitor chooses, and from "Cookie settings". */
export default function CookieConsent({ className }: { className?: string }) {
  const { settingsOpen } = useConsent();
  return settingsOpen ? <Panel className={className} /> : null;
}
