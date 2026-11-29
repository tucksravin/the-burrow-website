# Test boxes 01 and 02: what to order, what to buy, how to put them together

Two standard deck boxes, each 89.2 x 155.2 x 114.2 mm to the top of the lid, with four hooks standing 0.8 mm above that. They are the same shapes throughout. Box 01 is birch all through, with the Incidental Fox mark on its lid; box 02 has a walnut shell and a helmet face in the same brush on its lid; each has its own number under its base. Every file that belongs to one box only has `box01` or `box-01`, `box02` or `box-02` in its name; the build steps below are for one box, done twice. Made by `doc-src/order.py`; do not edit by hand.

Nothing here has been cut. Every fit is from the drawings.

## The files

Every part is one SVG file in `parts/`, in millimetres at full size. Cut lines are blue hairlines; engraving is solid grey fill. That is what Ponoko's help page recommends; its upload tool asks you to confirm what each colour means. The table's counts include the spares listed under the notes.


### Outside wood for box 01, in birch (the shell and outer base)

| File | How many | Size, mm | Engraved |
| --- | --- | --- | --- |
| `parts/dark/box01-birch-01-outer-base-engraved` | 1 | 155.2 x 89.2 | yes |
| `parts/dark/box01-birch-02-shell-side-left` | 1 | 155.2 x 115 |  |
| `parts/dark/box01-birch-03-shell-side-right` | 1 | 155.2 x 115 |  |
| `parts/dark/box01-birch-04-shell-front` | 1 | 89.2 x 111 |  |
| `parts/dark/box01-birch-05-shell-back` | 1 | 89.2 x 111 |  |

### Outside wood for box 02, in walnut (the shell and outer base)

| File | How many | Size, mm | Engraved |
| --- | --- | --- | --- |
| `parts/walnut/box02-walnut-01-outer-base-engraved` | 1 | 155.2 x 89.2 | yes |
| `parts/walnut/box02-walnut-02-shell-side-left` | 1 | 155.2 x 115 |  |
| `parts/walnut/box02-walnut-03-shell-side-right` | 1 | 155.2 x 115 |  |
| `parts/walnut/box02-walnut-04-shell-front` | 1 | 89.2 x 111 |  |
| `parts/walnut/box02-walnut-05-shell-back` | 1 | 89.2 x 111 |  |

### Pale wood (liner, middle layer, bases, lid, dividers, slides)

| File | How many | Size, mm | Engraved |
| --- | --- | --- | --- |
| `parts/light/01-middle-base` | 2 | 148.4 x 82.4 |  |
| `parts/light/02-inner-base-engraved` | 2 | 135.4 x 69.4 | yes |
| `parts/light/03-middle-side-left` | 2 | 148.4 x 98.2 |  |
| `parts/light/04-middle-side-right` | 2 | 109.3 x 98.2 |  |
| `parts/light/05-dice-gate` | 3 | 38.7 x 98.2 |  |
| `parts/light/06-middle-front` | 3 | 76 x 98.2 |  |
| `parts/light/07-middle-back` | 2 | 76 x 98.2 |  |
| `parts/light/08-liner-side-left` | 3 | 142 x 98.2 |  |
| `parts/light/09-liner-side-right` | 3 | 142 x 98.2 |  |
| `parts/light/10-liner-front` | 2 | 69.4 x 98.2 |  |
| `parts/light/11-liner-back` | 2 | 69.4 x 98.2 |  |
| `parts/light/12-lid-face-engraved-box-01` | 1 | 144.2 x 82.2 | yes |
| `parts/light/13-lid-face` | 2 | 144.2 x 82.2 |  |
| `parts/light/14-lid-middle` | 2 | 144.2 x 88.2 |  |
| `parts/light/15-divider` | 2 | 75.4 x 94 |  |
| `parts/light/16-dice-divider` | 2 | 72.4 x 97.7 |  |
| `parts/light/17-card-follower` | 4 | 75.4 x 96.5 |  |
| `parts/light/18-dice-ramp-engraved` | 2 | 78.5 x 32 | yes |
| `parts/light/19-pip-slide-solid` | 18 | 11.9 x 7.7 |  |
| `parts/light/20-lid-face-engraved-box-02` | 1 | 144.2 x 82.2 | yes |

