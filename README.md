# The Burrow: the website

A small site about the Burrow: eight storybook-critter Commander decks for friends who have never played Magic, the cards made for them, and their wooden boxes. A front page, a page for each deck (the eight in the set, the eight later adds and the one that was cut), the plan of the box with its full plans (`/box`, `/box/plans`), how to play Magic and how to teach it (`/how-to-play`, `/how-to-teach`), and the computer's games (`/data`, with a page for each run at `/data/<run>`). A bar across the top of every page carries the logo and the way round. It is there to show friends and ask what they think. Meant for `the-burrow.tuckerlemos.com`.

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
| `src/routes/how-to-play/+page.svelte` | How to play at `/how-to-play`, for someone who has never played: the goal, mana, the cards, starting a game, a turn, combat, the commander, the mice's first four turns with their cards, the stack and threats for later, table manners, and guides to read. Close to the order Wizards' own teaching uses (the operator, 3 December 2026); the reference cards open large where each topic comes up |
| `src/routes/how-to-teach/+page.svelte` | How to teach it at `/how-to-teach`, for the friend who sits in on a first game: each tip names the guide it comes from, listed at the end |
| `src/lib/data/learn.js` | The two pages' data: the mice's first four turns (`turns`), a card's picture as the mice print it (`pic`), and the guides each page lists (`reading`, `teaching`), each loaded and read on 4 December 2026 |
| `src/lib/components/Mana.svelte` | Text with each mana or tap symbol ({1}, {2}, {W}, {U}, {B}, {R}, {G}, {C}, {T}: the ones the site's text uses) drawn as the card prints it; any other symbol stops the build until its picture is copied in, from `static/symbols/` (Scryfall's card symbols, copied from the workspace's `tools/commander-print/howto/symbols/`); a screen reader hears "green mana", "tap" |
| `src/routes/box/+page.svelte` | The plan of the deck box at `/box`: its sizes, three drawings, how it works, and the operator's idea for the holder (a real stump, treated, stained, probably epoxied, with a gap cut for each box) |
| `src/routes/+layout.svelte` | The bar across the top (`Nav`) and the footer, on every page, and the fade between pages (a view transition where the browser has them, a plain fade-in where it does not, nothing for a reader who asks for reduced motion) |
| `src/routes/decks/[key]/` | A page for each deck at `/decks/<name>`, seventeen in all. The address is the deck's key in the data, except the raccoons: their key is `bello` (the print path's name, after the commander) and their address is `/decks/raccoons` (`SLUG` in `decks.js`; `static/_redirects` sends the old address on). The cut deck also says why it was cut. Each of the sixteen printed decks has a bar under the site's own, floating as the page scrolls, with the commander's name and a switch between its two commanders that flips the whole page (see "Two commanders") |
| `src/routes/decks/[key]/printed/` | Every card of a deck as it prints, at `/decks/<name>/printed`, for the sixteen the print path prints (the eight and the later adds): the hundred in the sleeves (the commander first, a basic land once for each different picture with its count), the sideboard and the tokens, as large tiles (four across, three on a tablet, two on a phone) that open in the gallery. A card printed with other art is marked and shown from `static/cards/`; every other card shows the printing in the sleeve (`print` in its list), from Scryfall. A switch shows only the cards with other art. Each deck's list links to it |
| `src/routes/+layout.js` | Turns on prerendering for every page |
| `src/lib/components/` | `Deck` (one deck on the front page), `Plays` ("How it plays", a sheet opened over the front page from a deck, with Before and Next to page through the eight, and the deck page's switch between its two commanders, which stays as the decks page by; any component opens it through `src/lib/plays.svelte.js`), `HowToCard` (a deck's help card, front and back), `DeckList` (a deck's full list, sideboard and tokens, with a copy button, card pictures on pointing or tapping, and the table of cards printed with other art), `Lid` (a box lid with its drawing), `Orb` and `OrbRow` (the five colours), `ThoughtsForm` (the form), `Nav`, `Footer`, `Stump` (the logo), `Carousel` (a row to step through sideways, whole cards in view, with Before, Next and a count under it in the Incidental Fox kit's manner: the reference cards on the front page; how many show at once is `--per` on `.carousel` in `src/app.css`), `Gallery` (a card opened large over the page; any component opens it through `src/lib/gallery.svelte.js`), `Gate` (the word at the door; see "The word at the door") |
| `src/lib/data/decks.js` | The decks: name, colours and one line each, and for the cut deck why it went, joined to the how-to text and lid drawings. `decks` is the eight, `laterDecks` the later adds, `cutDecks` the cut, `printedDecks` those whose cards as printed are on the site; `allDecks` is the eight and the cut, `everyDeck` all three groups (the decks with a page, and the decks the computer's games know) |
| `src/lib/data/howto.json`, `src/lib/data/second.json`, `src/lib/data/lids/`, `src/lib/data/lists/` | Copied data; see below |
| `src/lib/assets/stump.svg`, `static/favicon.svg`, `static/favicon-48.png`, `static/apple-touch-icon.png` | The logo, and the favicon made from it: the stump in pale gilt on the card back's night |
| `tools/export_sim.py` | Copies every finished simulation run out of the `workspace` repo into `src/lib/data/sim.json` |
| `tools/check_sim.py` | After `export_sim.py` and `npm run build`: fails on any rate, range or game count on the built pages that differs from the run's `standings.json`, and on a predicted spread that differs from `fit.py` |
| `tools/export_box.py` | Copies the box's drawings and sizes, and the logo, out of the `workspace` repo |
| `tools/fetch_printings.py`, `tools/pick_printings.py` | Fetch every printing of every listed card from Scryfall into a cache you name, then pick the one whose art best suits each deck into `src/lib/data/printings.json`. Run both, then `export_lists.py`. Name decks after the cache to fetch and pick only theirs; every other deck keeps its picks |
| `tools/export_art.py` | Copies the credits and source links of the cards printed with art no official printing has out of the `workspace` repo into `src/lib/data/art.json`. With `--pictures all` or `--pictures wizards` (needs Pillow) it also copies those cards as printed into `static/cards/`; without it, no picture is copied. `--none` empties it. Run it before `export_lists.py` |
| `tools/export_lists.py` | Copies each deck's full list, and for the sixteen its second commander's hundred, out of the `workspace` repo into `src/lib/data/lists/`. Name decks (or `eight`, `later`) after the path to copy only theirs |
| `src/app.css` | The whole look |
| `static/img/` | The pictures of the cards that are ours |
| `static/cards/` | The 880 cards and tokens printed with other art across the sixteen decks, as printed. Written by `tools/export_art.py --pictures all` |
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
| `src/lib/data/howto.json` | `tools/commander-print/howto/howto.json`, whole: all seventeen decks (copied again 7 December 2026, as ordered) |
| `src/lib/data/second.json` | `tools/commander-print/howto/second.json`, whole: the second commander's full plan for each of the sixteen printed decks, in the how-to card's shape, as their second how-to cards print it (copied again 7 December 2026, as ordered). `decks.js` stops the build if it names a deck the site does not show |
| The eight deck keys in `IN_THE_SET` in `src/lib/data/decks.js` | `DECKS` in `tools/commander-print/fetch.py` |
| The five deck keys in `LATER` in `src/lib/data/decks.js` | `LATER` in `tools/commander-print/fetch.py` |
| The eight keys in `IN_THE_SET` and the later adds in `LATER` | `EIGHT` and `LATER_SET` in `tools/commander-print/fetch.py` |
| The reasons in `CUT` in `src/lib/data/decks.js` | `decisions/2026-11-28-1730-commander-cut-to-ten.md` |
| `src/lib/data/lids/<deck>.svg` | `the-bench/projects/commander-deck-carousel/art/brush-keisai/<deck>.svg`. The circus and the rats were cut before that set was drawn, so theirs are from `art/brush/`, the earlier brush set, which is not drawn over Keisai |
| `src/lib/data/lists/<deck>.json` | Written by `python3 tools/export_lists.py /path/to/workspace`. For the sixteen printed decks: the sleeve and sideboard the print path builds (`pools(later=True)` in `tools/commander-print/fetch.py`), led by the first card of the printed hundred (`decklist.hundred()`, checked against the how-to card), and the tokens in `tools/commander-print/tokens.json`; and `second`, the deck led by its second commander, built by the print path's own `decklist.second()` from `alternates.json` (or `side/<deck>/alternate.json`). For the circus: the full-theme list and sideboard in `tools/commander-sim/page/work/decks/final_page.json`; its tokens were never counted. Card types are from `decks/scry.json` beside it, the later adds' `measure/side-<deck>1/cards.json`, and Scryfall for a card on neither. Each picture is the printing in `src/lib/data/printings.json`, else the printing in the sleeve, else Scryfall's default printing; a token's is the printing the print path chose (`print` in `tokens.json`). Each card also carries `print`, the Scryfall id of the printing in the sleeve where `site-art/index.json` `printings` names one, and a basic land carries `lands`, one entry for each different picture with its count (the sleeve list's own choice, looked up in the print path's `printings.json`, else asked of Scryfall): the page of every card as it prints shows these |
| `src/lib/data/art.json` | Written by `python3 tools/export_art.py /path/to/workspace` from `tools/commander-print/site-art/index.json` (which cards), `art_swaps.json` (where each pasted picture came from), `custom.json` (the fan-made cards) and `art_round*.json` (ArtStation pages). See "Cards printed with other art" below |
| `src/lib/data/box/ORDER.md`, `parts.json`, `static/box/` | Written by the same `tools/export_box.py`: the order pack in `the-bench/projects/commander-deck-carousel/order/test-boxes/` (its instructions, every part file, `test-boxes.zip`) and `deck-box-standard.pdf`. The instructions are shown as written; do not edit them here |
| `static/symbols/` | Scryfall's card-symbol pictures (`svgs.scryfall.io/card-symbols/<X>.svg`), copied from the workspace's `tools/commander-print/howto/symbols/`, where the help cards draw them too. Add a symbol in both places |
| `src/lib/data/sim.json` | Written by `python3 tools/export_sim.py /path/to/workspace` from `tools/commander-sim/measure/<run>/standings.json` (every run that has one; `thematic1` and `muerra1` have none, so they are not shown), `lifts.json` and `relist.json` (what each rebuilt list traded, kept through later rounds), the second-commander lists against their deck's own list in the same run, and `fit.py` for `pick1`'s predicted spreads. A list is marked in the sleeve when it is, card for card and commander too, the hundred the print path builds today (`pools()` in `tools/commander-print/fetch.py`). Runs are ordered by when their standings were first committed, in PT, so the workspace clone needs its whole history (`git fetch --unshallow` in a cloud session, or the older runs take the wrong day). **Run it again whenever a run finishes**, then `tools/check_sim.py`: a new run shows on `/data`, gets its page and shows on each deck's page with no other change. Its words go in `runs.js` |
| `src/lib/data/printings.json` | Written by `tools/pick_printings.py`: for each deck and card, the printing whose art suits the deck best. The deck's own world first, then Bloomburrow, then Eldraine and Lorwyn, then any printing from Magic's own worlds; a crossover printing (Avatar, Star Trek, Marvel and the rest) only when the card has no other. These are the site's pictures, not the printer's: the print path keeps its own picks in `tools/commander-print/printings.json` |
| `src/lib/data/box/*.svg`, `facts.json` | Written by `python3 tools/export_box.py /path/to/workspace` from `the-bench/projects/commander-deck-carousel/doc-src/deckbox.py` (`fig_section`, `fig_front`, `fig_plan` and its sizes). The words on the box page are rewritten from that script's concept sheet, `deck-box-standard.pdf`; check them against it if the box changes |
| `src/lib/assets/stump.svg` | `tools/commander-print/backs/stumps/S1.svg`, the stump the operator picked for the card back (same script) |
| `static/img/full/*.jpg` | The same help cards and reference cards at the size of the cut card, 750 x 1050, for the gallery |
| `static/img/*.jpg` | The print path's renders, cropped to the cut line (36 of 822 pixels off each edge) and sized to 520 wide for help cards: `back.jpg` from `render.py backs plain`, the six reference-card sides from `render.py reference`, each deck's help card from `render.py howto <deck>` (the sixteen printed decks drawn again on 1 December 2026 with `render.py howto eight later`; the circus's is older), and each second commander's from `render.py howto2` (`<deck>-second-a.jpg` and `-b.jpg`, all sixteen, 2 December 2026). Drawn again on 7 December 2026 from the print path as ordered: the 28 sides whose words or symbols had changed were copied in, and the rest came out pixel for pixel the same. Sizes and JPEG quality as the copies here: help cards 520 wide (first cards quality 85, second cards 88), reference cards 600 wide (82), `full/` 88 and 86 |

`decks.js` also holds each deck's tagline (`TAGLINE`). Each deck's results against the computer come from `sim.json` through `src/lib/data/sim.js`.

`decks.js` stops the build if a deck has no how-to text or no lid drawing, or if `howto.json` holds a deck the site does not show. To bring a cut deck back, move its row from `CUT` to `IN_THE_SET`.

Every deck's page carries its full list. The only Magic card art stored in this repo is the cards the Burrow prints with other art, as printed (`static/cards/`, see below); the pictures in `static/img/` are of cards that are ours. With `CARD_PICTURES` on in `decks.js`, a list opens as names, and pointing at a name, or tapping it, shows the card: as printed from `static/cards/` where it prints with other art, or else its official printing from Scryfall's image server (`cards.scryfall.io`). A Names / Pictures switch turns the whole list into pictures; the choice is kept in the browser (`deck-view` in local storage) and names is the default. Every card and token has a picture. Turn `CARD_PICTURES` off and the lists are names only, with no switch.

## Cards printed with other art

The art work up to 1 December 2026 (on record in the `workspace` repo's `decisions/` and each later add's `side/<deck>/`) leaves 810 cards and tokens across the sixteen printed decks printing with a picture no official printing has (`site-art/` rebuilt at `a9163d3`, 12:40pm PT). The site stored all 810 that day: 806 with another picture set into the real card frame, the artist named at the card's foot, and 4 whole cards made by fans. Two more rendered cards, the rabbits' Make a Stand and the diggers' Ramunap Excavator, are in the print path's `cut` (printed nowhere), so `export_art.py` leaves them out. It was 234 on 29 November, 416 on 30 November, 423 for the old eight on 1 December, 809 for all sixteen that afternoon, 810 once The Pride of Hull Clade took Ambling Stormshell's snapping turtle (his pick, 1 December), and 846 after the people pass took people and kitsune out of the eight decks' art (his picks, 1 and 2 December; the workspace's `decisions/` has each round), and 855 after his own list of 25 cards for new art and turtles for the turtles deck's crabs (his picks, 2 December), and 884 once the second commanders' trial packages' cards went into the mice's, lizards' and otters' sideboards (his word, 3 December), and 885 with the otters' Roaming Throne, and 880 as the eight were ordered on 6 December 2026 (`site-art/` rebuilt for the eight by the workspace's `tools/commander-print/site_art.py` at `c8ea715`): nine came out (the mice's Cathars' Crusade and seven of the otters' sideboard cards, which only the unpicked trial packages played, and the otters' Muddle, the Ever-Changing, which prints its own painting), and four came in (the mice's Intrepid Rabbit and Warren Warleader tokens, the lizards' Thornplate Intimidator token and the turtles' Utopia Sprawl). The otters' Treasure token is now the fan-made card that prints.

The operator's ruling (29 November 2026, `decisions/2026-11-29-2103-burrow-site-cards-as-printed.md` in `workspace`): **show the cards as they print, all 234, and keep a table of the swaps at the bottom.** It replaces his ruling of that morning, to store nothing and serve the art from its source. On 30 November he chose all 416 the same way (`decisions/2026-12-01-0059-burrow-site-every-card.md`), with the whole site behind a shared word. The 809 of all sixteen decks were asked of him before merging (`decisions/` in `workspace`, 1 December 2026).

- `python3 tools/export_art.py /path/to/workspace --pictures all` (needs Pillow) writes each card as printed to `static/cards/<deck>/<slug>.webp`, 488 x 680, from the print path's renders in `tools/commander-print/site-art/`, 64.2 MB in all, and gives its credit in `art.json` a `file`. It empties `static/cards/` first. Run `export_lists.py` after it.
- A card whose credit has a `file` shows that picture wherever the list shows a card: on pointing or tapping, in the grid, in the gallery (captioned "as printed", with the artist and source). Its official picture stays in the data as `img`. Tokens are names to point at too, and show in the grid and the gallery; a token with no other art shows the printing the print path chose, from Scryfall.
- `DeckList` ends each list with "Printed with other art", a table with one row for each swap: a small official printing (from Scryfall, to compare), the card, the art's artist, the card or source the art came from, its set, and a link. 815 use art from another Magic card, digital-only Magic among them, and link to that card on Scryfall. 65 come from outside Magic: 4 fan-made cards and a fan-made token (Google Drive), 8 ArtStation pictures, 27 pictures from Sorcery: Contested Realm, 14 from Armello, 3 from the World of Warcraft card game, 1 from Grand Archive, 5 public-domain paintings (Audubon and Liljefors, linked on Wikimedia Commons), and 2 public-domain plates (Sowerby and Lear, 1872, linked at the Biodiversity Heritage Library). Most from the other games have no link on record, and the table says so. On a phone each row is a small block.
- `--pictures wizards` stores only the 753 and the table marks the other 57 "not shown"; with no `--pictures` nothing is stored and every list shows official printings. `python3 tools/export_art.py --none`, then `export_lists.py`, takes the section away. Each of these empties `static/cards/`; the pictures stay in git history.

A printed card is one file at one size, so in the gallery it is 488 x 680 where an official printing is Scryfall's 672 x 936.

## The eight, the later adds and the cut

Since 1 December 2026 (the operator, 11:09am PT: "push bears and cats to later and replace them with lizards and turtles"; the bats, birds and rats wired in at 11:35am PT) the print path prints sixteen decks in two groups, `EIGHT` and `LATER_SET` in `tools/commander-print/fetch.py`, which `site-art/index.json` repeats as `groups`:

- **The eight:** the raccoons, foxes, frogs, mice, otters, squirrels, lizards and turtles.
- **The later adds:** the bears, cats, wolves, rabbits, diggers, bats, birds and rats. Printed beside the set, not part of it. The front page shows them under "The later adds", between the eight and the cut.
- **Cut:** only the circus (28 November 2026).

All sixteen are treated alike on the site: their how-to cards, their lists as printed, their every-card page and their two commanders. `HOWTO_CARD` and `PRINTED` in `decks.js` name the decks whose how-to card pictures and cards as printed are here; a deck added to the print path later goes in them once it is rendered. The frogs' Grolnok rebuild (`tools/commander-sim/measure/frogs-grolnok1/`) is not adopted, so it is not on the site.

## Two commanders

Each of the sixteen can be led by a second commander with a small package of swaps (the operator, 1 December 2026: "do them all with the package, a double sided decklist card for each"; on the site: "I would love to flip between commander options on the site to look through everything"; and that evening: "put the toggle and commander at the top of the page, and have it float along with you to toggle whenever").

A bar under the site's own (`.cmdbar`) carries the commander's name and the switch, two buttons with `aria-pressed`. It is sticky: it stays just under the site's bar at any scroll position, its height measured by the page, and on a phone it rises with the site's bar when that tucks its second row away (`--tuck` in `src/app.css`). Jumps to a place on the page stop below both bars. Switching flips the whole page:

- the hero's tagline (`SECOND_TAGLINE` in `decks.js`, one for each deck with a second commander) and its "led by" line;
- "How it plays": the plan, each turn, cards to look for, remember and words, from `second.json` for the second commander. A deck added later without a plan there shows `plan` from `alternates.json` (or `side/<deck>/alternate.json`) and keeps the first commander's other parts, labelled as the first's;
- the full list: with the second chosen, the package is shown as "Takes out" and "Puts in" above the list, the cards new to the hundred are marked "in" in the list and in pictures, and the sideboard is the box's cards beside that hundred (the cards taken out go in, the cards put in come out). A basic land whose count the package changes is in the lists, but not marked;
- the numbers against the computer: only the lists that commander led. A list led by the second carries `trades.second` in `sim.json`; every other list is the first's. A commander with no games yet says so.

The page runs in this order (the operator, 1 December 2026: "plan > deck > numbers > how to card"): how it plays, the full list, the numbers, the how-to card, then the way to the other decks.

- the how-to card: each deck has two in the box since 2 December 2026, one for each commander, and the page and the front page's sheet show the leading commander's (`HowToCard` with `second`). The address ends `#second` while the second leads, so a link opens on it; a jump to any other place on the page leaves the commander as it is.

The second hundred is `second` in each list, built by `decklist.second()` in the print path, the same function that draws the decklist cards, so the two cannot disagree.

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
