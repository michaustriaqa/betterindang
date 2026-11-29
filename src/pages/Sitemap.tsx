import {
  ExternalLink,
  Info,
  Home,
  Phone,
  Landmark,
  MapPin,
  Newspaper,
  Rows3,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Reveal from '../components/ui/Reveal';
import SEO from '../components/SEO';
import { useTranslation } from '../hooks/useTranslation';
import { serviceCategories } from '../data/yamlLoader';
import { groupedCategorySlugs } from '../data/serviceGroups';

type Pair = [en: string, fil: string];

interface Category {
  category: string;
  slug: string;
}

interface Link_ {
  label: string;
  href: string;
}

interface Section {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  links: Link_[];
}

const pick = (p: Pair, isFil: boolean) => p[isFil ? 1 : 0];

const TOURISM: { id: string; label: Pair }[] = [
  { id: 'heritage', label: ['Heritage & History', 'Pamana at Kasaysayan'] },
  { id: 'resorts', label: ['Resorts & Pools', 'Mga Resort at Pool'] },
  { id: 'farms', label: ['Farms & Agri-Tour', 'Mga Sakahan at Agri-Tour'] },
  { id: 'events', label: ['Events & Glamping', 'Mga Kaganapan at Glamping'] },
  { id: 'restaurants', label: ['Cafés & Dining', 'Mga Café at Kainan'] },
  { id: 'adventure', label: ['Adventure & Eco', 'Pakikipagsapalaran at Eco'] },
];

/** Every real page on the portal, grouped the way the main menu is. */
export default function Sitemap() {
  const { t, currentLanguage } = useTranslation();
  const isFil = currentLanguage === 'fil';

  const services = groupedCategorySlugs
    .map(slug =>
      (serviceCategories.categories as Category[]).find(c => c.slug === slug)
    )
    .filter((c): c is Category => Boolean(c))
    .map(c => ({
      label: t(`services.categories.${c.slug}.name`, c.category),
      href: `/services/${c.slug}`,
    }));

  const sections: Section[] = [
    {
      icon: Home,
      label: isFil ? 'Tahanan' : 'Home',
      href: '/',
      links: [],
    },
    {
      icon: Rows3,
      label: isFil ? 'Mga Serbisyo' : 'Services',
      href: '/services',
      links: [
        {
          label: isFil ? 'PhilHealth YAKAP' : 'PhilHealth YAKAP',
          href: '/services/health-services/access-free-check-ups-labs-and-medicines-through-philhealth-yakap',
        },
        ...services,
      ],
    },
    {
      icon: Landmark,
      label: isFil ? 'Pamahalaan' : 'Government',
      href: '/government',
      links: [
        {
          label: isFil ? 'Mga lokal na opisyal' : 'Local officials',
          href: '/government/departments/officials',
        },
        {
          label: isFil ? 'Direktoryo ng mga tanggapan' : 'Office directory',
          href: '/government/departments/executive',
        },
        {
          label: isFil
            ? 'Sangguniang Bayan (Pambatas)'
            : 'Municipal Council (Legislative)',
          href: '/government/legislative',
        },
        {
          label: isFil ? 'Badyet at transparency' : 'Budget & transparency',
          href: '/transparency',
        },
        {
          label: isFil ? 'Datos at estadistika' : 'Data & statistics',
          href: '/statistics',
        },
      ],
    },
    {
      icon: MapPin,
      label: isFil ? 'Tuklasin ang Indang' : 'Explore Indang',
      href: '/explore',
      links: [
        { label: isFil ? 'Lahat ng lugar' : 'All places', href: '/tourism' },
        ...TOURISM.map(c => ({
          label: pick(c.label, isFil),
          href: `/tourism/${c.id}`,
        })),
        {
          label: isFil ? 'Kasaysayan ng Indang' : 'History of Indang',
          href: '/tourism/history',
        },
      ],
    },
    {
      icon: Newspaper,
      label: isFil ? 'Balita at kaganapan' : 'News & events',
      href: '/announcements',
      links: [
        {
          label: isFil ? 'Balita at anunsyo' : 'News & announcements',
          href: '/announcements',
        },
        {
          label: isFil ? 'Kalendaryo ng mga kaganapan' : 'Events calendar',
          href: '/calendar',
        },
      ],
    },
    {
      icon: Phone,
      label: isFil ? 'Makipag-ugnayan' : 'Contact',
      href: '/contact',
      links: [],
    },
    {
      icon: Info,
      label: isFil ? 'Tungkol sa portal' : 'About this portal',
      href: '/about',
      links: [
        {
          label: isFil ? 'Accessibility' : 'Accessibility',
          href: '/accessibility',
        },
      ],
    },
  ];

  const external: Link_[] = [
    {
      label: 'LGU Indang on Facebook',
      href: 'https://www.facebook.com/LGUIndangCavite',
    },
    { label: 'Freedom of Information', href: 'https://www.foi.gov.ph' },
    { label: 'Open Data Philippines', href: 'https://data.gov.ph' },
  ];

  return (
    <>
      <SEO
        title={isFil ? 'Mapa ng Site' : 'Sitemap'}
        description="Every page on the BetterIndang community portal, grouped by section."
        keywords="sitemap, Indang, portal, navigation"
      />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
          <Breadcrumbs />
          <div className="mt-6 max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-900">
              {isFil ? 'Mapa ng Site' : 'Sitemap'}
            </h1>
            <p className="mt-3 text-lg text-gray-600">
              {isFil
                ? 'Lahat ng pahina sa portal na ito, nakagrupo ayon sa menu.'
                : 'Every page on this portal, grouped the way the menu is.'}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
          <Reveal
            stagger
            className="grid items-start gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {sections.map(({ icon: Icon, label, href, links }) => (
              <section
                key={href}
                className="rounded-3xl border border-line bg-white p-6"
              >
                <h2 className="flex items-center gap-3 text-lg font-semibold text-gray-900">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-800">
                    <Icon className="h-5 w-5" />
                  </span>
                  <Link
                    to={href}
                    className="hover:text-primary-700 hover:underline underline-offset-4"
                  >
                    {label}
                  </Link>
                </h2>
                {links.length > 0 && (
                  <ul className="mt-4 space-y-1 border-t border-line pt-3">
                    {links.map(l => (
                      <li key={l.href}>
                        <Link
                          to={l.href}
                          className="block rounded-xl px-2 py-1.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-800"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </Reveal>

          <section className="rounded-3xl border border-line bg-white p-6">
            <h2 className="text-lg font-semibold text-gray-900">
              {isFil ? 'Mga panlabas na link' : 'Elsewhere'}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {external.map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-ground px-5 text-sm font-semibold text-gray-900 hover:bg-primary-50"
                  >
                    {l.label}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
