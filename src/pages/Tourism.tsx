import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import ExploreLayout, {
  Block,
  PageTitle,
  PhotoCard,
  SectionHead,
} from '../components/explore/ExploreLayout';
import FestivalBanner from '../components/explore/FestivalBanner';
import {
  categories,
  culture,
  places,
  type ExploreCategory,
} from '../data/explore';
import {
  filterPlaces,
  locationLabel,
  statusLine,
  telHref,
} from '../lib/explore';

const PAGE_SIZE = 12;

const SCHEMA_TYPE: Record<string, string> = {
  heritage: 'TouristAttraction',
  resorts: 'Resort',
  farms: 'TouristAttraction',
  events: 'EventVenue',
  restaurants: 'FoodEstablishment',
  adventure: 'TouristAttraction',
};

const LABELS = Object.fromEntries(categories.map(c => [c.id, c.label]));

const CHIPS = [
  { id: 'all', label: 'All', count: places.length },
  ...categories,
];

const CVSU_PHONE = '(046) 415-0010';

const LANDMARKS = [
  {
    src: '/tourism/st-gregory-parish.webp',
    alt: 'St. Gregory the Great Parish Church facade',
    name: 'St. Gregory the Great Parish Church',
    where: 'Poblacion',
    text: 'Dates to 1611 and was completed in stone by 1655, making it one of the oldest churches in Cavite.',
  },
  {
    src: '/tourism/bonifacio-shrine.webp',
    alt: 'Bonifacio statue and flags at the shrine',
    name: 'Bonifacio Shrine',
    where: 'Barangay Limbon',
    text: 'Marks where Andres Bonifacio was arrested in April 1897. A National Historical Commission marker stands here.',
  },
  {
    src: '/tourism/CvSU.webp',
    alt: 'Aerial view of the university campus',
    name: 'Cavite State University',
    where: 'Main campus',
    phone: CVSU_PHONE,
    text: 'A 70-hectare campus with campus tours and the Agri-Eco Tourism Park.',
  },
];

function TourismSEO({ category }: { category?: ExploreCategory }) {
  const siteBase = (import.meta.env.VITE_WEBSITE_URL ?? '').replace(/\/$/, '');
  const url = `${siteBase}/tourism${category ? `/${category.id}` : ''}`;
  const crumbs = [
    { name: 'Home', item: siteBase || '/' },
    { name: 'Tourism', item: `${siteBase}/tourism` },
    ...(category ? [{ name: category.label, item: url }] : []),
  ];
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      ...c,
    })),
  };

  if (!category) {
    const description =
      'Discover the Town of Many Springs — heritage, spring resorts, farms, and cultural landmarks in Indang, Cavite.';
    return (
      <SEO
        title="Tourism"
        description={description}
        keywords="Indang tourism, Cavite tourism, spring resorts, Bonifacio Shrine, Irok Festival, CvSU, agri-tourism"
        url={url}
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Tourism — Indang, Cavite',
            url,
            description,
            about: {
              '@type': 'TouristDestination',
              name: 'Indang',
              description: 'The Town of Many Springs, Cavite, Philippines',
              containedInPlace: {
                '@type': 'AdministrativeArea',
                name: 'Cavite, Philippines',
              },
            },
          },
          breadcrumbs,
        ]}
      />
    );
  }

  return (
    <SEO
      title={`${category.label} — Tourism`}
      description={`${category.label} listings in Indang, Cavite. Official 2026 tourism establishments.`}
      keywords={`Indang ${category.label.toLowerCase()}, Cavite tourism, ${category.id}`}
      url={url}
      structuredData={[
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: `${category.label} in Indang, Cavite`,
          url,
          itemListElement: places
            .filter(p => p.category === category.id)
            .map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': SCHEMA_TYPE[category.id] ?? 'LocalBusiness',
                name: p.name,
                ...(p.description ? { description: p.description } : {}),
                ...(p.contact ? { telephone: p.contact } : {}),
                ...(p.facebook ? { sameAs: p.facebook } : {}),
                address: {
                  '@type': 'PostalAddress',
                  ...(p.address ? { streetAddress: p.address } : {}),
                  addressLocality: 'Indang',
                  addressRegion: 'Cavite',
                  addressCountry: 'PH',
                },
              },
            })),
        },
        breadcrumbs,
      ]}
    />
  );
}

