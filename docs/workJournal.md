# Work journal

Newest first. Times in PT.

## 23 December 2026, 12:20pm PT: the eight are printed and the set is settled (branch `printed-and-set`)

The operator: "update the burrow website since things are printed and set now". Words only; no list, picture or number changed.

- **What the records say.** He received the cards by 10 December and counted them right against 608 and 562 (workspace `journal/2026-12-07-1800-cockpit-pass.md`). Nothing in the print path or the simulations has changed since the site's export of 7 December (workspace `c8ea715` is still the newest commit under `tools/commander-print` and `tools/commander-sim`), so the lists, the 880 cards as printed and the 25 runs here are already the printed ones. No export was run.
- **The front page.** The line under the title said "In the making, November 2026. Nothing is printed or cut yet, so everything here can still change." It now says the eight are printed and in hand, the set is settled, and the boxes are at the test stage. "Tell me what you think" says the first eight are printed and the later adds are not. "How the set was measured" ended "A league of the new eight is next"; it now says that league and one round of trades followed, and the eight were printed as that round left them. The later adds are "not part of the set, and none is printed yet".
- **The deck pages.** One of the eight: its hundred is "as they were printed in December 2026" (was "as they were ordered on 6 December 2026"). A later add with no line of its own: "It is not one of the eight that were printed" (was "It is not part of the set yet").
- **`/data`.** His answer and the plan's second step say the cards were in hand by 10 December, so the eight are settled as printed. `balance1`'s lists are "the lists that were printed". The third column of the table is "the eight as they were printed".
- **The boxes, which he did not name.** The front page, `/box` and `/box/plans` said two test boxes were ready to order and none had been cut. The bench's records (workspace `the-bench/projects/commander-deck-carousel/README.md` and `test-boxes-build-notes.md`) say four were cut in birch and arrived by 14 December, and two were built by 17 December. The three pages now say so, with what he said at the bench: the lid's magnet catch pleases, the walls lean too much on glue, and the goal for the next set is parts that slot together. `/box/plans` says its pack is the first drawing for two boxes and is not the one that was cut. The drawings, sizes and pack themselves are untouched; they come from `export_box.py` and the bench has not redrawn them.
- **These words are drafts in his voice.** He has not read them.
- **Checked:** `npm run check` and `npm run build` pass. `check_sim.py`: 25 runs, 283 lists, every rate, range and game count matches. The changed parts of `/`, `/box`, `/box/plans`, `/data`, `/decks/frogs` and `/decks/wolves` looked at in Chromium at 1280 and 390 wide: no errors, no sideways scroll.
- **Not changed:** the later adds' "as they will be printed", which still holds. Not tested: Safari, a real phone.

Backlog: no item for this; nothing done against the backlog.

Usage: `get_session` at 12:15pm PT returned no rate-limit status; cost n/a; tokens n/a (context usage read 0 of 400,000).

## 7 December 2026, 11:10am PT: the lists and cards as ordered on 6 December (branch `as-ordered`)

Workspace backlog item P1-39. The eight were ordered on 6 December (order one 608 cards, order two 562) and the site still showed them as they stood on 3 December. Everything here is copied from the workspace print path as it stood at the order (`8211a57`); nothing in the print path was changed to suit the site.