### Clear acrylic (the pane)

| File | How many | Size, mm | Engraved |
| --- | --- | --- | --- |
| `parts/clear/01-pane` | 3 | 67.4 x 93 |  |
| `parts/clear/02-dice-gate-clear` | 2 | 38.7 x 98.2 |  |

## Where and in what

Drawn for **Ponoko** (ponoko.com), the one service I found that lists thin birch plywood, walnut and clear acrylic and engraves wood. What its pages said on 28 November 2026:

| For | Material to pick | Why |
| --- | --- | --- |
| Pale wood | Birch Plywood, 3.20 mm | the thickness the drawings use |
| Outside wood, box 01 | Birch Plywood, 3.20 mm | the folder `parts/dark`: the whole of box 01 is birch |
| Outside wood, box 02 | Walnut Hardwood, 3.20 mm | the folder `parts/walnut`: the same five shapes, with box 02's number under the base |
| The pane | Clear Acrylic, 2.00 mm | in front of the commander |

- Box 01 is birch all through. Box 02 has a walnut shell and outer base over the same pale inside. Ponoko's walnut page lists 3.20 mm but also gives a range of 2.9 to 3.5 mm, and its birch page 2.8 to 3.5, with no tolerance for either. The joints are drawn for 3.2 mm. What matters is the pale sheet: at 3.3 mm it still fits, and above that the ends of the liners and floor and the tops of the lid's ears need sanding, which the operator has said is fine (28 November 2026). The walnut's thickness does not change the inside of the shell, which the finger joints set; thick walnut only stands a little proud outside.
- Upload the SVG files in `parts/` and nothing else, and set the quantity shown for each. The folder `dxf-not-for-ponoko/` holds the same cut lines as DXF with no engraving, for a laser whose software wants DXF; do not upload it.
- The files in `parts/dark` (names starting `box01-birch`) go in birch and those in `parts/walnut` (names starting `box02-walnut`) in walnut. Four of the five shapes are the same in both, so go by the name.
- If the order form offers a finish or protective covering for the acrylic, take the papered or filmed one: step 9 peels it off. Ponoko lays the parts out on the sheet itself.
- Ponoko shows the price and the delivery date only at checkout. I have no quote. Its pages say there is no minimum quantity and no setup fee, but also "from $50", so expect a floor on the order's value.
- Ponoko's limits, as its pages gave them on 28 November 2026, and how the files meet them:
   - No part under 6 mm. The smallest here is the colour slide, about 12 x 8 mm, with one 3 mm hole.
   - No feature under 1 mm in birch and acrylic, and 3 mm in walnut. The narrowest wood in the walnut files is 3.3 mm as drawn: the tip of each hook on the shell sides (3.6 mm deep behind the tip), and the wood between each magnet hole and the window or the base joint on the front and back. The cut takes about 0.2 mm off those.
   - 1 mm between cuts. The tightest gap is 1.4 mm as drawn, about 0.2 mm less once cut; a script measures it in every file.
   - Under 3000 points a file, no text left as type, no doubled lines, one part a file. All text is outlines.
   - Engraved detail no finer than 1 mm. The small text is set bold and fattened so that all but the corners of the letters are 1 mm or wider. The d20's lines are 1 mm. The lid drawings are brush strokes that end in points, so their tips are finer than 1 mm and cannot be otherwise; Ponoko's help pages call this figure a recommended minimum, below which engraving is less crisp.
   - Colours are assigned at upload: set the blue line to cut and the grey fill to area engraving, which is the pairing Ponoko's help page recommends.
   - Ponoko's acrylic page lists 2.00 mm but also states a minimum thickness of 2.49 mm. Check that 2.00 mm can be picked before paying. If it cannot, 2.5 mm still leaves room for the sleeved card in the pocket; 3 mm does not.

## Notes for the order

