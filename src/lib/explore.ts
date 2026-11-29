export interface Place {
  name: string;
  category: string;
  address?: string;
  contact?: string;
  facebook?: string;
  description?: string;
}

export interface BarangayRow {
  name: string;
  population: string;
  count: number;
  width: number;
}

export type BarangaySort = 'az' | 'pop';

/** Order of the "All" list. The filter chips use the order in the YAML. */
const LIST_ORDER = [
  'heritage',
  'resorts',
  'farms',
  'events',
  'restaurants',
  'adventure',
];

export function countByCategory(
  places: Pick<Place, 'category'>[]
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const { category } of places) {
    counts[category] = (counts[category] ?? 0) + 1;
  }
  return counts;
}

const listPosition = (category: string): number => {
  const i = LIST_ORDER.indexOf(category);
  return i === -1 ? LIST_ORDER.length : i;
};

export function orderPlaces<T extends Pick<Place, 'category'>>(
  places: T[]
): T[] {
  return [...places].sort(
    (a, b) => listPosition(a.category) - listPosition(b.category)
  );
}

export function locationLabel(address = ''): string {
  if (address === 'Indang, Cavite') return 'Indang';
  return address.replace(', Indang, Cavite', '');
}

export function filterPlaces<T extends Pick<Place, 'category' | 'name'>>(
  places: T[],
  category: string,
  query: string
): T[] {
  const term = query.trim().toLowerCase();
  return places.filter(
    p =>
      (category === 'all' || p.category === category) &&
      p.name.toLowerCase().includes(term)
  );
}

export function statusLine(shown: number, total: number): string {
  return `Showing ${shown} of ${total} ${total === 1 ? 'place' : 'places'}`;
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/\D/g, '')}`;
}

export function toBarangayRows(
  barangays: { name: string; population: string }[]
): BarangayRow[] {
  const rows = barangays.map(({ name, population }) => ({
    name,
    population,
    count: Number(population.replace(/\D/g, '')),
  }));
  const max = Math.max(...rows.map(r => r.count));
  return rows.map(r => ({ ...r, width: Math.round((r.count / max) * 100) }));
}

export function sortBarangays(
  rows: BarangayRow[],
  sort: BarangaySort
): BarangayRow[] {
  return sort === 'pop' ? [...rows].sort((a, b) => b.count - a.count) : rows;
}

export function rankNumber(rank: string): number {
  return parseInt(rank, 10);
}
