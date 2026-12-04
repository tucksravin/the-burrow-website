<script>
	import { deck } from '#lib/data/decks.js';
	import { teaching } from '#lib/data/learn.js';
	import Lid from '#lib/components/Lid.svelte';
	import Mana from '#lib/components/Mana.svelte';
	import OrbRow from '#lib/components/OrbRow.svelte';
	import Rule from '#lib/components/Rule.svelte';

	const title = 'How to teach it · The Burrow';
	const description =
		'For the friend who sits in on someone’s first game of Magic: what the people who teach it for a living say works.';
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
				This page gathers what Wizards’ own teachers and the Commander writers agree on. Each part names where it comes
				from; the list is at the end. Send the new player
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
						<b>Give them a deck with a clear plan.</b> Simple decks teach best: creatures that attack, cheap spells, plenty
						of lands (Verhey; Wizards 2017; EDHREC). Every Burrow deck has a how-to card that says its plan.
					</li>
					<li>
						<b>Tell the table someone is learning,</b> so the others explain their own plays as they make them (EDHREC).
					</li>
				</ul>
			</div>
			<div class="prose">
				<ul class="facts">
					<li>
						<b>Talk before you play.</b> Commander players agree what kind of game they want before it starts; Wizards’
						brackets give the words for it. The Burrow decks are built to be even against one another, so the talk can
						be short.
					</li>
					<li><b>Allow an evening.</b> A four-player game runs one to two hours, and a first one longer (PlayGroup).</li>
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
				<ol class="steps">
					<li><b>The goal first.</b> Everything else hangs on it (Verhey).</li>
					<li><b>Then mana,</b> on their first turn: a land, tapping it, paying a cost (Verhey; Wizards 2017).</li>
					<li><b>Combat when their first creature can attack,</b> not before. Say plainly that creatures attack players (Verhey; Wizards 2017).</li>
					<li><b>The stack when it first comes up,</b> and not in the first game if you can help it (Wizards 2017; EDHREC).</li>
				</ol>
			</div>
			<div class="prose">
				<ul class="facts">
					<li><b>Play the first game with their hand open,</b> so you can see what they could do (Verhey; Wizards 2017).</li>
					<li><b>One or two tips at a time.</b> Too much at once is what makes people give up (Star City Games; Wizards 2017).</li>
					<li><b>Ask, don’t tell.</b> “What do you want to do?” Then let them do it, even when it isn’t what you would do (Wizards 2017; Star City Games).</li>
					<li><b>Allow take-backs,</b> and an extra mulligan, in early games (Verhey; Wizards 2017).</li>
					<li><b>Say your own plays aloud,</b> and what you thought about first (EDHREC).</li>
					<li><b>Tell them confusion is normal,</b> and share a mistake of your own (Card Kingdom).</li>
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
					<li>Thinking creatures attack other creatures (Wizards 2017; Verhey).</li>
					<li><Mana text={'Attacking or using {T} with a creature cast this turn.'} /></li>
					<li>Passing too fast, then remembering an instant or a trigger they meant to use (EDHREC; Card Kingdom).</li>
					<li>Not attacking enough, and blocking when they don’t need to (Wizards’ “Ten beginner mistakes”).</li>
					<li>Reading a hand with too few or too many lands as a bad deck. It is the shuffle (Star City Games; Wizards 2017).</li>
				</ul>
			</div>
			<div class="prose">
				<h3>In Commander</h3>
				<ul class="facts">
					<li><Mana text={'Paying the extra {2} for a commander cast from the hand. The tax is only for the command zone (EDHREC).'} /></li>
					<li>Thinking gained life undoes commander damage. It doesn’t (PlayGroup).</li>
					<li>Judging the biggest threat by life total instead of by what is on the table (EDHREC).</li>
					<li>Everyone turning on the new player. Weigh where they stand before you attack them (EDHREC).</li>
				</ul>
			</div>
		</div>
	</section>

	<Rule />

	<section class="wrap" id="after">
		<p class="eyebrow">After</p>
		<h2>The second game</h2>
		<div class="prose narrow">
			<p>
				Talk about the turn that decided it. Then play again with hands closed, and let them play their own game: help
				only when they ask (Wizards 2017). Let them find their favourite deck; it may not be the one you would pick
				(Card Kingdom).
			</p>
		</div>
	</section>

	<OrbRow />

	<section class="wrap" id="sources">
		<p class="eyebrow">Where this comes from</p>
		<h2>The guides</h2>
		<ul class="reading">
			{#each teaching as [name, who, href, what]}
				<li><a {href} rel="noopener">{name}</a> <span class="who">{who}</span><span class="what">{what}</span></li>
			{/each}
			<li>
				<a href="https://playgroup.gg/commander/how-to-play" rel="noopener">Commander: getting started</a>
				<span class="who">PlayGroup</span><span class="what">Turn order, commander damage and how long a game takes.</span>
			</li>
		</ul>
		<p class="listlink"><a class="btn dark" href="/how-to-play">The page for the new player</a></p>
	</section>
</main>
