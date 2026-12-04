<script>
	import { deck } from '#lib/data/decks.js';
	import { turns, reading, pic } from '#lib/data/learn.js';
	import { openGallery } from '#lib/gallery.svelte.js';
	import Lid from '#lib/components/Lid.svelte';
	import Mana from '#lib/components/Mana.svelte';
	import OrbRow from '#lib/components/OrbRow.svelte';
	import Rule from '#lib/components/Rule.svelte';

	const title = 'How to play · The Burrow';
	const description =
		'Magic for someone who has never played, close to the order Wizards teaches it: the goal, mana, the cards, starting, a turn, combat, the commander, and the mice’s first four turns.';

	// the reference cards this page points to, as the home page shows them
	const ref = {
		'rules-a': 'Rules card, front: your turn drawn top to bottom, showing where you can cast anything and where only instants',
		'rules-b': 'Rules card, back: lands and mana, abilities, tapping',
		'combat-a': 'Combat card, front: the four steps of combat and five things worth knowing',
		'combat-b': 'Combat card, back: the stack, and which ways of getting rid of a permanent work',
		'glossary-a': 'Glossary card, front: game words and the commander rules',
		'glossary-b': 'Glossary card, back: keywords'
	};
	const refs = Object.entries(ref).map(([f, alt]) => ({ src: `/img/full/${f}.jpg`, alt, caption: alt.split(':')[0] }));
	const showRef = (f) => () => openGallery(refs, Object.keys(ref).indexOf(f));

	// every card the worked example shows, once each, as one set to step through large
	const names = [...new Set(turns.flatMap((t) => t.cards))];
	const large = names.map((name) => ({ src: pic(name, 'large'), alt: name, caption: name }));
	const zoom = (name) => () => openGallery(large, names.indexOf(name));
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
			<p class="eyebrow">If you have never played</p>
			<h1>How to play</h1>
			<p class="lead">
				Magic close to the order its makers teach it: what you’re trying to do, then mana, then the cards, then a turn,
				then a fight.
			</p>
			<p class="status">
				Read it once, then play. Nobody learns Magic from a page: you learn it at the table, with someone who knows the
				game sitting in. This is so the first few words they say already mean something.
			</p>
		</div>
		<Lid deck={deck('mice')} />
	</div>
</header>

