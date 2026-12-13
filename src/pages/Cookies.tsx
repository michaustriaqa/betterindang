import InfoPage, { type InfoSection } from '../components/ui/InfoPage';
import SEO from '../components/SEO';
import { openCookieSettings } from '../hooks/useConsent';
import { useTranslation } from '../hooks/useTranslation';

const ISSUES = 'https://github.com/michaustriaqa/betterindang/issues';

interface StoredItem {
  name: string;
  purpose: string;
  lasts: string;
}

function StoredItems({
  items,
  isFil,
}: {
  items: StoredItem[];
  isFil: boolean;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[32rem] border-collapse text-left text-sm leading-6">
        <thead>
          <tr className="border-b border-gray-300 text-gray-900">
            <th scope="col" className="py-2 pr-4">
              {isFil ? 'Pangalan' : 'Name'}
            </th>
            <th scope="col" className="py-2 pr-4">
              {isFil ? 'Para saan' : 'What it is for'}
            </th>
            <th scope="col" className="py-2">
              {isFil ? 'Gaano katagal' : 'How long it lasts'}
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.name} className="border-b border-gray-200 align-top">
              <td className="py-2 pr-4 font-mono text-xs leading-6">
                {item.name}
              </td>
              <td className="py-2 pr-4">{item.purpose}</td>
              <td className="py-2">{item.lasts}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Cookies() {
  const { currentLanguage } = useTranslation();
  const isFil = currentLanguage?.startsWith('fil') ?? false;
  const untilCleared = isFil
    ? 'Hanggang burahin mo ang data ng browser'
    : 'Until you clear your browser data';

  const sections: InfoSection[] = [
    {
      id: 'choice',
      title: isFil ? 'Ikaw ang pipili' : 'Your choice',
      body: (
        <>
          <p>
            {isFil
              ? 'Ang cookies at browser storage ay maliliit na piraso ng impormasyong itinatabi sa device mo. Naka-off ang mga opsyonal hangga’t hindi ka pumapayag, at gumagana ang site kahit tumanggi ka. Tatanungin ka namin ulit pagkalipas ng isang taon.'
              : 'Cookies and browser storage are small pieces of information kept on your device. The optional ones stay off until you allow them, and the site works if you refuse. We ask again after one year.'}
          </p>
          <p>
            {isFil
              ? 'Maaari mong baguhin ang pagpili mo anumang oras, dito o sa “Cookie settings” sa ibaba ng bawat pahina.'
              : 'You can change your choice at any time, here or from “Cookie settings” at the bottom of every page.'}
          </p>
          <button
            type="button"
            onClick={openCookieSettings}
            className="min-h-11 rounded-full bg-primary-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-800"
          >
            {isFil ? 'Buksan ang cookie settings' : 'Open cookie settings'}
          </button>
        </>
      ),
    },
    {
      id: 'necessary',
      title: isFil ? 'Kailangan (laging naka-on)' : 'Necessary (always on)',
      body: (
        <>
          <p>
            {isFil
              ? 'Nasa browser mo lang ang mga ito at hindi ginagamit para subaybayan ka.'
              : 'These stay in your browser and are not used to track you.'}
          </p>
          <StoredItems
            isFil={isFil}
            items={[
              {
                name: 'bi_consent',
                purpose: isFil
                  ? 'Tinatandaan ang pagpili mo sa cookies'
                  : 'Remembers your cookie choice',
                lasts: isFil
                  ? 'Isang taon, saka ka tatanungin ulit'
                  : 'One year, then we ask again',
              },
              {
                name: 'i18nextLng',
                purpose: isFil
                  ? 'Tinatandaan ang wika mo'
                  : 'Remembers your language',
                lasts: untilCleared,
              },
              {
                name: 'bi_temp, bi_weather_full, bi_rates',
                purpose: isFil
                  ? 'Kopya ng huling panahon at palitan ng pera, para mas mabilis bumukas ang site'
                  : 'A copy of the latest weather and exchange rates, so the site opens faster',
                lasts: untilCleared,
              },
            ]}
          />
        </>
      ),
    },
    {
      id: 'statistics',
      title: isFil
        ? 'Bilang ng bisita (opsyonal)'
        : 'Visitor statistics (optional)',
      body: (
        <>
          <p>
            {isFil
              ? 'Kung papayag ka, binibilang ng Google Analytics ang mga bumibisita: aling mga pahina ang binubuksan, uri ng device at tinatayang lokasyon. Ginagamit namin ito para malaman kung alin ang dapat pagbutihin. Kapag binawi mo ang pahintulot, ititigil namin ito at buburahin ang cookies nito.'
              : 'If you allow it, Google Analytics counts visits: which pages are opened, device type and approximate location. We use this to see what to improve. If you withdraw your permission, we stop it and delete its cookies.'}
          </p>
          <StoredItems
            isFil={isFil}
            items={[
              {
                name: '_ga, _ga_F86W87CQ3V',
                purpose: isFil
                  ? 'Pinag-iiba ang isang bisita sa iba (Google)'
                  : 'Tells one visitor from another (Google)',
                lasts: isFil ? 'Hanggang dalawang taon' : 'Up to two years',
              },
            ]}
          />
          <p>
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              {isFil
                ? 'Patakaran sa privacy ng Google'
                : 'Google’s privacy policy'}
            </a>
          </p>
        </>
      ),
    },
    {
      id: 'map',
      title: isFil ? 'Mapa (opsyonal)' : 'Map (optional)',
      body: (
        <>
          <p>
            {isFil
              ? 'Galing sa OpenStreetMap ang mapa sa home page. Lalabas lang ito kung papayag ka o pipindutin mo ang “Ipakita ang mapa”.'
              : 'The map on the home page comes from OpenStreetMap. It loads only if you allow it or press “Show map”.'}
          </p>
          <StoredItems
            isFil={isFil}
            items={[
              {
                name: '_osm_totp_token',
                purpose: isFil
                  ? 'Ginagamit ng OpenStreetMap para ihatid ang mapa'
                  : 'Used by OpenStreetMap to serve the map',
                lasts: isFil
                  ? 'Pansamantala; OpenStreetMap ang nagtatakda'
                  : 'Temporary; set by OpenStreetMap',
              },
            ]}
          />
          <p>
            <a
              href="https://osmfoundation.org/wiki/Privacy_Policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              {isFil
                ? 'Patakaran sa privacy ng OpenStreetMap'
                : 'OpenStreetMap’s privacy policy'}
            </a>
          </p>
        </>
      ),
    },
    {
      id: 'services',
      title: isFil ? 'Ibang serbisyong ginagamit' : 'Other services we use',
      body: (
        <p>
          {isFil
            ? 'Kinukuha ng browser mo ang panahon sa Open-Meteo at ang palitan ng pera sa ExchangeRate-API, at inihahatid ng Cloudflare ang site. Gaya ng anumang website, nakikita nila ang IP address ng device mo.'
            : 'Your browser gets the weather from Open-Meteo and exchange rates from ExchangeRate-API, and Cloudflare delivers the site. Like any website, they see your device’s IP address.'}
        </p>
      ),
    },
    {
      id: 'questions',
      title: isFil ? 'May tanong?' : 'Questions',
      body: (
        <p>
          {isFil ? 'Magtanong sa ' : 'Ask us on '}
          <a href={ISSUES} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          {isFil
            ? '. Pampubliko ito, kaya huwag maglagay ng personal na impormasyon.'
            : '. It is public, so please leave out personal information.'}
        </p>
      ),
    },
  ];

  return (
    <>
      <SEO
        title={isFil ? 'Patakaran sa Cookies' : 'Cookie Policy'}
        description="What BetterIndang.org stores on your device, why, and how to change your choice."
        keywords="cookie policy, privacy, BetterIndang"
      />
      <InfoPage
        title={isFil ? 'Patakaran sa Cookies' : 'Cookie Policy'}
        lead={
          isFil
            ? 'Ano ang itinatabi ng BetterIndang.org sa device mo, bakit, at paano baguhin ang pagpili mo.'
            : 'What BetterIndang.org stores on your device, why, and how to change your choice.'
        }
        sections={sections}
        updated={
          isFil
            ? 'Huling na-update: Disyembre 13, 2026'
            : 'Last updated: December 13, 2026'
        }
      />
    </>
  );
}
