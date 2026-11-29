import yaml from 'js-yaml';
import { useLocation } from 'react-router-dom';
import SEO from '../components/SEO';
import ExploreLayout, {
  Block,
  PageTitle,
  PhotoCard,
  SectionHead,
} from '../components/explore/ExploreLayout';
import { culture } from '../data/explore';
import timelineRaw from '../../content/explore/timeline.yaml?raw';

interface Timeline {
  events: { when: string; title: string; text: string }[];
  further_reading: string[];
}

const timeline = yaml.load(timelineRaw) as Timeline;
const { festival, museum } = culture;

export default function IndangHistory() {
  const location = useLocation();
  const pageUrl = `${import.meta.env.VITE_WEBSITE_URL || 'https://betterindang.org'}${location.pathname}`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'History of Indang, Cavite',
    description:
      'The history of Indang, Cavite — from pre-colonial settlements and the Battle of Indang in 1897 to modern day.',
    url: pageUrl,
    about: {
      '@type': 'Place',
      name: 'Indang, Cavite',
      description:
        '"Walang Tinag" — the immovable town that played a pivotal role in the Philippine Revolution.',
    },
  };

  return (
    <>
      <SEO
        title="History of Indang — Walang Tinag"
        description="The history of Indang, Cavite — from pre-colonial Tagalog settlements and the Battle of Indang in 1897 to its founding as Don Severino Agricultural College and modern-day municipality."
        keywords="Indang history, Cavite history, Bonifacio shrine, Battle of Indang, Walang Tinag, Don Severino Agricultural College, CvSU"
        url={pageUrl}
        structuredData={structuredData}
      />
      <ExploreLayout active="History" crumb="History">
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
              <PageTitle title="Walang Tinag, the immovable town">
                How an upland parish became a revolutionary stronghold and then
                a university town.
              </PageTitle>
            </div>
            <PhotoCard
              to={{ hash: '#timeline' }}
              src="/tourism/bonifacio-shrine.webp"
              alt="Bonifacio statue and flags at the Bonifacio Shrine"
              title="Bonifacio Shrine"
              text="Barangay Limbon"
              height={360}
              flex="1 1 520px"
            />
          </div>
        </Block>
        <Block id="timeline" top={72}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 32,
              alignItems: 'flex-start',
            }}
          >
            <div style={{ flex: '999 1 560px', minWidth: 0 }}>
              <SectionHead title="Timeline" />
              <ol style={{ listStyle: 'none', margin: '20px 0 0', padding: 0 }}>
                {timeline.events.map(e => (
                  <li
                    key={e.when}
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px 28px',
                      padding: '24px 0',
                      borderTop: '1px solid #DCE4F2',
                    }}
                  >
                    <div
                      style={{
                        flex: '0 0 170px',
                        fontSize: 28,
                        fontWeight: 700,
                        letterSpacing: '-0.03em',
                        lineHeight: 1.2,
                        color: '#003087',
                      }}
                    >
                      {e.when}
                    </div>
                    <div style={{ flex: '1 1 300px', minWidth: 0 }}>
                      <h3 style={{ margin: 0, fontSize: 20 }}>{e.title}</h3>
                      <p style={{ margin: '6px 0 0', color: '#3D4A68' }}>
                        {e.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <aside
              style={{
                flex: '1 1 280px',
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div
                style={{ background: '#FFC20E', borderRadius: 28, padding: 28 }}
              >
                <div
                  style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.05 }}
                >
                  {festival.date}
                </div>
                <div style={{ marginTop: 8, fontWeight: 600 }}>Indang Day</div>
                <p style={{ margin: '8px 0 0' }}>
                  Marked each year with the Irok Festival.
                </p>
              </div>
              <div
                style={{
                  background: '#fff',
                  border: '1px solid #DCE4F2',
                  borderRadius: 28,
                  padding: 28,
                }}
              >
                <h2 style={{ margin: 0, fontSize: 20 }}>{museum.title}</h2>
                <p style={{ margin: '8px 0 0', color: '#3D4A68' }}>
                  {museum.text}
                </p>
                <p
                  style={{ margin: '12px 0 0', fontSize: 14, color: '#55627F' }}
                >
                  {museum.place}
                  <br />
                  {museum.hours}
                </p>
              </div>
              <div
                style={{
                  background: '#0B1F4B',
                  color: '#fff',
                  borderRadius: 28,
                  padding: 28,
                }}
              >
                <h2 style={{ margin: 0, fontSize: 20 }}>Further reading</h2>
                <ul
                  style={{
                    margin: '12px 0 0',
                    paddingLeft: 18,
                    listStyle: 'disc',
                    color: '#E1EAFB',
                    fontSize: 14,
                  }}
                >
                  {timeline.further_reading.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Block>
      </ExploreLayout>
    </>
  );
}
