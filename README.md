# The Burrow: the website

One page about the Burrow: eight storybook-critter Commander decks for friends who have never played Magic, the cards made for them, and their wooden boxes. It is there to show friends and ask what they think. Meant for `the-burrow.tuckerlemos.com`.

A SvelteKit site, prerendered to plain files and served by Netlify (site `the-burrow-decks`). **A push to `main` deploys**, within about a minute.

```bash
npm install
npm run dev      # work on it at localhost:5173
npm run build    # writes build/, which is what Netlify publishes
npm run check    # svelte-check
```

Node 22.17 or newer (`.nvmrc` says 24).

## What is where

| Path | What it is |
|---|---|
| `src/routes/+page.svelte` | The page: its sections and its words |
| `src/routes/+layout.js` | Turns on prerendering for every page |
| `src/lib/components/` | `Deck` (one deck and its fold-out), `Lid` (a box lid with its drawing), `Orb` and `OrbRow` (the five colours), `ThoughtsForm` (the form) |
| `src/lib/data/decks.js` | The eight decks: name, colours, one line each, joined to the how-to text and lid drawings |
| `src/lib/data/howto.json`, `src/lib/data/lids/` | Copied data; see below |
| `src/app.css` | The whole look |
| `static/img/` | The pictures of the cards that are ours |
| `vite.config.js` | SvelteKit 3 is configured here; there is no `svelte.config.js` |
| `netlify.toml` | Build `npm run build`, publish `build` |

SvelteKit 3 imports from `src/lib` as `#lib/...` (set in `package.json` under `imports`), not `$lib`.

## The look

The Burrow's own, not the Incidental Fox kit's: Fraunces for headings and Newsreader for text, the card back's night frame, gilt, pale wood, burnt ink and five orbs. Both typefaces are self-hosted through `@fontsource-variable`, so the page calls no font service.

## Copied data, and where it came from

The site builds on its own. These were copied from the operator's `workspace` repo on 28 November 2026; copy them again when the source changes.

| Here | From, in `workspace` |
|---|---|
| `src/lib/data/howto.json` | `tools/commander-print/howto/howto.json`, cut to the eight decks being printed |
| The eight deck keys in `src/lib/data/decks.js` | `DECKS` in `tools/commander-print/fetch.py` |
| `src/lib/data/lids/<deck>.svg` | `the-bench/projects/commander-deck-carousel/art/brush-keisai/<deck>.svg` |
| `static/img/*.jpg` | `the-burrow/site/img/`, made from the print path's renders cropped to the cut line: `back.jpg` from `render.py backs plain`, the six reference-card sides from `render.py reference`, each deck's help card from `render.py howto` |

`decks.js` stops the build if a deck has no how-to text or no lid drawing, or if `howto.json` holds a deck the page does not show.

Only cards that are ours are pictured. No Magic card art is on the site. Each deck links to its full list on the lists page (`LISTS` in `decks.js`).

## The form

"Tell me what you think" is a Netlify form named `burrow-thoughts`, with a honeypot field named `nest`. Netlify finds it in the prerendered `build/index.html` at deploy time, so form detection must be on for the site. Submissions arrive in the site's Forms page on Netlify.

Tested on the live site on 28 November 2026: a submission sent from the page arrived in Netlify. That one came from an automated browser and Netlify filed it under spam, so look in the form's spam list as well as its inbox. No notification is set up; replies wait in Netlify until someone looks.

`npm run preview` answers the form's POST with a 200, so the page says "That reached me" locally when nothing was sent. Only a submission that shows up in Netlify proves it.

## Not on the page, on purpose

- A name or an address. The page speaks as "I" and takes replies through the form.
- Search engines: `src/app.html` sets `noindex`.
