import { Link } from 'react-router-dom';
import { PhotoCard } from '../explore/ExploreLayout';
import { categories, places } from '../../data/explore';
import { useTranslation } from '../../hooks/useTranslation';

const PHOTOS = [
  { id: 'church', src: '/tourism/st-gregory-parish.webp' },
  { id: 'shrine', src: '/tourism/bonifacio-shrine.webp' },
  { id: 'university', src: '/tourism/CvSU.webp' },
];

/** Two layouts: one from 640px up, one below (see .explore-wide/-narrow). */
export default function ExploreSection() {
  const { t } = useTranslation('common');
  const count = places.length;
  const [main, ...rest] = PHOTOS.map(p => ({
    src: p.src,
    alt: t(`exploreHome.${p.id}.alt`),
    title: t(`exploreHome.${p.id}.title`),
    text: t(`exploreHome.${p.id}.text`),
  }));

  const mobilePhoto = (p: typeof main, height: number) => (
    <Link
      key={p.src}
      to="/tourism"
      style={{
        display: 'block',
        background: '#0B1F4B',
        color: '#fff',
        borderRadius: 20,
        overflow: 'hidden',
      }}
    >
      <img
        src={p.src}
        alt={p.alt}
        loading="lazy"
        style={{ width: '100%', height, objectFit: 'cover', display: 'block' }}
      />
      <span style={{ display: 'block', padding: '12px 16px 14px' }}>
        <span
          style={{
            display: 'block',
            fontSize: 16,
            fontWeight: 600,
            lineHeight: 1.3,
          }}
        >
          {p.title}
        </span>
        <span style={{ display: 'block', fontSize: 13, color: '#C9D5EE' }}>
          {p.text}
        </span>
      </span>
    </Link>
  );

  return (
    <div className="explore-scope">
      <div className="explore-wide">
        <section
          style={{ maxWidth: 1200, margin: '88px auto 0', padding: '0 32px' }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div>
              <h2
                style={{
                  margin: 0,
                  fontSize: 32,
                  lineHeight: 1.12,
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                }}
              >
                {t('exploreHome.title')}
              </h2>
              <p style={{ margin: '6px 0 0', color: '#55627F' }}>
                {t('exploreHome.text')}
              </p>
            </div>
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
              {t('exploreHome.seeAll', { total: count })} &rarr;
            </Link>
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 16,
              alignItems: 'stretch',
              marginTop: 28,
            }}
          >
            <PhotoCard
              to="/tourism"
              {...main}
              height={300}
              flex="2 1 540px"
              lazy
            />
            <div
              style={{
                flex: '1 1 340px',
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              {rest.map(p => (
                <PhotoCard
                  key={p.src}
                  to="/tourism"
                  {...p}
                  height={100}
                  flex="1 1 auto"
                  lazy
                />
              ))}
            </div>
          </div>
          <div
            style={{
              marginTop: 16,
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fit,minmax(min(100%,160px),1fr))',
              gap: 12,
            }}
          >
            {categories.map(c => (
              <Link
                key={c.id}
                to={`/tourism/${c.id}`}
                style={{
                  background: '#fff',
                  border: '1px solid #DCE4F2',
                  borderRadius: 20,
                  padding: '16px 18px',
                }}
              >
                <span
                  style={{
                    display: 'block',
                    fontSize: 30,
                    fontWeight: 700,
                    color: '#003087',
                    lineHeight: 1.15,
                  }}
                >
                  {c.count}
                </span>
                <span
                  style={{ display: 'block', fontSize: 14, fontWeight: 600 }}
                >
                  {t(`exploreHome.categories.${c.id}`)}
                </span>
              </Link>
            ))}
          </div>
          <div
            style={{
              marginTop: 16,
              background: '#FFC20E',
              borderRadius: 24,
              padding: '20px 26px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <span>
              <strong style={{ fontSize: 18 }}>
                {t('exploreHome.festival')}
              </strong>
              <span style={{ display: 'block' }}>
                {t('exploreHome.festivalDate')}
              </span>
            </span>
            <span style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {[
                { to: '/tourism/history', label: t('exploreHome.history') },
                { to: '/explore/profile', label: t('exploreHome.profile') },
              ].map(l => (
                <Link
                  key={l.to}
                  to={l.to}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: 44,
                    padding: '0 18px',
                    borderRadius: 999,
                    background: '#0B1F4B',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  {l.label}
                </Link>
              ))}
            </span>
          </div>
        </section>
      </div>
      <div className="explore-narrow">
        <section style={{ margin: '48px 20px 0' }}>
          <h2
            style={{
              margin: 0,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: '-0.03em',
            }}
          >
            {t('exploreHome.title')}
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: 14, color: '#55627F' }}>
            {t('exploreHome.textShort')}
          </p>
          <div style={{ marginTop: 14 }}>{mobilePhoto(main, 200)}</div>
          <div
            style={{
              marginTop: 10,
              display: 'grid',
              gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
              gap: 10,
            }}
          >
            {rest.map(p => mobilePhoto(p, 104))}
          </div>
          <div
            style={{
              marginTop: 10,
              display: 'grid',
              gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
              gap: 10,
            }}
          >
            {categories.map(c => (
              <Link
                key={c.id}
                to={`/tourism/${c.id}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  minHeight: 56,
                  background: '#fff',
                  border: '1px solid #DCE4F2',
                  borderRadius: 16,
                  padding: '6px 12px',
                }}
              >
                <strong style={{ fontSize: 20, color: '#003087' }}>
                  {c.count}
                </strong>
                <span
                  style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.25 }}
                >
                  {t(`exploreHome.categories.${c.id}`)}
                </span>
              </Link>
            ))}
          </div>
          <Link
            to="/tourism"
            style={{
              marginTop: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 50,
              borderRadius: 999,
              background: '#003087',
              color: '#fff',
              fontWeight: 600,
            }}
          >
            {t('exploreHome.seeAll', { total: count })}
          </Link>
          <div
            style={{
              marginTop: 10,
              background: '#FFC20E',
              borderRadius: 18,
              padding: '14px 16px',
              fontSize: 14,
            }}
          >
            <strong>{t('exploreHome.festival')}</strong>
            <br />
            {t('exploreHome.festivalDate')}
          </div>
        </section>
      </div>
    </div>
  );
}
