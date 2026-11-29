import { ArrowLeft, Home } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import Reveal from '../components/ui/Reveal';
import { useTranslation } from '../hooks/useTranslation';

type Pair = [en: string, fil: string];

const LINKS: { to: string; label: Pair; desc: Pair }[] = [
  {
    to: '/services',
    label: ['Services', 'Mga Serbisyo'],
    desc: ['Find a government service', 'Maghanap ng serbisyo ng pamahalaan'],
  },
  {
    to: '/government',
    label: ['Government', 'Pamahalaan'],
    desc: ['Officials, offices and budget', 'Mga opisyal, tanggapan at badyet'],
  },
  {
    to: '/explore',
    label: ['Explore Indang', 'Tuklasin ang Indang'],
    desc: [
      'Places to visit and local history',
      'Mga lugar at lokal na kasaysayan',
    ],
  },
  {
    to: '/announcements',
    label: ['News & announcements', 'Balita at anunsyo'],
    desc: [
      'Advisories from local offices',
      'Mga abiso mula sa mga lokal na tanggapan',
    ],
  },
  {
    to: '/contact',
    label: ['Contact', 'Makipag-ugnayan'],
    desc: ['Municipal Hall and hotlines', 'Munisipyo at mga hotline'],
  },
  {
    to: '/sitemap',
    label: ['Sitemap', 'Mapa ng Site'],
    desc: ['Every page in one list', 'Lahat ng pahina sa iisang listahan'],
  },
];

const NotFound = () => {
  const { currentLanguage } = useTranslation();
  const isFil = currentLanguage === 'fil';
  const i = isFil ? 1 : 0;
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim())
      navigate(`/services?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      <SEO
        title={isFil ? 'Hindi Nahanap ang Pahina' : 'Page Not Found'}
        description="The page you are looking for does not exist."
      />
      <main className="flex-grow">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-16 pb-10 text-center">
          <p
            aria-hidden
            className="text-[7rem] sm:text-[9rem] font-bold leading-none tracking-tight text-sun select-none"
          >
            404
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
            {isFil
              ? 'Hindi namin mahanap ang pahinang iyan'
              : 'We can’t find that page'}
          </h1>
          <p className="mt-3 text-lg text-gray-600">
            {isFil
              ? 'Maaaring luma na ang link, o hindi pa naisusulat ang pahina.'
              : 'The link may be old, or the page has not been written yet.'}
          </p>

          <form
            onSubmit={onSearch}
            className="mx-auto mt-8 flex max-w-md items-center gap-2 rounded-full border border-line bg-white pl-5 pr-1.5 py-1.5 focus-within:ring-2 focus-within:ring-primary-700"
          >
            <label htmlFor="nf-q" className="sr-only">
              {isFil ? 'Maghanap ng serbisyo' : 'Search services'}
            </label>
            <input
              id="nf-q"
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={
                isFil ? 'Maghanap ng serbisyo...' : 'Search for a service...'
              }
              className="flex-1 min-w-0 h-11 bg-transparent text-base outline-none placeholder-gray-500"
            />
            <button
              type="submit"
              className="h-11 px-6 rounded-full bg-primary-800 text-white text-sm font-semibold hover:bg-primary-700 transition-colors"
            >
              {isFil ? 'Maghanap' : 'Search'}
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              to="/"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary-800 px-7 text-sm font-semibold text-white hover:bg-primary-700"
            >
              <Home className="h-4 w-4" aria-hidden />
              {isFil ? 'Bumalik sa Home' : 'Back to Home'}
            </Link>
            <button
              type="button"
              onClick={() => window.history.back()}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-white px-7 text-sm font-semibold text-gray-900 hover:bg-primary-50"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              {isFil ? 'Bumalik' : 'Go back'}
            </button>
          </div>
        </div>

        <Reveal className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
          <h2 className="text-center text-sm font-semibold text-gray-600 mb-4">
            {isFil ? 'Baka ito ang hinahanap mo' : 'You might be looking for'}
          </h2>
          <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {LINKS.map(l => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="block h-full rounded-3xl border border-line bg-white p-5 transition-colors hover:border-primary-300"
                >
                  <span className="block text-lg font-semibold text-gray-900">
                    {l.label[i]}
                  </span>
                  <span className="mt-1 block text-sm text-gray-600">
                    {l.desc[i]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </main>
    </>
  );
};

export default NotFound;
