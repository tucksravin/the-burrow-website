<script>
	import { colourNames, LISTS } from '#lib/data/decks.js';
	import HowToCard from './HowToCard.svelte';
	import Lid from './Lid.svelte';
	import Orb from './Orb.svelte';

	let { deck } = $props();
	const colours = $derived(colourNames(deck));
</script>

<article class="deck" id={deck.key}>
	<a class="lidlink" href="/decks/{deck.key}" aria-label="{deck.name}: its own page"><Lid {deck} /></a>
	<div class="deck-text">
		<h3><a href="/decks/{deck.key}">{deck.name}</a></h3>
		<p class="who">led by {deck.commander}</p>
		<p class="meta">
			<span class="orbs" role="img" aria-label={colours}>
				{#each deck.colours as colour}<Orb {colour} />{/each}
			</span>
			<span class="colours">{colours}</span>
		</p>
		<p class="line">{deck.line}</p>
		{#if deck.cut}
			<p class="pairnote"><a href="/decks/{deck.key}">Why it was cut, and how it played</a></p>
		{:else}
			<details>
				<summary>How it plays</summary>
				<p>{deck.plan}</p>
				<ol>
					{#each deck.eachTurn as step}<li>{step}</li>{/each}
				</ol>
				<HowToCard {deck} />
				<p class="pairnote">Its how-to card, front and back. Tap one to read it full size.</p>
				<p class="pairnote"><a href="/decks/{deck.key}">The deck's own page</a></p>
				<p class="pairnote">
					<a href="{LISTS}#{deck.key}" target="_blank" rel="noopener">The full list of a hundred cards</a>
				</p>
			</details>
		{/if}
	</div>
</article>
