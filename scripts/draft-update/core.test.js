import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import yaml from 'js-yaml';
import {
  CATEGORIES,
  SOURCES,
  buildCaption,
  buildEntry,
  canonicalUrl,
  findDuplicate,
  manilaToday,
  parseInput,
  reviewDraft,
  toYamlSnippet,
} from './core.js';
import { requestDraft } from './agent.js';

const TEXT =
  'Walang tubig bukas, Disyembre 2, 8AM hanggang 5PM sa Brgy. Kaytapos. Tumawag sa 415-0000.';
const input = () => ({
  source: 'water',
  url: 'https://www.facebook.com/example/posts/123',
  postedAt: '2026-12-01',
  text: TEXT,
});
const draft = (over = {}) => ({
  relevant: true,
  reason: 'Water interruption',
  kind: 'event',
  category: 'water-power',
  title: 'Water interruption in Kaytapos',
  titleFil: 'Walang tubig sa Kaytapos',
  summary: 'No water from 8AM to 5PM on December 2.',
  summaryFil: 'Walang tubig mula 8AM hanggang 5PM sa Disyembre 2.',
  caption: 'No water in Kaytapos on December 2, 8AM to 5PM.',
  start: '2026-12-02',
  end: null,
  place: 'Brgy. Kaytapos',
  facts: [{ label: 'when', value: 'Dec 2', quote: 'Disyembre 2, 8AM' }],
  privacyConcerns: [],
  uncertainties: [],
  urgentSuggested: true,
  ...over,
});
const raw = (over = {}) => ({
  source: 'water',
  url: input().url,
  posted: '2026-12-01',
  ...over,
});