- The colour slides in this order are solid: 14 of them, 7 a box: five to use and two spare. Paint the 7 mm at the end without the pin hole, both faces, one in each colour. The kind with a large hole for a 5.5 mm coloured disc is left out until there is a source for the discs.
- The laser burns away about 0.2 mm on the line and Ponoko does not correct for it in wood. The holes for magnets and pins are drawn that much small. The joints are not corrected and will be a little slack; glue takes it up.
- The drawings assume sheet 3.2 mm thick for both woods and 2 mm for the pane. If the sheet offered is a different thickness, tell me before ordering.
- The commander is the one sleeved card. It slides down behind a clear pane in the pocket at the front. No bought holder goes in these boxes: the one you looked at is about 73 x 110 mm by its listing and the pocket is 68 x 93.5.
- Boxes join into a grid, all facing the same way with their lids showing. Each long side of the shell has two holes for 8 x 3 mm magnets, north out on the right and south out on the left. The front and the back each have two holes for 6 x 3 mm magnets, low down, south out of the front and north out of the back.
- **The lid locks.** It drops in at the back of its opening and slides 4 mm forward, which takes four ears on its middle layer under four hooks standing on the rim, two a side. Slid forward, it cannot lift, whichever way up the box is, and it covers the commander pocket. Its magnets sit over the rods only in that position, so they pull it forward and hold it. To open, slide the lid back and lift. The lid is 4 mm shorter than its opening, so a gap of 4 to 5 mm shows at the back when it is locked, over the top of the back wall; nothing can come out through it.
- The rods now stand in the top of the dice divider, not the back wall, and the dice divider is the full height of the box.
- The middle bay has a card follower: a second, movable divider that takes up the slack behind a short stack of sideboard and token cards, in steps of 7 mm.
- Six files are engraved; everything else is cut only. Engraving is charged by machine time, so each of these adds to the price; the lid drawings are the largest.
   - Two lid faces: box 01's has the mark, 54.7 x 50 mm, and box 02's the helmet face, about 34 x 46 mm, in the same place and the same way up.
   - Two outer bases, one in each outside wood, each with two lines of text on the face that will be the bottom: the maker's name, and the box's number and date.
   - The inner base, the floor, has the bay names: deck, and side + tokens. That face goes up, with the names along the right-hand edge; they read from the box's right-hand side, like the mark on the lid.
   - The dice ramp has a d20, about 17 mm tall, on the face that goes up.
- **Spares in the counts:** one extra each of the liner side left, the liner side right, the middle front, the dice gate and the pane, and four extra colour slides (14 for the boxes, 4 more). These are the parts that snap, scratch, get sanded too thin or get lost.
- **Two things to try, also in the counts.** A design review suggested them as ways to make later boxes quicker to build; each costs one small part a box.
   - A dice gate in the 2 mm clear acrylic (`dice gate clear`, one a box). It is thinner than its channel, so it needs no sanding or wax, and wood glue does not stick to it. It will rattle about a millimetre and the dice show through it. Try it in place of the wooden gate and keep whichever is better.
   - A second card follower a box. Try one in the loose divider's place, in the middle pair of slots: its short ear sits in the top of the slot. If it stays put when cards are pulled and when the box is shaken with the lid off, later boxes can drop the loose divider and its long slots, and with them the thin finger of wood between two slots.
- Each lid has one engraved face and one plain one. The other is the same outline, plain. The two go on the same way up as each other: laid one on the other as they were cut, their windows line up. With one turned over on the other they do not.
- The mark lies along the lid, its top toward the box's left side, so it reads upright from the right-hand long side. That is the way the lid drawings lie. Say if you want it turned to read from the front.
- The same files open in Inkscape, which is what the Central Library's Octavia Lab asks for, if you cut there instead.


## What to buy besides the cut parts

