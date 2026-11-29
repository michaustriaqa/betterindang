/**
 * Draft a website entry and Facebook caption from one post you paste in.
 * Publishes nothing. See docs/DRAFTING-UPDATES.md.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { text as readStream } from 'node:stream/consumers';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { ApiError, GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import yaml from 'js-yaml';
import { requestDraft } from './agent.js';
import {
  buildCaption,
  buildEntry,
  findDuplicate,
  manilaToday,
  parseInput,
  reviewDraft,
  toYamlSnippet,
} from './core.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const USAGE = `Usage: npm run draft-update -- --source <office> --url <post link> --posted YYYY-MM-DD [--file post.txt]
Without --file, paste the post text and press Ctrl-D.`;

async function main() {
  const { values } = parseArgs({
    options: {
      source: { type: 'string' },
      url: { type: 'string' },
      posted: { type: 'string' },
      file: { type: 'string' },
      help: { type: 'boolean', short: 'h' },
    },
  });
  if (values.help) return console.log(USAGE);

  if (!values.file && process.stdin.isTTY) {
    console.error('Paste the post text, then press Ctrl-D on a new line:');
  }
  const rawText = values.file
    ? readFileSync(values.file, 'utf8')
    : await readStream(process.stdin);
  const today = manilaToday();
  const input = parseInput(values, rawText, today);

  const published = ['announcements', 'events'].flatMap(name => {
    const path = resolve(ROOT, `content/updates/${name}.yaml`);
    return yaml.load(readFileSync(path, 'utf8'))?.items ?? [];
  });
  const duplicate = findDuplicate(input.url, published);
  if (duplicate) {
    return console.log(`Already on the website: ${duplicate.id}`);
  }

  dotenv.config({ path: resolve(ROOT, '.env.local'), quiet: true });
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not set. Add it to .env.local.');
  }
  const client = new GoogleGenAI({ apiKey });
  const draft = await requestDraft(client, input, today);
  if (!draft.relevant) return console.log(`SKIP: ${draft.reason}`);

  const entry = buildEntry(draft, input, today);
  const snippet = toYamlSnippet(entry);
  const caption = buildCaption(draft, input);
  const issues = reviewDraft(draft, input);
  const target = `content/updates/${draft.kind}s.yaml`;

  const dir = resolve(ROOT, 'drafts');
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, `${entry.id}.yaml`), snippet);
  writeFileSync(resolve(dir, `${entry.id}.facebook.txt`), caption);

  console.log(`WHY: ${draft.reason}\n`);
  console.log(`--- For ${target} ---\n${snippet}`);
  console.log(`--- Facebook caption ---\n${caption}`);
  console.log('--- Check against the post ---');
  for (const f of draft.facts) {
    console.log(`- ${f.label}: ${f.value}  <- "${f.quote}"`);
  }
  if (draft.urgentSuggested) {
    console.log('\nPossibly urgent. Add "urgent: true" yourself if so.');
  }
  console.log(
    issues.length
      ? `\nFIX OR CONFIRM FIRST:\n${issues.map(i => `! ${i}`).join('\n')}`
      : '\nNo automatic warnings. Still compare it with the original post.'
  );
  console.log(`\nSaved in drafts/${entry.id}.*  Nothing was published.`);
}

main().catch(error => {
  if (error instanceof ApiError) {
    const hints = {
      400: 'Check that GEMINI_API_KEY is valid.',
      401: 'Check that GEMINI_API_KEY is valid.',
      402: 'No prepaid credits left. Add credits at https://ai.studio/projects.',
      403: 'This key is not allowed to use the model.',
      404: 'The model may have been retired. Update MODEL in agent.js.',
      429: 'Rate limit or quota reached. Try again later.',
    };
    console.error(
      `Gemini error ${error.status}: ${error.message}\n${hints[error.status] ?? 'Try again later.'}`
    );
  } else {
    console.error(`${error.message}\n\n${USAGE}`);
  }
  process.exitCode = 1;
});
