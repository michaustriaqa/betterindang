import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { useConsent } from '../../hooks/useConsent';
import { useTranslation } from '../../hooks/useTranslation';

/** OpenStreetMap sets a cookie, so the map waits for permission or a click. */
export default function ConsentMap() {
  const { currentLanguage } = useTranslation();
  const isFil = currentLanguage?.startsWith('fil');
  const { consent } = useConsent();
  const [shownOnce, setShownOnce] = useState(false);

  if (consent?.map || shownOnce) {
    return (
      <iframe
        title="Map of Indang, Cavite"
        src="https://www.openstreetmap.org/export/embed.html?bbox=120.833%2C14.15%2C120.933%2C14.25&layer=mapnik&marker=14.2%2C120.883"
        className="w-full h-full min-h-[300px]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-4 bg-gray-50 p-6 text-center">
      <MapPin className="h-8 w-8 text-primary-700" aria-hidden />
      <p className="max-w-sm text-sm leading-6 text-gray-600">
        {isFil
          ? 'Galing sa OpenStreetMap ang mapang ito, na maaaring maglagay ng cookie.'
          : 'This map comes from OpenStreetMap, which may set a cookie.'}
      </p>
      <button
        type="button"
        onClick={() => setShownOnce(true)}
        className="min-h-11 rounded-full bg-primary-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-800"
      >
        {isFil ? 'Ipakita ang mapa' : 'Show map'}
      </button>
    </div>
  );
}
