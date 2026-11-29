<script>
	import { colourNames } from '#lib/data/decks.js';
	import HowToCard from './HowToCard.svelte';
	import Lid from './Lid.svelte';
	import Orb from './Orb.svelte';

	let { deck } = $props();
	let article = $state();
	let fold = $state();

	// On a wide screen an open deck takes the whole row and the grid moves under the reader, so bring it back into view.
	function toggled(event) {
		if (event.currentTarget.open && window.matchMedia('(min-width: 861px)').matches) {
			requestAnimationFrame(() => article.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
		}
		// shut from its own heading: if the grid closing up has carried the deck off the top of the window, bring it back
		if (!event.currentTarget.open) requestAnimationFrame(() => article.getBoundingClientRect().top < 0 && article.scrollIntoView({ block: 'nearest' }));
	}
	function close() {
		fold.open = false;
		article.scrollIntoView({ block: 'nearest' });
	}
	const colours = $derived(colourNames(deck));
</script>

<article class="deck" id={deck.slug} bind:this={article}>
	<a class="lidlink" href="/decks/{deck.slug}" tabindex="-1" aria-hidden="true"><Lid {deck} />{#if deck.cut}<span class="tag">set aside</span>{/if}</a>
	<div class="deck-text">
		<h3><a href="/decks/{deck.slug}">{deck.name}</a></h3>
		<p class="tagline">{deck.tagline}</p>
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
		{:else}
			<details name="how-it-plays" bind:this={fold} ontoggle={toggled}>
				<summary><span class="when-shut">How it plays</span><span class="when-open">How it plays · close</span></summary>
				<div class="fold">
					<div class="fold-text">
						<p>{deck.plan}</p>
						<ol>
							{#each deck.eachTurn as step}<li>{step}</li>{/each}
						</ol>
						<p class="pairnote"><a href="/decks/{deck.slug}" aria-label="{deck.name}: its own page">The deck’s own page</a></p>
						<p class="pairnote"><a href="/decks/{deck.slug}#list" aria-label="{deck.name}: the full list of a hundred cards">The full list of a hundred cards</a></p>
						<p class="pairnote"><button type="button" class="linklike" onclick={close}>Close</button></p>
					</div>
					<div class="fold-card">
						<HowToCard {deck} />
						<p class="pairnote">Its how-to card, front and back. Tap one to read it large.</p>
					</div>
				</div>
			</details>
		{/if}
	</div>
</article>
