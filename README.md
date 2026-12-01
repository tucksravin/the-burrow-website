# The Burrow: the website

A small site about the Burrow: eight storybook-critter Commander decks for friends who have never played Magic, the cards made for them, and their wooden boxes. A front page, a page for each deck (the eight in the set, the eight later adds and the one that was cut), the plan of the box with its full plans (`/box`, `/box/plans`), and the computer's games (`/data`, with a page for each run at `/data/<run>`). A bar across the top of every page carries the logo and the way round. It is there to show friends and ask what they think. Meant for `the-burrow.tuckerlemos.com`.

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
| `src/routes/+error.svelte` | A wrong address: "Nobody's home in this burrow". Netlify serves it through `404.html`, which `adapter-static` writes as its fallback page (`vite.config.js`) |
| `src/routes/box/plans/+page.svelte` | The full plans at `/box/plans`: every part of the test boxes drawn at one scale with its SVG and DXF to fetch, the whole pack as a zip, the concept sheet, and the bench's own instructions (where to order, what to buy, how it goes together, its weak points) rendered from Markdown with `marked` |
| `src/routes/data/+page.svelte` | The computer's games at `/data`, as a blog: a summary of where things stand at the top (the open question of which eight print first and its options, the latest read of every deck across the three leagues of the night of 30 November, what the earlier runs settled), how to read the numbers, then every run as a post, newest first, each linking to its page |
| `src/routes/data/[run]/` | A page for each finished run at `/data/<run>`: why it ran, what it played (each list, and what a rebuilt or second-commander list traded, with the cards new to the deck marked), its chart, each stronger or second-commander list beside its own, the predicted spreads where there are any, every number as a table, what it showed and what came next, and the runs either side |
| `src/lib/data/runs.js` | The words about each run (title, when, what it was for, why, what it played, what it showed, what came next, and what to call a list where its name would mislead), and the summary at the top of `/data` (`SO_FAR`). Written from the `workspace` repo's journal and decision files; a rate written here must match the run's `standings.json`. A run with nothing here still shows, with its numbers |
| `src/routes/box/+page.svelte` | The plan of the deck box at `/box`: its sizes, three drawings, how it works, and the operator's idea for the holder (a real stump, treated, stained, probably epoxied, with a gap cut for each box) |
| `src/routes/+layout.svelte` | The bar across the top (`Nav`) and the footer, on every page, and the fade between pages (a view transition where the browser has them, a plain fade-in where it does not, nothing for a reader who asks for reduced motion) |
| `src/routes/decks/[key]/` | A page for each deck at `/decks/<name>`, seventeen in all. The address is the deck's key in the data, except the raccoons: their key is `bello` (the print path's name, after the commander) and their address is `/decks/raccoons` (`SLUG` in `decks.js`; `static/_redirects` sends the old address on). The cut deck also says why it was cut. A deck shows its how-to card pictures and links to its every-card page only where the site has them (`HOWTO_CARD` and `PRINTED` in `decks.js`; see "The new eight") |
| `src/routes/decks/[key]/printed/` | Every card of a deck as it prints, at `/decks/<name>/printed`, for the eight in the set: the hundred in the sleeves (the commander first, a basic land once for each different picture with its count), the sideboard and the tokens, as large tiles (four across, three on a tablet, two on a phone) that open in the gallery. A card printed with other art is marked and shown from `static/cards/`; every other card shows the printing in the sleeve (`print` in its list), from Scryfall. A switch shows only the cards with other art. Each deck's list links to it |
| `src/routes/+layout.js` | Turns on prerendering for every page |
| `src/lib/components/` | `Deck` (one deck on the front page), `Plays` ("How it plays", a sheet opened over the front page from a deck, with Before and Next to page through the eight; any component opens it through `src/lib/plays.svelte.js`), `HowToCard` (a deck's help card, front and back), `DeckList` (a deck's full list, sideboard and tokens, with a copy button, card pictures on pointing or tapping, and the table of cards printed with other art), `Lid` (a box lid with its drawing), `Orb` and `OrbRow` (the five colours), `ThoughtsForm` (the form), `Nav`, `Footer`, `Stump` (the logo), `Carousel` (a row to step through sideways, whole cards in view, with Before, Next and a count under it in the Incidental Fox kit's manner: the reference cards on the front page; how many show at once is `--per` on `.carousel` in `src/app.css`), `Gallery` (a card opened large over the page; any component opens it through `src/lib/gallery.svelte.js`), `Gate` (the word at the door; see "The word at the door") |
| `src/lib/data/decks.js` | The decks: name, colours and one line each, and for the cut deck why it went, joined to the how-to text and lid drawings. `decks` is the eight, `laterDecks` the later adds, `cutDecks` the cut, `printedDecks` those whose cards as printed are on the site; `allDecks` is the eight and the cut, `everyDeck` all three groups (the decks with a page, and the decks the computer's games know) |
| `src/lib/data/howto.json`, `src/lib/data/lids/`, `src/lib/data/lists/` | Copied data; see below |
| `src/lib/assets/stump.svg`, `static/favicon.svg`, `static/favicon-48.png`, `static/apple-touch-icon.png` | The logo, and the favicon made from it: the stump in pale gilt on the card back's night |
| `tools/export_sim.py` | Copies every finished simulation run out of the `workspace` repo into `src/lib/data/sim.json` |
| `tools/check_sim.py` | After `export_sim.py` and `npm run build`: fails on any rate, range or game count on the built pages that differs from the run's `standings.json`, and on a predicted spread that differs from `fit.py` |
| `tools/export_box.py` | Copies the box's drawings and sizes, and the logo, out of the `workspace` repo |
| `tools/fetch_printings.py`, `tools/pick_printings.py` | Fetch every printing of every listed card from Scryfall into a cache you name, then pick the one whose art best suits each deck into `src/lib/data/printings.json`. Run both, then `export_lists.py`. Name decks after the cache to fetch and pick only theirs; every other deck keeps its picks |
| `tools/export_art.py` | Copies the credits and source links of the cards printed with art no official printing has out of the `workspace` repo into `src/lib/data/art.json`. With `--pictures all` or `--pictures wizards` (needs Pillow) it also copies those cards as printed into `static/cards/`; without it, no picture is copied. `--none` empties it. Run it before `export_lists.py` |
| `tools/export_lists.py` | Copies each deck's full list out of the `workspace` repo into `src/lib/data/lists/`. Name decks (or `later`) after the path to copy only theirs |
| `src/app.css` | The whole look |
| `static/img/` | The pictures of the cards that are ours |
| `static/cards/` | The 423 cards and tokens printed with other art, as printed. Written by `tools/export_art.py --pictures all` |
| `vite.config.js` | SvelteKit 3 is configured here; there is no `svelte.config.js` |
| `netlify.toml` | Build `npm run build`, publish `build` |

SvelteKit 3 imports from `src/lib` as `#lib/...` (set in `package.json` under `imports`), not `$lib`.

## The look

The Burrow's own, not the Incidental Fox kit's: Fraunces for headings and Newsreader for text, the card back's night frame, gilt, pale wood, burnt ink and five orbs. Both typefaces are self-hosted, so the page calls no font service. A third, Fantasque Sans Mono (regular and bold, copied as they are from `brand/fonts/` in `workspace`, with its licence), sets the carousel's controls; it is also the face on the Burrow's own cards. The files in `src/lib/fonts/` are cut down from the `@fontsource-variable` packages by `tools/make_fonts.py` (needs `fonttools` and `brotli`): only the characters an English page uses, and Fraunces with its soft, wonky setting built in, so no rule in `src/app.css` asks for it. Run it again if the pages start using a character outside its list. Each small picture in `static/img/` has a WebP beside it, made by `tools/make_webp.py` (needs Pillow); the pages show the WebP, so run it after copying new pictures in.

`src/app.css` sets each property once, in the rule it belongs to. Keep it that way: change the rule, do not add an override further down.

`static/_headers` sets the caching and security headers Netlify sends, among them a content security policy that names the two outside hosts the pages use (Scryfall's pictures and its card search). A new outside host has to be added there or the browser will block it.

## Copied data, and where it came from

The site builds on its own. These were copied from the operator's `workspace` repo on 28 November 2026; copy them again when the source changes.

| Here | From, in `workspace` |
|---|---|
| `src/lib/data/howto.json` | `tools/commander-print/howto/howto.json`, whole: all seventeen decks |
| The eight deck keys in `IN_THE_SET` in `src/lib/data/decks.js` | `DECKS` in `tools/commander-print/fetch.py` |
| The five deck keys in `LATER` in `src/lib/data/decks.js` | `LATER` in `tools/commander-print/fetch.py` |
| The eight keys in `IN_THE_SET` and the later adds in `LATER` | `EIGHT` and `LATER_SET` in `tools/commander-print/fetch.py` |
| The reasons in `CUT` in `src/lib/data/decks.js` | `decisions/2026-11-28-1730-commander-cut-to-ten.md` |
| `src/lib/data/lids/<deck>.svg` | `the-bench/projects/commander-deck-carousel/art/brush-keisai/<deck>.svg`. The circus and the rats were cut before that set was drawn, so theirs are from `art/brush/`, the earlier brush set, which is not drawn over Keisai |
| `src/lib/data/lists/<deck>.json` | Written by `python3 tools/export_lists.py /path/to/workspace`. For the eight: the sleeve and sideboard the print path builds (`pools()` in `tools/commander-print/fetch.py`) and the tokens in `tools/commander-print/tokens.json`. For the later adds: the same, from `pools(later=True)` (the settled hundred in `tools/commander-sim/measure/side-<deck>1/lists/`, the sideboard as the print path prints it, the tokens in `tokens.json`), led by the commander on their how-to card. For the cut deck (the circus): the full-theme list and sideboard in `tools/commander-sim/page/work/decks/final_page.json`; their tokens were never counted. Card types are from `decks/scry.json` beside it. Each picture is the printing in `src/lib/data/printings.json`; a token's is the printing the print path chose (`print` in `tokens.json`). Each card of the eight also carries `print`, the Scryfall id of the printing in the sleeve (`site-art/index.json` `printings`), and a basic land carries `lands`, one entry for each different picture with its count (the sleeve list's own choice, looked up in the print path's `printings.json`): the page of every card as it prints shows these. A card with no pick in `printings.json` shows the printing in the sleeve |
| `src/lib/data/art.json` | Written by `python3 tools/export_art.py /path/to/workspace` from `tools/commander-print/site-art/index.json` (which cards), `art_swaps.json` (where each pasted picture came from), `custom.json` (the fan-made cards) and `art_round*.json` (ArtStation pages). See "Cards printed with other art" below |
| `src/lib/data/box/ORDER.md`, `parts.json`, `static/box/` | Written by the same `tools/export_box.py`: the order pack in `the-bench/projects/commander-deck-carousel/order/test-boxes/` (its instructions, every part file, `test-boxes.zip`) and `deck-box-standard.pdf`. The instructions are shown as written; do not edit them here |
| `src/lib/data/sim.json` | Written by `python3 tools/export_sim.py /path/to/workspace` from `tools/commander-sim/measure/<run>/standings.json` (every run that has one; `thematic1` and `muerra1` have none, so they are not shown), `lifts.json` and `relist.json` (what each rebuilt list traded, kept through later rounds), the second-commander lists against their deck's own list in the same run, and `fit.py` for `pick1`'s predicted spreads. A list is marked in the sleeve when it is, card for card and commander too, the hundred the print path builds today (`pools()` in `tools/commander-print/fetch.py`). Runs are ordered by when their standings were first committed, in PT. **Run it again whenever a run finishes**, then `tools/check_sim.py`: a new run shows on `/data`, gets its page and shows on each deck's page with no other change. Its words go in `runs.js` |
| `src/lib/data/printings.json` | Written by `tools/pick_printings.py`: for each deck and card, the printing whose art suits the deck best. The deck's own world first, then Bloomburrow, then Eldraine and Lorwyn, then any printing from Magic's own worlds; a crossover printing (Avatar, Star Trek, Marvel and the rest) only when the card has no other. These are the site's pictures, not the printer's: the print path keeps its own picks in `tools/commander-print/printings.json` |
| `src/lib/data/box/*.svg`, `facts.json` | Written by `python3 tools/export_box.py /path/to/workspace` from `the-bench/projects/commander-deck-carousel/doc-src/deckbox.py` (`fig_section`, `fig_front`, `fig_plan` and its sizes). The words on the box page are rewritten from that script's concept sheet, `deck-box-standard.pdf`; check them against it if the box changes |
| `src/lib/assets/stump.svg` | `tools/commander-print/backs/stumps/S1.svg`, the stump the operator picked for the card back (same script) |
| `static/img/full/*.jpg` | The same help cards and reference cards at the size of the cut card, 750 x 1050, for the gallery |
| `static/img/*.jpg` | The print path's renders, cropped to the cut line (36 of 822 pixels off each edge) and sized to 520 wide for help cards: `back.jpg` from `render.py backs plain`, the six reference-card sides from `render.py reference`, each deck's help card from `render.py howto <deck>` |

`decks.js` also holds each deck's tagline (`TAGLINE`). Each deck's results against the computer come from `sim.json` through `src/lib/data/sim.js`.

`decks.js` stops the build if a deck has no how-to text or no lid drawing, or if `howto.json` holds a deck the site does not show. To bring a cut deck back, move its row from `CUT` to `IN_THE_SET`.

Every deck's page carries its full list. The only Magic card art stored in this repo is the cards the Burrow prints with other art, as printed (`static/cards/`, see below); the pictures in `static/img/` are of cards that are ours. With `CARD_PICTURES` on in `decks.js`, a list opens as names, and pointing at a name, or tapping it, shows the card: as printed from `static/cards/` where it prints with other art, or else its official printing from Scryfall's image server (`cards.scryfall.io`). A Names / Pictures switch turns the whole list into pictures; the choice is kept in the browser (`deck-view` in local storage) and names is the default. Every card and token has a picture. Turn `CARD_PICTURES` off and the lists are names only, with no switch.

## Cards printed with other art

The art work up to 30 November 2026 (on record in the `workspace` repo's `decisions/`) left 424 cards and tokens across the eight decks printing with a picture no official printing has (the rebuild of 1 December). The site stores 423 of them: 418 with another picture set into the real card frame, the artist named at the card's foot, and 5 whole cards made by fans. The sixth fan card, The Unbeatable Squirrel Girl's, came down on 1 December at the operator's word, when she left the squirrels; the next `export_art.py` run after `site-art/` is rebuilt leaves her out on its own. It was 234 on 29 November and 416 on 30 November.

The operator's ruling (29 November 2026, `decisions/2026-11-29-2103-burrow-site-cards-as-printed.md` in `workspace`): **show the cards as they print, all 234, and keep a table of the swaps at the bottom.** It replaces his ruling of that morning, to store nothing and serve the art from its source. On 30 November he chose all 416 the same way (`decisions/2026-12-01-0059-burrow-site-every-card.md`), with the whole site behind a shared word.

- `python3 tools/export_art.py /path/to/workspace --pictures all` (needs Pillow) writes each card as printed to `static/cards/<deck>/<slug>.webp`, 488 x 680, from the print path's renders in `tools/commander-print/site-art/`, 30.3 MB in all, and gives its credit in `art.json` a `file`. It empties `static/cards/` first. Run `export_lists.py` after it.
- A card whose credit has a `file` shows that picture wherever the list shows a card: on pointing or tapping, in the grid, in the gallery (captioned "as printed", with the artist and source). Its official picture stays in the data as `img`. Tokens are names to point at too, and show in the grid and the gallery; a token with no other art shows the printing the print path chose, from Scryfall.
- `DeckList` ends each list with "Printed with other art", a table with one row for each swap: a small official printing (from Scryfall, to compare), the card, the art's artist, the card or source the art came from, its set, and a link. 382 use art from another Magic card, digital-only Magic among them, and link to that card on Scryfall. 41 are other people's own work: 5 fan-made cards (Google Drive), 7 ArtStation pictures, 17 pictures from Sorcery: Contested Realm, 9 from Armello and 3 from the World of Warcraft card game. The 29 from the three other games have no link on record, and the table says so. On a phone each row is a small block.
- `--pictures wizards` stores only the 382 and the table marks the other 41 "not shown"; with no `--pictures` nothing is stored and every list shows official printings. `python3 tools/export_art.py --none`, then `export_lists.py`, takes the section away. Each of these empties `static/cards/`; the pictures stay in git history.

A printed card is one file at one size, so in the gallery it is 488 x 680 where an official printing is Scryfall's 672 x 936.

## The new eight

Since 1 December 2026 the eight are the raccoons, fox, frogs, mice, otters, squirrels, lizards and turtles. The site switched before the laptop rendered the new eight, at the operator's word, so:

- **The lizards and turtles** show their how-to words but not their how-to card pictures (`render.py howto` on the laptop, then the pictures into `static/img/`, and the deck into `HOWTO_CARD`), and have no every-card page until `site-art/` is rebuilt with them (then `export_art.py`, `export_lists.py`, and the deck into `PRINTED`).
- **The bears and cats** keep their how-to cards and every-card pages as later adds.
- **The bats, birds and rats** show no how-to card pictures: the ones here are of their old lists.

## The later adds

Decks wired into the print path after the eight, not part of the set (`LATER_SET` in `tools/commander-print/fetch.py`). The wolves, lizards, rabbits, turtles and diggers were the first (30 November 2026). On 1 December the operator moved the bears and cats here from the eight and brought the lizards and turtles in ("push bears and cats to later and replace them with lizards and turtles"), and the bats, birds and rats came back from the cut as side decks. The front page shows them under "Later adds", between the eight and the one that was cut, and each has its own page. Nothing on the site counts them in the set.

- **Lid drawings since 1 December 2026**, copied like the others from `the-bench/projects/commander-deck-carousel/art/brush-keisai/<deck>.svg` (drawn by `brushkeisai.py later`). A later add with no drawing in `src/lib/data/lids/` would show the bare wood with "No lid drawn yet".
- **No how-to card pictures.** Their pages leave that section out; the plan section has the how-to card's words. Their computer's results show on their pages, as the eight's do.
- **Their pictures are official printings for now.** Each card shows the printing the print path chose for its sleeve (`choices.json`), or the site's pick where it chose none. A card that will print with other art carries `pending` in its list, and the page says how many there are. The cards as they print come once `tools/commander-print/site-art/` is rebuilt with them on the laptop, after `print_files.py` has run for them. Then `export_art.py` and `export_lists.py`, and the deck page's every-card link and `printed/` page, which are for the eight only, need extending to them; the pictures need the operator's word first, as the eight's did.
- **To copy them again:** `python3 tools/export_lists.py /path/to/workspace later`, then `python3 tools/fetch_printings.py /path/to/cache wolves lizards rabbits turtles diggers`, `python3 tools/pick_printings.py /path/to/cache wolves lizards rabbits turtles diggers`, and `export_lists.py ... later` once more. A card whose type is on no record in the workspace, or whose chosen printing is named by set and number, is asked of Scryfall.

## The word at the door

The whole site asks for one shared word before it shows anything (the operator, 30 November 2026). `src/lib/components/Gate.svelte`, in the layout, is the door; `src/app.css` hides the bar, the page and the footer until `<html>` has the class `open`; a script in `src/app.html` opens it before the page paints in a browser that has already given the word (kept in local storage as `burrow-word`). The word is compared by its SHA-256, which is in those two files; to change the word, change both.

It is a courtesy, not a lock, and the operator said so: every page is still sent whole (so Netlify still finds the form, and a shared link still has its title and picture), and this repo is public. With scripts off the door cannot be opened.

## The numbers on the data page

`src/lib/data/sim.js` works out, from each list's wins and games: the standard error of its win rate, sqrt(p(1-p)/n); an exact two-sided binomial p-value against an even 25%; and for a stronger list beside the list it came from, the change with its standard error, a 95% range and a two-proportion z-test. The ranges on the chart are the sim's own Wilson intervals, copied. The page says what the numbers do not allow for: up to sixteen lists tested at once, and lists that share games. A deck's page shows its three newest runs and folds the rest away.

## The box's lid drawing

`tools/export_box.py` adds two things to the bench's drawing of the lid from above, for the site only: the squirrels' lid drawing on its face, and the five colour windows in their colours. It changes no size. Which colour is in which window is the card back's order, not something the bench has fixed.

## The lid credits

The birds, bats, cats, foxes, otters and Bello follow Keisai's drawings, and of the later adds the rabbits and turtles do too; the lizards are his dragon cut down and the diggers his walking bear made a badger; the wolves follow a running wolf on an 1890 natural-history card (the Met, open access), the operator's pick. The bears, mice, squirrels and frogs follow no one plate (`OWN` in the bench's `doc-src/lids.py`), and the circus and rats are from the freehand brush set. The footer and the boxes caption say so. If a lid is redrawn, check them.

## The form

"Tell me what you think" is a Netlify form named `burrow-thoughts`, with a honeypot field named `nest`. Netlify finds it in the prerendered `build/index.html` at deploy time, so form detection must be on for the site. Submissions arrive in the site's Forms page on Netlify.

Tested on the live site on 28 November 2026: a submission sent from the page arrived in Netlify. That one came from an automated browser and Netlify filed it under spam, so look in the form's spam list as well as its inbox. Netlify emails the operator on each new submission (set on the site, 28 November 2026); one filed as spam may not send an email.

`npm run preview` answers the form's POST with a 200, so the page says "That reached me" locally when nothing was sent. Only a submission that shows up in Netlify proves it.

It also asks for a commander to suggest (`CommanderSearch`, field `commander`). As a name is typed the box asks Scryfall's public search (`api.scryfall.com/cards/search`, `is:commander`) for cards that can lead a deck, at most once per pause in typing, and shows up to seven. That request goes from the reader's browser to Scryfall and carries only what they typed. If the search cannot be reached the box is a plain text field and still sends.

## Not on the page, on purpose

- A name or an address. The page speaks as "I" and takes replies through the form.
- Search engines: `src/app.html` sets `noindex`.
