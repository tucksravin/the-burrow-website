<script>
	import { colourNames } from '#lib/data/decks.js';
	import { plays } from '#lib/plays.svelte.js';
	import Lid from './Lid.svelte';
	import Orb from './Orb.svelte';

	// `at` is the deck's place among the eight, for "How it plays"; a later add or a cut deck has none.
	let { deck, at = -1 } = $props();

	// "How it plays" opens over the page (Plays.svelte). Without script the link goes to the plan on the deck's own page.
	function show(event) {
		event.preventDefault();
		plays.index = at;
	}
	const colours = $derived(colourNames(deck));
</script>

<article class="deck" id={deck.slug}>
	<a class="lidlink" href="/decks/{deck.slug}" tabindex="-1" aria-hidden="true"><Lid {deck} />{#if deck.cut}<span class="tag">set aside</span>{:else if deck.later}<span class="tag">later add</span>{/if}</a>
	<div class="deck-text">
		<h3><a href="/decks/{deck.slug}">{deck.name}</a></h3>
		<p class="tagline" style="--n: {deck.tagline.length}">{deck.tagline}</p>
		<p class="who">led by {deck.commander}</p>
		<p class="meta">
			<span class="orbs" role="img" aria-label={colours}>
				{#each deck.colours as colour}<Orb {colour} />{/each}
			</span>
			<span class="colours">{colours}</span>
		</p>
		<p class="line">{deck.line}</p>
		{#if deck.cut}
			<p class="pairnote cutlink"><a href="/decks/{deck.slug}" aria-label="{deck.name}: why it was cut, and how it played">Why it was cut, and how it played</a></p>
		{:else if deck.later}
			<p class="pairnote cutlink"><a href="/decks/{deck.slug}" aria-label="{deck.name}: how it plays, and every card">How it plays, and every card</a></p>
		{:else}
			<p class="playslink"><a href="/decks/{deck.slug}#plays" aria-haspopup="dialog" aria-label="{deck.name}: how it plays" onclick={show}>How it plays</a></p>
		{/if}
	</div>
</article>