test('sources and categories match the site', () => {
  const ts = readFileSync(
    new URL('../../src/data/updates.ts', import.meta.url),
    'utf8'
  );
  const keys = name => {
    const block = ts.match(
      new RegExp(`const ${name}[\\s\\S]*?= \\{\\n([\\s\\S]*?)\\n\\};`)
    )[1];
    return [...block.matchAll(/^ {2}'?([\w-]+)'?: \{/gm)].map(m => m[1]);
  };
  assert.deepEqual(SOURCES, keys('SOURCES'));
  assert.deepEqual(CATEGORIES, keys('ANNOUNCEMENT_CATEGORIES'));
});

test('canonicalUrl drops tracking but keeps the post identity', () => {
  assert.equal(
    canonicalUrl(
      'https://m.facebook.com/permalink.php?story_fbid=1&id=2&fbclid=x&__tn__=y#c'
    ),
    'https://www.facebook.com/permalink.php?story_fbid=1&id=2'
  );
});

test('parseInput accepts a valid post', () => {
  assert.deepEqual(parseInput(raw(), TEXT, '2026-12-01'), input());
});

for (const [name, over, text] of [
  ['unknown source', { source: 'mayor' }, TEXT],
  ['non-http link', { url: 'javascript:alert(1)' }, TEXT],
  ['missing link', { url: undefined }, TEXT],
  ['impossible date', { posted: '2026-02-30' }, TEXT],
  ['future post date', { posted: '2026-12-02' }, TEXT],
  ['empty text', {}, '  '],
]) {
  test(`parseInput rejects ${name}`, () => {
    assert.throws(() => parseInput(raw(over), text, '2026-12-01'));
  });
}

test('manilaToday uses Philippine time', () => {
  assert.equal(manilaToday(new Date('2026-11-30T17:00:00Z')), '2026-12-01');
});

test('findDuplicate matches the same post despite tracking', () => {
  const items = [{ id: 'a', url: `${input().url}?fbclid=z` }];
  assert.equal(findDuplicate(input().url, items)?.id, 'a');
  assert.equal(findDuplicate('https://example.com/b', items), undefined);
});

test('reviewDraft passes a grounded draft', () => {
  assert.deepEqual(reviewDraft(draft(), input()), []);
});

for (const [name, over, pattern] of [
  [
    'invented quote',
    { facts: [{ label: 'x', value: 'y', quote: 'Brgy. Uno' }] },
    /quote/i,
  ],
  ['no quotes', { facts: [] }, /quote/i],
  [
    'empty quote',
    { facts: [{ label: 'x', value: 'y', quote: ' ' }] },
    /quote/i,
  ],
  ['invented number', { caption: 'Call 415-9999' }, /9999/],
  ['event without date', { start: null }, /start/i],
  ['bad date', { start: '2026-02-31' }, /start/i],
  ['end before start', { end: '2026-12-01' }, /end/i],
  ['privacy concern', { privacyConcerns: ['patient name'] }, /patient name/],
  ['uncertainty', { uncertainties: ['year unclear'] }, /year unclear/],
]) {
  test(`reviewDraft flags ${name}`, () => {
    assert.match(reviewDraft(draft(over), input()).join('\n'), pattern);
  });
}

test('event entry is volunteer relayed and never urgent', () => {
  const entry = buildEntry(draft(), input(), '2026-12-01');
  assert.equal(entry.relayedBy, 'volunteer');
  assert.equal(entry.start, '2026-12-02');
  assert.equal('urgent' in entry, false);
  assert.equal('end' in entry, false);
});

test('announcement entry carries its dates', () => {
  const entry = buildEntry(
    draft({ kind: 'announcement' }),
    input(),
    '2026-12-03'
  );
  assert.equal(entry.postedAt, '2026-12-01');
  assert.equal(entry.addedAt, '2026-12-03');
  assert.equal('start' in entry, false);
});

test('ids are safe file names and differ per post', () => {
  const a = buildEntry(draft({ title: '../../Ñ x' }), input(), '2026-12-01');
  const b = buildEntry(
    draft({ title: '../../Ñ x' }),
    { ...input(), url: 'https://example.com/other' },
    '2026-12-01'
  );
  assert.match(a.id, /^[a-z0-9-]+$/);
  assert.notEqual(a.id, b.id);
});

test('YAML snippet survives hostile text as one item', () => {
  const entry = buildEntry(
    draft({ title: 'A: "b"\n- id: injected' }),
    input(),
    '2026-12-01'
  );
  const { items } = yaml.load(`items:\n${toYamlSnippet(entry)}`);
  assert.deepEqual(items, [entry]);
});

test('caption carries source link and disclaimer', () => {
  const caption = buildCaption(draft(), input());
  assert.ok(caption.includes(input().url));
  assert.match(caption, /not affiliated/i);
});

const fakeClient = response => {
  const calls = [];
  return {
    calls,
    models: {
      generateContent: async params => {
        calls.push(params);
        return response;
      },
    },
  };
};
const reply = (body, finishReason = 'STOP') => ({
  text: typeof body === 'string' ? body : JSON.stringify(body),
  candidates: [{ finishReason }],
});

test('requestDraft parses the reply and sends the post as user data', async () => {
  const client = fakeClient(reply(draft()));
  assert.deepEqual(await requestDraft(client, input(), '2026-12-01'), draft());
  const [params] = client.calls;
  assert.ok(!params.config.systemInstruction.includes(TEXT));
  assert.equal(JSON.parse(params.contents).postText, TEXT);
  assert.equal(params.config.tools, undefined);
});

for (const [name, response, pattern] of [
  ['blocked prompt', { promptFeedback: { blockReason: 'SAFETY' } }, /SAFETY/],
  ['safety stop', reply(draft(), 'SAFETY'), /SAFETY/],
  ['cut-off reply', reply(draft(), 'MAX_TOKENS'), /MAX_TOKENS/],
  ['empty reply', reply(''), /valid JSON/],
  ['broken JSON', reply('{"relevant":'), /valid JSON/],
  ['null reply', reply(null), /expected format/],
  ['unknown category', reply(draft({ category: 'gossip' })), /category/],
  ['unknown kind', reply(draft({ kind: '../x' })), /kind/],
  ['missing facts', reply(draft({ facts: undefined })), /facts/],
  ['malformed fact', reply(draft({ facts: [{ label: 'x' }] })), /facts/],
  ['non-text title', reply(draft({ title: 5 })), /title/],
  ['non-boolean relevant', reply(draft({ relevant: 'no' })), /relevant/],
]) {
  test(`requestDraft fails on ${name}`, async () => {
    await assert.rejects(
      requestDraft(fakeClient(response), input(), '2026-12-01'),
      pattern
    );
  });
}

test('an irrelevant post only needs a reason', async () => {
  const body = { relevant: false, reason: 'Greeting' };
  assert.deepEqual(
    await requestDraft(fakeClient(reply(body)), input(), '2026-12-01'),
    body
  );
});
