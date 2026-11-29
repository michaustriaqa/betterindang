import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import yaml from 'js-yaml';
import SEO from '../../components/SEO';
import ExploreLayout, {
  Block,
  PageTitle,
} from '../../components/explore/ExploreLayout';
import { culture } from '../../data/explore';
import { telHref } from '../../lib/explore';
import directoryRaw from '../../../content/explore/directory.yaml?raw';

interface DirectoryContent {
  health: { name: string; note: string; phone: string }[];
  health_phone_office: string;
  schools: { district: string; names: string[] }[];
  utilities: { name: string; text: string }[];
}

const directory = yaml.load(directoryRaw) as DirectoryContent;
const { festival } = culture;

const JUMPS = [
  { to: { hash: '#health' }, label: 'Health facilities' },
  { to: { hash: '#schools' }, label: 'Schools' },
  { to: { hash: '#utilities' }, label: 'Utilities' },
  { to: '/explore/profile', label: 'Barangays' },
];

const H2: CSSProperties = {
  margin: 0,
  fontSize: 28,
  fontWeight: 700,
  letterSpacing: '-0.03em',
};
const CARD: CSSProperties = {
  flex: '1 1 320px',
  background: '#fff',
  border: '1px solid #DCE4F2',
  borderRadius: 24,
  padding: '22px 24px',
};

export default function Directory() {
  return (
    <>
      <SEO
        title="Directory"
        description="Health facilities, schools and utilities in Indang, Cavite, and the town festival."
        keywords="Indang directory, Indang health center, Indang schools, Indang Water District"
        url={`${import.meta.env.VITE_WEBSITE_URL || 'https://betterindang.org'}/explore/directory`}
      />
      <ExploreLayout active="Directory" crumb="Directory">
        <Block top={32}>
          <PageTitle title="Directory">
            Clinics, schools and utilities in town. Entries marked Confirm come
            from third-party sources and need a check by the office that owns
            the information.
          </PageTitle>
        </Block>
        <Block top={32}>
          <div
            style={{
              background: '#FFC20E',
              borderRadius: 28,
              padding: '24px 28px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px 32px',
              alignItems: 'center',
            }}
          >
            <div style={{ flex: 'none' }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Every year</div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.1,
                }}
              >
                {festival.date}
              </div>
            </div>
            <div style={{ flex: '1 1 360px', minWidth: 0 }}>
              <div style={{ fontSize: 20, fontWeight: 700 }}>
                {festival.name}
              </div>
              <div style={{ fontSize: 15 }}>{festival.details}</div>
            </div>
            <a
              href={festival.facebook}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                minHeight: 44,
                boxSizing: 'border-box',
                padding: '8px 14px',
                borderRadius: 999,
                background: '#0B1F4B',
                color: '#fff',
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              Confirm dates on the LGU Facebook page
            </a>
          </div>
        </Block>
        {/* The layout adds the 96px space before the footer. */}
        <div
          style={{
            maxWidth: 1200,
            margin: '40px auto 0',
            padding: '0 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: 56,
          }}
        >
          <nav
            aria-label="Jump to"
            style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
          >
            {JUMPS.map(j => (
              <Link
                key={j.label}
                to={j.to}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: 44,
                  padding: '0 20px',
                  borderRadius: 999,
                  background: '#fff',
                  border: '1px solid #DCE4F2',
                  fontWeight: 600,
                  fontSize: 15,
                }}
              >
                {j.label}
              </Link>
            ))}
          </nav>

          <section id="health" tabIndex={-1}>
            <h2 style={H2}>Health facilities</h2>
            <div
              style={{
                marginTop: 20,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 14,
              }}
            >
              {directory.health.map(h => (
                <div key={h.name} style={{ ...CARD, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 10,
                      alignItems: 'flex-start',
                    }}
                  >
                    <div
                      style={{ fontSize: 18, fontWeight: 600, lineHeight: 1.3 }}
                    >
                      {h.name}
                    </div>
                    <span
                      style={{
                        flex: 'none',
                        padding: '4px 10px',
                        borderRadius: 999,
                        background: '#E6EEFB',
                        color: '#003087',
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      Confirm
                    </span>
                  </div>
                  <div style={{ marginTop: 6, fontSize: 14, color: '#55627F' }}>
                    {h.note}
                  </div>
                  <div style={{ marginTop: 10, fontSize: 14 }}>
                    <span style={{ color: '#55627F' }}>
                      {directory.health_phone_office}:
                    </span>{' '}
                    <a href={telHref(h.phone)}>{h.phone}</a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="schools" tabIndex={-1}>
            <h2 style={H2}>Schools</h2>
            <p style={{ margin: '8px 0 0', color: '#55627F' }}>
              A partial list is shown.
            </p>
            <div
              style={{
                marginTop: 20,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 14,
              }}
            >
              {directory.schools.map(d => (
                <div
                  key={d.district}
                  style={{
                    flex: '1 1 420px',
                    background: '#fff',
                    border: '1px solid #DCE4F2',
                    borderRadius: 24,
                    padding: 24,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                    }}
                  >
                    <span style={{ fontSize: 20, fontWeight: 600 }}>
                      {d.district}
                    </span>
                  </div>
                  <ul
                    style={{
                      margin: '12px 0 0',
                      padding: 0,
                      listStyle: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    {d.names.map(name => (
                      <li
                        key={name}
                        style={{
                          padding: '10px 0',
                          borderTop: '1px solid #E8EEF8',
                          fontSize: 15,
                        }}
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="utilities" tabIndex={-1}>
            <h2 style={H2}>Utilities</h2>
            <div
              style={{
                marginTop: 20,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 14,
              }}
            >
              {directory.utilities.map(u => (
                <div key={u.name} style={CARD}>
                  <div style={{ fontSize: 18, fontWeight: 600 }}>{u.name}</div>
                  <div style={{ marginTop: 6, fontSize: 14, color: '#55627F' }}>
                    {u.text}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </ExploreLayout>
    </>
  );
}
