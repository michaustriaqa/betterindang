import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSiteUrl, pageUrl } from './siteUrl.ts';

test('normalizeSiteUrl drops trailing slashes', () => {
  assert.equal(normalizeSiteUrl('https://example.org/'), 'https://example.org');
  assert.equal(normalizeSiteUrl('https://example.org'), 'https://example.org');
});

test('normalizeSiteUrl falls back when the value is missing or not a URL', () => {
  for (const value of [undefined, '', 'N/A'])
    assert.equal(normalizeSiteUrl(value), 'https://betterindang.org');
});

test('pageUrl gives each page its own address', () => {
  const site = 'https://example.org';
  assert.equal(pageUrl('/services', site), 'https://example.org/services');
  assert.equal(pageUrl('/', site), 'https://example.org/');
});

test('pageUrl treats a trailing slash as the same page', () => {
  assert.equal(
    pageUrl('/services/', 'https://example.org'),
    'https://example.org/services'
  );
});
