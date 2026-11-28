# Work journal

Newest first. Times in PT.

## 28 November 2026, about 4:25pm PT: full lists on the deck pages; the lid credits made true

The operator asked for the full decklist back and for the footer to be true for the circus and rats lids. On the branch `decklists`, not merged.

- Each deck page has "The full list": the commander, the hundred cards by type, a button that copies the list as text, the sideboard, and for the eight the tokens to print. The front page and the fold-outs no longer link to the lists artifact, which was private, so friends could not open it.
- Pointing at a card name, or tapping it, shows the card from Scryfall's image server. No card art is in the repo. `CARD_PICTURES` in `decks.js` turns it off. This changes the earlier rule that no Magic card is pictured; that rule was the first session's, and whether pictures stay is asked of him.
- `tools/export_lists.py` writes the lists from the workspace repo: the print path's own sleeves, sideboards and tokens for the eight, and the full-theme lists the cut decks had. Every list counts to 100. Between one and eight cards a deck have no picture address and show as plain names.
- The credits: checked against the bench's `lids.py`. Only six lids follow Keisai (birds, bats, cats, foxes, otters, Bello). The bears, mice, squirrels and frogs follow no one plate, and the circus and rats are from the freehand brush set. The footer says that now, and so does the caption under the squirrels' lid, which had also been wrong.
- Checked: `npm run check` and `npm run build` clean. The frogs and the rats at 1280 and 390 wide: no sideways scroll, no errors. The preview shows on hover at desktop width and on tap at phone width and stays on screen; the copy button put 84 lines counting to 100 on the clipboard.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, about 4:00pm PT: a page for each deck, and the four that were cut

The operator asked for a page for each deck and for the decks that were cut, which might come back some day. On the branch `deck-pages` (which also carries `docs-netlify-live`), not merged.

- `/decks/<key>` for twelve decks: the plan, each turn, what to remember, cards to look for, the words on its cards, its how-to card, and for the eight a link to the full list. Cut decks open with why they were cut. Before, next and all-decks links at the foot.
- The front page links each deck's name and lid to its page, and has a new part under the eight, "Four that were cut".
- The reasons and numbers for the cuts are from the workspace decision file on the cuts: birds 40% and bats 37% against an even 25%, 45 and 38 flyers against 8 flyers and 15 with reach in the other eight; the rats 18%, then 14% on the stronger list; the circus unmeasured and the one deck with no animal leading it. The one-line descriptions of the four cut decks are mine.
- New data: `howto.json` is now the whole file; lids for the birds and bats from `brush-keisai`, for the circus and rats from the earlier `brush` set; eight help-card pictures rendered with `render.py howto bats birds circus rats` and cropped like the others.
- Mana symbols in the how-to text are now said in words for colours too ("white and black mana").
- Also done on Netlify, at his word: an email to him on each new form submission.
- Checked: `npm run check` and `npm run build` clean; all twelve pages answer; frogs, birds, circus and the front page at 1280 and 390 wide with no sideways scroll and no errors; a link from the front page reaches a deck page.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, about 3:35pm PT: live at the-burrow.tuckerlemos.com

The operator accepted the draft as a start and chose to merge; `main` is at `42aa9c5`. He then said to do the Netlify side from the session, with the token in its environment.

- Made the Netlify site `the-burrow-decks`, linked to this repo's `main` through the GitHub App already on his account, build `npm run build`, publish `build`. Netlify built `42aa9c5` by itself; it was ready in under two minutes.
- Address: https://the-burrow.tuckerlemos.com, covered by the domain's existing wildcard certificate. Plain HTTP now redirects to HTTPS (it did not until `force_ssl` was set).
- Form detection is on and Netlify found `burrow-thoughts` with its five fields. One test sent from the live page arrived, filed under spam (it came from an automated browser in a data centre). The test was deleted.
- Not set up: any notification when a friend replies.
- This entry and the README and `CLAUDE.md` corrections are on the branch `docs-netlify-live`, not merged; they can ride with the next change.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, about 3:20pm PT: the first SvelteKit build

Rebuilt the first-draft static page (`the-burrow/` in the `workspace` repo, made by `build.py`) as a SvelteKit project, on the branch `sveltekit-site`. `main` holds only the README, `CLAUDE.md` and `.gitignore` until the operator says to merge.

- SvelteKit 3.4, Svelte 5, Vite 8, `adapter-static`, every page prerendered. SvelteKit 3 has no `svelte.config.js` (config goes in `vite.config.js`) and no `$lib` (it is `#lib`, set in `package.json`).
- Same words, sections and look as the first draft. One change: Fraunces and Newsreader are self-hosted (`@fontsource-variable`) instead of coming from Google Fonts.
- The how-to text, lid drawings and pictures are copied in; the README says where from.
- Checked: `npm run check` clean, `npm run build` clean. In Chromium at 1280 and 390 wide the page is the same height as the first draft to the pixel (6,450 and 11,259), no sideways scroll, no console errors, both typefaces loaded, the frogs' fold-out opens.
- Not checked: the form. It can only be tested on Netlify with form detection on. The local preview server answers its POST with a 200, so "That reached me" locally proves nothing.
- Not done, the operator's: link the repo in Netlify (build `npm run build`, publish `build`, both in `netlify.toml`), add `the-burrow.tuckerlemos.com`, turn on form detection.
- Open: the operator has not yet said what he thinks of the first draft's content or look.

Usage: n/a (the session reported no rate-limit status, cost or tokens).