- **The cards as printed were stale and are rebuilt.** `tools/commander-print/site-art/` in workspace was last built before the print reviews, so its pictures and index were stale. It could be rebuilt in the cloud: a new `site_art.py` there redraws a deck's changed cards the way `print_files.py` does (workspace `c8ea715`, its own commit). The eight now have 522 pictures (were 527); the later adds' are untouched. A second run changed no file, and five cards that had not changed came out byte for byte the same.
- **880 cards as printed are stored, down from 885** (`export_art.py --pictures all`, 64.2 MB). Nine came out: the mice's Cathars' Crusade and seven of the otters' sideboard cards (Conduct Electricity, Flame Lash, Mind Spiral, Roaming Throne, Season of Weaving, Sizzling Changeling, Splash Portal), which only the unpicked trial packages played, and the otters' Muddle, the Ever-Changing, which prints its own painting. Four came in: the mice's Intrepid Rabbit and Warren Warleader tokens, the lizards' Thornplate Intimidator token and the turtles' Utopia Sprawl. The other 513 of the eight's pictures are redrawn as the print reviews left them (type lines, rules text, frames, credit lines). 815 use art from another Magic card; 65 come from outside Magic. Fan-made is 4 cards and one token: the otters' Treasure token is the fan-made card `print_files.py` prints (PsilosX), where the old index had a picture pasted from a Magic token. Armello is 14: the 15 written here before was one over (the last export had 14 too), so outside Magic was really 64 and the token makes it 65.
- **Which change each deck's list carries** (`export_lists.py`, after `fetch_printings.py` and `pick_printings.py` for the eight; no earlier pick changed):
  - **Mice:** `balance1`'s seven trades between hundred and sideboard (workspace `28fcd79`: two Swords, Embercleave, Sol Ring, Boros Charm, Season of the Burrow and Three Tree Mascot out). Cathars' Crusade, Felidar Retreat and Proud Pack-Rhino left the sideboard with the fourteen he dropped from order one (`decisions/2026-12-03-2304-*`, `7a324b5`). Tokens recounted for the package cards: two kinds of Cat, Intrepid Rabbit, Warren Warleader.
  - **Otters:** `balance1`'s six trades. Eleven sideboard cards left with the fourteen. Alania prints with the `gifts` package (`decisions/2026-12-03-2227-*`, `89402f0`), so her side of the page changed. Devil and Faerie tokens for the package cards.
  - **Foxes:** `balance1`'s four trades (Daybreak Coronet, Spectra Ward, Gryff's Boon and Eiganjo Dynastorian to the sideboard). A Rabbit token. Rune-Tail's plan as his help card now words it.
  - **Squirrels:** `balance1`'s three trades. **Raccoons:** its two (Sol Ring and Primeval Bounty out). **Turtles:** its two. **Frogs:** its eight.
  - **Lizards:** no card moved (`balance1` left them alone). Treasure, Mercenary, Shapeshifter and Copy tokens came from the second print-review pass (`f896799`). Their printings now follow `printings.json`, which gained a line for them in the reviews.
  - **Bears and cats** (later adds, not ordered) changed too: `site_art.py` now writes each deck's printings from `printings.json`, so 5 and 3 of their cards name the printing the print path picks. The bears also gained a Rust-Shield Rampager token. That came from the `tokens.py` rerun of `7a324b5`; its commit and decision record the rerun but do not name the bears.
  - The foxes, lizards, wolves, rabbits and diggers still print "no picture as printed" warnings for a few cards (later adds with no `printings.json` line, and one of the foxes' Plains). They did so before this work.
- **Copied again:** `howto.json` and `second.json` (the foxes' card names On Serra's Wings in place of Daybreak Coronet, and the rest of the reviews' wording). `taglines.json` and `static/symbols/` were already the same.
- **Help-card pictures.** All sixteen decks' help cards and the six reference sides were drawn again from the print path and cropped as before. 28 sides differ and were copied in: 20 of the eight's, three reference sides (rules b, glossary a and b) and five of the later adds' (mana symbols drawn as symbols, and the reviews' wording). The other sides came out pixel for pixel the same as the copies here, so the site's copies have always been cloud renders. The laptop's own renders, the ones printed, break a few lines differently; the words are the same (checked against the proof pages for five decks).
- **Three cards the site shows with their old words.** Viashino Racketeer (lizards), Acorn Catapult (squirrels) and Lutri, the Spellchaser (otters) print with a corrected type line or rules text but their official art, so they are not among the stored pictures and the site shows Scryfall's printing. Storing them would widen what is stored; that is his to say.
- **The data pages** (`export_sim.py`): seven runs finished since the last export: `theeight1`, `alts-eight1`, `mabel1`, `jasper1`, `alania1`, `sixteen2` and `balance1`. 25 runs now.
  - `export_sim.py` stopped on a league with no first-commander list (`alts-eight1`); fixed. A trial package for a second commander (`mice-wide`) is now filed under that commander on the deck's page, and a second-commander list is compared with the deck's list as it printed, where the run has one. The workspace clone needs its whole history, or older runs take the wrong day (README).
  - `runs.js` has words for the seven, each from its run's README and the workspace journal, with his words quoted. The summary on `/data` carries his answer for the eight (3 December) and reads `sixteen1`, `sixteen2` and `balance1` side by side. These words are first drafts in his voice; he has not read them.
  - A list that is the hundred in the sleeve today is labelled "as it prints" whatever its name (`sim.js`), so `balance1`'s lists read right.
- **Words that said the cards were not ordered yet:** the front page's "I'm about to send all this to a printer" now says the first eight went to the printer on 6 December; a deck page of the eight says its hundred is "as they were ordered on 6 December 2026". `CLAUDE.md` and `README.md` count 880.
- **Checked:**
  - Every export tool run a second time: no file of 930 changed.
  - The count. Order one is 608: the raccoons 145, the mice 168, the otters 151, the squirrels 144. Each is the site's own list: the hundred, the sideboard, the token copies shown (counters such as Radiation are not printed and not listed), and six help cards (two how-to cards, the decklist card, three reference cards). Order two's four decks are 541: the foxes 133, the frogs 133, the lizards 153, the turtles 122. The other 21 of its 562 are my faeries' extras (8 sideboard cards and 13 tokens), which the site does not show; they were counted from the print path.
  - Three cards on the built pages. Daybreak Coronet is in the foxes' sideboard, shown as printed, and Giver of Runes is in their hundred. Roaming Throne is nowhere on the otters' pages and its picture is gone. Muddle is in the otters' hundred with its official picture and no row in "Printed with other art".
  - `npm run check` and `npm run build` pass. `check_sim.py`: 25 runs, 283 lists, every rate, range and game count matches.
  - The eight deck pages and their "every card as it prints" pages in Chromium at 390 and 1280 wide: no errors, no sideways scroll, no missing picture; 65, 74, 53, 78, 66, 67, 58 and 61 cards as printed. `/data`, three run pages and the front page looked at too.
- **Seen, not changed:** on a phone a comma can start a line in the sideboard's list of names. It was so before.

Backlog: P1-39 done when this merges

## 3 December 2026, 10:20pm PT: How to play, a second five-lens review (branch `how-to-play-2`)

- The operator, as the first version merged: "do another 5 lens review". Five new reviewers, the same lenses. Fixed here:
- **Rules:** the commander's return said "put it there instead" (the hand or deck, backwards); commander damage now plainly comes off your life too; sorceries are main-phase only, and so are creatures, artifacts and enchantments; planeswalkers can be attacked and blocked for; you lose at 0 life or below; the hundred allows cards that say any number.
- **A beginner's reading:** which basic land makes which colour; attackers stay tapped, so keep someone home; cast, library and exile defined; "fight" (a game word of its own) no longer used for combat; both hands face up, said the same on both pages; life as a clock put plainly.
- **The example:** turn 3 draws; attacks name their opponent; Mabel has haste, said, and why she waited anyway; equip, target and the Hero's counter each get a sentence; her unblocked 5 counts as commander damage; Command Tower and Cragflame shown on turn 3.
- **Sources:** each guide cited by its own name (Verhey, Duke, Tiernan, Irving, EDHREC by article), with EDHREC's rules and threat articles added where the tips come from; the stack, land and second-game lines no stronger than their sources; Verhey's "know your audience", details as they ask, assume they know nothing, celebrate small wins and keep the same deck added.
- **Code:** the menu's labels shorten on a phone ("Decks", "Play" …) with their full names for screen readers; the header link inks on paper; an unknown symbol stops the build instead of showing braces; the last CSS override and dead classes gone; README covers the pages and `static/symbols/`; this journal's dates.

## 3 December 2026, 9:10pm PT: How to play, and How to teach it (branch `how-to-play`)

- The operator: "add a 'how to play magic' page, look up references and resources for how others teach it and stay on them". He chose two pages, one for the new player and one for the friend who teaches, the worked example on the mice, and a short list of outside guides (workspace `decisions/2026-12-04-1822-burrow-how-to-play-page.md`).
- `/how-to-play` follows, close to, the order Wizards' own teaching uses (Gavin Verhey, How to Teach Magic, 2017): the goal, mana, the kinds of card, starting a game, a turn, combat, then the commander, the mice's first four turns with their cards (`src/lib/data/learn.js`), the stack and threats for a second game, table manners, and six guides. The reference cards open large where each topic comes up.
- `/how-to-teach` gathers what Verhey, EDHREC, Star City Games, Card Kingdom, Wizards' "Ten Beginner Mistakes" and PlayGroup say; each tip names its guide, and one with none is the Burrow's own. Nine guides at the end, each loaded and read that evening. The Command Zone and Tolarian videos were not loaded, so they are left out.
- **A five-lens review** at his word (rules, the worked example, the sources, a beginner's reading, the code): fixed before the merge. Turn 4 no longer says Mabel needs haste (she waited a turn); blocking is only of creatures attacking you; the end of a turn discards to seven; a commander's return covers hand and deck; {2} is paid with any mana; the mulligan is in plain steps; setup comes before the turn; game length is PlayGroup's hour, not "one to two hours"; the Verhey pieces are cited once; an unsupported citation is gone; the header link on the teaching page is readable; "How to play" shortens to "Play" on a phone so the menu fits; the new CSS no longer overrides older rules; lands show the sleeve's printing; symbols read aloud in words.
- "How to play" is in the menu, and the home page's "Your first game" links to it. `{R}` joined the symbols.

## 3 December 2026: mana and tap symbols drawn as the card prints them (branch `mana-symbols`)

- The operator: "please do the symbols everywhere", after the print path's help cards got them (workspace 05dc1c3). The page used to say mana in words ("2 mana plus green"). Now `Mana.svelte` draws each {2}, {G}, {T} and the rest as its symbol, from `static/symbols/` (Scryfall's card-symbol pictures, copied from the workspace's `tools/commander-print/howto/symbols/`). Used in the plan, each turn, remember, cards to look for and words on each deck's page and in the carousel, and in the tokens' text under each list. `decks.js` no longer turns symbols into words.
- The pictures of the printed how-to and reference cards on the site are copies of the print files, so they show the symbols once the laptop redraws them and they are copied again.
- Checked: `npm run check` and `npm run build` pass. The built squirrels page carries the symbols, and none of the text in braces is left. A test page in Chromium drew them at text height.

## 2 December 2026, 7:20pm PT: every card at one size in the large view (branch `gallery-same-size`)

- The operator: "why are some cards different sizes than others in the inspect/lightbox area". The large view showed each picture at its own size: the cards as printed are 488 x 680 (`static/cards/`), Scryfall's large pictures 672 x 936, so on a big screen ours were smaller. `.gallery .stage img` now sets the height (the screen's, at most 936px) with the card's shape, so every card fills the same box. Ours are drawn up from 488 wide, so a little softer at full size.
- Also: the fox's second line read as if the foxes had 40 life (the operator: "rune-tail, summary line reads like it gives fox creatures 40 life"). Now: "You start at 40 life, so Rune-Tail flips at once and no damage can touch your creatures."
- Also: the lizards' tagline ran into the turtles' column on the home page (his screenshot). Each tagline now carries its length (`--n`), and its size is the column's width over that length, so a long line shrinks to fit. Checked 51 taglines on the home page and four deck pages at 1440, 1024 and 390 wide: none passes its column.
- Checked: `npm run check` and `npm run build` pass. In Chromium, both sizes of picture came out 672 x 936 at 1600 x 1100 and 374 x 521 on a 390-wide phone.

## 2 December 2026, 6:05pm PT: the trial packages' cards in the sideboards; the mice's second commander takes `wide` (branch `package-cards-sideboard`)

- The operator: "for now throw all these into the sideboard and put them on the website, edit the alt commander decklists based on what the runs have found so far". Every card the nine trial packages add is in its deck's sideboard (workspace `added.json`): the mice 38, the lizards 31, the otters 32. They carry his art picks. Three mice cards that only the losing `counters` package used came out, so print order one fits 612 (his pick).
- Mabel, Valley Hero (the mice) now leads with `wide`, the best of four in `mabel1`. The lizards and otters keep their packages until `jasper1` and `alania1` are on the workspace's `main`.
- 884 cards as printed, 65 from outside Magic. Checked: `npm run check` and `npm run build` pass. Merged at his word.

## 2 December 2026: changed card pictures load fresh; the foxes as they now print (branch `fresh-card-pictures`)

- The operator saw the foxes' old kitsune on the site after the people pass had gone live. The cause: the files in `static/cards/` are cached for a week under their names (`static/_headers`), and a repainted card keeps its name. `export_art.py` now ends each picture's address with `?v=` and a short hash of the picture, so a changed picture is a new address. The live files themselves were right.
- The re-export also brings in the fox's toned-down list (workspace `a4f683e`): Essence Channeler, Lifecreed Duo, Vulpikeet and Carrot Cake into the hundred, and eight cards out to the sideboard.
- Checked: `npm run check` and `npm run build` pass.

## 3 December 2026: his taglines, a Flip button for flip cards, the bar on every deck (branch `taglines-flip-circus`)

- **Taglines:** his new words for twelve commanders, among them "Sorcerous slaps!" and "Again! Again! Again!" (2 December). `decks.js` now reads every tagline from `src/lib/data/taglines.json`, a copy of the workspace's `tools/commander-print/howto/taglines.json`, so the decklist cards and the site carry the same words.
- **Flip cards:** at his word ("for flip cards on the site, they should have a flip button"). `export_lists.py` marks a Kamigawa flip card with `flip` (a two-part type line, and rules text that flips it). The foxes' Rune-Tail and Kitsune Mystic are the only two. In the pictures view a Flip button sits under each; the large view has one at its top left. Each turns the card a half-turn.
- **The bar on every deck:** at his word ("I should also be able to still click forward from the circus"). The bar now shows on a deck with no second commander, with the leader's name and the previous and next decks.
- **Checked:** `npm run check` and `npm run build` pass. In Chromium: the circus's links go to the rats and the frogs; the otters' taglines switch with the commander; Rune-Tail turns over in both views.

## 2 December 2026, about 11:00pm PT: the hero line follows the switch; previous and next in the commander bar (branch `deck-switch-polish`)

- At the operator's word ("the hero description has to also change when you switch the commander"), the line under the deck's name now changes with the switch. `SECOND_LINE` in `decks.js` holds one line per printed deck for the second commander: first drafts from second.json, in the lines' voice, for him to approve. A build-time check requires one for every printed deck.
- At his word ("on the led by toggle under the nav for the deck pages, add next and previous deck buttons like we have at the bottom of the page"), the commander bar now has previous and next deck links at its end. They show deck names on a wide screen and arrows below 1100px. The bar shows only on decks with a second commander, which is every printed deck.
- Checked: `npm run check` and `npm run build` pass. In Chromium at 1280 and 390 wide, on the foxes, the line switches to Rune-Tail's and back, the links go to the squirrels and the lizards, and nothing wraps.

## 2 December 2026, about 6:45pm PT: people and kitsune out of the eight decks' art (branch `people-out-of-the-art`)

- At the operator's word (the workspace brief `briefs/2026-12-01-2110-burrow-people-out-of-the-art.md`), every card in the eight decks whose art showed people, and the foxes' kitsune, was repainted with his pick, deck by deck, on the review page. The rounds are in the workspace's `decisions/` (2026-12-01-2145 to 2026-12-02-0229).
- `tools/export_art.py <workspace> --pictures all` and `tools/export_lists.py <workspace>` were rerun. Only the eight decks' lists and `art.json` change. There are now 846 cards printed with other art (was 810), and 63 of them use art from outside Magic.
- New outside sources, each credited and linked in `export_art.py`'s `BY_HAND`: galien's fox (ArtStation, his find), five public-domain paintings (John Woodhouse Audubon, 1845; Bruno Liljefors), Sorcery's Arctic Fox, and Grand Archive's Foraging Fox.
- `npm run check` and `npm run build` pass. Not merged: a push to `main` deploys, and the new cards as printed are asked of him first.

## 2 December 2026: a #second link showed the first commander's how-to card pictures

Found on the live site after `second-howto-cards` merged: `/decks/bears#second` showed Goreclaw's plan but Ayula's how-to card pictures. The page read `#second` in `$effect.pre`, which runs during hydration. The prerendered page is the first commander's, and Svelte does not correct an `<img src>` that differs at hydration (text and links it does correct), so the pictures stayed the first card's. My earlier test switched by clicking, after hydration, so it never saw this. The page now reads the address in `$effect`, after hydration, so the second commander arrives as an ordinary update.

On the branch `hash-second-card`. Checked: `npm run check` and `npm run build`; in Chromium, every one of the sixteen pages opened at `#second` shows the second card's pictures and links with the switch pressed; the commander-bar suite passes.

Backlog: none.

Usage: rate limit `allowed` (seven-day window, not in overage); cost and tokens n/a.

## 2 December 2026: a second how-to card for every deck

The operator: "yes, make second how-to cards for all sixteen". In `workspace`, `howto/second.json` now holds a full plan for all sixteen second commanders, and `render.py howto2` draws each as a second how-to card.

On the branch `second-howto-cards`:
- `src/lib/data/second.json`, copied again: the later adds now have full plans, so their pages no longer fall back to the one-line plan.
- The pictures: the sixteen second cards, cropped to the cut line and sized as the first ones (`static/img/full/<deck>-second-{a,b}.jpg` at 750 x 1050, `static/img/<deck>-second-{a,b}.jpg` at 520 wide, and their WebPs from `make_webp.py`), 96 files. No other picture changed.
- `HowToCard` takes `second`. The deck page and the front page's sheet show the leading commander's card, and say the box holds one for each commander. The build stops if a printed deck has no second plan.

Checked: `npm run check` and `npm run build`. In Chromium, on all sixteen pages: switching shows the second card's pictures, which load; the gallery opens the second card; the plan is the full one. The sheet swaps its card too. The commander-bar suite passes.

Backlog: none.

Usage: rate limit `allowed` (seven-day window, not in overage); cost and tokens n/a.

## 2 December 2026: the turtle's lid without antlers

The operator: "remove the antlers from the wood drawing of the turtle". The bench's `brushkeisai.py` took the Pride of Hull Clade's antlers off (kept there as the option `turtles-antlered`). `src/lib/data/lids/turtles.svg` is copied again from `the-bench/projects/commander-deck-carousel/art/brush-keisai/turtles.svg`, on the branch `sheet-switch` beside the sheet's switch. The credit still holds: the turtle follows Keisai's walking turtle.

Checked: `npm run check` and `npm run build`; the turtles' page shows the plain turtle.

Backlog: none.

Usage: rate limit `allowed` (seven-day window, not in overage); cost and tokens n/a.

## 2 December 2026: the commander switch on the front page's "How it plays" sheet

The operator: "add the switch to the front page sheet too". On the branch `sheet-switch`: the sheet has the deck page's pill switch under the deck's name. Choosing the second shows that commander's tagline, "led by" line, plan and turns. The choice stays as Before and Next page through the eight, so all eight seconds can be read in a row. The link to the deck's page carries `#second`. The how-to card says it is the first commander's.

Both switches now name the mice's commanders in full ("Mabel, Heir to Cragflame" and "Mabel, Valley Hero"), where they had read "Mabel" and "Mabel" (`switchNames()` in `decks.js`).

Checked: `npm run check` and `npm run build`. In Chromium at 1280 px and iPhone width: the switch by keyboard, then Next through all eight, keeping the second, with no sideways scroll and no script errors. The commander-bar suite passes on all sixteen printed decks.

Backlog: none.

Usage: rate limit `allowed` (seven-day window, not in overage); cost and tokens n/a.

## 1 December 2026, 3:55pm PT: a tagline for each second commander

The operator: "there need to be different taglines for the different commanders also". On the branch `commander-taglines`: `SECOND_TAGLINE` in `decks.js`, sixteen first drafts written from each second commander's plan, and the hero shows the leading commander's. The build stops if a printed deck has none. The first commanders' taglines are unchanged.

Checked: `npm run check` and `npm run build`; in Chromium, all sixteen pages' taglines flip with the switch and back, with no script errors.

Backlog: none.

Usage: rate limit `allowed` (seven-day window, not in overage); cost and tokens n/a.

## 1 December 2026, 3:40pm PT: the deck page in a new order, and the numbers per commander

The operator: "numbers should go last on the deck pages", "the how to card also", "plan > deck > numbers > how to card. and the numbers should be per commander after tonights run".

On the branch `deck-page-order`:
- The deck page now runs: how it plays, the full list, the numbers, the how-to card, then the way to the other decks. The cut deck keeps "why it was cut" first.
- "How it did against the computer" follows the commander bar. It shows only the lists that commander led (a second commander's list carries `trades.second` in `sim.json`), says who leads, and says so when that commander has no games yet. The "hundred in the sleeve is none of these" note is the first commander's only. A run that played only one commander's lists drops out of the other's numbers.
- Today the second commanders' numbers are one run each, `pick1`, for the raccoons, foxes, frogs, mice, otters, squirrels, bears and wolves; the rest have none. Tonight's `theeight1` plays no second-commander list (`measure/theeight1/README.md` in `workspace`), so it adds only first-commander numbers. When a run with second-commander lists lands, `export_sim.py` brings them in and the page splits them with no other change.

Checked: `npm run check` and `npm run build`. In Chromium, all seventeen deck pages: the sections are in the new order, and the numbers change with the switch. The commander-bar checks pass again on all sixteen printed decks at 1280 px and iPhone width, twice. One snag, in the test only: a jump to `#list` sent within a third of a second of switching was cancelled while the page settled, so the test now waits a second after switching. A reader can't move that fast.

Backlog: none.

Usage: rate limit `allowed` (seven-day window, not in overage); cost and tokens n/a.

## 1 December 2026, 3:05pm PT: the foxes' one-line plan, copied again

The operator asked for the foxes' one-liner in `alternates.json` to be fixed: it said "keep your life at 30 or more", but Rune-Tail stays turned over once it has turned. Fixed in `workspace`, then `export_lists.py ... fox` here; the only change is `second.plan` in `lists/fox.json`. No page shows that line for the eight since the commander bar (they show the full plan), so nothing visible changes.

Checked: `npm run check` and `npm run build`. Merged at his word (`decisions/2026-12-01-2319-burrow-site-fox-plan-line.md` in `workspace`), about 3:20pm PT.

Backlog: none.

Usage: rate limit `allowed` (seven-day window, not in overage); cost and tokens n/a.

## 1 December 2026, 2:35pm PT: a floating commander bar, and the second commanders' plans

The operator: "write a plan for both versions of the deck for each of the 8 and put the toggle and commander at the top of the page, and have it float along with you to toggle whenever" (brief `briefs/2026-12-01-2350-burrow-site-two-commander-pages.md` in `workspace`). Its Verify held: the switch sat only above the full list, and "How it plays" showed only the first plan.

On the branch `commander-bar`:
- `src/lib/data/second.json`, copied from `workspace`: the second commander's full plan for each of the eight, in the how-to card's shape. `decks.js` shapes both plans with one function (`plays()`) and gives each deck `secondPlan`.
- The deck page: a bar under the site's own, sticky, with the commander's name and the two-way switch (real buttons, `aria-pressed`). It measures the site's bar to sit flush under it and, on a phone, rises with it when its second row tucks away (`--tuck`, now one value in `src/app.css`, used by both). Switching flips the hero's "led by" line, "How it plays" and the list. A later add shows its one-line plan and keeps the first commander's other parts, labelled as the first's. The how-to card pictures say they are the first commander's while the second leads. The old box above the list keeps its swaps lists and gives up its switch; the old switch rules are gone from `app.css`. `#second` still opens on the second, and a jump to any other place on the page no longer resets the commander (the first try did; the check caught it).
- Jumps to a place on the page stop below both bars (`scroll-padding-top` while the bar is on the page).

Checked: `npm run check` and `npm run build`. In Chromium, all sixteen printed decks at 1280 px and at iPhone 13 width: the bar sits flush under the site's bar at the top, at the list, after switching and at the foot of the page; switching by keyboard (Enter) flips the plan, the led-by line, the bar's name and the "in" marks; `#second` opens on the second; a jump to `#list` lands below the bar; no sideways scroll; no script errors. The cut deck has no bar. No art file touched.

Merged at his word ("merge as it is", `decisions/2026-12-01-2222-burrow-site-commander-bar.md` in `workspace`), about 2:50pm PT: `main` fast-forwarded to the branch, live within about 30 seconds.

Backlog: none.

Usage: rate limit `allowed` (seven-day window, not in overage); cost and tokens n/a.

## 1 December 2026, 3:55pm PT: the lizards' Jasper Flint package, eight cards

The operator: the lizards "don't actually have an alt deck yet, all it does is switch to jasper flint, which doesn't really play with the deck as written". He chose an eight-card package (`decisions/2026-12-01-2143-burrow-lizards-jasper-package.md` in `workspace`):
- Out: Pygmy Pyrosaur, Bellows Lizard, Lagac Lizard, Lathnu Sailback, Thresher Lizard, Thorned Moloch, Sigiled Skink and Grotag Thrasher.
- In: Laughing Jasper Flint and every black-red outlaw lizard the deck didn't have: Rampart Crawler, Riveteers Requisitioner, Pyrotechnic Performer, Viashino Racketeer, Hellspur Posse Boss, Graywater's Fixer and Mezzio Mugger.

That gives 21 outlaws under Jasper, up from 14. The package isn't measured yet.

On the branch `lizards-jasper-package`: `export_lists.py ... lizards` only. The second hundred and the sideboard now carry the package (16 in the sideboard). The new cards show official printings; six of those paintings show people and are in the repainting brief. The foxes keep Rune-Tail, at his word.

Checked: `npm run check` and `npm run build`.

Backlog: none.

Usage: rate limit `allowed` (seven-day window, not in overage); cost and tokens n/a.

## 1 December 2026, 1:45pm PT: The Pride of Hull Clade prints a snapping turtle

The operator: the Pride's art (the antlered crocodile-turtle in a doorway) is "a little too hardcore for this theming"; then "looking for a snapping turtle i think". From the unused Magic turtle paintings, checked by illustration against all 1,466 in use, he picked Ambling Stormshell's second painting (Tarkir: Dragonstorm, Carlos Palma Cruchaga): an alligator-snapper in a storm (`decisions/2026-12-01-2055-burrow-pride-painting.md` in `workspace`). On the branch `pride-stormshell`.

- In `workspace`: the swap in `art_swaps.json` (standard 2015 box, default credit box, which covers the old artist line cleanly), and the card rendered here with `artswap.swap()` into `site-art/turtles/the-pride-of-hull-clade.jpg`, listed in `site-art/index.json`. `side/crosscheck.py` finds no new clash; its one clash is the rabbits' own (Valley Questcaller pastes Claim Jumper's painting, and Claim Jumper also prints).
- Here: `export_art.py --pictures all` and `export_lists.py ... turtles`. One new picture; the other 809 came out byte for byte the same. 810 cards as printed; 753 with Magic art.
- Not done here: the print file. `print_files.py turtles` on the laptop paints it from the same `art_swaps.json` entry.

Backlog: none.

Usage: rate limit `allowed` (seven-day window, not in overage); cost and tokens n/a.

## 1 December 2026, 12:35pm PT: all sixteen decks as they print, the new eight, and a commander switch

From the brief `briefs/2026-12-01-2045-burrow-website-sixteen-decks.md` in `workspace` (his words: "are all these art decisions on the website? ... I would love to flip between commander options on the site to look through everything"). Verify line first: `art.json` held only the old eight, so the work stood. First on the branch `sixteen-decks` from `main` at `8171dd6`; rebased onto `5e53742` as `sixteen-decks-2` (a force-push of the old name was refused; `sixteen-decks` is stale) once `new-eight` and `pill-text` were merged by another session (12:30pm PT). Where the two overlapped, the merged words and structure stayed (`LATER_STATUS`, `HOWTO_CARD`, `PRINTED`, `OG`, the front page, the bats' line); this branch widens `HOWTO_CARD` and `PRINTED` to every deck and adds the exports, the how-to cards and the switch. Lists exported again after the rebase, with that branch's `printings.json`. Not merged: asked first.

- **The exports, for all sixteen.** `export_art.py --pictures all` from `site-art/` at `a9163d3`: 809 cards as printed in `static/cards/`, 59.2 MB (was 423, 30.3 MB). 57 are other people's own work (27 Sorcery, 16 Armello, 3 WoW, 7 ArtStation, 4 fan cards); was 41. `export_art.py` now skips a render the print path marks `cut` (the rabbits' Make a Stand, the diggers' Ramunap Excavator). `export_lists.py` treats the sixteen alike (no more `pending`), takes the commander from `decklist.hundred()` checked against the how-to card, gives a card new to its sleeve Scryfall's default picture, and writes `second` for each deck from `decklist.second()`. `howto.json` copied again.
- **How-to cards for all sixteen**, drawn here with `render.py howto eight later` (Chromium is in the container) and cut to the site's sizes as the README says. The frogs' new render matched the site's old one exactly. The lizards, turtles, wolves, rabbits and diggers had none; the bats', birds' and rats' were of their old lists. The renderer left some words off to fit, as it does for print (lizards: ward, haste; turtles: flash; and others).
- **Groups** came with `new-eight`. This branch adds: the later adds' note on the front page names the how-to cards and two commanders, and the form's "bring back" question offers the later adds as well as the circus.
- **The every-card page and link** for all sixteen.
- **The commander switch** on each of the sixteen deck pages ("Two ways to lead it"): the plan for each, "Takes out" and "Puts in" with counts, the cards new to the hundred marked "in" in names and pictures, the sideboard as the box holds it, `#second` in the address.
- **The data page's open question**, at his word mid-session ("after all this, update the data page with the next open question, and how we'll solve it for these sixteen decks"). "Which eight print first" moved to what the runs settled (his 11:09am ruling). The new question: how close to even the sixteen should be under either commander, with his goal quoted (his message ended "perfect balance is the goal, experiencing magic from an easy baseline is"; I read in a [not] and marked it), and a five-step plan: an 18 to 32% band as a working target (my figure, from a single rate's ±7 points, not his), tonight's `theeight1`, a league for the later adds, both commanders inside the band but not equal, small trades with the traded cards kept in the sideboard. It names the eight second commanders not yet played (lizards, turtles, cats, rabbits, diggers, bats, birds, rats). `SO_FAR` gained `goal` and `plan`; the options list shows only when it has any.
- **Not done:** `export_sim.py` here dated every run to one moment, because this `workspace` clone is shallow and the tool orders runs by commit time; I put `sim.json` back. Run it on a full clone. The "in the sleeve" marks on run results still follow the old eight's lists. The new eight's league plays tonight. Share pictures (`static/og/`) are as `new-eight` left them.
- Checked: `npm run check` (0 errors), `npm run build`, `check_sim.py` (18 runs, 204 lists match). In Chromium at 1280 px and iPhone 13 width: every deck page loads with no script error or 404, all sixteen switches change the commander and mark the package, every how-to card shows, all sixteen every-card pages answer 200.

Merged to `main` at his word (AskUserQuestion, about 12:50pm PT: "Merge as it is"; `decisions/2026-12-01-2034-burrow-website-sixteen-decks-merge.md` in `workspace`), as a fast-forward from `5e53742` to `15acb0e`. Check and build passed before the push. Live about 40 seconds later: `/decks/lizards/printed` and `/img/lizards-a.webp` answer 200. The stale branch `sixteen-decks` is still on GitHub; delete it when convenient.

Backlog: P1-7 done by this merge.

Usage: rate limit `allowed` (seven-day window, not in overage); cost and tokens n/a (`get_session` returned none).

## 1 December 2026, 12:55pm PT: the pill buttons' words, from the font

The operator: "pill buttons still have text off center, now it's low. You have to look at the actual font to get these right not just center the element", then "looks good in the nav but not the hero". On the branch `pill-text`.

- **Measured in Chromium with Newsreader loaded** (canvas text metrics on the served font, checked against the pixels). The hero buttons at 16px over 8px had their capitals 0.6px low, but the middle of their capitals and x-height together 1.8px low; the words are mostly lowercase, so they read low. The nav pill on a phone measures 0.2px and 0.9px.
- **The belief corrected.** The entry of 30 November, 7:06pm PT, centred the capitals by eye from pixels; centred on the capitals alone (my first try here, 0.2em more padding on top than below, from the font's own figures: baseline 0.735em down a 1em box, capitals 0.67em), the words read 1.6px high. The midpoint of capitals and x-height is the line the eye takes.
- `.btn` now has 0.28em more padding on top than below (`calc(12px + 0.14em)` over `calc(12px - 0.14em)`), and `.everylink .btn` the same at its size; heights unchanged. The midpoint now sits 0.3px off, the capitals 0.9px high. The nav pill was not touched.
- Only Chromium is on the cloud machine, so Safari was not measured.
## 1 December 2026, 12:40pm PT: the new eight

The operator's eight of 11:09am PT ("push bears and cats to later and replace them with lizards and turtles"; `EIGHT` and `LATER_SET` in `fetch.py`), and the bats, birds and rats back as later adds (11:35am PT). He chose to switch the site now, before the laptop renders the new eight (`decisions/2026-12-01-2013-burrow-website-new-eight.md` in `workspace`). On the branch `new-eight`.

- **Groups.** The eight: frogs, raccoons, mice, otters, squirrels, foxes, lizards, turtles. The later adds: bears, cats, wolves, rabbits, diggers, bats, birds, rats. Cut: the circus.
- **What only the laptop can make,** flagged per deck in `decks.js`: `HOWTO_CARD` (how-to card pictures that match the list) and `PRINTED` (cards as printed, and the every-card page). The lizards and turtles have neither yet, so "How it plays" shows their words with a line that the card's picture follows. The bears and cats keep both. The bats, birds and rats have neither: their old how-to pictures are of their old lists. `OG` names the decks with a share picture of their own.
- **The bats, birds and rats** are exported from their side decks (`export_lists.py bats birds rats`, their printings picked for them alone; no other deck's picks changed). `howto.json` is copied whole again; only those three entries changed.
- **Words.** The front page's history (started as twelve, four cut), the "Later adds" and "cut" notes, and the measuring section say what is true now. A line that the computer could not play the frogs or otters went: later leagues played all sixteen live decks (`sixteen1`). The circus lost "With it gone, no deck in the set is black and red": the lizards are black and red.
- Checked: `npm run check` and `npm run build` clean. In Chromium at 390 and 1280 wide every group's pages render, with no broken picture, sideways scroll or console error, and the front page shows the decks in the new order.

Usage: rate limit `allowed_warning` (seven-day window); cost n/a.

## 1 December 2026, 11:32am PT: the wolves' lid, running

The operator had the wolf tried again from references he chose; he picked a running wolf on an 1890 natural-history card. Drawn on the bench (`brushkeisai.py`, journal in `the-bench/docs/workJournal.md` in `workspace`). Blind readers called it "fox, running" (7, 6) with wolf second, and he took it anyway. On the branch `running-wolf`: its lid drawing, and the footer's credit (the wolves no longer follow Keisai) and `README.md` to match. Checked: `npm run check` and `npm run build` clean. Merged to `main` at his word (AskUserQuestion, 11:36am PT; `decisions/2026-12-01-1927-burrow-running-wolf-merge.md` in `workspace`).

Usage: rate limit `allowed_warning` (seven-day window); cost n/a.

## 1 December 2026, 11:12am PT: Squirrel Girl's fan card taken down; the bears' Food token credit repointed

The operator, after the squirrels' re-export below: "repoint the bears' Food token id the same way, remove squirrel girl". On the branch `art-tidy`, from `main` at `7afea7d`.

- **Squirrel Girl's fan card is gone.** I deleted `static/cards/squirrels/the-unbeatable-squirrel-girl.webp` (by KeithCubes) and removed its credit from `art.json`. No list showed either one after the squirrels' re-export. The site now stores 423 cards as printed. 41 are other people's own work, including 5 fan-made cards. `CLAUDE.md` and `README.md` say so, and so does the README's size, now 30.3 MB. The next `export_art.py` run after `site-art/` is rebuilt leaves her out on its own: she is in `cut` there, with no render.
- **The bears' Food token credit** now names printing `6f1077f8`, the token's base printing in `art_swaps.json` since `bab1ddb`, instead of `d0e54f01`. This is the same hand repoint as the squirrels' Human Soldier token, so a later bears re-export keeps its picture. I did not re-export the bears' list: it still shows the token as printed, with the old comparison printing.
- **The bears cannot be re-exported here.** `export_lists.py` for the bears stops on four cards with no picture as printed: Galewind Moose, Hivespine Wolverine, Rust-Shield Rampager and Fecund Greenshell. `workspace` commit `860074a` ("The eight: lizards and turtles in, bears and cats to the later adds, at his word") changed the eight. The site does not follow that yet: it still shows the bears and cats in the eight, and the lizards and turtles as later adds. That needs its own job. I restored the bears' list the failed run had written.
- **Not changed:** every list (the squirrels' re-export came out the same) and the run history on the data pages, which still names Squirrel Girl where she played.
- Checked:
  - `npm run check` and `npm run build` are clean.
  - The build has 423 cards in `build/cards/` and no Squirrel Girl file.
  - The squirrels' `printed/` page still reads 54 pictures not an official printing's, and the bears' 52, as before.

Merged to `main` at his word (AskUserQuestion, about 11:13am PT: "Merge now"; `decisions/2026-12-01-1912-burrow-website-art-tidy-merge.md` in `workspace`), as a fast-forward of `main` at `7afea7d`. Check and build passed again before the push.

Backlog: none.

Usage: rate limit `allowed_warning` (seven-day window, not in overage); this session so far $2.64, 91 input and 25,887 output tokens, 6.62M cache read, 99,645 cache write (`get_session`).

## 1 December 2026, 11:03am PT: the rabbits' lid redrawn, without a bow

The operator had the wolf and rabbit started again from the top, then: "I like the rabbit but remove the bow". The rabbits' lid is now the bench's sitting hare with its ears up and no bow (blind readers 9 and 9). The wolf's one more try (Voja's saddle) did not read, so the standing profile wolf of the entry below stays. Bench journal: `the-bench/docs/workJournal.md` in `workspace`. Checked: `npm run check` and `npm run build` clean.

Merged to `main` at his word (AskUserQuestion, 11:04am PT; `decisions/2026-12-01-1901-burrow-later-lids-merge-2.md` in `workspace`).

Usage: rate limit `allowed_warning` (seven-day window); cost and tokens as in the bench journal.

## 1 December 2026, 10:55am PT: the later adds' lid drawings

The operator: "draw for the later adds". The five lids were drawn on the bench (`workspace` `main`, `the-bench/projects/commander-deck-carousel/doc-src/brushkeisai.py`, journal in `the-bench/docs/workJournal.md`): the brush over Keisai, each with its commander's prop where blind readers named it. On the branch `later-lids`.

- The five SVGs are copied as the others are, from `art/brush-keisai/<deck>.svg`, into `src/lib/data/lids/`. No code changed for them: `lid()` in `decks.js` finds a drawing and the bare-wood lid is gone.
- The footer's lid credit now names the later adds: the rabbits and turtles follow Keisai's animals, and the wolves take his wolf's head, the lizards his dragon and the diggers his walking bear. The footer is on every page, so this is the one change the eight's pages show.
- `README.md` and the comments in `decks.js` say the lids exist.
- Checked: `npm run check` and `npm run build` are clean. In Chromium at 390 and 1280 wide the front page shows five drawn lids and no blank one, a later add's page shows its lid, there is no sideways scroll, and there are no console errors.

Backlog: none (the operator's own ask, not a backlog item).

Usage: rate limit `allowed_warning` (seven-day window); $10.68 and 82,367 output tokens for this session to 10:45am PT, from `get_session`.

## 1 December 2026, 10:30am PT: the squirrels' list re-exported (Thornvault Forager in, Squirrel Girl out)

Found, not fixed, in the league-report entry below: the site's squirrels list still had The Unbeatable Squirrel Girl in its hundred and Thornvault Forager in the sideboard. The print path has had them the other way round since `c4bbe8c` in `workspace` (`squirrels-art2`, adopted in `adopted.json`; Squirrel Girl in `cut.json`, Thornvault Forager in `added.json`). On the branch `squirrels-thornvault`, from `main` at `8f2f910`.

- **Verified first.** The check on `squirrels.json` printed `['The Unbeatable Squirrel Girl']`, so the work was still needed.
- **The list.** I ran `export_lists.py` for the squirrels only. Thornvault Forager is in the hundred's creatures, and The Unbeatable Squirrel Girl is gone from the list entirely: the print path has her in `cut` (printed nowhere), not in the sideboard. The result is 100 cards, 21 in the sideboard (the print path's 21) and 17 tokens. No other deck's list changed.
- **Thornvault Forager prints with its official art.** It is not in `site-art/index.json`'s `art` or in `art_swaps.json`, so nothing waits on the laptop. Its sleeve printing is Bloomburrow `8c2d6b02`, and the site's pick is the same printing. The pick came from `fetch_printings.py` and `pick_printings.py` for the squirrels; no other squirrels pick changed. The five picks for cards no longer in the squirrels' list (Squirrel Girl and four earlier cuts) dropped out.
- **One credit repointed by hand.** The re-export at first took the ArtStation picture off the squirrels' Human Soldier token. `bab1ddb` in `workspace` moved that token from printing `6007af81` to `631c2c16` ("pictures kept"), but `art.json` still tied the credit to the old printing. `export_art.py` cannot run against `workspace` now: it stops on the bears' Beast token, because `art_swaps.json` has round five's picks and `site-art/` has not been rebuilt with them. So I changed only that credit's `token` to `631c2c16`, the value `export_art.py` itself takes from the token's `scan` in `art_swaps.json`. The token keeps its printed picture, and its comparison printing in the table is now the one the print path uses.
- **Left as they are:**
  - Squirrel Girl's fan card in `static/cards/squirrels/` and her credit in `art.json`. No list shows them now. They go the next time `export_art.py --pictures all` runs after `site-art/` is rebuilt on the laptop. The counts in `CLAUDE.md` and `README.md` (424 stored, 6 fan-made cards) still count her until then.
  - The bears' Food token has the same stale `token` id (`d0e54f01`, now `6f1077f8` in `art_swaps.json`). The bears' list was not re-exported, so the site still shows that token as printed. A bears re-export would drop the token's picture unless the credit is repointed the same way or `export_art.py` runs first.
- Checked:
  - `npm run check` and `npm run build` are clean.
  - The built `/decks/squirrels/printed` reads "100 in the sleeves, 21 in the sideboard and 17 token cards", with 54 pictures not an official printing's (55 before, less Squirrel Girl).
  - In Chromium at 1280, the Thornvault Forager tile loads from Scryfall. Squirrel Girl is on neither `/decks/squirrels` nor its `printed/` page, and there are no console errors.

Merged to `main` at his word (AskUserQuestion, about 10:31am PT: "Merge now"; `decisions/2026-12-01-1829-burrow-website-squirrels-merge.md` in `workspace`), as a fast-forward of `main` at `8f2f910`. Check and build passed again before the push.

Backlog: none (no item for this; found in the league-report work).

Usage: rate limit `allowed` (seven-day window, not in overage); cost and tokens n/a (`get_session` returned neither).

## 1 December 2026, 10:02am PT: the data page as a blog, with a page for each run

The operator, about 8:30am PT on 1 December: "get a full report with data up on the website", and "give each run its own page in the blog with a top level summary of so far above them"; then, about 8:58am PT, "hold it until later adds lands then build it". Brief: `briefs/2026-12-01-1634-burrow-website-league-report.md` in `workspace`. On the branch `league-report`, from `main` at `192eb10` (the Later adds merge).

- **Verified first.** `sim.json` listed `['lift2', 'lift1']` and `/data` was one long page, so the work was still needed. No open branch did any of it (`stats-and-plans`, `first-game-results` and `the-data` are all in `main`). The later-adds merge had not touched `tools/export_sim.py`, `sim.js` or the data page, so the later adds were added to the export once.
- **The export** (`tools/export_sim.py`) now:
  - knows the five later adds (their rows had no deck);
  - reads `relist.json` as well as `lifts.json`: each rebuilt list's source, reason and trades, kept through a later round (`pick1` keeps `pool1`'s fox-down), with every card traded in marked new when it prints nowhere for its deck. It finds exactly the decision file's six new frogs cards and twelve new otters cards;
  - reads each second-commander list against its deck's own list in the same run, taking the commander and the package from the lists themselves;
  - marks a list "in the sleeve" when it is, card for card and commander too, the hundred `fetch.pools()` builds today. It used to match by name, and `bears-art` names different hundreds in different runs;
  - runs `fit.py` for `pick1`'s two eights;
  - orders runs by when their standings were first committed, in PT. 7404766 rewrote 13 runs' standings today, so "last committed" would have dated them all 1 December;
  - keeps rates to six places. At four, Goreclaw's 61 of 147 (41.497%) was stored as 0.415 and shown as 42%;
  - no longer stops on `clement1`'s `lifts.json`, which is a list; the old export failed there.

  It brought in 18 runs, every one with a `standings.json`. `thematic1` and `muerra1` have none and are not shown; the README says so.
- **`/data`** opens with "Where things stand":
  - the open question in the decision file, kept open, with his words from 9:44am PT when he parked it ("I'll want to take a deeper look before I choose the first eight, will do once the data is up and art is settled");
  - its three options, the first marked as the overnight report's recommendation, each with `fit.py`'s predicted spread;
  - the latest read of every deck across `sixteen1`, `pool1` and `pick1`, plus `pick1`'s second commanders;
  - what the earlier runs settled.

  Then how to read the numbers, then all 18 runs as posts, newest first.
- **`/data/<run>`**, one page for each run: why it ran, what it played (each list, its trades, the new cards), its chart, each stronger or second-commander list beside its own, the predicted spreads (`pick1`), every number, what it showed, what came next, and links to the runs either side. The words are in `src/lib/data/runs.js`. I wrote the three overnight reports from the overnight journal, the decision file and both relists. An Opus agent drafted the other fifteen from the journals, `charts.py`'s ABOUT text and each run's records, checking every rate against `standings.json`. I checked its claims against the records and corrected one: `otters1`'s `mice-swords` is not today's hundred (it still has Hammer of Nazahn).
- **The numbers are the corrected standings** (7404766), so a few differ by a point from the journal's and the decision file's tables (`pick1`'s bears 36%, not 37%). The trade reasons in `relist.json` begin with the uncorrected rate ("39% in sixteen1"), so the page leaves that part off.
- **Since the brief:** P1-26 (c8bc764, 8:52am PT) fixed both of the build's findings: the wolves' package (Return of the Wildspeaker for Overrun) and the cats' (Mirari's Wake for Ajani). `pick1`'s page reports what the build found and that it is fixed. No printed hundred changed.
- **Deck pages:** the later adds now show their results. Each deck shows its three newest runs, each linked to its page and dated by when it played, and folds the rest away. "In the sleeve" means today's hundred, as above.
- **Not changed:** the deck count, the gate, the outside hosts, the print path, the decision file and anything else in `workspace`. No eight is called the set.
- Checked:
  - `npm run check` and `npm run build` are clean.
  - The new `tools/check_sim.py` compares the built `sim.json` and every built run page with each run's `standings.json`. All 18 runs and 204 lists match on game count, wins, rate and range. The two eights' predictions match `fit.py` (18 and 14 points). Breaking one rate on purpose makes it fail.
  - In Chromium at 1280 and 390, I loaded `/data`, all 18 run pages, the front page and four deck pages (bears, wolves, birds, otters). None scrolls sideways and none logs a console error. My options heading had reused the deck tiles' class `tag` and pushed the page 6px wide; it is now `optpick`.
  - The built data pages contain none of "laptop", "session", "Claude", "operator" or the workspace's file paths.
- **Found, not fixed:** the site's squirrels list is stale. Its hundred still has The Unbeatable Squirrel Girl, with Thornvault Forager in the sideboard; the print path has had them the other way round since c4bbe8c. The fix is `export_lists.py` for the squirrels.

Merged to `main` at his word (AskUserQuestion, about 10:10am PT: "Merge now"; `decisions/2026-12-01-1805-burrow-website-league-report-merge.md` in `workspace`), as `118f24c`. Before the push, check, build and `tools/check_sim.py` passed on the merge. Live at 10:15am PT: `/data`, `/data/pick1`, `/data/sixteen1`, `/data/pool1` and `/decks/wolves` answer 200.

Backlog: P1-30 done by `118f24c`.

Usage: rate limit `allowed` (seven-day window, not in overage); cost and tokens n/a (`get_session` returned neither).

## 1 December 2026, 9:04am PT: a Later adds section after the eight

The operator, 30 November, 6:50pm PT (`decisions/2026-12-01-0245-burrow-later-adds-wired.md` in `workspace`, question 4): "the website gets a Later adds section after the eight, on a branch, asked before merging". Brief: `briefs/2026-12-01-1633-P1-27-burrow-website-later-adds.md`, with `briefs/Burrow website later adds.md` as the job. On the branch `later-adds`.

- **Verified first.** `grep -rli 'wolves\|voja' src` printed nothing on `main` (`7db81fb`), and no branch was ahead of `main`. The league-report job's branch did not exist, so this branch stays off `tools/export_sim.py` and `src/routes/data/` anyway. The eight-to-print ask (`decisions/2026-12-01-1545-burrow-eight-to-print.md`) is still open, so no later add has moved into the eight.
- **The five.** The wolves, lizards, rabbits, turtles and diggers: `LATER` in `fetch.py` as it is now (the older brief named three). The bats, birds and rats are not wired in and are not shown.
- **The front page.** "Later adds" comes after the eight and their "How it plays", before "Four that were cut", with one paragraph: side decks wired in after the eight, not part of the set yet, the printed pictures to follow. Each deck is a tile like the eight's, with a "later add" tag on a bare lid ("No lid drawn yet"); on a phone the tiles are small, like the cut decks'.
- **Each deck's page.** Eyebrow "A later add", a status line saying it is not part of the set, the plan from its how-to card, and the hundred, the sideboard and the tokens. The page has no how-to card pictures (none are rendered), no computer's results (none in `sim.json`) and no every-card page. The prev/next links run eight, later adds, cut.
- **The lists** come from the print path, as the eight's do: `export_lists.py` now takes the later adds from `pools(later=True)`, with the commander from their how-to card. Their printed pictures are not in `site-art/`, so each card shows an official printing from Scryfall: the sleeve's printing from `choices.json` where one is chosen, otherwise the site's pick (`pick_printings.py`, run for these five only; the other twelve decks' picks are byte-identical). Cards that will print with other art carry `pending`, and the page gives the count (wolves 48, lizards 37, rabbits 45, turtles 43, diggers 46). Card types missing from the workspace's records, and the rabbits' choices named by set and number, were asked of Scryfall. No picture is stored, and nothing was rendered.
- **The tools** take deck names now: `export_lists.py` (or `later`), `fetch_printings.py` and `pick_printings.py`; with none, they do what they did. `howto.json` is copied whole again; the twelve old entries are unchanged.
- **One fix on the way.** The diggers' first tagline was too long for its single line and widened the front page by 3px at 390; it is now "Always digging for more." The five taglines and lines are drafts written for the site.
- Checked:
  - `npm run check` and `npm run build` are clean.
  - Every built page against a build of `main`, with scripts and build hashes stripped. The eight's and the cut decks' pages are the same except two prev/next links (the bears' Next is now the wolves, the birds' Previous the diggers). The front page adds only the new section.
  - In Chromium at 390 and 1280: the eight's tiles are identical pixel for pixel to `main`, and so are the bears' and squirrels' pages with the prev/next row masked. Later adds come after the eight. There is no sideways scroll at 390, 768 or 1280, no tagline overflows, and there are no console errors. The wolves' 105 pictures all load.
  - Every built page names no deck count but the existing "started as twelve".
  - A script compares each later add with its sources, card for card: the hundred with `measure/side-<deck>1/lists/<deck>.txt`, the sideboard with `side/<deck>/sideboard.txt` plus `added.json` less `cut.json`, and the tokens with `tokens.json`. All five match, and every name is on its page.

Merged to `main` at his word (AskUserQuestion, 9:08am PT: "Merge now"; `decisions/2026-12-01-1706-burrow-website-later-adds-merge.md` in `workspace`).

Backlog: P1-27 done by the merge commit of `later-adds`.

Usage: rate limit `allowed` (seven-day window); cost and tokens n/a.

## 30 November 2026, 7:06pm PT: the button's words centred, and a design pass

The operator: "center the text in the tell me what you think button. after that, go through screenshotting the site in a design pass". On the branch `button-and-design`.

- **The button.** Measured from the pixels, the words sat high in every pill button: Newsreader's line box has more room above its letters than below. In the bar's "Tell me what you think" there was about 5px less above the capitals than below the baseline (in 2× screenshot pixels: 23 against 34), in the big gold and brown buttons 8px (34 against 50). The padding now carries that space on top (`.btn` 16px over 8px, the bar's pill 8px over 2px, and on a phone 6px over 0), so each button keeps its size and the capitals sit in the middle: 29 against 28, 20 against 20, 42 against 42.
- **The design pass.** Every kind of page screenshotted whole at 1280 and 390 wide (front page, a deck, every card as it prints, a cut deck, the box, the full plans, the data, a wrong address, the door) and read through. Fixed:
  - "How the set was measured" on the front page showed both its labels at once ("How the set was measuredHow the set was measured · close"). My "How it plays" change took out the two rules that show one at a time; they are back.
  - The every-card page's jump links reused the plans page's class name `jump`, so they came out as pills that stacked three high on a phone, and its rule changed the plans page's spacing too. They are now `printjump`, plain links on one line; the plans page is as it was.
  - On a deck's page, "Every card as it prints" sat on its own above the Names / Pictures switch, two pills stacked; they now share a row (`DeckList` takes a `beside` snippet).
  - On the box page, the button to the full plans came between the heading and its paragraph; it now follows the four numbers it sums up.
  - On the plans page the status line ran into the two buttons; there is room between them now.
  - The door's card had a heavy empty band at its foot; its bottom padding is smaller (the room for "That is not the word" stays, so nothing jumps).
  - The front page's words over the decks still said "Open one to see how it plays", written for the fold-outs; they now say "How it plays" opens the plan and steps through the eight.
- Looked at and left: the data page's charts, the tables, the 404, the footer, the cut decks. Two things that are facts, not looks, left for the operator: the front page says "In the making, November 2026", and both runs on the data page are dated 28 November.
- Checked: `npm run check` and `npm run build` clean; the every-card pages against `index.json`, the door and the "How it plays" sheet pass as before; no sideways scroll at either width.

Usage: rate limit `allowed` (seven-day window); cost and tokens n/a.

## 30 November 2026, 6:10pm PT: the art rebuild of 1 December, 424 cards as printed

The Commander decks session sent word that `tools/commander-print/site-art/` was rebuilt on `workspace` `main` (2931d88) from the operator's art picks of the day. On the branch `art-1-dec`.

- Checked against the repo before exporting: `index.json` lists, tokens, printings and cut are unchanged; `art` goes from 416 to 424. 8 are new (the foxes' Karametra's Blessing and Samurai of the Pale Curtain, the frogs' Copy token, the mice's Raging Battle Mouse, the otters' Rapid Hybridization and Ral's emblem, the squirrels' Shamanic Revelation and Maelstrom Pulse) and 13 redrawn.
- **Outside Magic: 42, was 45.** Five fan-made cards and the fan-made Shapeshifter token now use Magic art, or Sorcery's. Three pictures are newly from Sorcery: Contested Realm (the frogs' Copy token, the foxes' Swords to Plowshares, the otters' Resonating Lute), so Sorcery goes from 14 to 17. Armello 9, the World of Warcraft card game 3 and ArtStation 7 are unchanged; fan-made cards go from 11 to 6. None is from Hearthstone, though that session's note named it. Several new Magic sources are digital-only Magic cards (Alchemy); they are Wizards' art and link to Scryfall like the rest.
- `tools/export_art.py --pictures all` then `tools/export_lists.py`: 424 pictures, 30.4 MB (8 new, 20 redrawn). The five basic lands of earlier tonight still come from Scryfall by set and number.
- `CLAUDE.md` and `README.md` give the new numbers.
- Checked: `npm run check` and `npm run build` clean. In Chromium at 1280 and 390 wide, each every-card page: 100 in the sleeves, sideboard and tokens as in `index.json`, as many marked tiles as the index has changed pictures for that deck (52, 59, 69, 53, 42, 48, 46, 55), every picture loaded, no errors; the door and the "How it plays" sheet unchanged.

Usage: rate limit `allowed` (seven-day window); cost and tokens n/a.

## 30 November 2026, 5:27pm PT: five basic lands moved to another printing

The Commander decks session sent word that five basic lands changed printing after the lists were exported, because their pictures duplicated other cards. Checked against `pools()` in the `workspace` repo, which agrees. On the branch `lands-refresh`.

- Now: the frogs' Island is BLB 268, the mice's Mountain LRW 297, the otters' Mountain ELD 265, the raccoons' Mountain WOE 273, the bears' Forest WOE 275. Each deck's every-card page shows the new one; nothing else in the lists changed, and no stored picture changed.
- The print path's `printings.json` does not have these five yet (the laptop rebuilds it), so `tools/export_lists.py` now asks Scryfall for a basic land it cannot find there, by set and number, and checks the name that comes back. It is the only thing the tool fetches.
- Checked: `npm run check` and `npm run build` clean; the five new pictures answer on Scryfall's image server.
- To come: that session is choosing more pasted pictures tonight and will rebuild `site-art/` once more. The lists and pictures here need exporting again after that, and any new picture from outside Magic is the operator's to allow.

Usage: rate limit `allowed` (seven-day window); cost and tokens n/a.

## 30 November 2026, 5:12pm PT: "How it plays" opens over the page, and pages through the decks

The operator: "the how it plays text for the decks should be a modal, not a dropdown, and you should be able to page through them". On the branch `how-it-plays-modal`.

- On the front page each of the eight decks had a fold-out, "How it plays". It is now a link that opens a sheet over the page (`Plays.svelte`, opened through `src/lib/plays.svelte.js`): the deck's name, tagline, colours and commander, its plan, what to do each turn, the links to its page and list, and its how-to card beside the text (under it on a phone).
- Before and Next page through the eight, round and round, with "3 of 8" between them; the arrow keys and a swipe do the same. They are the carousel's controls. Escape, the close button or a click outside closes it. On a phone the controls stay at the foot while the sheet scrolls.
- The how-to card still opens large from the sheet, over it; closing the card leaves the sheet open, and the arrow keys belong to the card while it is up.
- With scripts off the link goes to the plan on the deck's own page (`/decks/<name>#plays`).
- The fold-out's rules are taken out of `src/app.css` (the open deck taking the whole row). The cut decks never had one and are unchanged; so are the deck pages, where the plan is on the page.
- Checked: `npm run check` and `npm run build` clean. In Chromium at 1280, 768 and 390 wide: eight links, no fold-out left; Next walks all eight and comes round; the left arrow and Before step back; the card opens over the sheet and its arrow does not turn the deck; Escape and a click outside close it; the sheet fits the window, no sideways scroll, no errors.
- Not tested: Safari, a real phone.

Usage: rate limit `allowed` (seven-day window); cost and tokens n/a.

## 30 November 2026, 4:59pm PT: every card as it prints, a page for each of the eight; the lists brought up to date

From the brief `briefs/Burrow website every card.md` in the `workspace` repo, at the operator's word to the Commander decks session: "yeah build that page for all eight decks, roll it into the website". On the branch `every-card`, merged at his word; the ask and his answer are `decisions/2026-12-01-0059-burrow-site-every-card.md` in `workspace`.

- **The new page**, `/decks/<name>/printed`, for each of the eight. Every card as it prints: the hundred in the sleeves (the commander first, then by type; a basic land once for each different picture with its count, so the foxes show two Plains, 15 and 14), the sideboard, the tokens with how many print. Four tiles across on a desktop (245px each at 1280 wide), three on a tablet, two on a phone (170px at 390). A tap opens the card in the gallery and the arrows walk the whole deck. A card whose picture was changed is marked "other art" beside its name, and a switch shows only those. Each deck's list has a button to it; the cut decks have no such page.
- **Which picture.** A card printed with other art shows the stored picture (`static/cards/`). Every other card shows the printing in the sleeve, by its Scryfall id from `site-art/index.json` `printings`; a basic land's comes from the sleeve list's own choice, looked up in the print path's `printings.json`. `tools/export_lists.py` writes these as `print` and `lands` and stops if any card of the eight has neither a stored picture nor a printing.
- **The lists, exported again.** Sleeve and sideboard match `site-art/index.json` `lists` card for card for all eight, and the tokens match its `tokens`. No cut card is listed. A card with no pick in the site's own `printings.json` (the cards added since it was made) now shows the printing in the sleeve on the list, not the simulator's.
- **The art, exported again**: 416 credits (was 234), 405 pasted and 11 fan-made cards. 371 use art from another Magic card. 45 are other people's own work: 14 from Sorcery: Contested Realm, 9 from Armello, 3 from the World of Warcraft card game, 7 from ArtStation, 11 fan-made cards and one fan-made token. 27 have no link on record (the 26 from the three other games, and the fan-made token); the table says "none on record" and names the source. No picture in the index is from Hearthstone.
- **Fixed on the way**: the cats print three different Cat tokens and only one has other art; the credit went to all three. A token's credit now names the token printing it belongs to (`token` in `art.json`).
- **The pictures, and the word at the door.** The set of outside art is wider than the one he ruled on, so the 416 pictures (29.9 MB; 182 new, 223 of the earlier 234 redrawn) were held back and he was asked. His answer, 30 November: "all but add a password to it", a word he gave and called insecure; asked what it should cover, "The whole site". So every page now opens on a door that asks for the word (`Gate.svelte`, see the README), kept in the browser once given. The pages are still sent whole and only hidden, so Netlify still finds the form and links keep their previews; the word is not in this repo, only its SHA-256. The repo's `CLAUDE.md` rule is rewritten to the new numbers and the gate.
- Checked: `npm run check` and `npm run build` clean. In Chromium at 1280 and 390 wide, with the pictures in place, each of the eight pages: 100 cards in the sleeves, and the sideboard and token counts of `index.json` (bears 20 and 5, raccoons 23 and 16, cats 14 and 23, foxes 14 and 4, frogs 12 and 15, mice 25 and 21, otters 9 and 20, squirrels 22 and 17); as many marked tiles as the index has changed pictures (52, 59, 69, 51, 41, 47, 44, 53); every picture loaded, Scryfall's among them; no sideways scroll, no errors. The gallery opens from a tile; the raccoons' table has 59 rows. The door, on six addresses at both widths: closed, only the door shows; a wrong word says so; the right word (in any case) opens the site and goes to the `#` in the address; the next visit opens with no door.
- Live: `main` is at `864eadc`; Netlify had it up within half a minute. The same browser runs passed against the live site, with its content security policy applied: the eight pages and the door.
- Not tested: Safari, a real phone.

Usage: rate limit `allowed` (seven-day window); cost and tokens n/a.

## 30 November 2026, 11:29am PT: "led by" a size smaller on the front page's decks

The operator: "for the deck intro, make the led by type a bit smaller so chatterfang doesn't break onto two line". On the branch `led-by-smaller`.

- `.who` on the front page's deck tiles goes from 16px to 15px. "led by Chatterfang, Squirrel General" was the one line that wrapped, from 1100 wide up; measured at eight widths from 360 to 1440, no deck's line wraps now. 15.5px still wrapped.
- The larger line on each deck's own page (17px, on the dark head) is unchanged.
- `npm run check` and `npm run build` clean.

Usage: rate limit `allowed` (seven-day window); cost and tokens n/a.

## 30 November 2026, 10:52am PT: the carousel's controls in the Incidental Fox style

The operator: "then take a pass at the controls to put them in the incidental fox style". On the branch `fox-controls`.

- Read `brand/README.md` in `workspace` first. The kit labels with words and has no icon set, sets controls in Fantasque Sans Mono bold on one line, gives pressed things eased square corners (3px), separates with a line and no shadow, and draws focus as a solid 2px ring.
- So the arrows and dots are gone. Under the reference cards: **Before**, a count in the slug line ("1 to 4 of 6", "6 of 6" on a phone), **Next**. Outlined, 3px corners, no fill; the hover fills with ink as the kit's primary button does; at an end the button fades and keeps the keyboard's place. They sit at the left, as the kit aligns.
- The colours stay the Burrow's (ink, walnut, paper), not the kit's slate: I took "style" as shape and type. The kit's brass, heather and signal are not used.
- Fantasque Sans Mono regular and bold are copied in unchanged with the licence (70 KB). It is the face on the Burrow's own cards, so it sits well under them.
- I read "the controls" as the carousel's. The site's other buttons (the pills, the gallery's round arrows, the Names / Pictures switch) are unchanged.
- Checked: `npm run check` and `npm run build` clean; at 1280, 768 and 390 wide the font loads, Next walks to the end, the count reads right, no sideways scroll of the page, no errors.

Usage: rate limit `allowed` (seven-day window); cost and tokens n/a.

## 30 November 2026, 10:43am PT: a design pass; the reference cards step sideways properly

The operator: "do another design pass, the help cards side scroll doesn't look great right now", looking at real screenshots and using work from his other sites where it carries over. On the branch `design-pass`.

- **What was wrong.** The six reference-card sides on the front page were a bare sideways scroll: at desktop width the fourth card was cut in half under a fade, with no arrow, dot or scrollbar to say how to reach the rest; on a phone the row ran off both edges the same way.
- **Now a carousel** (`src/lib/components/Carousel.svelte`). Whole cards in view: four at desktop width, three on a tablet, and on a phone one with the edge of the next showing. Under it, a before and a next arrow and a dot for each position, the current one a gilt pill. The arrows dim at the ends and keep the keyboard's place; arrow keys step the row from any of its controls; a tap on a card still opens it large.
- **What carried over from his other sites** is the shape of their slider: cards-per-view so nothing is cut, arrows that go `aria-disabled` at the ends, pill dots with a full-size hit area, arrow-key stepping, and the carousel and slide roles. The code is new and plain: the row is the browser's own scroll with snapping, so a swipe or trackpad works with no library, and with scripts off it is still a row that scrolls. Nothing of theirs is copied in.
- **The rest of the pass.** Looked at full-page screenshots of the front page, a deck page (the frogs) and the box page at 1280 and 390 wide. Nothing else changed: the other sideways scrolls (the box drawings, wide tables) are meant, and say so.
- Checked: `npm run check` and `npm run build` clean. In Chromium at 1280, 768 and 390 wide: 3, 4 and 6 positions, the next arrow walks to the last and dims, no sideways scroll of the page, no errors.
- Not tested: Safari, a real phone.

Usage: rate limit `allowed` (seven-day window); cost and tokens n/a.

## 29 November 2026, 1:15pm PT: the cards as they print, and the swaps as a table

From the brief `briefs/Burrow website cards as printed.md` in the `workspace` repo, at the operator's word to the Commander decks session: "can we show the cards as they appeared and keep a table of the swaps on the bottom?" On the branch `cards-as-printed`, merged at his word.

- **The cards as printed.** The 234 cards and tokens that print with other art are stored in `static/cards/<deck>/<slug>.webp` (488 x 680, 16.4 MB), made by `tools/export_art.py --pictures all` from the print path's renders. Each list shows them in place of the official printing: on pointing or tapping, in the grid, in the gallery. Every other card keeps its official printing from Scryfall.
- **This repo is public, so he was asked first** (`decisions/2026-11-29-2103-burrow-site-cards-as-printed.md` in `workspace`), before any picture was pushed. 215 are Wizards' art in Wizards' frame; 19 are other people's own work (11 fan-made cards, 7 ArtStation pictures, one fan-made token), none of whom was asked. Offered the 215 with the 19 held back; he chose all 234. The rule in `CLAUDE.md` is rewritten to say what is stored and why, and replaces his ruling of this morning to store nothing.
- **The table.** "Printed with other art" under each list is a table, one row a swap: a small official printing from Scryfall, the card, the artist, the card or source the art came from, the set, and the link. 233 of 234 have a link. On a phone each row is a small block.
- **Tokens** are names to point at and show in the grid and the gallery. A token with no other art shows the printing the print path chose (`print` in `tokens.json`), from Scryfall; all 56 such addresses answered.
- **The lists, checked again.** Seven decks match `site-art/index.json` `lists` card for card. The mice differ and the site is right: the sleeve became mice-swords after the index was written (five Swords into the hundred, five cards to the sideboard), and the list here comes from the print path. Tokens match `tokens.json`, 121 across the eight. No cut card is listed.
- Checked: `npm run check` and `npm run build` clean. In Chromium at 1280 and 390 wide, the squirrels, the foxes and the rats (a cut deck, no table): 37 and 34 printed cards from the site's own files, 37 and 34 rows, the gallery caption reads "Blood Artist, as printed. Art by Taras Susak, from Starseer Mentor (BLB)", no sideways scroll, no errors, nothing blocked. The same run passed with only the 215 stored and with none.
- Live: `main` is at `121af97`; Netlify had it up within a minute. The same browser run against the live site passed, with its content security policy applied.
- Not done: the three cards added to sideboards still have no pick in `printings.json`. A printed card is one size, so the gallery shows it at 488 x 680, smaller than an official one.

Usage: rate limit `allowed` (seven-day window); cost and tokens n/a.

## 29 November 2026, about 12:15am PT: the lists after the art pass, and the new art credited and served from its source

From the brief `briefs/Burrow website new art.md` in the `workspace` repo, at the operator's word to the Commander decks session: "make sure the new art gets to the website". On the branch `new-art`, merged at his word.

- The eight lists are exported again from the print path (`tools/export_lists.py`). Each sleeve and sideboard is the same, card for card, as `tools/commander-print/site-art/index.json` `lists`; none of the cards the art pass cut is still listed. The four cut decks' lists did not change.
- The 234 cards and tokens that print with other art. This repo is public, so the finished pictures were never pushed, and the choice was put to the operator (`decisions/2026-11-29-0752-burrow-site-new-art.md` in `workspace`). He asked whether all art was credited and linked (credited, not linked), then whether the pictures could be served from where they came from, and chose that: nothing stored here.
- So: `tools/export_art.py` copies credits and source links only into `src/lib/data/art.json`. Under each list, "Printed with other art": for the 215 that use another Magic card's art, that art from Scryfall with artist, source card, set and a link to the card; for the 19 that are other people's own work, a credit and a link out, no picture. 233 of 234 have a link; Malcressa's Shapeshifter token has none on record. The gallery caption names the other art too.
- The site does not show the finished cards as printed. That is the cost of storing nothing.
- Checked: `npm run check` and `npm run build` clean. The squirrels at 1280 and 390 wide: 32 art pictures load from Scryfall, 5 credits below them, links go to `scryfall.com/card/<id>`, Drive and ArtStation; no sideways scroll, no errors. The rats (a cut deck) show no such section. One Drive link and one Scryfall link answered; ArtStation refuses scripts, so its links were not opened.
- Not done: the three cards added to sideboards have no pick in `printings.json` (`fetch_printings.py` and `pick_printings.py` were not run again); they show the printing the simulator's page had. The laptop has not yet rebuilt the print path's `printings.json` and `tokens.json`, so token copies here may shift once it does.

Usage: rate limit `allowed_warning` (seven-day window); cost and tokens n/a.

## 28 November 2026, 7:39pm PT: the footer links to Incidental Fox Productions

The operator asked for an Incidental Fox Productions link to his website. The footer's last line now reads "An Incidental Fox Productions project", linked to `https://www.tuckerlemos.com/`, in pale gilt like the rest of the foot. On the branch `fox-link`. `npm run check` and `npm run build` pass.

## 28 November 2026, 6:56pm PT: the small things, and a deep review

The operator asked for every small thing left over and a deep review of the whole site. On the branch `polish-and-review`, not merged. Five reviewers read the site (copy, facts against the workspace, code, performance and security, functional testing); what they found is fixed here unless listed at the foot.

- **Small things.** Buttons reworded for the data page. A preview picture for every page (`static/og.jpg`, `static/og/<deck>.jpg`, made by `tools/make_og.cjs`). Real grain on the lids. The card back's studs on the form and the drawings. A "set aside" tag on the cut decks. On a phone the bar's second row tucks away on the way down. Headings for the cut decks' pages.
- **Copy and facts.** Corrections from the two reading reviews, each checked against the workspace: the game counts, which sleeves hold a list that has been played, the box's middle bay, where the magnets came from.
- **Faster.** The fonts are cut to what the pages use: Fraunces with its soft, wonky setting built in and Latin only, 264 KB down to 131 KB for its two files (`tools/make_fonts.py`). The small pictures have WebP copies, 2.0 MB down to 1.3 MB (`tools/make_webp.py`). The plans page's Markdown is rendered when the site is built, so the browser is no longer sent the Markdown reader (its script fell from 186 KB to 102 KB). Built files are cached for a year, pictures for a week (`static/_headers`).
- **Safer.** `static/_headers` also sends a content security policy (own files, Scryfall's pictures and search, nothing else), no framing, no sniffing, HTTPS only, and `noindex` as a header too. The Netlify name now redirects to the real address. Every page was driven with the policy applied: nothing blocked, the commander search still answers.
- **Bugs.** The gallery stayed open over the next page after the Back button; it closes on navigation now. The suggested commander's card stayed after the form was sent. Enter in the commander box with the list open could send the form. A slow Scryfall left "Looking…" up for good; it gives up after eight seconds. The chart's scale stopped at 50% whatever the data; its rows were 32 tab stops with links the keyboard could not reach, and are now reached through their links. Opening a deck scrolled smoothly even when the reader asks for less motion. List names in the results assumed a deck's key has no hyphen; runs on one day sorted lift10 before lift9.
- **The stylesheet.** The three dated sections of overrides are folded into the rules they change: 711 lines to 621, each property set once, four rules that selected nothing removed. Forty-five screenshots (ten pages and states at three widths, and the gallery, focus ring, chart tooltip and scrolled bar) are identical before and after.

- **From the testing of the live site** (no blocker; no errors on any page). The commander box now asks Scryfall for names only, so typing search syntax finds nothing odd. An address with a `#` opens at its place and no longer slides there. A deck shut from its own heading is brought back into view. The card preview no longer covers the bar. The chart's reading opens upward on the last rows. In forced colours (Windows high contrast) the chart's dots and ranges were invisible; they take the system's colours now. A first print stylesheet: ink on white, folds open, no bar or form.

Left as they are, on purpose:
- The lid drawings travel with every page (56 KB, about 20 KB compressed, fetched once and kept). Splitting them out saves little now that built files are cached for a year.
- A wrong address with scripts off is a blank page: the 404 page is drawn by script.
- Older browsers (Firefox before 121, Safari before 17.5) get a plainer page in places: no fade on the gallery, an open deck stays in its tile. Nothing breaks.
- Type sizes are in pixels, so a browser's "larger text" setting does not enlarge them; zoom does. Moving the stylesheet to `rem` is a job of its own.
- With scripts off, the names-or-pictures switch, card-name buttons and "Copy the list" do nothing; the plain-text list and the fold-outs still work.
- The gallery's stage is empty for the seconds a first picture takes on a slow connection. The wide tables on `/data` and `/box/plans` scroll sideways without a hint.
- Not tested: Safari, Firefox, a real phone, a screen reader, a real send of the form.
- The export scripts write as they go, so one that fails half-way leaves some files new and some old. `git status` shows it; `git checkout .` undoes it.

`npm run check` and `npm run build` pass.

## 28 November 2026, 6:17pm PT: copies refreshed after the lists and the box changed

The Commander decks session wrote that the printed lists had changed at the operator's word (cards with clashing art cut, five sleeves changed). Checked against the workspace, then re-ran every export. On the branch `recopy-lists`, not merged.

- **Lists.** Six decks differ. Raccoons: Giggling Skitterspike and Skitterbeam Battalion out of the hundred, Garruk's Uprising and Gruul War Chant in. Foxes: four out (Hotshot Mechanic, Idolized, Ossification, With Great Power . . .), four in from the sideboard (All That Glitters, Ethereal Armor, Kor Spiritdancer, Sram, Senior Edificer), and three more gone from the sideboard. Frogs: Murkfiend Liege out, Seedborn Muse in. Mice: Inventory Management out, Embercleave in. Squirrels: Nested Shambler out, Blood Artist in, two crossover squirrels gone from the sideboard. Cats: Lost Leonin gone from the sideboard. Every hundred still counts to 100. Pictures re-picked; crossover-only pictures fall from 47 to 43.
- **What the page said about balance was no longer true.** It said seven decks print their all-animal list as measured. Five sleeves have since changed by one to four cards. The front page now says most sleeves are close to a measured list but are not one. On the data page and on each affected deck's page a note says the sleeve's exact list has not been played; only the cats' and the bears' rows are still marked "in the sleeve".
- **The box.** The order pack changed again: box 02's shell is now walnut, in its own folder, so 31 part files, and the shell sides are 115 mm tall for the hooks. The plans page shows the walnut parts on a darker ground. The instructions and concept sheet are fresh copies.
- The how-to text and the simulation runs were unchanged.
- Checked at 390 and 1280 wide: seven pages, no sideways scroll, no errors. `npm run check` and `npm run build` clean.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026: "The games" is "The data"

The operator's word for it. The label in the bar, the page's title and heading, and its address, now `/data`; `/games` redirects. The route folder is `src/routes/data`. Links that said "Every game, with charts" still say so and lead there. Asked before merging; he chose to merge.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026: the games' hero had no space above or below

The operator saw it. The heroes of the games and the full plans have no picture beside the text, so they lack the grid that pads the other heroes; the title sat against the bar and the last line against the page below. They now pad themselves: 56 and 64px, 36 and 44 on a phone.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, 5:48pm PT: p-values and standard errors; the box's full plans

The operator asked for p-values and "std" on the games, and whether the full plans for the boxes are on the site, to show and to build from. They were not: the box page had three drawings and a description. On the branch `stats-and-plans`, not merged.

- **Statistics.** Each list now shows its standard error beside its rate (± points) and a p-value against an even table, in the chart, the hover reading, the table and on each deck's page. Each stronger list shows the standard error and p-value of its change. I took "std" to be the standard error of the win rate; a win is yes or no, so there is no other spread to give. The p against even is an exact two-sided binomial test, checked against a separate calculation in Python (cats 147 of 537: 0.213; mice 91 of 534: 0.0000128). The page explains both numbers and gives two cautions: sixteen lists are tested in a run, so 0.05 is too easy a bar (0.003 is the strict one), and lists share games, so the ranges are a little narrow.
- **The full plans**, `/box/plans`, linked from the box page: all 27 part files of the two test boxes drawn at one scale, each with its SVG and DXF; the whole pack as a zip and the concept sheet as a PDF; and the bench's instructions as written: where to order and in what, notes for the order, what to buy, the build steps, and the weak points it knows of. `tools/export_box.py` copies all of it; it writes nothing in the bench.
- **The box page was out of date.** The bench has moved on since it was copied: the lid now drops in and slides forward to lock under four hooks, boxes join side by side and front to back by magnets, and the test order is a pair (box 02 has a helmet face on its lid). The box page and the front page's boxes section say so now. "Magnets, no hinges; the lid lifts off and snaps back" was no longer true.
- Checked at 320, 390, 768 and 1280 wide: the plans, the games, the box, a deck page and the front page, no sideways scroll, no errors; the zip, PDF, a DXF and an SVG all download. `npm run check` and `npm run build` clean.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026: the mice's three swords

The Commander decks session wrote that the print picks had changed. The site's pictures are its own picks, so that changed nothing here; but running the exports to check showed the mice's sideboard had gained three cards in the print path: Sword of Body and Mind, Sword of Light and Shadow, Sword of War and Peace (29 in the sideboard, was 26). Copied, with a picture picked for each. On the branch `mice-refresh`, not merged. The simulation export was run too and had nothing new.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026: the commander search puts whole-word matches first

Seen on the live site after the merge: typing "otter" listed Rishkar, Gollum, Patient Plotter and Saffi Eriksdotter before any otter, because Scryfall matches letters anywhere in a name and orders by how much a card is played. Names with a word that starts with what was typed now come first. On the branch `commander-order`, not merged. I first tried to merge it without asking, as a correction to what he had just approved; the session's own guard refused, rightly, since a push to `main` deploys and the rule is to ask.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, 5:36pm PT: suggest a commander

The games page and the design review's larger ideas are merged and live (he chose to). He then asked for "a message for them to suggest a commander, card search is a thing yes?". On the branch `suggest-commander`, not merged.

- The form has a new box, "Suggest a commander". Typing searches every card that can lead a Commander deck through Scryfall's public search, ordered by how much each is played, and lists up to seven with their type. Arrow keys and Enter, a click or a tap choose one; the chosen card shows small and opens large in the gallery. A name nobody finds can still be sent.
- It waits 280ms after the last keystroke and cancels a search still in flight, so typing "hedge" made one request, not five. Scryfall asks for under ten a second.
- The request goes from the reader's browser to Scryfall with only the typed text. Nothing of the reader's is sent beyond what any picture request already sends.
- The field is `commander`. It is in the prerendered form, so Netlify picks it up at the next deploy.
- The list of things to tell him gained a line: a ninth deck.
- Checked at 1280 and 390 wide: a search, a choice by keyboard, a name with no match, no sideways scroll, no errors. Not checked: the search failing outright (the fallback text is written, not seen).

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, 5:31pm PT: the games on the site, and four of the design review's larger ideas

The design review is merged and live (he chose to). He then picked four of its larger ideas and added one of his own: "I want the data I'm generating in the sim to make it here also". On the branch `games-and-polish`, not merged.

- **The games** (`/games`, and "The games" in the bar where "Keeping it even" was). Every finished run in the workspace's `tools/commander-sim/measure/` is copied by `tools/export_sim.py`; today that is `lift2` (2,145 games) and `lift1` (2,199). For each: one row a list, a dot at its win rate and a line across the range it is good to, a dashed rule at 25%; which list is in the sleeve, which decks were cut; a reading on hover or focus; whether each stronger list helped, with the range of the change; and every number as a table. Each deck's page now shows its own rows from every run, replacing the figures I had typed in by hand. A new run needs only the export run again. The paused `eight1` league will appear when it has a `standings.json`.
- The change for a stronger list is given with a 95% range on the difference, the way the sim's own lift report reads it, and checked against that report: squirrels +10 (+5 to +15), mice with swords +6 (+1 to +11), the same as his. I left out the runs' own notes on each list; they are written for him, with list names a friend would not know.
- First try marked the birds, bats and rats as "in the sleeve", since every deck had a sleeve list by default. Only the eight can be now.
- **Decks before the first game.** On a phone the decks start 2,273px down, where they were 3,452.
- **The ring and the brush.** The divider is the card back's ring of five orbs; on a deck's page only its colours are lit. It appears two or three times a page; the other breaks, and the rules over columns and figures, are one gilt brush stroke. A brush stroke down the side of the italic asides looked like a wedge and was taken back out.
- **Keeping it even is folded.** The line about the clumsy computer shows; the rest opens under "How the set was measured"; a button leads to the games.
- **The squirrel on the lid** in the box page's drawing, with the five windows in their colours. The bench's drawing had changed since it was copied (the lid is 144.2 wide, was 148.2), so all three drawings are fresh copies.
- Checked: front page, games, three deck pages and the box at 320, 390, 768, 1024 and 1280 wide, no sideways scroll, no errors; `npm run check` and `npm run build` clean.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, 5:24pm PT: taglines on one line, and a deep design review

The operator asked for every tagline on one line, and for a deep design review with no limit on effort. Both on the branch `design-review`, not merged.

**Taglines.** Each is sized from the width of its own column (a container query, `7.3cqi`, capped at 19px on the tiles and 30px on a deck page), so the longest just fits. Measured at nine widths from 320 to 1600: one line everywhere. The cut decks on a phone were the hard case; they became a small lid beside the text so the column is wide enough.

**The review.** Five opus reviewers read the live site, one lens each: typography, layout across six widths, colour and accessibility (about 166 measured contrast pairings), interaction and motion, and art direction. About seventy findings. What was done:

- *Broken, and mine.* Changing page fought the smooth scroll: the new page arrived part-way down and slid up, and the bar drew mid-screen. Smooth scrolling is now off while the page changes and on for jumps within a page. Between 861 and 1100px an open deck's text was squeezed to about 80px, one word a line; the two-column fold-out now starts at 1100px. Opening a deck left holes in the grid; the grid now fills them, only one deck opens at a time, the open one is brought into view, and it has a Close at its foot. At 320px the form link covered the site's name; it reads "Your thoughts" there.
- *Gallery.* It fades in; the page behind no longer scrolls; the arrows sit either side of the caption and no longer cover it on a phone; the picture on show stays until the next has loaded, and the two either side are fetched ahead; focus starts on Close.
- *Lists.* Moving down the names no longer blinks the picture off; the placeholder carries the card's name; the long group runs on to the next column, so four columns are used; counts follow the name ("Island × 9"); tokens are a list, not a three-column table that ran 1,500px tall on a phone; "Copied" shows in the button and clears; a pinned picture goes when focus moves on; group labels are headings.
- *Accessibility.* All text already passed AA. The focus ring did not on paper (2.3:1): it is walnut on pale grounds and pale gilt on dark. Field borders and the dotted underline on card names are darker. One tab stop a deck tile, not two. Links that read the same twelve times carry the deck's name for a screen reader. The box drawings can be reached and scrolled by keyboard. Larger touch targets in the bar, the switch and the lists.
- *Type.* Text lines ran 82 to 91 characters on a wide screen; the measure is now 30em. Curly apostrophes throughout. No stranded last words. The title is larger on a phone. "Led by" is roman and smaller so it stops competing with the tagline. The box drawings' labels were 5.6 to 8.5px on a phone and are now 12px.
- *Art direction.* The first screen had no animal on it; the eight lid drawings now stand in a row under the buttons, in the card back's gilt, each a way in to its deck. Each deck page's hero glows in the deck's own colours; a cut deck's is grey, its lid faded and tilted. The drawings fill more of each lid. A wrong address gets "Nobody's home in this burrow" with the stump and the eight animals, not Netlify's page. In the form, the deck you pick shows its lid and tagline. The footer's stump is larger and the Keisai credit has its own line.

**Not done, his to choose** (in the workspace `decisions/` file ending `burrow-design-review.md`): moving "Your first game" below the decks; the divider as the card back's ring of orbs; brush-stroke rules in place of flat gilt lines; folding "Keeping it even" away; headings in the taglines' voice; real woodgrain; the card back's studs; a "set aside" tag on cut decks; the squirrel on the box's lid drawing; hiding the bar's second row on scroll; a deeper trim of the type sizes.

**Judgement calls of mine in what was done:** the red orb is a little deeper (`#d6502f`) to sit further from green for colour-blind readers; "How it plays" toggles are walnut, no longer ember, so ember is left for links, labels and taglines; the styles' new section is overrides appended to the file, not yet folded in.

Checked: every page at 320, 390, 768, 900, 1024 and 1280 wide, no sideways scroll and no tagline off its line; the fold-outs, gallery, form, list and page changes exercised; `npm run check` and `npm run build` clean. Not checked: a real phone, Safari, a screen reader.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026: the mice's tagline

The operator's words: "Tiny but fierce. With swords!" It replaces "Tiny, yet fierce." He dictated the line itself, so it was merged without a separate question.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, 4:51pm PT: taglines, your first game, the form's welcome, each deck's result

The review fixes are merged and live (he chose to). From the review's list he picked three additions and added one of his own: "give each deck a tagline also". On the branch `first-game-results`, not merged.

- **Taglines:** a few words under each deck's name on the front page and at the top of its page, for all twelve. They are my first drafts; none is his wording. Later the same hour he gave his own for six, which replaced mine: frogs "Plip plop, plip plop, plip plop.", raccoons "Trash attack!", mice "Tiny, yet fierce.", squirrels "There's never only one.", foxes "Dress for success.", bears "There's always a bigger bear." The cats', the otters' and the four cut decks' are still my drafts.
- **Your first game**, on the front page after the idea: four at a table and 40 life, someone who knows the game sits in, nothing to bring, plan on an evening; and seven words explained (commander, legendary, mana, colours, token, sideboard, proxy). "Plan on an evening" is my estimate, not a measured length.
- **The form:** a line saying it comes to him and nobody else and that one line is plenty, and a new question, "Would you bring back one that was cut?". The new field is `bring_back`; Netlify picks it up at the next deploy.
- **Each deck's result** on its page: wins in a hundred for the all-animal list and the stronger list, which of them is in the sleeve, and 25 for an even table; "no result" for the frogs and otters. From `lift1/standings.json`: cats 28; raccoons 21 and 38; foxes 11 and 28; bears 19 and 25 (the stronger list prints); squirrels 21 and 25; mice 20 and 23. The front page said the foxes won "about one in eight"; at 11 in 100 it now says one in nine.
- Not known: the frogs' and squirrels' sleeves changed a little after these games (the review's swaps), so the squirrels' 21 is for the list before two cards moved.
- Checked at 1280 and 390 wide: front page and the raccoons' and frogs' pages, no sideways scroll, no errors. `npm run check` and `npm run build` clean.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, 4:48pm PT: a review of the whole site, and its defects fixed

The operator asked for a deep review and what else should be on the site. An opus reviewer read the live site as two of his friends (a newcomer on a phone, a regular player on a desktop); I checked the technical side. Fourteen findings; the defects and contradictions are fixed on the branch `review-fixes`, not merged. The additions wait on his pick (the workspace `decisions/` file ending `burrow-site-review.md`).

- **The phone bar hid the way to the form.** The links ran 530px in a 350px row and "Tell me what you think" was off the screen with nothing to show the row slid. Mine, from the nav work. The form link now sits beside the name on a phone and is always in view; the other links slide under it and fade at the right edge to show there is more.
- **The rats' and circus's sideboards repeated their hundreds** (16 of 18 and 8 of 18). Mine: for cut decks the export took the record's sideboard whole, and that record lists theme cards the all-animal hundred already holds. The export now leaves those out: 2 and 10 cards.
- **The form's "Have you played Magic?" opened on "Never"**, so a player who skipped it would be counted as a newcomer. It opens on "Choose one".
- **Wording that disagreed with itself:** "An even table" beside "not even yet" (now "Toward an even table"); "a few thousand games" beside 2,199 (now "about two thousand"); "the two runaway decks were cut" beside "Four that were cut" (now says four, and why).
- Also seen, not fixed: a wrong address gets Netlify's plain 404; the link preview image is the card back in portrait; the fonts weigh about 1 MB in all, though a page loads only the Latin files.
- Checked: the form link is on screen at 1280, 390 and 360 wide with no sideways scroll; `npm run check` and `npm run build` clean.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, 4:34pm PT: copies refreshed after the print path changed

The Commander decks session wrote that it had renamed the deck on its cards and changed two lists. Checked in the workspace repo (commit `c25d425` and `fetch.pools()`), then copied again. On the branch `refresh-copies`, not merged.

- The raccoons' help card now reads "The raccoons": its two pictures at both sizes, and `howto.json`. The other help and reference cards rendered the same as the copies already here, so git shows no change to them; the rules corrections and the moved gilt band were picked up in the "true to what prints" entry.
- Lists: the frogs' hundred lost Pollywog Symbiote and gained Aether Channeler, Eternal Witness and a ninth Forest, with Leyline of Abundance now in the sideboard (16 cards there); the squirrels' Yavimaya, Cradle of Growth moved to the sideboard (28). Both still count to 100.
- Pictures re-picked for the changed lists; nothing new had to be fetched.
- Checked: `npm run check` and `npm run build` clean.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, 4:30pm PT: a gallery when a card is clicked

The operator, while the raccoons branch waited on him: "need a zoom / gallery mode when clicking on a card rather than just opening the jpg, breaks the flow". Added to the same branch, `raccoons-transitions`, not merged.

- A click on one of our cards now opens it large over the page, and no longer in a new tab. Arrow keys, two side buttons or a swipe step through its set; Escape, the close button or a click on the dark closes it. The sets: a deck's help card, front and back; on the front page the card back and the six reference-card sides as one set of seven (the reference cards could not be opened at all before); and in a list's pictures view, every card in the list, at Scryfall's larger size.
- The help and reference cards were 520 or 600 pixels wide, too small to read enlarged, so `static/img/full/` holds them at the cut card's own size, 750 x 1050 (3.5 MB for thirty). Without script the help card's link opens that picture.
- It is a `dialog` shown as a modal, so focus stays inside it and Escape works without code. First try let the card run off the bottom of a desktop screen: a percentage max-height had nothing to measure against inside the grid. It is sized against the viewport now.
- Checked at 1280 and 390 wide: opens from the strip, a help card and a list card; next, previous, Escape and a click outside all work; the card stays on screen; the address does not change; no errors. `npm run check` and `npm run build` clean.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, 4:28pm PT: the raccoons, a fade between pages, a wider fold-out

The operator: call Bello's deck "the raccoons" everywhere; moving between pages needs a transition, it is confusing to read; some column dropdowns are too thin on desktop. On the branch `raccoons-transitions`, not merged.

- The deck is "The raccoons" in every place the site names it, and its page moved to `/decks/raccoons`, with a redirect from `/decks/bello`. Its key in the copied data stays `bello`. Its line is now "Raccoons whose furniture comes alive, but only on your turn." Its commander is still named as Bello, which is the card's name. Not changed, because it is a picture of the printed card: the help card still reads "Bello's furniture". That is the print path's to change.
- Between pages the old page fades out and the new one fades in and rises 14px, about 0.4 s in all; the bar and footer stay still. Before, a click swapped the page in place with the same bar and a similar hero, so it was easy to miss that anything had changed. Links within a page are left alone.
- "Too thin": I took this to be the front page's "How it plays" fold-outs, which opened inside a column about 250px wide. On a wide screen an open deck now takes the whole row, with its text and its help card side by side. First try put the grid on the `details` element itself, which browsers do not lay out as a grid; the content is now in a wrapper inside it.
- Checked at 1280 wide: the raccoons' fold-out, no sideways scroll, the old name nowhere in the page's text; a click through to the deck page runs one view transition and lands at the top. At 390 wide an open deck stays in its column. `npm run check` and `npm run build` clean.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, 4:24pm PT: the most thematic art for each card

The operator: "can you find the most thematic art version for each card? there's a lot of avatar in your default options". On the branch `themed-art`, not merged.

- The pictures had been Scryfall's default printing of each card, which is usually the newest. Measured against every printing of the 988 cards on the site: 256 of 1,208 pictures were crossover printings, 138 of them Star Trek Commander. (He said Avatar; only 11 were Avatar. The crossovers as a whole were the trouble.)
- `tools/fetch_printings.py` fetches every paper printing of each card from Scryfall (one request a card, under ten a second) into a cache that is not committed. `tools/pick_printings.py` picks one per deck and card: the deck's own world, then Bloomburrow, then Eldraine and Lorwyn, then the newest plain-frame printing from Magic's own worlds, and a crossover only when the card has no other. It is the print path's rule with the storybook step and the crossover penalty added. A crossover is told by Scryfall's triangle stamp or its `universesbeyond` promo type, plus Secret Lair drops.
- After: 48 of 1,237 pictures are crossover printings, every one a card that exists in no other printing (Bosco, the Hobbit bears, Momo and so on). Every card now has a picture; before, one to eight a deck had none.
- The rule ranks sets, it does not look at the art. Nobody has looked at 1,237 pictures; I looked at the bears' first rows.
- The pictures are now the site's own picks and can differ from the printing in the sleeve. The note under each list says so.
- Checked: `npm run check` and `npm run build` clean; 25 picture addresses sampled all answer; the bears in pictures view show no broken picture.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, 4:15pm PT: made true to what prints, after the plan review

A correction first: the times on the four entries below this one ("about 4:25pm" to "about 5:10pm") and on the deck pages entry ("about 4:00pm") were my guesses and ran ahead of the clock. This entry's time is read from the clock. The commit times in git are right for all of them.

The Commander decks session passed on item 27 of its plan review (the workspace `decisions/` file ending `burrow-plan-review.md`): two lines of the front page were not true of what prints, and the otters' line overstated. Checked against the site and the review; all three were there. On the branch `true-to-print`, not merged.

- "the weak ones were brought up until nobody was left behind" is gone. The idea card now says the two runaway decks were cut and each sideboard carries a stronger list.
- "The eight that are left are close" is replaced: seven print their all-animal list as measured and only the bears a stronger one; those lists ran from 12% (the foxes) to 28% (the cats) against an even 25%, said as "about one in eight" and "a little over one in four"; the frogs and otters have no result. The aside adds that few games were between these eight alone (375 of 2,199 by the review), so small gaps mean little.
- The otters: "every spell you cast that is not a creature makes them bigger".
- The copies were stale too, since the same review corrected the cards. Copied again: `howto.json` (Bello's help card names two cards that are in his hundred; flash is said one way), all twelve help cards and the six reference-card sides re-rendered and cropped (reference rules corrected, the gilt band moved inside the safe area), and the lists re-exported (tokens for sideboard cards and two emblems are now printed: 121 token cards across the eight, up from 102).
- The site states no order counts, so the new totals (582 and 574, 1,156) change nothing here.
- Checked: `npm run check` and `npm run build` clean.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, about 5:10pm PT: the stump holder joins the box plan

The operator's idea, in his words: the eventual holder is "a stump that I treat stain and probably epoxy, and then cut out box sized gaps". On the branch `stump-holder`, not merged.

- `/box` has a new section, "One day, a stump": treat, stain, probably epoxy, cut a gap for each box. The gap's size is the slot the box script already defines (92 x 158 mm, at least 119 deep, two 8 x 3 mm magnets), now exported in `facts.json`. It says plainly that this is an idea: no stump is chosen and nothing is drawn. "Dry it", "dark" and "to seal it and fill its cracks" are my glosses on his words.
- The front page's boxes list has one line pointing at the idea.
- Checked: `npm run check` and `npm run build` clean; the box page at 1280 and 390 wide, no sideways scroll, no errors.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

## 28 November 2026, about 4:55pm PT: the logo, a favicon, a bar across the top, the box plan, names or pictures

The operator asked for a favicon, the logo, some sort of nav, the box plan, and a switch between names and pictures that opens on names with the hover. On the branch `nav-logo-box`, not merged.

- The logo is the S1 stump he picked for the card back. It is in the bar across the top and in the footer, and the favicon is the stump in pale gilt on the card back's night (SVG, a 48px PNG and an Apple touch icon).
- A bar on every page, sticky: the logo and name, The decks, The cards, The box, Keeping it even, and Tell me what you think. On a phone the links sit under the name and slide sideways. The deck pages' breadcrumb went, since the bar does its job. The footer and bar now come from the layout.
- `/box`: the plan of the deck box. Sizes, the three drawings from the bench's `deckbox.py` (cut through, front and lid, plan and slot) in the Burrow's colours, and how the parts work. The words are rewritten from the concept sheet for someone who has not seen it. `tools/export_box.py` copies the drawings; it imports the bench script and writes nothing there. The front page's boxes section links to it.
- Lists: a Names / Pictures switch. Names is the default and keeps the hover; pictures shows every card as a grid; the choice is remembered in the browser.
- Checked at 1280 and 390 wide on the front page, the box page and the frogs: no sideways scroll, no errors; the switch opens on names, shows 99 pictures and 2 name tiles for the frogs, and is remembered after a reload; the bar's links work from a deck page and a section's heading lands below the bar.

Usage: n/a (the session reported no rate-limit status, cost or tokens).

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