| What | For one box | Size | For | Where |
| --- | --- | --- | --- | --- |
| Disc magnets | 6 | 8 x 3 mm | two in the base, to meet a holder's slot; two in each long side, to join boxes side by side | Apex Magnets, 8 x 3 mm disc N48, 30 for $9.99 |
| Rod magnets | 4 | 3 x 6 mm, magnetised along the length | the top of the dice divider, two in each notch, to hold the lid | Apex Magnets, 3 x 6 mm cylinder N48, 50 for $10.99 |
| Disc magnets | 6 | 6 x 3 mm | two inside the lid; two low in the front and two in the back, to join boxes front to back | Apex Magnets, 6 x 3 mm disc N48, 50 for $10.99 |
| One more magnet, any of the above | 1, once | | glued in the end of a stick marked N: the setting stick, which also moves the colour slides | from the packs above |
| Steel pins | 5 | 2.9 to 3.0 mm across, 2.8 mm long | one in each colour slide; cut from wire and file the ends flat | Hillman galvanized utility wire, 9 gauge (2.9 mm), the operator's pick; a drop of glue takes up the slack in the hole |
| Wheel weights (optional) | 20 to 28 segments | 1/4 oz (7 g) steel, adhesive backed | ballast under the dice ramp, for heft | search "1/4 oz steel adhesive wheel weights"; steel or zinc, not lead (marked Pb) |
| Paint | 5 colours | model enamel or acrylic | white, blue, black, red, green, for the ends of the solid slides | Testors Craft enamel set, 9 bottles |
| Wood glue (PVA), 5 minute epoxy, 220 grit paper, masking tape, a candle | | | | any hardware shop: Titebond Original, Gorilla Epoxy, 3M 220 grit |

- The prices are what the sellers' pages showed on 28 November 2026. The magnet pages are apexmagnets.com/8mm-x-3mm-disc-neodymium-magnet, apexmagnets.com/magnets/6mm-x-3mm-disc-neodymium-magnets and apexmagnets.com/magnets/3mm-x-6mm-cylinders-neodymium-magnet.
- For the two boxes together: 12 of the 8 x 3 mm discs, 12 of the 6 x 3 mm, 8 rods, 10 pins, and one more magnet for the stick. One pack of each covers both.
- Each box takes 6 of the 8 x 3 mm discs, so a pack of 30 covers 5 boxes and a pack of 200 covers 33. Each box takes 6 of the 6 x 3 mm discs. A pack of 50 rods covers twelve boxes. A 50 ft coil of wire makes pins for every box you will ever build; cut them with a hacksaw or bolt cutters, since 2.9 mm steel is too much for side cutters.
- Buy true metric sizes. Listings that say "6 mm (1/4 inch)" may be 6.35 mm, which will not go in a 6 mm hole. Some 3 x 6 mm rods are magnetised across the diameter; those will not hold the lid.
- The pin steel must be the kind a magnet picks up. Many small rods and wires on sale are 304 stainless, which the stick will not pull; try a piece on the stick before cutting five. The hole cuts to about 3.0 mm, so the rod should measure 3.0 mm or a little under.
- The sellers quote pull against bare steel: about 1 kg for the 6 x 3 disc and 0.4 kg for a rod. Through 3.2 mm of wood it is far less, and no seller gives that figure.
- The paint set's colours are from a search result, not the seller's page.


## Putting it together

This order is reasoned from the drawings, not tried. Dry-fit every step before glue.

1. **Check the delivery.** Count the parts against the lists above. Measure the sheet with calipers.
   - The pale parts that sit between two others are drawn 0.2 mm short at each end, and the innermost ones 0.3 mm. By the drawings, pale sheet of exactly 3.3 mm still goes together: the walls with about 0.2 mm to spare, the lid's ears under the hooks with 0.1 to 0.3 mm depending on how much the cut takes off.
   - If the sheet is anywhere near 3.3 mm, expect to sand the ends of the liner front, the liner back and the inner base first, then the middle front, the middle back, the long walls and the two short ends of the dice ramp. Try each in its place before glue.
