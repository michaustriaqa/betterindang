import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import ExploreNav, { type ExplorePage } from './ExploreNav';

interface ExploreLayoutProps {
  active: ExplorePage;
  /** Breadcrumb label of the current page. */
  crumb: string;
  children: ReactNode;
}

/** Page wrapper shared by the five Explore pages. Their copy is English only. */
export default function ExploreLayout({
  active,
  crumb,
  children,
}: ExploreLayoutProps) {
  return (
    <main lang="en" className="explore-scope flex-grow">
      <Block top={24}>
        <ExploreNav active={active} />
        <div style={{ marginTop: 16 }}>
          <nav
            aria-label="Breadcrumb"
            style={{ fontSize: 14, color: '#55627F' }}
          >
            <Link to="/" style={{ color: '#55627F' }}>
              Home
            </Link>{' '}
            <span aria-hidden="true">/</span>{' '}
            {active !== 'Overview' && (
              <>
                <Link to="/explore" style={{ color: '#55627F' }}>
                  Explore Indang
                </Link>{' '}
                <span aria-hidden="true">/</span>{' '}
              </>
            )}
            <span style={{ color: '#0B1F4B', fontWeight: 500 }}>{crumb}</span>
          </nav>
        </div>
      </Block>
      {children}
      <div style={{ height: 96 }} />
    </main>
  );
}

interface BlockProps {
  id?: string;
  /** Space above the section, in pixels. */
  top: number;
  children: ReactNode;
}

/** 1200px content column with 32px side padding. */
export function Block({ id, top, children }: BlockProps) {
  return (
    <section
      id={id}
      tabIndex={id ? -1 : undefined}
      style={{ maxWidth: 1200, margin: `${top}px auto 0`, padding: '0 32px' }}
    >
      {children}
    </section>
  );
}

export function PageTitle({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <h1
        style={{
          margin: 0,
          fontSize: 'clamp(36px,5vw,60px)',
          lineHeight: 1.04,
          fontWeight: 700,
          letterSpacing: '-0.04em',
        }}
      >
        {title}
      </h1>
      <p
        style={{
          margin: '14px 0 0',
          maxWidth: 560,
          fontSize: 18,
          color: '#55627F',
        }}
      >
        {children}
      </p>
    </>
  );
}

interface SectionHeadProps {
  title: string;
  text?: ReactNode;
  action?: ReactNode;
}

export function SectionHead({ title, text, action }: SectionHeadProps) {
  return (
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
          {title}
        </h2>
        {text && (
          <p style={{ margin: '6px 0 0', maxWidth: 640, color: '#55627F' }}>
            {text}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

interface PhotoCardProps {
  to: string | { hash: string };
  src: string;
  alt: string;
  title: string;
  text: string;
  height: number;
  flex: CSSProperties['flex'];
  lazy?: boolean;
}

export function PhotoCard({
  to,
  src,
  alt,
  title,
  text,
  height,
  flex,
  lazy,
}: PhotoCardProps) {
  return (
    <Link
      to={to}
      style={{
        flex,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        background: '#0B1F4B',
        color: '#fff',
        borderRadius: 28,
        overflow: 'hidden',
      }}
    >
      <img
        src={src}
        alt={alt}
        loading={lazy ? 'lazy' : undefined}
        style={{ width: '100%', height, objectFit: 'cover', display: 'block' }}
      />
      <span style={{ display: 'block', padding: '16px 22px 18px' }}>
        <span
          style={{
            display: 'block',
            fontSize: 19,
            fontWeight: 600,
            lineHeight: 1.3,
          }}
        >
          {title}
        </span>
        <span style={{ display: 'block', fontSize: 14, color: '#C9D5EE' }}>
          {text}
        </span>
      </span>
    </Link>
  );
}
