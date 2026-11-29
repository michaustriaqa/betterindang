import { createHash } from 'node:crypto';
import yaml from 'js-yaml';

// Keep in sync with src/data/updates.ts (a test checks this).
export const SOURCES = ['lgu', 'mdrrmo', 'police', 'rhu', 'water', 'other'];
export const CATEGORIES = [
  'advisory',
  'traffic',
  'health',
  'water-power',
  'safety',
  'program',
  'festival',
];

const DISCLAIMER =
  'BetterIndang is community-run and not affiliated with LGU Indang. ' +
  'Summarized by volunteers. Check the original post for updates.';

const isDate = value => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? '')) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

export const manilaToday = (now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Manila',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);

/** Drop tracking parts so the same post always has the same link. */
export function canonicalUrl(value) {
  const url = new URL(value);
  if (!/^https?:$/.test(url.protocol)) throw new Error('Link must be http(s).');
  url.hash = '';
  if (/^(m|web|mbasic)\.facebook\.com$/.test(url.hostname)) {
    url.hostname = 'www.facebook.com';
  }
  for (const key of [...url.searchParams.keys()]) {
    if (/^(fbclid|mibextid|rdid|ref|refid|share_url|utm_.*|__.*)$/.test(key)) {
      url.searchParams.delete(key);
    }
  }
  return url.toString();
}

export function parseInput({ source, url, posted }, rawText, today) {
  if (!SOURCES.includes(source)) {
    throw new Error(`--source must be one of: ${SOURCES.join(', ')}`);
  }
  if (!url) throw new Error('--url is required (link to the original post).');
  if (!isDate(posted)) throw new Error('--posted must be a real YYYY-MM-DD.');
  if (posted > today) throw new Error('--posted cannot be in the future.');
  const text = rawText.trim();
  if (!text) throw new Error('No post text given.');
  return { source, url: canonicalUrl(url), postedAt: posted, text };
}

export const findDuplicate = (url, items) =>
  items.find(item => {
    try {
      return canonicalUrl(item.url) === canonicalUrl(url);
    } catch {
      return false;
    }
  });

const squash = text => text.normalize('NFC').replace(/\s+/g, ' ').trim();

/** Problems a person must look at before publishing. */
export function reviewDraft(draft, input) {
  const issues = [];
  const source = squash(input.text);

  if (draft.facts.length === 0) issues.push('No source quote given.');
  for (const { label, quote } of draft.facts) {
    const wanted = squash(quote);
    if (!wanted || !source.includes(wanted)) {
      issues.push(`Quote for "${label}" is not in the post: "${quote}"`);
    }
  }

  // Every number shown must come from the post, or from the resolved dates.
  const numbers = text => text.match(/\d+/g) ?? [];
  const known = new Set(
    [input.text, input.postedAt, draft.start ?? '', draft.end ?? '']
      .flatMap(numbers)
      .map(Number)
  );
  const shown = [
    draft.title,
    draft.titleFil,
    draft.summary,
    draft.summaryFil,
    draft.caption,
    draft.place ?? '',
  ].flatMap(numbers);
  for (const n of new Set(shown)) {
    if (!known.has(Number(n))) issues.push(`Number not in the post: ${n}`);
  }

  if (draft.kind === 'event' && !draft.start) {
    issues.push('Event has no start date.');
  }
  if (draft.start && !isDate(draft.start)) issues.push('Invalid start date.');
  if (draft.end && !isDate(draft.end)) issues.push('Invalid end date.');
  if (draft.start && draft.end && draft.end < draft.start) {
    issues.push('The end date is before the start date.');
  }
  for (const p of draft.privacyConcerns) issues.push(`Privacy: ${p}`);
  for (const u of draft.uncertainties) issues.push(`Unsure: ${u}`);
  return issues;
}

function makeId(draft, input) {
  const slug = draft.title
    .normalize('NFD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
  const hash = createHash('sha256').update(input.url).digest('hex').slice(0, 6);
  return [input.source, input.postedAt, slug, hash].filter(Boolean).join('-');
}

/** `urgent` is never set here: only a person may add it. */
export function buildEntry(draft, input, today) {
  const { kind, category, title, titleFil, summary, summaryFil } = draft;
  const entry = {
    id: makeId(draft, input),
    source: input.source,
    category,
    relayedBy: 'volunteer',
  };
  if (kind === 'event') {
    if (draft.start) entry.start = draft.start;
    if (draft.end) entry.end = draft.end;
    if (draft.place) entry.place = draft.place;
  } else {
    entry.postedAt = input.postedAt;
    entry.addedAt = today;
  }
  return { ...entry, url: input.url, title, titleFil, summary, summaryFil };
}

export const toYamlSnippet = entry =>
  yaml.dump([entry], { lineWidth: -1 }).replace(/^(?=.)/gm, '  ');

export const buildCaption = (draft, input) =>
  `${draft.caption.trim()}\n\nOriginal post: ${input.url}\n\n${DISCLAIMER}\n`;
