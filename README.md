# The Burrow: the website

A small site about the Burrow: eight storybook-critter Commander decks for friends who have never played Magic, the cards made for them, and their wooden boxes. A front page, and a page for each deck: the eight in the set and the four that were cut. It is there to show friends and ask what they think. Meant for `the-burrow.tuckerlemos.com`.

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
| `src/routes/+page.svelte` | The front page: its sections and its words |
| `src/routes/decks/[key]/` | A page for each deck at `/decks/<key>`, twelve in all. Cut decks also say why they were cut |
| `src/routes/+layout.js` | Turns on prerendering for every page |
| `src/lib/components/` | `Deck` (one deck on the front page), `HowToCard` (a deck's help card, front and back), `Lid` (a box lid with its drawing), `Orb` and `OrbRow` (the five colours), `ThoughtsForm` (the form), `Footer` |
| `src/lib/data/decks.js` | The decks: name, colours and one line each, and for the four cut decks why they went, joined to the how-to text and lid drawings |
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
| `src/lib/data/howto.json` | `tools/commander-print/howto/howto.json`, whole: all twelve decks |
| The eight deck keys in `IN_THE_SET` in `src/lib/data/decks.js` | `DECKS` in `tools/commander-print/fetch.py` |
| The reasons and numbers in `CUT` in `src/lib/data/decks.js` | `decisions/2026-11-28-1730-commander-cut-to-ten.md` |
| `src/lib/data/lids/<deck>.svg` | `the-bench/projects/commander-deck-carousel/art/brush-keisai/<deck>.svg`. The circus and the rats were cut before that set was drawn, so theirs are from `art/brush/`, the earlier brush set, which is not drawn over Keisai |
| `static/img/*.jpg` | The print path's renders, cropped to the cut line (36 of 822 pixels off each edge) and sized to 520 wide for help cards: `back.jpg` from `render.py backs plain`, the six reference-card sides from `render.py reference`, each deck's help card from `render.py howto <deck>` |

`decks.js` stops the build if a deck has no how-to text or no lid drawing, or if `howto.json` holds a deck the site does not show. To bring a cut deck back, move its row from `CUT` to `IN_THE_SET`.

Only cards that are ours are pictured. No Magic card art is on the site. Each of the eight links to its full list on the lists page (`LISTS` in `decks.js`); the cut decks are not on that page.

## The form

"Tell me what you think" is a Netlify form named `burrow-thoughts`, with a honeypot field named `nest`. Netlify finds it in the prerendered `build/index.html` at deploy time, so form detection must be on for the site. Submissions arrive in the site's Forms page on Netlify.

Tested on the live site on 28 November 2026: a submission sent from the page arrived in Netlify. That one came from an automated browser and Netlify filed it under spam, so look in the form's spam list as well as its inbox. Netlify emails the operator on each new submission (set on the site, 28 November 2026); one filed as spam may not send an email.

`npm run preview` answers the form's POST with a 200, so the page says "That reached me" locally when nothing was sent. Only a submission that shows up in Netlify proves it.

## Not on the page, on purpose

- A name or an address. The page speaks as "I" and takes replies through the form.
- Search engines: `src/app.html` sets `noindex`.