2. **Dry-fit the shell.** The five outside parts go together by their fingers with no glue: the outer base, two sides, front (with the window) and back. The outer base has two lines of text on one face: that face goes down, on the outside. One side has an opening near one corner: it goes on the right, as seen from the front, with the opening at the back and the bottom. Each side has two hooks standing on its top edge, each beside a notch: on both sides the hook goes toward the front of the box and the notch toward the back. The left side fits either way round by its fingers, so check it against the right one. While they are fitted, pencil OUT and FRONT on the outside face of each long side. The base's fingers fit both ways round, so mark its front now: the two magnet holes are 80 and 120 mm from the front.
3. **Make the setting stick.** First find a magnet's north face with a phone's compass: held level beside the phone, the north face pushes the compass's north end away. Glue that magnet in the end of a stick with its north face showing, and mark the stick N. Pick up every magnet with this stick from now on, so they all go in the same way.
4. **Fit the colour slides.** Pick five of the seven for this box. Rub each on 220 grit paper laid flat until it is about 0.3 mm thinner than the sheet: the paint to come takes some of that back. It should slide freely in its track in the lid's middle layer with a lid face held on each side. Then paint the first 7 mm from the end without the hole, stopping just short of the hole, both faces, one colour each, thinly: the whole window has to show paint, and let it dry hard. Check it still slides; if not, sand the paint back. Press a steel pin into the hole with a touch of epoxy. Let it cure.
5. **Glue up the lid.**
   - Stack the three layers dry first: engraved face down on the bench with the drawing underneath, then the middle layer, then the plain face. Turn the plain face over or round until its five windows sit exactly over the five in the engraved face; only one way does. The five tracks in the middle layer must sit between them, a track under every window, with the magnet holes at the end away from the windows. The middle layer fits only one way up. Pencil "this side to the mark" on the side of the middle layer that lies against the engraved face, and pencil a mark on the plain face so it goes back the same way.
   - Now the two lid magnets. They go in opposite ways, and the stick only presses a magnet in one way, so the middle layer is turned over between them. A magnet picked up on the stick goes into a hole north first, so its north ends up facing down, away from you. Take the middle layer off the stack. Lay it pencilled side down. With the stick, press a magnet into the hole on the pentagon's side of the lid: its north then faces the pencilled side. Epoxy it and let it grab. Turn the middle layer over, pencilled side up, and press the second magnet into the other hole the same way: its north then faces away from the pencilled side. Epoxy it.
   - Check before going on: the setting stick's N end should be pushed away by one magnet and pulled by the other, from the same side.
   - Rub candle wax on the walls of the five tracks.
   - Spread wood glue on the back of the engraved face as a thin film, not a bead, and none within a finger's width of the windows: the wood between the tracks is narrow, and glue squeezed into a track sticks its slide. Lay the middle layer on it, pencilled side down, edges flush.
   - Drop the slides into their tracks, painted ends toward the centre of the pentagon. You are looking at the back of the engraved face, so the order runs the other way: starting from the window nearest the lid's long edge and going anticlockwise, white, blue, black, red, green. Turn it over in your hand first and check: from the front it should read clockwise.
   - Glue the plain face on as you marked it, its windows over the others, with the same thin film and none near the windows. Weight it under a flat board.
   - In the first ten minutes move every slide twice with the stick. A slide that sticks now is stuck for good.
6. **Shell magnets, then glue the shell.** The four walls of the shell each have two holes for magnets that join this box to its neighbours. They go in now, with the panels flat on the bench, where both faces can be reached. Seen from the front, north must face out of the right side and the back, and south out of the left side and the front. The stick does that for you if you press from the correct face.
   - Pencil OUT on the outside face of the front and the back as well. The front is the panel with the window; on both, the two magnet holes are near the bottom edge.
   - Lay a sheet of baking paper or taped card on a flat bench, so epoxy cannot stick a panel down.
   - **Right side (the one with the opening) and back:** lay the panel OUT face down. Press each magnet in from the inside face with the stick until it stops on the bench. It ends flush with the outside.
   - **Left side and front:** lay the panel OUT face up. Press each magnet in from the outside face until it stops on the bench. It ends 0.2 mm below the outside face, which does not matter.
   - The two long sides take the 8 x 3 mm magnets; the front and back take the 6 x 3 mm ones. Press gently: the front and back holes have only about 3 mm of wood above and below them. If a magnet binds, ease the hole with a round file; do not force it.
   - A drop of epoxy round each. When it has cured, scrape any epoxy standing proud of the inside faces flat, so the parts behind can sit against them. Then check with the stick held at each OUT face: its N end is pushed away by the magnets in the right side and the back, and pulled by those in the left side and the front.
   - Glue the shell. The side with the opening on the right, opening at the back and the bottom. Wood glue on the fingers; masking tape round it; check it is square against the middle base. Let it cure.
