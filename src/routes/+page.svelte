<script>
	import { decks, laterDecks, cutDecks, deck } from '#lib/data/decks.js';
	import { runs } from '#lib/data/sim.js';
	import Carousel from '#lib/components/Carousel.svelte';
	import Deck from '#lib/components/Deck.svelte';
	import Plays from '#lib/components/Plays.svelte';
	import Lid from '#lib/components/Lid.svelte';
	import OrbRow from '#lib/components/OrbRow.svelte';
	import Rule from '#lib/components/Rule.svelte';
	import ThoughtsForm from '#lib/components/ThoughtsForm.svelte';
	import { openGallery } from '#lib/gallery.svelte.js';

	const title = 'The Burrow';
	const description =
		'Eight storybook-critter Commander decks for friends who have never played Magic, with their own cards and wooden boxes.';

	const reference = [
		['rules-a', 'Rules card, front: your turn drawn top to bottom, showing where you can cast anything and where only instants', 'Rules: your turn, and what you can cast when'],
		['rules-b', 'Rules card, back: lands and mana, abilities, tapping', 'Rules: mana, abilities, tapping'],
		['combat-a', 'Combat card, front: the four steps of combat and five things worth knowing', 'Combat, step by step'],
		['combat-b', 'Combat card, back: the stack, and which ways of getting rid of a permanent work', 'Responding, and what removes what'],
		['glossary-a', 'Glossary card, front: game words and the commander rules', 'Glossary: game words'],
		['glossary-b', 'Glossary card, back: keywords', 'Glossary: keywords']
	];
	// how many games the computer has played in all, to the nearest hundred below, so the sentence stays true as runs are added
	const played = (Math.floor(runs.reduce((n, r) => n + r.games, 0) / 100) * 100).toLocaleString('en-GB');
	const words = [
		['Commander', 'The way of playing Magic these decks are built for. Also the creature that leads your deck: it waits beside the table, in what the cards call the command zone, and you can always cast it, for 2 more mana each time it comes back.'],
		['Legendary', 'One of a kind: a named character, not just any frog.'],
		['Mana', 'What you pay to play a card. It comes mostly from your lands.'],
		['Colours', 'Magic has five: white, blue, black, red and green. A deck uses only its commander’s colours.'],
		['Token', 'A card that stands for something another card makes, like a squirrel or a piece of food.'],
		['Sideboard', 'Spare cards kept beside the deck, to swap in between games.'],
		['Proxy', 'A printed stand-in for a real card, for playing at home.']
	];
	const back = {
		src: '/img/back.jpg',
		alt: 'The Burrow card back: a dark frame with gilt corners, an oval of woodgrain with a tree stump burned faintly into it, and five coloured orbs in a ring',
		caption: 'The back of every card'
	};
	// The cards that are ours, as one set to step through: the back, then the six reference-card sides.
	const ours = [back, ...reference.map(([file, alt, caption]) => ({ src: `/img/full/${file}.jpg`, alt, caption }))];
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="https://the-burrow.tuckerlemos.com/og.jpg" />
</svelte:head>

