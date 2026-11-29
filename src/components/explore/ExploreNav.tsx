import { Link } from 'react-router-dom';

export type ExplorePage =
  | 'Overview'
  | 'Tourism'
  | 'History'
  | 'Profile'
  | 'Directory';

const LINKS: { id: ExplorePage; label: string; to: string }[] = [
  { id: 'Overview', label: 'Overview', to: '/explore' },
  { id: 'Tourism', label: 'Tourism', to: '/tourism' },
  { id: 'History', label: 'History', to: '/tourism/history' },
  { id: 'Profile', label: 'Municipal profile', to: '/explore/profile' },
  { id: 'Directory', label: 'Directory', to: '/explore/directory' },
];

export default function ExploreNav({ active }: { active: ExplorePage }) {
  return (
    <nav
      aria-label="Explore Indang sections"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 4,
        background: '#fff',
        border: '1px solid #DCE4F2',
        borderRadius: 28,
        padding: 6,
      }}
    >
      {LINKS.map(({ id, label, to }) => {
        const on = id === active;
        return (
          <Link
            key={id}
            to={to}
            aria-current={on ? 'page' : undefined}
            style={{
              display: 'flex',
              alignItems: 'center',
              minHeight: 44,
              padding: '0 20px',
              borderRadius: 999,
              fontSize: 15,
              background: on ? '#003087' : undefined,
              color: on ? '#fff' : '#0B1F4B',
              fontWeight: on ? 600 : 500,
            }}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