7. **Base.** The outer base has two lines of text engraved on one face; that face is the bottom of the box. Press the two base magnets into the outer base from inside, flush with the bottom, north facing down out of the box. Epoxy. Glue the middle base over them. The parts glued in behind the walls in the next steps back the shell magnets.
8. **Long walls.** The left and right walls are different parts. Left and right are as seen from the front of the box. Sort them out dry before any glue.
   - **Left:** the middle side left (full length, a dip in the middle of its top) and the liner side left (four slots).
   - **Right:** the middle side right (shorter, its dip running out to one end), the liner side right (three slots, an opening in one corner, its dip running nearly to one end) and the dice gate (a plate about 39 mm wide and the height of the walls, with a finger hole near one end: that end is its top).
   - Stand them all in the shell with no glue, on the middle base. Each liner side lies against its middle layer, 3.2 mm in from the front end and 3.2 mm in from the back wall, with its slots hanging down from the dip.
   - Left: the liner side has a slot about 34 mm from one end; that end goes to the back. The middle side left goes whichever way round lines its dip up with the liner's.
   - Right: the opening in the liner side goes at the back and the bottom, in line with the opening in the shell. The middle side right is shorter than the wall and its dip runs out to one end: that end is toward the back, and the dice gate stands behind it, filling the rest of that layer.
   - Pencil L or R and an arrow to the back on all of them and take them out.
   - **The gate first.** It has to slide between the shell and the liner side, which are exactly one sheet apart. Rub both its faces on 220 grit paper laid flat until it is about 0.3 mm thinner than the sheet, then rub candle wax over its faces and edges.
   - Glue the two middle sides to the long walls of the shell first, standing on the middle base: the left one fills its wall, and the right one is pushed up to the front. Put the gate in behind the right one, dry.
   - Stand the middle front and the middle back in the box dry, at the two ends: the middle front between the two middle sides, the middle back between the left middle side and the gate. They are spacers for the next bullet and come out again.
   - Now glue each liner side to its middle side, standing between the two spacers with its bottom on the middle base. The spacers put it 3.2 mm short of the shell at both ends, which it must be to within half a millimetre. On the right the liner side overhangs the short middle side by about 36 mm at the back: put no glue there or anywhere the gate runs, and try the gate while the glue is wet. It should drop under its own weight.
   - Take the two spacers out before the glue grabs them. The liner sides have a thin finger of wood between two of the slots; handle them by the ends.
9. **Front.** Glue in the middle front, the frame round the commander pocket. Its two legs are under 4 mm wide; carry it by the bottom bar. Peel the film off the face of the pane that goes against the wood. Stand the pane in the pocket against the front wall and fix it with two small dots of epoxy at its bottom corners, clear of the window. Glue the liner front in behind, its thumb notch at the top. Slide a scrap card in a sleeve up and down the pocket to check it runs, then take it out before the glue sets. Peel the film off the pane's other face last.
10. **Floor.** The inner base goes in between the liner walls, engraved face up, centred between the liner front and where the back wall will stand, about 0.3 mm from each. Stand the loose divider in its middle pair of slots, tab in the floor, while the glue grabs: that sets the floor's slots in line with the walls'. Keep glue away from the floor's slots, and lift the divider out as soon as the floor holds. The end whose nearest slot is about 29 mm in goes to the back; the other end's nearest slot is about 48 mm in. Glue it down.
11. **Back, dice divider and ramp, together.** The ramp is held by an ear in a slanted slot in the back wall and another in the dice divider, and it cannot be got in once both are fixed. So the three go in as one.
   - Glue the liner back to the middle back, bottoms flush and centred, and let it cure. The liner back is the plate with a slanted slot and no ear. Hold it as it will stand in the box, seen from the front: the low end of the slot on your right and toward the bottom. The middle back goes on the face away from you. Check it against the dice divider before gluing: held the same way, the two slots slope the same way.
   - The dice divider is the divider with one ear and a slanted slot. Its ear is on the left and the low end of its slot on the right, seen from the front.
   - The dice ramp is the plate with a long ear on each long edge and a d20 engraved on one face; that face goes up. Dry, put one ear in the slot in the back pair and the other in the slot in the dice divider, so the divider and the back pair stand parallel, about 29 mm apart, with the ramp sloping between them. Centre the ramp between them. Hold the three together with two strips of masking tape across their tops. The tape is only for carrying them into the box and comes off once the glue has cured; nothing but wood, glue and magnets stays in the box.
   - Lower them into the box together, still dry: the back pair down against the back wall between the long walls, the dice divider's ear down the last slot in the liner side left, its tab into the last slot in the floor. The ramp should slope about 30 degrees down to the opening on the right, and the gate should still slide.
   - Weight, if you want it. Lift the three out. The space under the ramp is closed for good once they are glued, so the ballast goes in now. Snap 1/4 oz steel stick-on wheel weights into single segments and stick them to the floor of the dice bay and to each other: stacked high on the left, where the underside of the ramp is about 42 mm up, and none on the right, where it is only about 3 mm up. Keep them 2 mm clear of the walls and of where the dice divider and the back wall stand. I expect 20 to 28 segments to fit, 140 to 200 g. Lower the three in again, dry, and take out any segment the ramp or a wall touches: the ramp must sit as it did without them. Put a dab of epoxy over the stack, since foam tape creeps with the years.
   - Lift them out, take the tape off, and glue. On the back pair: the bottom edge, the back face of the middle back, the whole left end, and on the right end only the liner back's end, not the middle back's, which the gate slides against. On the ramp: its two ears. On the dice divider: its ear and its tab, and nothing on its right-hand edge, which is beside the dice opening. Tape them together again as before and lower them in. Keep glue off the gate and check it still slides. Rub wax on the ramp's top face when the glue has cured.
