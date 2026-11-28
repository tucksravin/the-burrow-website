<script>
	import { COLOURS, LISTS } from '#lib/data/decks.js';
	import Lid from './Lid.svelte';
	import Orb from './Orb.svelte';

	let { deck } = $props();
	const colours = $derived(deck.colours.map((c) => COLOURS[c]).join(' and '));
</script>

<article class="deck" id={deck.key}>
	<Lid {deck} />
	<div class="deck-text">
		<h3>{deck.name}</h3>
		<p class="who">led by {deck.commander}</p>
		<p class="meta">
			<span class="orbs" role="img" aria-label={colours}>
				{#each deck.colours as colour}<Orb {colour} />{/each}
			</span>
			<span class="colours">{colours}</span>
		</p>
		<p class="line">{deck.line}</p>
		<details>
			<summary>How it plays</summary>
			<p>{deck.plan}</p>
			<ol>
				{#each deck.eachTurn as step}<li>{step}</li>{/each}
			</ol>
			<div class="pair">
				<a href="/img/{deck.key}-a.jpg" target="_blank" rel="noopener">
					<img
						src="/img/{deck.key}-a.jpg"
						width="520"
						height="728"
						loading="lazy"
						alt="{deck.name}: the front of its how-to card, with the plan and what to do each turn"
					/>
				</a>
				<a href="/img/{deck.key}-b.jpg" target="_blank" rel="noopener">
					<img
						src="/img/{deck.key}-b.jpg"
						width="520"
						height="728"
						loading="lazy"
						alt="{deck.name}: the back of its how-to card, with cards to look for, what to remember and the words on its cards"
					/>
				</a>
			</div>
			<p class="pairnote">Its how-to card, front and back. Tap one to read it full size.</p>
			<p class="pairnote">
				<a href="{LISTS}#{deck.key}" target="_blank" rel="noopener">The full list of a hundred cards</a>
			</p>
		</details>
	</div>
</article>
