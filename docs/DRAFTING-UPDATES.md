# Drafting announcements and events

`npm run draft-update` turns one post you paste in into a website entry and a
Facebook caption. It does not collect posts from Facebook and does not publish.

## Setup

1. Run `npm install`.
2. Put `GEMINI_API_KEY=...` in `.env.local`. Never use a `VITE_` prefix:
   that would expose the key to every visitor.

## Use

```bash
npm run draft-update -- --source water --posted 2026-11-29 \
  --url "https://www.facebook.com/..." --file post.txt
```

Without `--file`, paste the text and press Ctrl-D. `--source` is one of `lgu`,
`mdrrmo`, `police`, `rhu`, `water`, `other`.

The text is sent to Google. **On a free-tier key, Google may use it to improve
its products and human reviewers may read it**, and its terms say not to submit
sensitive, confidential or personal information. A project with active Cloud
Billing is not used that way.

Remove names and details of patients, victims,
minors and other private people **before** pasting.

## Review, then publish by hand

1. Compare every fact with the original post. Resolve every `!` warning.
2. Copy the YAML into the file it names, under `items:`. The first time,
   change `items: []` to `items:`.
3. Add `urgent: true` only if you decide it is urgent.
4. Paste the caption into Meta Business Suite.

The checks catch invented quotes, invented numbers and bad dates. They cannot
catch a wrong meaning, a wrong place name or a poor translation. A `SKIP` can
also be wrong, so read its reason.

Drafts are saved in `drafts/`, which git ignores. Delete them when done.

## Tests

`npm test` runs offline and needs no API key.
