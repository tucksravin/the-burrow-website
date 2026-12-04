<script>
	import { deck } from '#lib/data/decks.js';
	import { teaching } from '#lib/data/learn.js';
	import Lid from '#lib/components/Lid.svelte';
	import Mana from '#lib/components/Mana.svelte';
	import OrbRow from '#lib/components/OrbRow.svelte';
	import Rule from '#lib/components/Rule.svelte';

	const title = 'How to teach it · The Burrow';
	const description =
		'For the friend who sits in on someone’s first game of Magic: what Wizards’ Gavin Verhey and the Commander writers say works.';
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
			<p class="eyebrow">If you know the game</p>
			<h1>How to teach it</h1>
			<p class="lead">
				You are the one who sits in. Teach by playing, a little at a time, and let them make their own choices.
			</p>
			<p class="status">
				What Wizards’ Gavin Verhey and the Commander writers agree on. Each tip names its guide in brackets; the list is at
				the end, and a tip with none is the Burrow’s own. Send the new player
				<a href="/how-to-play">the other page</a> first.
			</p>
		</div>
		<Lid deck={deck('turtles')} />
	</div>
</header>

<main class="learn">
	<section class="wrap" id="before">
		<p class="eyebrow">Before you sit down</p>
		<h2>Set the table</h2>
		<div class="split plan">
			<div class="prose">
				<ul class="facts">
					<li>
						<b>Give them a deck with a clear plan:</b> creatures that attack, cheap spells, plenty of lands (Verhey). Give
						them the mice: the other page walks through the mice’s first four turns, so theirs will look familiar.
					</li>
					<li>
						<b>Show them the rules card</b> before the first turn, and their deck’s how-to card.
					</li>
					<li>
						<b>Tell the table someone is learning,</b> so the others explain their plays as they make them (EDHREC,
						teaching).
					</li>
				</ul>
			</div>
			<div class="prose">
				<ul class="facts">
					<li>
						<b>Talk before you play</b> about what kind of game everyone wants (Tiernan); Wizards’ brackets give the
						words for it (Brackets). The Burrow decks are built to be even against one another, so the talk can be short.
					</li>
					<li>
						<b>Allow an evening.</b> A four-player game takes about an hour by PlayGroup’s count. With someone learning,
						plan on more.
					</li>
					<li>
						<b>Keep the first game gentle.</b> Commander isn’t the easiest way into Magic (EDHREC, teaching), and these decks
						are built for it. Be nice to the new player (EDHREC, veterans); letting them win is optional, letting them play is
						not (Duke).
					</li>
				</ul>
			</div>
		</div>
	</section>

	<Rule />

	<section class="wrap" id="first">
		<p class="eyebrow">The first game</p>
		<h2>Teach by playing</h2>
		<div class="split plan">
			<div class="prose">
				<h3>In this order (Verhey)</h3>
				<ol>
					<li><b>The goal.</b> Everything else hangs on it.</li>
					<li><b>Mana, before you deal:</b> lands, tapping, one land a turn, reading a cost.</li>
					<li><b>The kinds of card:</b> the ones that stay, and the ones that happen once.</li>
					<li><b>Deal, and start playing.</b> Explain the turn as it comes; there is no need for every step at once.</li>
					<li><b>Combat when their first creature can attack.</b> Say plainly that creatures attack players.</li>
					<li><b>The stack once they have the gist of casting spells,</b> not at the start. Not all the hard rules in one night (EDHREC, teaching).</li>
				</ol>
			</div>
			<div class="prose">
				<ul class="facts">
					<li><b>Play the first game with both hands open,</b> so you can see what they could do (Verhey).</li>
					<li><b>Know who you are teaching,</b> and explain only what the decks in front of you need; give details as they ask (Verhey).</li>
					<li><b>Assume they know nothing,</b> and give one or two tips at a time; too much at once can make them want to quit (Duke; Verhey).</li>
					<li>
						<b>Ask, don’t tell.</b> “What do you want to do?” If a play is a bad idea, say what would happen, then let
						them choose (Verhey).
					</li>
					<li><b>Allow take-backs,</b> and let them redraw a hand with no lands (Verhey).</li>
					<li><b>Say your own plays aloud,</b> and ask them to say theirs (EDHREC, teaching).</li>
					<li><b>Praise the basics, and never berate a mistake</b> (Duke). Celebrate small wins (EDHREC, teaching).</li>
					<li><b>Tell them confusion is normal,</b> and share a mistake of your own (Irving).</li>
				</ul>
			</div>
		</div>
	</section>

	<Rule />

	<section class="wrap" id="trips">
		<p class="eyebrow">What trips new players</p>
		<h2>Watch for these</h2>
		<div class="split plan">
			<div class="prose">
				<ul class="facts">
					<li>Thinking creatures attack other creatures (Verhey).</li>
					<li><Mana text={'Attacking or using {T} with a creature cast this turn.'} /></li>
					<li>Not attacking enough, and chump-blocking too much: throwing a creature away to stop damage they could take (Wizards, 2007).</li>
					<li>Taking a hand with too few or too many lands to heart. It happens, and it is part of the game (Duke).</li>
				</ul>
			</div>
			<div class="prose">
				<h3>Commander rules worth saying aloud</h3>
				<ul class="facts">
					<li><Mana text={'The extra {2} is only for a commander cast from the command zone (EDHREC, rules).'} /></li>
					<li>Gained life doesn’t undo commander damage (PlayGroup).</li>
					<li>The biggest threat is what is on the table, not the lowest life (EDHREC, threats).</li>
					<li>Weigh where the new player stands before you attack them (EDHREC, veterans).</li>
				</ul>
			</div>
		</div>
	</section>

	<Rule />

	<section class="wrap" id="after">
		<p class="eyebrow">After</p>
		<h2>The second game</h2>
		<div class="prose">
			<p>
				Talk about the turn that decided it. Then play again, offering to let them play on their own: help only when
				they ask (Verhey). Let them keep the same deck for a few games (EDHREC, teaching). Ask what they have enjoyed
				most, and never tell them a card they like isn’t good (Irving). If Magic isn’t for them, that’s fine too
				(Irving).
			</p>
		</div>
	</section>

	<OrbRow />

	<section class="wrap" id="sources">
		<p class="eyebrow">Where this comes from</p>
		<h2>The guides</h2>
		<ul class="reading">
			{#each teaching as [cited, name, by, href, what]}
				<li><a {href} rel="noopener">{name}</a> <span class="by">{by}{cited !== by ? ` · cited as ${cited}` : ''}</span><span class="what">{what}</span></li>
			{/each}
		</ul>
		<p class="listlink"><a class="btn dark" href="/how-to-play">The page for the new player</a></p>
	</section>
</main>
