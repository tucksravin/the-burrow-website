<script>
	import { deck } from '#lib/data/decks.js';
	import facts from '#lib/data/box/facts.json';
	import section from '#lib/data/box/section.svg?raw';
	import front from '#lib/data/box/front.svg?raw';
	import plan from '#lib/data/box/plan.svg?raw';
	import Lid from '#lib/components/Lid.svelte';
	import OrbRow from '#lib/components/OrbRow.svelte';
	import Rule from '#lib/components/Rule.svelte';
	import Stump from '#lib/components/Stump.svelte';

	const title = 'The box · The Burrow';
	const description = 'The plan of the wooden box each Burrow deck lives in: three layers of laser-cut sheet, a window for the commander and five for the colours.';
	const [w, d, h] = facts.outside;
	const inches = (mm) => (mm / 25.4).toFixed(1);
	const [slotW, slotD, slotH] = facts.slot;
	const [magnetD, magnetT] = facts.slot_magnet;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="https://the-burrow.tuckerlemos.com/og.jpg" />
</svelte:head>

<header class="hero boxhero">
	<div class="wrap hero-grid">
		<div class="hero-text">
			<p class="eyebrow">The plan</p>
			<h1>The box</h1>
			<p class="lead">
				One wooden box for one deck, laser-cut the way board game inserts are: dark wood outside, two pale layers
				inside, and the deck’s animal on the lid.
			</p>
			<p class="status">
				Four test boxes were laser-cut in birch in December 2026: the three-layer box drawn here, and three leaner
				versions of it. Two of the leaner ones were built by the 17th. The lid’s magnet catch feels right. The walls
				lean too much on glue, so the goal for the next set is parts that slot together and stand before any glue. The
				sizes and drawings below are still the first plan’s; the animals on the lids come later.
			</p>
		</div>
		<Lid deck={deck('squirrels')} />
	</div>
</header>

