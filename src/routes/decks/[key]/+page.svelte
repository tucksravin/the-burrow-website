<script>
	import { allDecks, CARD_PICTURES, colourNames, deck as find } from '#lib/data/decks.js';
	import DeckList from '#lib/components/DeckList.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import HowToCard from '#lib/components/HowToCard.svelte';
	import Lid from '#lib/components/Lid.svelte';
	import Orb from '#lib/components/Orb.svelte';
	import OrbRow from '#lib/components/OrbRow.svelte';

	let { data } = $props();
	const deck = $derived(find(data.key));
	const colours = $derived(colourNames(deck));
	const at = $derived(allDecks.indexOf(deck));
	const before = $derived(allDecks[(at + allDecks.length - 1) % allDecks.length]);
	const after = $derived(allDecks[(at + 1) % allDecks.length]);
	const title = $derived(`${deck.name} · The Burrow`);
	const description = $derived(`${deck.name}, led by ${deck.commander}. ${deck.line}`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="https://the-burrow.tuckerlemos.com/img/{deck.key}-a.jpg" />
</svelte:head>

<header class="hero deckhero">
	<div class="wrap">
		<p class="crumb"><a href="/">The Burrow</a> <span aria-hidden="true">/</span> <a href="/#decks">The decks</a></p>
		<div class="hero-grid">
			<div class="hero-text">
				<p class="eyebrow">{deck.cut ? 'Cut from the set' : 'One of the eight'}</p>
				<h1>{deck.name}</h1>
				<p class="who">led by {deck.commander}</p>
				<p class="meta">
					<span class="orbs" role="img" aria-label={colours}>
						{#each deck.colours as colour}<Orb {colour} />{/each}
					</span>
					<span class="colours">{colours}</span>
				</p>
				<p class="lead">{deck.line}</p>
				{#if deck.cut}
					<p class="status">Cut on 28 November 2026. Its list is kept, and it might come back some day.</p>
				{/if}
			</div>
			<Lid {deck} />
		</div>
	</div>
</header>

<main>
	{#if deck.cut}
		<section class="wrap" id="why">
			<p class="eyebrow">Why it was cut</p>
			<h2>The set started as twelve decks, and eight stayed</h2>
			<div class="prose">
				{#each deck.why as reason}<p>{reason}</p>{/each}
				<p class="aside">
					Nothing was thrown away. The list, the how-to card and the lid drawing are all kept, so the deck can come
					back if the set changes around it.
				</p>
			</div>
		</section>
		<OrbRow />
	{/if}

	<section class="wrap" id="plays">
		<p class="eyebrow">How it plays</p>
		<h2>{deck.cut ? 'The plan it had' : 'The plan'}</h2>
		<div class="split plan">
			<div class="prose">
				<p class="big">{deck.plan}</p>
				<h3>Each turn</h3>
				<ol>
					{#each deck.eachTurn as step}<li>{step}</li>{/each}
				</ol>
				<h3>Remember</h3>
				<ul class="facts">
					{#each deck.remember as thing}<li>{thing}</li>{/each}
				</ul>
			</div>
			<div class="prose">
				<h3>Cards to look for</h3>
				<dl class="terms">
					{#each deck.lookFor as { card, why }}
						<dt>{card}</dt>
						<dd>{why}</dd>
					{/each}
				</dl>
				<h3>Words on its cards</h3>
				<dl class="terms">
					{#each deck.words as { word, means }}
						<dt>{word}</dt>
						<dd>{means}</dd>
					{/each}
				</dl>
			</div>
		</div>
	</section>

	<OrbRow />

	<section class="wrap" id="card">
		<p class="eyebrow">Help in the box</p>
		<h2>Its how-to card</h2>
		<p class="sub">
			{#if deck.cut}
				The card that would have gone in the box, front and back. Tap one to read it full size.
			{:else}
				The card that goes in the box with the deck, front and back. Tap one to read it full size.
			{/if}
		</p>
		<div class="cardpair"><HowToCard {deck} /></div>
	</section>

	<OrbRow />

	<section class="wrap" id="list">
		<p class="eyebrow">Every card</p>
		<h2>{deck.cut ? 'The list it had' : 'The full list'}</h2>
		<p class="sub">
			{#if deck.cut}
				The hundred cards as they stood when the deck was cut: its all-animal list.
			{:else}
				The hundred cards that go in the sleeves, as they will be printed.
			{/if}
			{#if CARD_PICTURES}Point at a name, or tap it, to see the card.{/if}
		</p>
		<DeckList {deck} list={data.list} pictures={CARD_PICTURES} />
		{#if CARD_PICTURES}<p class="picnote">Card pictures are served by Scryfall and belong to Wizards of the Coast.</p>{/if}
	</section>

	<nav class="wrap turn" aria-label="Other decks">
		<a href="/decks/{before.key}"><span>Before</span>{before.name}</a>
		<a href="/#decks"><span>All of them</span>The decks</a>
		<a href="/decks/{after.key}"><span>Next</span>{after.name}</a>
	</nav>

	{#if !deck.cut}
		<section class="thoughts ask">
			<div class="wrap">
				<h2>Would you pick this one up?</h2>
				<p><a class="btn dark" href="/#thoughts">Tell me what you think</a></p>
			</div>
		</section>
	{/if}
</main>

<Footer />
