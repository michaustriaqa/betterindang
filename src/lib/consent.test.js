import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyticsCookieNames,
  parseConsent,
  serialiseConsent,
} from './consent.ts';

const NOW = Date.parse('2026-12-13T00:00:00Z');
const DAY = 24 * 60 * 60 * 1000;

test('a saved choice is read back', () => {
  const raw = serialiseConsent({ analytics: true }, NOW);
  assert.deepEqual(parseConsent(raw, NOW + DAY), {
    analytics: true,
  });
});

test('visitors are asked when there is no usable choice', () => {
  for (const raw of [null, '', 'nonsense', 'null', '{}', '[]', '{"version":0}'])
    assert.equal(parseConsent(raw, NOW), null);
});

test('visitors are asked again after a year', () => {
  const raw = serialiseConsent({ analytics: true }, NOW);
  assert.notEqual(parseConsent(raw, NOW + 364 * DAY), null);
  assert.equal(parseConsent(raw, NOW + 366 * DAY), null);
});

test('only an explicit true counts as permission', () => {
  const raw = JSON.stringify({
    version: 1,
    savedAt: NOW,
    analytics: 'yes',
  });
  assert.deepEqual(parseConsent(raw, NOW), { analytics: false });
});

test('only Google Analytics cookies are picked for removal', () => {
  assert.deepEqual(
    analyticsCookieNames('_ga=1; other=2; _ga_F86W87CQ3V=3; x_ga=4; _gab=5'),
    ['_ga', '_ga_F86W87CQ3V']
  );
  assert.deepEqual(analyticsCookieNames(''), []);
});