export default function Tourism() {
  const { category: categoryId } = useParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const category = categories.find(c => c.id === categoryId);
  if (categoryId && !category) return <Navigate to="/tourism" replace />;

  const active = category?.id ?? 'all';
  const found = filterPlaces(places, active, query);
  const shown = expanded ? found : found.slice(0, PAGE_SIZE);

  const pickCategory = (id: string) => {
    setExpanded(false);
    // ScrollToTop reads preserveScroll so that choosing a chip does not jump.
    navigate(id === 'all' ? '/tourism' : `/tourism/${id}`, {
      replace: true,
      state: { preserveScroll: true },
    });
  };

  return (
    <>
      <TourismSEO category={category} />
      <ExploreLayout active="Tourism" crumb="Tourism">
        <Block top={32}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 32,
              alignItems: 'stretch',
            }}
          >
            <div
              style={{
                flex: '1 1 440px',
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <PageTitle title="Visit the town of many springs">
                Spring and private-pool resorts, farms you can tour, event
                venues and heritage sites in upland Cavite.
              </PageTitle>
              <div
                style={{
                  marginTop: 28,
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 12,
                }}
              >
                <Link
                  to={{ hash: '#places' }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: 52,
                    padding: '0 28px',
                    borderRadius: 999,
                    background: '#003087',
                    color: '#fff',
                    fontWeight: 600,
                  }}
                >
                  Find a place
                </Link>
                <Link
                  to={{ hash: '#culture' }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: 52,
                    padding: '0 24px',
                    borderRadius: 999,
                    background: '#fff',
                    border: '1px solid #DCE4F2',
                    fontWeight: 600,
                  }}
                >
                  Food, craft and nature
                </Link>
              </div>
            </div>
            <PhotoCard
              to={{ hash: '#heritage' }}
              src="/tourism/st-gregory-parish.webp"
              alt="Grey stone facade and bell tower of St. Gregory the Great Parish Church"
              title="St. Gregory the Great Parish Church"
              text="Poblacion"
              height={400}
              flex="1 1 520px"
            />
          </div>
        </Block>
        <Block id="heritage" top={72}>
          <SectionHead
            title="Start with the landmarks"
            text="Confirm visiting hours before you go."
          />
          <div
            style={{
              marginTop: 24,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 16,
              alignItems: 'stretch',
            }}
          >
            {LANDMARKS.map(l => (
              <article
                key={l.name}
                style={{
                  flex: '1 1 320px',
                  minWidth: 0,
                  background: '#fff',
                  border: '1px solid #DCE4F2',
                  borderRadius: 24,
                  overflow: 'hidden',
                }}
              >
                <img
                  src={l.src}
                  alt={l.alt}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: 220,
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <div style={{ padding: '22px 24px 26px' }}>
                  <h3 style={{ margin: 0, fontSize: 20, lineHeight: 1.3 }}>
                    {l.name}
                  </h3>
                  <div
                    style={{
                      fontSize: 14,
                      color: '#1558C0',
                      fontWeight: 600,
                      marginTop: 4,
                    }}
                  >
                    {l.where}
                    {l.phone && (
                      <>
                        {' '}
                        · <a href={telHref(l.phone)}>{l.phone}</a>
                      </>
                    )}
                  </div>
                  <p
                    style={{
                      margin: '10px 0 0',
                      color: '#3D4A68',
                      fontSize: 15,
                    }}
                  >
                    {l.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Block>
        <Block id="places" top={72}>
          <div
            style={{
              background: '#fff',
              border: '1px solid #DCE4F2',
              borderRadius: 32,
              padding: 28,
            }}
          >
            <SectionHead
              title={`All ${places.length} places`}
              text="Indang Tourism Office, 2026 official list. Call ahead for rates and availability."
            />
            <div
              className="explore-search"
              style={{
                marginTop: 20,
                display: 'flex',
                alignItems: 'center',
                background: '#F0F4FB',
                borderRadius: 999,
                padding: '0 20px',
                maxWidth: 520,
              }}
            >
              <label
                htmlFor="tq"
                style={{
                  position: 'absolute',
                  width: 1,
                  height: 1,
                  overflow: 'hidden',
                  clip: 'rect(0 0 0 0)',
                }}
              >
                Search places by name
              </label>
              <input
                id="tq"
                type="search"
                value={query}
                placeholder="Search by name, e.g. farm or villa"
                onChange={e => {
                  setQuery(e.target.value);
                  setExpanded(false);
                }}
                style={{
                  flex: '1',
                  minWidth: 0,
                  height: 52,
                  border: 0,
                  background: 'transparent',
                  font: 'inherit',
                  color: '#0B1F4B',
                }}
              />
            </div>
            <div
              role="group"
              aria-label="Filter by category"
              style={{
                marginTop: 14,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
              }}
            >
              {CHIPS.map(c => {
                const on = active === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => pickCategory(c.id)}
                    style={{
                      minHeight: 44,
                      padding: '0 18px',
                      borderRadius: 999,
                      font: 'inherit',
                      fontSize: 14,
                      fontWeight: 600,
                      cursor: 'pointer',
                      background: on ? '#003087' : '#fff',
                      border: `1px solid ${on ? '#003087' : '#DCE4F2'}`,
                      color: on ? '#fff' : '#0B1F4B',
                    }}
                  >
                    {`${c.label} · ${c.count}`}
                  </button>
                );
              })}
            </div>
            <div
              role="status"
              style={{ marginTop: 18, fontSize: 14, color: '#55627F' }}
            >
              {statusLine(shown.length, found.length)}
            </div>
            <div
              style={{
                marginTop: 12,
                display: 'grid',
                gridTemplateColumns:
                  'repeat(auto-fill,minmax(min(100%,320px),1fr))',
                gap: 12,
              }}
            >
              {shown.map(p => (
                <div
                  key={`${p.category}-${p.name}`}
                  style={{
                    border: '1px solid #DCE4F2',
                    borderRadius: 20,
                    padding: '16px 18px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: '#0B6B45',
                      }}
                    >
                      {LABELS[p.category]}
                    </div>
                    <div
                      style={{
                        marginTop: 2,
                        fontWeight: 600,
                        lineHeight: 1.35,
                      }}
                    >
                      {p.name}
                    </div>
                    <div style={{ fontSize: 13, color: '#55627F' }}>
                      {locationLabel(p.address)}
                    </div>
                  </div>
                  {p.contact ? (
                    <a
                      href={telHref(p.contact)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: 44,
                        borderRadius: 999,
                        background: '#E8EFFB',
                        color: '#003087',
                        fontWeight: 600,
                        fontSize: 15,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      Call {p.contact}
                    </a>
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: 44,
                        borderRadius: 999,
                        border: '1px dashed #B9C6E4',
                        color: '#55627F',
                        fontSize: 14,
                      }}
                    >
                      No number listed
                    </div>
                  )}
                </div>
              ))}
            </div>
            {found.length === 0 && (
              <div
                style={{
                  marginTop: 12,
                  padding: 32,
                  textAlign: 'center',
                  background: '#F4F7FC',
                  borderRadius: 20,
                }}
              >
                No places match. Try a shorter name or choose All.
              </div>
            )}
            {found.length > shown.length && (
              <div style={{ marginTop: 20, textAlign: 'center' }}>
                <button
                  type="button"
                  onClick={() => setExpanded(true)}
                  style={{
                    minHeight: 50,
                    padding: '0 28px',
                    border: 0,
                    borderRadius: 999,
                    background: '#003087',
                    color: '#fff',
                    font: 'inherit',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Show all {found.length}
                </button>
              </div>
            )}
          </div>
        </Block>
        <Block id="culture" top={72}>
          <SectionHead title="Take something home" />
          <div
            style={{
              marginTop: 24,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            {culture.produce.map(p => (
              <div
                key={p.name}
                style={{
                  flex: '1 1 220px',
                  minWidth: 0,
                  background: '#E3F4EB',
                  borderRadius: 24,
                  padding: 24,
                  color: '#0A3324',
                }}
              >
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {p.name}
                </div>
                <div style={{ marginTop: 8, fontSize: 15, color: '#25533F' }}>
                  {p.text}
                </div>
              </div>
            ))}
          </div>
        </Block>
        <Block top={16}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 16,
              alignItems: 'stretch',
            }}
          >
            <div
              style={{
                flex: '1 1 380px',
                minWidth: 0,
                background: '#0B1F4B',
                color: '#fff',
                borderRadius: 28,
                padding: 32,
              }}
            >
              <h2
                style={{ margin: 0, fontSize: 28, letterSpacing: '-0.025em' }}
              >
                {culture.weaving.title}
              </h2>
              <p style={{ margin: '12px 0 0', color: '#E1EAFB' }}>
                {culture.weaving.text}
              </p>
            </div>
            <div
              style={{
                flex: '1 1 380px',
                minWidth: 0,
                background: '#fff',
                border: '1px solid #DCE4F2',
                borderRadius: 28,
                padding: 32,
              }}
            >
              <h2
                style={{ margin: 0, fontSize: 28, letterSpacing: '-0.025em' }}
              >
                {culture.nature.title}
              </h2>
              <p style={{ margin: '12px 0 0', color: '#3D4A68' }}>
                {culture.nature.text}
              </p>
            </div>
          </div>
        </Block>
        <Block top={16}>
          <FestivalBanner />
        </Block>
      </ExploreLayout>
    </>
  );
}
