import { culture } from '../../data/explore';

const { festival } = culture;

export default function FestivalBanner() {
  return (
    <div
      style={{
        background: '#FFC20E',
        borderRadius: 28,
        padding: '28px 32px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px 36px',
        alignItems: 'center',
      }}
    >
      <div style={{ flex: 'none' }}>
        <div style={{ fontSize: 13, fontWeight: 600 }}>Every year</div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 700,
            letterSpacing: '-0.035em',
            lineHeight: 1.05,
          }}
        >
          {festival.date}
        </div>
      </div>
      <div style={{ flex: '1 1 380px', minWidth: 0 }}>
        <div
          style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}
        >
          {festival.name}
        </div>
        <div>{festival.text}</div>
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
          padding: '9px 14px',
          borderRadius: 999,
          background: '#0B1F4B',
          color: '#fff',
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        Check this year&#39;s schedule on the LGU Facebook page
      </a>
    </div>
  );
}
