import yaml from 'js-yaml';
import establishments from '../../content/tourism/establishments.json';
import categoriesRaw from '../../content/explore/categories.yaml?raw';
import cultureRaw from '../../content/explore/culture.yaml?raw';
import { countByCategory, orderPlaces, type Place } from '../lib/explore';

export interface ExploreCategory {
  id: string;
  label: string;
  desc: string;
  count: number;
}

interface TitledText {
  title: string;
  text: string;
}

interface Culture {
  produce: { name: string; text: string }[];
  weaving: TitledText;
  nature: TitledText;
  museum: TitledText & { place: string; hours: string };
  festival: {
    date: string;
    name: string;
    text: string;
    details: string;
    facebook: string;
  };
}

export const places: Place[] = orderPlaces<Place>(
  establishments.establishments
);

const counts = countByCategory(places);

export const categories: ExploreCategory[] = (
  yaml.load(categoriesRaw) as { categories: Omit<ExploreCategory, 'count'>[] }
).categories.map(c => ({ ...c, count: counts[c.id] ?? 0 }));

export const culture = yaml.load(cultureRaw) as Culture;