<header class="hero">
	<div class="wrap hero-grid">
		<div class="hero-text">
			<p class="eyebrow">Eight storybook-critter Commander decks</p>
			<h1>The Burrow</h1>
			<p class="lead">
				A set of Magic decks for friends who have never played. One animal each, a card that says how to play it, and a
				wooden box to live in.
			</p>
			<p class="actions">
				<a class="btn" href="#thoughts">Tell me what you think</a><a class="btn quiet" href="#decks">Meet the decks</a>
			</p>
			<ul class="parade" aria-label="The eight decks">
				{#each decks as d (d.key)}
					<li>
						<a href="/decks/{d.slug}" aria-label={d.name} title={d.name}>
							<svg viewBox={d.lid.viewBox} fill="currentColor" aria-hidden="true">{@html d.lid.paths}</svg>
						</a>
					</li>
				{/each}
			</ul>
			<p class="status">
				In the making, November 2026. Nothing is printed or cut yet, so everything here can still change.
			</p>
		</div>
		<div class="fan" aria-hidden="true">
			<img class="f1" fetchpriority="low" src="/img/rules-a.webp" width="600" height="840" alt="" />
			<img class="f2" fetchpriority="low" src="/img/frogs-a.webp" width="520" height="728" alt="" />
			<img class="f3" fetchpriority="low" src="/img/back.webp" width="720" height="1008" alt="" />
		</div>
	</div>
</header>

<main>
	<section class="wrap idea" id="idea">
		<p class="eyebrow">The idea</p>
		<h2>Sit down, pick an animal, play</h2>
		<div class="prose">
			<p>
				Commander is the way I like to play Magic: four people, a hundred cards each, one legendary creature leading
				the deck. It is also a lot to hand to someone on their first night. The Burrow is my answer: eight decks I can
				put on the table so that anyone can pick the animal they like and be playing a few minutes later.
			</p>
		</div>
		<ul class="three">
			<li>
				<h3>One animal, one idea</h3>
				<p>
					Every deck is as full of its own animal as it can be, and it does one thing a newcomer can hold in their
					head. The frogs hop in and out. The cats pounce. The raccoons’ furniture wakes up.
				</p>
			</li>
			<li>
				<h3>Help in the box</h3>
				<p>
					Each deck comes with a card that says how to play it, and three small reference cards written for the questions
					you can’t ask aloud without giving your plan away.
				</p>
			</li>
			<li>
				<h3>Towards an even table</h3>
				<p>
					Eight decks is two tables of four. A computer has played more than {played} games with nine of the twelve decks I began with. Four were cut: the
					rats for losing, the circus for having no animal at its head, and the birds and bats, which both won far
					more than their share, to make eight.
				</p>
			</li>
		</ul>
	</section>

	<OrbRow />

	<section class="wrap" id="decks">
		<p class="eyebrow">The decks</p>
		<h2>Eight animals</h2>
		<p class="sub">
			The drawing on each is the one that goes on its box lid. The dots are the deck’s colours. “How it plays” opens its
			plan and the how-to card that comes with it, and steps on through the eight; its name leads to its own page, where
			every card in the deck is listed.
		</p>
		<div class="decks">
			{#each decks as d, i (d.key)}<Deck deck={d} at={i} />{/each}
		</div>
		<Plays {decks} />
		<div class="cutnote" id="later">
			<h3>Later adds</h3>
			<p>
				Five side decks, wired in after the eight. They are not part of the set yet. Each has a page with its plan and every
				card in it; the pictures of the cards as they will print follow.
			</p>
		</div>
		<div class="decks later">
			{#each laterDecks as d (d.key)}<Deck deck={d} />{/each}
		</div>
		<div class="cutnote" id="cut">
			<h3>Four that were cut</h3>
			<p>
				The set started as twelve. These four came out to bring the table closer to even, and they might come back
				some day. Each
				has a page that says why it went and how it played.
			</p>
		</div>
		<div class="decks cut">
			{#each cutDecks as d (d.key)}<Deck deck={d} />{/each}
		</div>
	</section>

	<Rule />

	<section class="wrap" id="first-game">
		<p class="eyebrow">If you have never played</p>
		<h2>Your first game</h2>
		<div class="split plan">
			<div class="prose">
				<ul class="facts">
					<li><b>Four of you at a table</b>, one deck each. Everyone starts at 40 life, and the last one standing wins.</li>
					<li>
						<b>Someone who knows the game sits in.</b> The cards in the box cover the questions you can’t ask aloud
						without giving your plan away. Everything else, just ask.
					</li>
					<li><b>Nothing to bring.</b> Each box holds its deck, its sideboard and its tokens. Bring dice, or a pen, to count life.</li>
					<li><b>Plan on an evening.</b> A first game is slow, and that is fine.</li>
				</ul>
			</div>
			<div class="prose">
				<h3>Words you’ll see</h3>
				<dl class="terms">
					{#each words as [word, means]}
						<dt>{word}</dt>
						<dd>{means}</dd>
					{/each}
				</dl>
			</div>
		</div>
	</section>

	<OrbRow />

	<section class="wrap" id="cards">
		<p class="eyebrow">The cards that are ours</p>
		<h2>Four cards in every deck that aren’t Magic cards</h2>
		<div class="split">
			<figure class="backfig">
				<button type="button" class="zoom" onclick={() => openGallery(ours, 0)} aria-label="The card back, shown large">
					<img src="/img/back.webp" width="720" height="1008" loading="lazy" alt={back.alt} />
				</button>
				<figcaption>
					The back of every card. From across the table it reads as a Magic card; up close it is wood, a stump and five
					orbs.
				</figcaption>
			</figure>
			<div class="prose">
				<p>
					The decks are printed as proxies, so they get a back of their own. Then each deck gets four cards I wrote
					myself.
				</p>
				<p>
					<b>A how-to card</b> for that deck: its plan, what to do each turn, three cards to look for, what to remember,
					and the odd words on its cards.
				</p>
				<p>
					<b>Three reference cards</b>, the same in every deck. They assume a friend who knows the game is sitting next
					to you, so they skip what you can simply ask. They answer what you can’t ask without showing your hand:
					<i>can I cast this now? If I block with this, what happens? Will this get rid of that?</i>
				</p>
			</div>
		</div>
		<Carousel count={reference.length} label="The three reference cards, front and back">
			{#snippet children(i)}
				{@const [file, alt, caption] = reference[i]}
				<figure>
					<button type="button" class="zoom" onclick={() => openGallery(ours, i + 1)} aria-label="{caption}, shown large">
						<img src="/img/{file}.webp" width="600" height="840" loading="lazy" {alt} />
					</button>
					<figcaption>{caption}</figcaption>
				</figure>
			{/snippet}
		</Carousel>
	</section>

	<Rule />

	<section class="wrap" id="boxes">
		<p class="eyebrow">The boxes</p>
		<h2>A wooden box for each deck</h2>
		<div class="split rev">
			<div class="biglid">
				<Lid deck={deck('squirrels')} />
				<p class="cap">
					The squirrels’ lid. Every drawing is made with one brush. Half of them follow animals from Kuwagata Keisai’s
					drawing books of the 1790s; the squirrel is one of the others, drawn freehand.
				</p>
			</div>
			<div class="prose">
				<p>
					Each deck lives in a laser-cut box, dark wood outside and pale inside, with its animal engraved on the lid.
				</p>
				<ul class="facts">
					<li>
						<b>The commander shows.</b> A window in the front holds the deck’s leader, so you can tell the boxes apart
						on a shelf.
					</li>
					<li>
						<b>The colours are on the lid.</b> Five small windows in a ring, one for each colour of Magic. Slide open
						the ones the deck uses.
					</li>
					<li>
						<b>Three bays inside.</b> One for the deck, one for its sideboard and tokens, and a small one for dice, with
						a sloped floor and a little gate, so they roll out into your hand.
					</li>
					<li><b>No hinges.</b> The lid drops in, slides forward to lock, and magnets settle it.</li>
					<li>
						<b>A stump to hold them, one day.</b> The plan is a real tree stump, stained and sealed, with a gap cut
						for each box.
					</li>
				</ul>
				<p class="status dark">
					Two test boxes are drawn and ready to order, and their magnets and paint are bought. None has been cut, so every
					fit is still on paper.
				</p>
				<p class="listlink"><a class="btn dark" href="/box">See the plan of the box</a></p>
			</div>
		</div>
	</section>

	<Rule />

	<section class="wrap" id="even">
		<p class="eyebrow">Keeping it even</p>
		<h2>What the computer’s games showed</h2>
		<div class="prose">
			<p class="aside">
				The computer is a clumsy player. It blocks rarely and picks on whoever is weakest, and it could not play the
				frogs or the otters at all. Few of its games were between these eight alone, so small gaps between decks
				mean little. The numbers are a guide, and real games with real people will be the test.
			</p>
			<details class="more">
				<summary><span class="when-shut">How the set was measured</span><span class="when-open">How the set was measured · close</span></summary>
			<p>
				The set started as twelve decks. An open-source Magic engine played 2,199 four-player games between nine of them and my own
				faeries deck; it could not play the frogs, the otters or the circus. Each weak deck played both its all-animal
				list and a stronger one. At an even table a deck wins one game in four.
			</p>
			<p>
				Two decks, the birds and the bats, won far more than that. Almost nothing else in the set flies, so nobody
				could block them. They came out to bring the set to eight, along with the rats, which kept losing, and the
				circus, the one deck with no animal at its head. <a href="#cut">Each of the four has its own page.</a>
			</p>
			<p>
				The eight that are left are not even yet. In the computer’s games their all-animal lists ran from about one
				win in nine for the foxes to a little over one in four for the cats, and the frogs and otters have no result
				at all. Since those games the bears have taken their stronger list, and five other decks have had one to four
				cards changed, some for strength and some because a card’s picture did not belong. So most decks, as printed, are close
				to a list that was measured, but are not one. For the mice, the squirrels and the bears, the cards for the stronger list that was measured ride in the
				sideboard, so those decks can be played a little sharper once their owners know the ropes.
			</p>
			</details>
			<p class="listlink"><a class="btn dark" href="/data">All the data, with charts</a></p>
		</div>
	</section>

	<section class="thoughts" id="thoughts">
		<div class="wrap">
			<p class="eyebrow">Your thoughts</p>
			<h2>Tell me what you think</h2>
			<div class="split">
				<div class="prose">
					<p>
						I’m about to send all this to a printer, so now is when an opinion is most useful. Anything at all, and
						especially:
					</p>
					<ul class="facts">
						<li>Which animal would you pick up first, and why?</li>
						<li>If you’ve never played: do the how-to cards make sense, or where did they lose you?</li>
						<li>If you play: is anything on the reference cards wrong, or missing?</li>
						<li>The look: the card back, the wood, the lid drawings.</li>
						<li>
							A ninth deck: is there a commander you would want to play? The form can search every one of them.
						</li>
					</ul>
					<p class="aside">
						What you write comes to me and nobody else. One line is plenty, and you can skip any question you like.
					</p>
				</div>
				<ThoughtsForm />
			</div>
		</div>
	</section>
</main>

