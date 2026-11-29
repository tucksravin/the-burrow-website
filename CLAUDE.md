# CLAUDE.md

The Burrow's website: a small SvelteKit site for `the-burrow.tuckerlemos.com`. `README.md` says what is where.

- **A push to `main` deploys** (Netlify site `the-burrow-decks`, linked 28 November 2026). Work on a branch and ask the operator before merging.
- **Never run `netlify deploy`.** Deploys come from pushes to `main`. Changing the site's settings in Netlify needs the operator's say.
- **This repo is public.** No secrets, no names or addresses, nothing from the operator's other work.
- **No Magic card art is stored here**, and that includes the Burrow's own printed versions with other art (the operator, 29 November 2026): those are credited, linked, and shown only from where the art lives. The pictures in `static/img/` are of cards that are ours. Card pictures in the deck lists come from Scryfall when a name is pointed at; `CARD_PICTURES` in `src/lib/data/decks.js` turns that off.
- **The look is the Burrow's own** (`src/app.css`), not the Incidental Fox kit's.
- **The site builds on its own.** The how-to text, lid drawings and pictures are copies; `README.md` says where each came from. Change them at the source and copy again, not here.
- **The facts on the page come from the operator's `workspace` repo** (deck count, the games played, the state of the boxes). Check them there before changing a number.
- **SvelteKit 3**: config lives in `vite.config.js`, and `src/lib` is imported as `#lib/...`.
- **Outside hosts are named in `static/_headers`** (the content security policy). Only Scryfall's two are allowed; a new one must be added there.
- **Before a push**: `npm run check` and `npm run build` must pass.
- **Journal** code work in `docs/workJournal.md`, newest first, times in PT.