<main class="learn">
	<section class="wrap" id="goal">
		<p class="eyebrow">1 · The goal</p>
		<h2>Be the last one at the table</h2>
		<div class="split plan">
			<div class="prose">
				<p>
					Four of you play at once, everyone against everyone. You each start at <b>40 life</b>. When a player is out,
					they leave the game; the last one still in wins.
				</p>
			</div>
			<div class="prose">
				<h3>The usual ways out</h3>
				<ul class="facts">
					<li>Your life reaches 0.</li>
					<li>You have to draw a card and your deck is empty.</li>
					<li>One commander, the card that leads a deck (part 7), hits you with 21 or more in combat, over the whole game.</li>
				</ul>
				<p class="aside">A few cards add other ways, like ten poison counters. The card will say.</p>
			</div>
		</div>
	</section>

	<Rule />

	<section class="wrap" id="mana">
		<p class="eyebrow">2 · Mana</p>
		<h2>Lands pay for everything</h2>
		<div class="split plan">
			<div class="prose">
				<p>
					Most cards have a cost in their top right corner. You pay it in <b>mana</b>, and mana comes mostly from
					lands.
				</p>
				<ul class="facts">
					<li><b>One land a turn</b>, on your own turn.</li>
					<li>
						<Mana text={'Turn a land sideways to tap it: that is {T}, and it gives its mana. It turns back at the start of your next turn.'} />
					</li>
					<li>Mana you don’t spend right away is lost, so tap only what you need.</li>
				</ul>
			</div>
			<div class="prose">
				<h3>Reading a cost</h3>
				<dl class="terms">
					<dt><Mana text={'{W} {U} {B} {R} {G}'} /></dt>
					<dd>One mana of that colour: white, blue, black, red, green.</dd>
					<dt><Mana text={'{1} {2}'} /></dt>
					<dd>That much mana of any kind, coloured or not.</dd>
					<dt><Mana text={'{2}{G}'} /></dt>
					<dd>Three in all: any two, and one green.</dd>
				</dl>
				<p class="aside">
					The <button type="button" class="linkish" onclick={showRef('rules-b')}>rules card’s back</button> says this
					too, so you have it at the table.
				</p>
			</div>
		</div>
	</section>

	<Rule />

	<section class="wrap" id="cards">
		<p class="eyebrow">3 · The cards</p>
		<h2>Ones that stay, and ones that happen once</h2>
		<p class="sub">
			The line across the middle of a card says what it is, like “Creature — Mouse Soldier”. The box under it says what it
			does.
		</p>
		<div class="split plan">
			<div class="prose">
				<h3>They stay on the table</h3>
				<dl class="terms">
					<dt>Creatures</dt>
					<dd>They attack and block. The two numbers at the bottom are power (the damage it deals) and toughness (the damage it takes to die).</dd>
					<dt>Artifacts and enchantments</dt>
					<dd>Objects and magic that stay out and keep working. Equipment is an artifact you attach to a creature.</dd>
					<dt>Lands</dt>
					<dd>They pay for everything else.</dd>
				</dl>
				<p class="aside">Anything on the table is a <i>permanent</i>.</p>
			</div>
			<div class="prose">
				<h3>They happen, then go to your graveyard</h3>
				<dl class="terms">
					<dt>Sorceries</dt>
					<dd>Only on your own turn, when nothing else is going on.</dd>
					<dt>Instants</dt>
					<dd>Any time, even on someone else’s turn, even in the middle of a fight.</dd>
				</dl>
				<p class="aside">
					Your <i>graveyard</i> is your discard pile, face up. A <i>token</i> is a creature or object a card makes; the
					box has cards for them, and when one leaves the table it is gone.
				</p>
			</div>
		</div>
	</section>

	<Rule />

	<section class="wrap" id="start">
		<p class="eyebrow">4 · Starting a game</p>
		<h2>Shuffle, seven cards, a die</h2>
		<div class="split plan">
			<div class="prose">
				<ul class="facts">
					<li><b>Read your deck’s how-to card</b> first: its plan, what to do each turn, and three cards to look for.</li>
					<li>Put your commander face up beside you. Shuffle the rest and draw seven.</li>
					<li>
						<b>Don’t like your seven?</b> Shuffle and draw seven again; the first redraw is free. On the second, put one
						card from the new seven on the bottom of your deck; on the third, two.
					</li>
					<li>Keep a hand with two to four lands and something cheap to cast.</li>
				</ul>
			</div>
			<div class="prose">
				<ul class="facts">
					<li>Roll a die to see who goes first. Turns go round to the left.</li>
					<li>With four players, everyone draws on their first turn, even whoever goes first.</li>
					<li>Keep your life with a die or a pen, and note any commander’s damage to you apart from the rest.</li>
					<li>In your first game your teacher may ask to see your hand. That is how they help.</li>
				</ul>
			</div>
		</div>
	</section>

	<Rule />

	<section class="wrap" id="turn">
		<p class="eyebrow">5 · A turn</p>
		<h2>Untap, draw, play, fight, play, pass</h2>
		<div class="split plan">
			<div class="prose">
				<ol class="steps">
					<li><b>Untap</b> everything of yours.</li>
					<li><b>Upkeep:</b> anything that says “at the beginning of your upkeep” happens.</li>
					<li><b>Draw</b> a card.</li>
					<li><b>Main phase:</b> play your land, cast creatures and anything else.</li>
					<li><b>Combat:</b> attack, if you want to.</li>
					<li><b>A second main phase:</b> the same as the first, after the fight.</li>
					<li>
						<b>End:</b> anything that says “at the beginning of the end step” happens. Holding more than seven cards?
						Discard down to seven. Say you’re done; the player on your left goes next.
					</li>
				</ol>
			</div>
			<div class="prose">
				<figure class="refcard">
					<button type="button" class="zoom" onclick={showRef('rules-a')} aria-label="The rules card’s front, shown large">
						<img src="/img/rules-a.webp" width="600" height="840" loading="lazy" alt={ref['rules-a']} />
					</button>
					<figcaption>The rules card in your box draws the turn like this, and marks where only instants can be cast.</figcaption>
				</figure>
			</div>
		</div>
	</section>

	<Rule />

	<section class="wrap" id="combat">
		<p class="eyebrow">6 · Combat</p>
		<h2>Creatures attack players, not creatures</h2>
		<div class="split plan">
			<div class="prose">
				<ul class="facts">
					<li><b>Attack:</b> tap the creatures you send, and say which opponent each one goes at.</li>
					<li>
						<b>Block:</b> if creatures attack you, you may put your untapped creatures in their way. Each blocks one
						attacker; several can block the same one. You can’t block for someone else.
					</li>
					<li><b>Damage:</b> a blocked attacker and its blockers hit each other; an unblocked one hits the player, who loses that much life.</li>
					<li>Damage on a creature that survives wears off at the end of the turn.</li>
				</ul>
			</div>
			<div class="prose">
				<h3>The rule everyone forgets</h3>
				<p>
					<Mana text={'A new creature can’t attack or use {T} until your next turn. It can still block. A creature with haste skips the wait.'} />
				</p>
				<p class="aside">
					The <button type="button" class="linkish" onclick={showRef('combat-a')}>combat card</button> has the steps,
					and the glossary’s back has words like <i>flying</i>, <i>trample</i> and <i>vigilance</i> (it attacks
					without tapping).
				</p>
			</div>
		</div>
	</section>

	<Rule />

	<section class="wrap" id="commander">
		<p class="eyebrow">7 · Your commander</p>
		<h2>A hundred cards, and one of them leads</h2>
		<div class="split plan">
			<div class="prose">
				<p>
					Every deck is a hundred cards, no two alike except the basic lands. One is your <b>commander</b>: a
					legendary creature, one of a kind, that leads the deck. Every Burrow deck’s commander is its animal’s hero,
					and the deck uses only its colours.
				</p>
				<p>
					It waits face up beside you, in the <b>command zone</b>, and you can cast it in your main phase like any
					creature.
				</p>
			</div>
			<div class="prose">
				<ul class="facts">
					<li>If it dies or is exiled, you may move it back to the command zone. If it would go to your hand or into your deck, you may put it there instead.</li>
					<li><Mana text={'Each time you cast it from the command zone, it costs {2} more than the time before.'} /></li>
					<li>Its combat damage to each player is counted on its own: 21 from one commander puts a player out.</li>
				</ul>
			</div>
		</div>
	</section>

	<OrbRow />

	<section class="wrap" id="example">
		<p class="eyebrow">8 · An example</p>
		<h2>The mice’s first four turns</h2>
		<p class="sub">One way the start of a game could go, playing the mice. Tap a card to see it large.</p>
		<ol class="turns">
			{#each turns as t}
				<li>
					<h3>{t.title}</h3>
					<div class="turncards">
						{#each t.cards as name}
							<button type="button" class="zoom" onclick={zoom(name)} aria-label="{name}, shown large">
								<img src={pic(name)} width="244" height="340" loading="lazy" alt={name} />
							</button>
						{/each}
					</div>
					<div class="prose">
						{#each t.text as line}<p><Mana text={line} /></p>{/each}
					</div>
				</li>
			{/each}
		</ol>
	</section>

	<Rule />

	<section class="wrap" id="later">
		<p class="eyebrow">9 · Later</p>
		<h2>For your second game</h2>
		<div class="split plan">
			<div class="prose">
				<h3>Answering a spell with a spell</h3>
				<p>
					When someone casts something, it doesn’t happen at once. It waits, and anyone may answer with an instant: the
					newest thing happens first. Magic calls the waiting pile <i>the stack</i>. The
					<button type="button" class="linkish" onclick={showRef('combat-b')}>combat card’s back</button> has it in four
					lines.
				</p>
			</div>
			<div class="prose">
				<h3>Who to worry about</h3>
				<p>
					Life is a clock, not a score: the biggest threat is the player whose cards will win soonest, whatever their
					life. Players make deals, like “leave me alone this turn”. They aren’t binding, so don’t take a broken one to
					heart.
				</p>
			</div>
		</div>
	</section>

	<Rule />

	<section class="wrap" id="table">
		<p class="eyebrow">10 · At the table</p>
		<h2>Four players, one table</h2>
		<div class="prose narrow">
			<ul class="facts">
				<li><b>Say what you are doing</b> as you do it: what you cast, what it targets, who you attack.</li>
				<li><b>Ask anything.</b> What a card on the table does is never a secret.</li>
				<li><b>Wait a beat</b> before moving on, in case someone wants to answer with an instant.</li>
				<li><b>Out early?</b> Stay and watch: it is the best way to learn the other decks.</li>
			</ul>
		</div>
	</section>

	<OrbRow />

	<section class="wrap" id="more">
		<p class="eyebrow">Read more</p>
		<h2>Others who teach it</h2>
		<ul class="reading">
			{#each reading as [name, by, href, what]}
				<li><a {href} rel="noopener">{name}</a> <span class="by">{by}</span><span class="what">{what}</span></li>
			{/each}
		</ul>
		<p class="listlink"><a class="btn dark" href="/how-to-teach">Teaching someone? The page for the friend who sits in</a></p>
	</section>
</main>
