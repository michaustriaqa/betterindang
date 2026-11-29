import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import ExploreLayout, {
  Block,
  PageTitle,
  PhotoCard,
  SectionHead,
} from '../../components/explore/ExploreLayout';
import FestivalBanner from '../../components/explore/FestivalBanner';
import { categories, places } from '../../data/explore';

const CARDS = [
  {
    to: '/tourism',
    title: 'Plan a visit',
    text: `${places.length} listed places with contact numbers where the Tourism Office gives one.`,
    cta: 'Browse tourism',
    flex: '1.4 1 400px',
    background: '#E3F4EB',
    color: '#0A3324',
  },
  {
    to: '/tourism/history',
    title: 'History',
    text: 'From early Tagalog settlements to the Revolution and the founding of the university.',
    cta: 'Read the timeline',
    flex: '1 1 260px',
    background: '#0B1F4B',
    color: '#fff',
  },
  {
    to: '/explore/profile',
    title: 'Municipal profile',
    text: 'Population, land, competitiveness ranks and all 36 barangays.',
    cta: 'See the numbers',
    flex: '1 1 260px',
    background: '#fff',
    color: '#0B1F4B',
  },
  {
    to: '/explore/directory',
    title: 'Directory',
    text: 'Health facilities, schools, utilities and the town festival.',
    cta: 'Open the directory',
    flex: '1 1 260px',
    background: '#E8EFFB',
    color: '#0B1F4B',
  },
];

export default function ExploreHub() {
  return (
    <>
      <SEO
        title="Explore Indang"
        description="Places to visit in Indang, Cavite, the history of the town, municipal data and a local directory."
        keywords="Indang tourism, explore Indang, Cavite, heritage, resorts"
        url={`${import.meta.env.VITE_WEBSITE_URL || 'https://betterindang.org'}/explore`}
      />
      <ExploreLayout active="Overview" crumb="Explore Indang">
        <Block top={32}>
          <PageTitle title="Explore Indang">
            A cool upland town in Cavite: spring-fed resorts, working farms, a
            church dating to 1611 and the site of Andres Bonifacio&#39;s arrest.
          </PageTitle>
        </Block>
        <Block top={32}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 16,
              alignItems: 'stretch',
            }}
          >
            <PhotoCard
              to="/tourism"
              src="/tourism/st-gregory-parish.webp"
              alt="Grey stone facade and bell tower of St. Gregory the Great Parish Church"
              title="St. Gregory the Great Parish Church"
              text="Poblacion · dates to 1611"
              height={420}
              flex="2 1 560px"
            />
            <div
              style={{
                flex: '1 1 320px',
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <PhotoCard
                to="/tourism"
                src="/tourism/bonifacio-shrine.webp"
                alt="Bonifacio statue and flags at the Bonifacio Shrine"
                title="Bonifacio Shrine"
                text="Barangay Limbon · arrest site, 1897"
                height={133}
                flex="1 1 auto"
              />
              <PhotoCard
                to="/tourism"
                src="/tourism/CvSU.webp"
                alt="Aerial view of the Cavite State University main campus"
                title="Cavite State University"
                text="Main campus · roots in 1906"
                height={133}
                flex="1 1 auto"
              />
            </div>
          </div>
        </Block>
        <Block top={16}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            {CARDS.map(c => (
              <Link
                key={c.to}
                to={c.to}
                style={{
                  flex: c.flex,
                  minWidth: 0,
                  minHeight: 200,
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 20,
                  background: c.background,
                  color: c.color,
                  border: '1px solid #DCE4F2',
                  borderRadius: 28,
                  padding: 28,
                }}
              >
                <span>
                  <span
                    style={{
                      display: 'block',
                      fontSize: 26,
                      fontWeight: 700,
                      letterSpacing: '-0.025em',
                      lineHeight: 1.2,
                    }}
                  >
                    {c.title}
                  </span>
                  <span style={{ display: 'block', marginTop: 8 }}>
                    {c.text}
                  </span>
                </span>
                <span style={{ fontWeight: 600 }}>{c.cta} &rarr;</span>
              </Link>
            ))}
          </div>
        </Block>
        <Block top={72}>
          <SectionHead
            title="What to do here"
            text="Listing counts from the Indang Tourism Office 2026 official list."
            action={
              <Link
                to="/tourism"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: 44,
                  fontWeight: 600,
                  color: '#1558C0',
                }}
              >
                All {places.length} places &rarr;
              </Link>
            }
          />
          <div
            style={{
              marginTop: 24,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            {categories.map(c => (
              <Link
                key={c.id}
                to="/tourism"
                style={{
                  flex: '1 1 300px',
                  minWidth: 0,
                  display: 'flex',
                  gap: 18,
                  alignItems: 'center',
                  background: '#fff',
                  border: '1px solid #DCE4F2',
                  borderRadius: 24,
                  padding: '18px 22px',
                }}
              >
                <span
                  style={{
                    flex: 'none',
                    minWidth: 56,
                    fontSize: 36,
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    color: '#003087',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {c.count}
                </span>
                <span>
                  <span style={{ display: 'block', fontWeight: 600 }}>
                    {c.label}
                  </span>
                  <span
                    style={{ display: 'block', fontSize: 14, color: '#55627F' }}
                  >
                    {c.desc}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Block>
        <Block top={72}>
          <FestivalBanner />
        </Block>
      </ExploreLayout>
    </>
  );
}
