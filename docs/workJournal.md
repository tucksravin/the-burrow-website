# Work journal

Newest first. Times in PT.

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
