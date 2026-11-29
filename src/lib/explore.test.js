import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import yaml from 'js-yaml';
import {
  countByCategory,
  filterPlaces,
  locationLabel,
  orderPlaces,
  rankNumber,
  sortBarangays,
  statusLine,
  telHref,
  toBarangayRows,
} from './explore.ts';

const root = new URL('../../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const places = JSON.parse(
  read('content/tourism/establishments.json')
).establishments;
const barangays = yaml.load(
  read('content/government/reports-and-statistics/barangay-list.yaml')
).barangays;

test('counts places per category', () => {
  assert.deepEqual(countByCategory(places), {
    resorts: 32,
    events: 14,
    farms: 13,
    heritage: 8,
    restaurants: 2,
    adventure: 1,
  });
});

test('orders by category, keeping file order inside each one', () => {
  const names = orderPlaces([
    { name: 'a', category: 'resorts' },
    { name: 'b', category: 'heritage' },
    { name: 'c', category: 'adventure' },
    { name: 'd', category: 'resorts' },
    { name: 'e', category: 'farms' },
  ]).map(p => p.name);
  assert.deepEqual(names, ['b', 'a', 'd', 'e', 'c']);
});

test('shortens addresses', () => {
  assert.equal(
    locationLabel('Barangay Limbon, Indang, Cavite'),
    'Barangay Limbon'
  );
  assert.equal(locationLabel('Indang, Cavite'), 'Indang');
  assert.equal(locationLabel(undefined), '');
});

test('filters on name and category together, ignoring case and spaces', () => {
  const list = [
    { name: 'Green Farm', category: 'farms' },
    { name: 'Farm Villa', category: 'resorts' },
  ];
  assert.equal(filterPlaces(list, 'all', ' FARM ').length, 2);
  assert.deepEqual(filterPlaces(list, 'farms', 'farm'), [list[0]]);
  assert.equal(filterPlaces(list, 'all', 'zzz').length, 0);
});

test('writes the status line', () => {
  assert.equal(statusLine(12, 70), 'Showing 12 of 70 places');
  assert.equal(statusLine(1, 1), 'Showing 1 of 1 place');
  assert.equal(statusLine(0, 0), 'Showing 0 of 0 places');
});

test('keeps only digits in phone links', () => {
  assert.equal(telHref('(046) 415-0010'), 'tel:0464150010');
});

test('barangay rows carry a population and a bar width', () => {
  const rows = toBarangayRows(barangays);
  assert.equal(rows.length, 36);
  assert.equal(
    rows.reduce((n, r) => n + r.count, 0),
    68699
  );
  assert.equal(rows.find(r => r.name === 'Alulod').width, 100);
  assert.equal(rows.find(r => r.name === 'Agus-us').width, 29);
});

test('sorts largest first without changing the file order', () => {
  const rows = toBarangayRows(barangays);
  assert.equal(sortBarangays(rows, 'az')[0].name, 'Agus-us');
  const sorted = sortBarangays(rows, 'pop');
  assert.equal(sorted[0].name, 'Alulod');
  assert.equal(sorted.at(-1).name, 'Limbon');
  assert.equal(rows[0].name, 'Agus-us');
});

test('reads ordinal ranks as numbers', () => {
  assert.equal(rankNumber('122nd'), 122);
});
