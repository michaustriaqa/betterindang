import { useState } from 'react';
import yaml from 'js-yaml';
import SEO from '../../components/SEO';
import ExploreLayout, {
  Block,
  PageTitle,
  SectionHead,
} from '../../components/explore/ExploreLayout';
import {
  rankNumber,
  sortBarangays,
  toBarangayRows,
  type BarangaySort,
} from '../../lib/explore';
import profileRaw from '../../../content/explore/profile.yaml?raw';
import municipalityRaw from '../../../content/government/reports-and-statistics/municipality-profile.yaml?raw';
import barangaysRaw from '../../../content/government/reports-and-statistics/barangay-list.yaml?raw';

interface StatRef {
  stat: string;
  label: string;
  desc: string;
}

interface ProfileContent {
  headline: StatRef[];
  more: StatRef[];
  pillars: Record<string, { label: string; note: string }>;
}

interface Municipality {
  overview: { cmci_url: string };
  stats: { label: string; value: string }[];
  cmci: {
    year: number;
    overall_rank: string;
    overall_score: string;
    total_municipalities: number;
    pillars: { label: string; rank: string }[];
  };
}

const content = yaml.load(profileRaw) as ProfileContent;
const { overview, stats, cmci } = yaml.load(municipalityRaw) as Municipality;
const barangays = toBarangayRows(
  (
    yaml.load(barangaysRaw) as {
      barangays: { name: string; population: string }[];
    }
  ).barangays
);

const total = barangays
  .reduce((sum, b) => sum + b.count, 0)
  .toLocaleString('en-US');
const valueOf = (stat: string) =>
  stats.find(s => s.label === stat)?.value ?? '';
const pillars = [...cmci.pillars].sort(
  (a, b) => rankNumber(a.rank) - rankNumber(b.rank)
);

const HEADLINE_COLORS = [
  { background: '#0B1F4B', color: '#fff' },
  { background: '#FFC20E', color: '#0B1F4B' },
  { background: '#E3F4EB', color: '#0A3324' },
];

const SORTS: { id: BarangaySort; label: string }[] = [
  { id: 'az', label: 'A to Z' },
  { id: 'pop', label: 'Largest first' },
];

export default function Profile() {
  const [sort, setSort] = useState<BarangaySort>('az');

  return (
    <>
      <SEO
        title="Municipal profile of Indang"
        description="Population, land area, competitiveness ranks and all 36 barangays of Indang, Cavite, with the source of each figure."
        keywords="Indang population, Indang barangays, CMCI, Cavite municipality profile"
        url={`${import.meta.env.VITE_WEBSITE_URL || 'https://betterindang.org'}/explore/profile`}
      />
      <ExploreLayout active="Profile" crumb="Municipal profile">
        <Block top={32}>
          <PageTitle title="Indang in numbers">
            Each figure carries its source and year. They come from different
            datasets, so do not compare them directly.
          </PageTitle>
        </Block>
        <Block top={32}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            {content.headline.map((s, i) => (
              <div
                key={s.stat}
                style={{
                  ...HEADLINE_COLORS[i],
                  flex: '1 1 300px',
                  borderRadius: 28,
                  padding: 32,
                }}
              >
                <div
                  style={{
                    fontSize: 52,
                    fontWeight: 700,
                    letterSpacing: '-0.04em',
                    lineHeight: 1.05,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {valueOf(s.stat)}
                </div>
                <div style={{ marginTop: 8, fontWeight: 600 }}>{s.label}</div>
                <div style={{ fontSize: 14 }}>{s.desc}</div>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 16,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            {content.more.map(s => (
              <div
                key={s.stat}
                style={{
                  flex: '1 1 220px',
                  background: '#fff',
                  border: '1px solid #DCE4F2',
                  borderRadius: 24,
                  padding: '22px 24px',
                }}
              >
                <div
                  style={{ fontSize: 28, fontWeight: 600, color: '#003087' }}
                >
                  {valueOf(s.stat)}
                </div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{s.label}</div>
                <div style={{ fontSize: 13, color: '#55627F' }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </Block>
        <Block top={72}>
          <SectionHead
            title={`Competitiveness, ${cmci.year}`}
            text={`DTI Cities and Municipalities Competitiveness Index. Overall rank ${cmci.overall_rank} of ${cmci.total_municipalities} municipalities, score ${cmci.overall_score}.`}
            action={
              <a
                href={overview.cmci_url}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: 44,
                  fontWeight: 600,
                  color: '#1558C0',
                }}
              >
                DTI profile &rarr;
              </a>
            }
          />
          <div
            style={{
              marginTop: 24,
              background: '#fff',
              border: '1px solid #DCE4F2',
              borderRadius: 24,
              padding: '8px 24px',
            }}
          >
            {pillars.map(p => (
              <div
                key={p.label}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '4px 24px',
                  alignItems: 'center',
                  padding: '16px 0',
                  borderBottom: '1px solid #E8EEF8',
                }}
              >
                <div
                  style={{
                    flex: '0 0 90px',
                    fontSize: 26,
                    fontWeight: 700,
                    color: '#003087',
                  }}
                >
                  {p.rank}
                </div>
                <div style={{ flex: '1 1 220px', fontWeight: 600 }}>
                  {content.pillars[p.label]?.label ?? p.label}
                </div>
                <div
                  style={{ flex: '1 1 300px', fontSize: 14, color: '#55627F' }}
                >
                  {content.pillars[p.label]?.note}
                </div>
              </div>
            ))}
          </div>
        </Block>
        <Block id="barangays" top={72}>
          <SectionHead
            title="Barangays"
            text={`Population from the PSA 2020 Census, ${total} in total.`}
          />
          <div
            role="group"
            aria-label="Sort barangays"
            style={{ marginTop: 16, display: 'flex', gap: 8 }}
          >
            {SORTS.map(s => {
              const on = sort === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSort(s.id)}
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
                  {s.label}
                </button>
              );
            })}
          </div>
          <div
            style={{
              marginTop: 16,
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fill,minmax(min(100%,260px),1fr))',
              gap: 12,
            }}
          >
            {sortBarangays(barangays, sort).map(b => (
              <div
                key={b.name}
                style={{
                  background: '#fff',
                  border: '1px solid #DCE4F2',
                  borderRadius: 18,
                  padding: '14px 18px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <span style={{ fontWeight: 600, fontSize: 15 }}>
                    {b.name}
                  </span>
                  <span
                    style={{ fontVariantNumeric: 'tabular-nums', fontSize: 15 }}
                  >
                    {b.population}
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  style={{
                    marginTop: 10,
                    background: '#E8EFFB',
                    borderRadius: 999,
                  }}
                >
                  <div
                    style={{
                      height: 6,
                      borderRadius: 999,
                      background: '#1558C0',
                      width: `${b.width}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Block>
      </ExploreLayout>
    </>
  );
}