12. **Rods.**
   - Dry first. Stand two rod magnets in each of the two notches in the top of the dice divider: north up in the left notch, south up in the right, seen from the front. A rod on the stick goes in north first, which is right for the right-hand notch. For the left, take each rod off the stick and put in first the end that was on the stick. Tape across both faces of each notch and over the top, one layer of thin tape pressed flat: the lid clears the rods by only a few tenths of a millimetre, so the rods cannot jump up or turn over. Seat the lid on both faces, windows toward the front each time: turn it over sideways, not end over end. Each time, lower it with its ears in the back of the four notches in the rim and slide it forward as far as it goes; the magnets are over the rods only there. It should pull forward and down each time. If it pushes away on one side, turn that pair of rods over. Mark the top of each rod.
   - Take the lid off and put it well aside. Epoxy the rods in as marked. The two rods in a notch push each other apart, and the notch is open on both faces of the divider, so tape one face first, set the rods in epoxy against the tape, then tape the other face and over the top. Keep the rods level with the divider's top edge or a hair below.
   - Leave the lid off until the epoxy has cured. The lid's magnets would lift the rods out of wet epoxy.
13. **The loose divider and the card follower** go in dry. The loose divider has long ears; of the three pairs of slots it can use, the middle pair is the one the bays were drawn for. The card follower is the taller plate with short ears. It goes in the middle bay, behind the sideboard and tokens, to press them forward against the loose divider: drop its ears into whichever pair of shallow notches in the dip sits just behind the cards, with its tab in the floor slot below. There are four places for it, 7 mm apart (the first is the loose divider's own third pair of slots), so a short stack is left with less than 7 mm of slack. It can move to any of the other three. In the place furthest back it leaves about 25 mm for cards, some 40 sleeved; with more than that in the middle bay, leave the follower out.
14. **Fit the catch.** Lay the lid in with its ears in the back of the four notches in the rim, and slide it forward until it stops against the front. The ears pass under the hooks with 0.4 mm or a little more to spare on sheet of 3.2 mm. If every sheet is 3.3 there is almost nothing, and it depends on how much the cut takes off. If the lid will not go fully forward, find the tight hook and ease its underside with a fine file or folded paper, a little at a time. Try it with each face of the lid up. The hooks stand 4 mm above the rest of the rim, a little above the lid; do not lift the box by them.
15. **Finish** is for later boxes. For these two, leave them bare or wipe on one coat, keeping it out of the windows.

Then try the things these boxes exist to test: does the stick move one slide at a time; does a slide stay put when the box is shaken and when another box is stacked on it; does the lid seat and lift; does the lid lock, hold the cards with the box upside down, and stay locked when shaken; do two boxes snap together side by side and front to back, and does a colour slide stay put when they do; does the sleeved commander slide in behind the pane and come out with a thumb in the notch; do fingers reach the cards; with the lid off and the gate lifted, do the dice run out of the right side on their own; does the gate stay shut with the lid on.

## Weak points I know of in these boxes

A review of these files found them. None stops the build; each is something to watch on the real thing.

- **The finger between two slots.** Each liner side has a strip about 3.5 x 50 mm between two of its slots. It may snap in handling before the wall is glued up.
- **The legs of the middle front.** About 3.8 mm wide after cutting, until the part is glued in.
- **The dice gate and ramp.** Untried. The gate runs between the shell and the liner side, which are one sheet apart, so it only slides once it is sanded thinner; glue or swollen wood would stick it. It has no stop: it lifts right out, and it has to be held up while the dice run. The ramp is 30 degrees, which I expect to move dice on waxed wood but have not tried. In the doorway they cross 3.2 mm of liner, then the gate's empty channel, a gap 3.2 mm wide and about 8 mm deep, then 3.2 mm of shell; the last die or two may stop there and want a nudge. The bay is 29.2 mm front to back and the opening 28.4 mm wide and 34 tall. A die is still on the slope as it goes under the top of the opening, so the room that counts is 28.6 mm, measured square to the ramp. A 22 mm d20 is about 27.7 mm from point to point, so it has under 1 mm to spare in all, each way; a 20 mm one has more. The gate has to be lifted about 42 mm, by the finger hole near its top. The ramp is held by about 1 mm of ear in each slot.
- **The liner side right.** Behind the middle side it is held only by its bottom edge, the back wall and the floor, and it has a post about 3.5 mm wide behind the opening.
- **The shell magnets.** Two 8 x 3 mm discs show as metal dots on each long side of the box, and two 6 x 3 mm discs low on the front and on the back. They are there so boxes facing the same way snap together in a grid, lids up. The front and back ones have about 3 mm of wood between the hole and the base joint below and the window above. A box joined in front of another hides that box's commander window. Its lid magnets and rods are now some 40 mm in from its back, so they stay more than 50 mm from the colour slides of the box behind. A box joined on the right covers this box's dice opening, so it has to be slid out of the row to let the dice out; lifting the gate while it is still in the row lets a die into the doorway, where it stops the gate closing.
- **The catch.** Untried. Each hook is a finger of the shell about 3.5 mm long and 3.6 mm deep reaching over a notch, standing 0.8 mm above the lid. Upside down, the front hook on each side carries nearly all the weight of the deck, and a drop could snap one. The lid has about half a millimetre of rattle under the hooks on sheet of 3.2 mm, and over a millimetre if the sheet is 3.0. What stops it sliding back is the magnets and friction, not a positive stop: shaken hard with the back down, it may work loose. Shaken front down it only locks harder.
- **The rods' seat.** The rods sit in notches open on both faces of the dice divider and are held by epoxy alone.
- **The small text.** Under the base and on the floor it is now bold, with strokes about 1 mm wide, to meet Ponoko's figure. The openings inside letters such as e and a are under 1 mm and may fill in; the smallest is about 0.6 mm across.
- **Sheet thickness.** The pale sheet is what the fit depends on. Across the box and along it there is 0.6 mm to spare at 3.2 mm, 0.2 at 3.3 and none by 3.4; the gap between the lid's ears and the hooks is about 0.5 mm at 3.2, 0.2 at 3.3 and gone by 3.4. Ponoko's birch page allows up to 3.5 mm. If the pale sheet comes thick, sand the ends of the liners and the floor and the tops of the lid's ears.
- **Walnut thickness, box 02.** Ponoko's page allows 2.9 to 3.5 mm. It does not change the inside of the shell. Thick walnut leaves the finger ends a few tenths below the faces beside them. Thin walnut leaves them proud, and the outer base can then sit anywhere in a 0.3 mm range: glue it pushed up against the tops of its notches, not flush with the bottom, or the lid's catch gains that much rattle. At 2.9 mm the 3 mm magnets in the right side, the back and the base stand 0.1 mm proud inside; ease the parts that sit against them rather than the magnets.
- **Walnut is not plywood.** It is solid wood: it can cup, and a hook or a finger cut across the grain is weaker than in birch plywood. Ponoko's page says it cannot promise the sheet is flat.

