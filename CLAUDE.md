# CLAUDE.md

The Burrow's website: a small SvelteKit site for `the-burrow.tuckerlemos.com`. `README.md` says what is where.

- **A push to `main` deploys** (Netlify site `the-burrow-decks`, linked 28 November 2026). Work on a branch and ask the operator before merging.
- **Never run `netlify deploy`.** Deploys come from pushes to `main`. Changing the site's settings in Netlify needs the operator's say.
- **This repo is public.** No secrets, no names or addresses, nothing from the operator's other work.
- **The only card art stored here is the Burrow's own printed cards**: the 416 cards and tokens that print with art no official printing has, as printed, in `static/cards/` (the operator, 29 November 2026: "can we show the cards as they appeared and keep a table of the swaps on the bottom?"). They are stored because nobody else serves them, and the lists are meant to show the decks as they are in the sleeves. He chose all of them, twice: the 234 of 29 November, and the 416 of 30 November, told plainly that the set was wider. 45 are other people's own work (14 from Sorcery: Contested Realm, 9 from Armello, 3 from the World of Warcraft card game, 7 ArtStation pictures, 11 fan-made cards, one fan-made token); every one is credited in the table under its list, and linked where a page is on record. `tools/export_art.py` makes them; do not add to them by hand. If an artist or owner asks for theirs to come down, take it down and tell the operator.
- **The whole site waits behind one shared word** (the operator, 30 November 2026, his condition for the 416: "add a password to it", and he called it insecure himself). `Gate.svelte` in the layout asks for it; `src/app.css` hides everything else until `<html>` is `open`; a small script in `src/app.html` opens it at once in a browser that has given the word. It is a courtesy, not a lock: the pages are sent whole and this repo is public. The word is not written in this repo, only its SHA-256, in those two files. Do not take the gate off, or change the word, without his say.
- **Every other card picture comes from Scryfall** when a name is pointed at; no official printing is stored here. The pictures in `static/img/` are of cards that are ours. `CARD_PICTURES` in `src/lib/data/decks.js` turns card pictures off.
- **The look is the Burrow's own** (`src/app.css`), not the Incidental Fox kit's. One exception, at the operator's word (30 November 2026): the carousel's controls are in the kit's manner (words in Fantasque Sans Mono, eased square corners, a line and no fill, a count in the slug line), in the Burrow's colours.
- **The site builds on its own.** The how-to text, lid drawings and pictures are copies; `README.md` says where each came from. Change them at the source and copy again, not here.
- **The facts on the page come from the operator's `workspace` repo** (deck count, the games played, the state of the boxes). Check them there before changing a number.
- **SvelteKit 3**: config lives in `vite.config.js`, and `src/lib` is imported as `#lib/...`.
- **Outside hosts are named in `static/_headers`** (the content security policy). Only Scryfall's two are allowed; a new one must be added there. The printed cards in `static/cards/` are the site's own files.
- **Before a push**: `npm run check` and `npm run build` must pass.
- **Journal** code work in `docs/workJournal.md`, newest first, times in PT.