<main>
	<section class="wrap" id="idea">
		<p class="eyebrow">What it is</p>
		<h2>Three layers, three bays, no hinges</h2>
		<div class="prose">
			<p>
				Every wall is three sheets thick: a pale liner, a pale middle layer and a dark shell. The pale layers stop at
				a ledge and the shell runs a little higher, so the lid drops inside the rim, slides forward to lock, and slides
				back to lift out.
			</p>
		</div>
		<ul class="numbers">
			<li><b>{w} × {d} × {h}&nbsp;mm</b><span>outside: about {inches(w)} × {inches(d)} × {inches(h)} in</span></li>
			<li><b>About {100 + facts.middle_cards} sleeved cards</b><span>the hundred, and about {facts.middle_cards} for a sideboard and tokens</span></li>
			<li><b>{facts.sheet} mm sheet</b><span>an eighth of an inch, three layers a side</span></li>
			<li><b>3 bays</b><span>the deck, sideboard and tokens, dice</span></li>
		</ul>
		<p class="listlink planlink"><a class="btn dark" href="/box/plans">The full plans: every part, and how to build it</a></p>
	</section>

	<OrbRow />

	<section class="wrap plans" id="drawings">
		<p class="eyebrow">The drawings</p>
		<h2>Cut through, from the front, and from above</h2>
		<p class="sub">Sizes are in millimetres. On a phone, slide a drawing sideways to see all of it.</p>

		<figure>
			<!-- svelte-ignore a11y_no_noninteractive_tabindex: the drawing scrolls sideways on a phone, so the keyboard must be able to reach it -->
			<div class="dwgwrap studded" tabindex="0" role="region" aria-label="The box cut through, front to back">{@html section}</div>
			<figcaption>
				<b>Cut through, front to back.</b> The front is at the left. Dark is the outer shell and base; pale is the
				two inner layers, the base plates, the three layers of the lid and the two dividers. Grey is the magnets, and
				the clear pane just inside the front wall with the commander behind it.
			</figcaption>
		</figure>

		<figure>
			<!-- svelte-ignore a11y_no_noninteractive_tabindex: the drawing scrolls sideways on a phone, so the keyboard must be able to reach it -->
			<div class="dwgwrap studded" tabindex="0" role="region" aria-label="The front of the box, and the lid from above">{@html front}</div>
			<figcaption>
				<b>The front, and the lid from above.</b> The commander shows through a window in the front. The five small
				holes in the lid are the colour windows. The dashed circles are the magnets hidden inside the lid.
			</figcaption>
		</figure>

		<figure>
			<!-- svelte-ignore a11y_no_noninteractive_tabindex: the drawing scrolls sideways on a phone, so the keyboard must be able to reach it -->
			<div class="dwgwrap studded" tabindex="0" role="region" aria-label="The box from above, and the slot it stands in">{@html plan}</div>
			<figcaption>
				<b>From above with the lid off, and the slot it stands in.</b> Left, the three layers, the commander’s pocket
				at the front and the slots the dividers drop into. Right, the slot: any shelf, case or carousel made later
				only has to offer this, with two magnets in its floor to meet the two in the box’s base.
			</figcaption>
		</figure>
	</section>

	<Rule />

	<section class="wrap" id="how">
		<p class="eyebrow">How it works</p>
		<h2>The parts you would notice</h2>
		<div class="split plan">
			<div class="prose">
				<ul class="facts">
					<li>
						<b>The commander’s window.</b> A pocket in the front wall, open at the top. A clear pane sits against the
						outer wood and the sleeved commander slides down behind it. The lid closes the pocket, and a notch behind
						lets a thumb push the card back up.
					</li>
					<li>
						<b>The lid.</b> A flat slab of three pale layers, engraved; the test boxes have one engraved face and one plain. It drops in at the back and slides
						forward a few millimetres to lock under four small hooks in the rim, so it stays on with the box any way
						up. Magnets hidden inside it settle it in place, and turned over it seats with its other face up.
					</li>
					<li>
						<b>The colours.</b> Five small windows in a ring near the front of the lid. Inside the lid each has a
						slide with a steel pin; a magnet drawn over the pin brings its colour under the window or takes it away.
					</li>
				</ul>
			</div>
			<div class="prose">
				<ul class="facts">
					<li>
						<b>The bays.</b> The deck’s bay is {facts.bays.deck} mm front to back, enough for a hundred sleeved cards.
						Behind it is a {facts.bays.middle} mm bay for the sideboard and tokens, and a {facts.bays.dice} mm bay for
						dice. One divider is loose; the other is glued.
					</li>
					<li>
						<b>The dice bay.</b> Its floor slopes down to one side, where a small gate in the wall slides up. Lid off,
						lift the gate and the dice run out. With the lid on, the gate cannot rise.
					</li>
					<li>
						<b>The finger dips.</b> The inner layers dip along the middle of each long side, under the lid, so fingers
						can get round a handful of cards.
					</li>
					<li>
						<b>Boxes that join.</b> Small magnets in the sides, front and back pull boxes facing the same way together,
						so a set stands as a block with every lid showing.
					</li>
				</ul>
			</div>
		</div>
	</section>

	<Rule />

	<section class="wrap" id="stump">
		<p class="eyebrow">Where the boxes will live</p>
		<h2>One day, a stump</h2>
		<div class="split holder">
			<div class="bigstump"><Stump label="The Burrow’s stump" /></div>
			<div class="prose">
				<p class="big">
					The holder I have in mind for the eight boxes is a real tree stump, with a gap cut into it for each box.
				</p>
				<ul class="facts">
					<li><b>Treat it.</b> Dry the stump and treat the wood so it stays sound indoors.</li>
					<li><b>Stain it.</b> Dark, to sit with the boxes’ outer wood.</li>
					<li><b>Probably epoxy.</b> A clear pour to seal it and fill its cracks.</li>
					<li>
						<b>Cut the gaps.</b> One for each box, each the slot in the drawing above: {slotW} × {slotD} mm across and
						at least {slotH} mm deep, with two {magnetD} × {magnetT} mm magnets in its floor to meet the two in the
						box’s base.
					</li>
				</ul>
				<p class="status dark">
					This is an idea, not a drawing. No stump is chosen, and how the gaps are laid out depends on the stump.
				</p>
			</div>
		</div>
	</section>

	<section class="thoughts ask">
		<div class="wrap">
			<h2>Would you change anything about it?</h2>
			<p><a class="btn dark" href="/#thoughts">Tell me what you think</a></p>
		</div>
	</section>
</main>
