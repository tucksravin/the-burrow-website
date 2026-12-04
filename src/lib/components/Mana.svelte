<script>
	/**
	 * Text with each mana or tap symbol ({2}, {G}, {T} …) drawn as the card prints it, from static/symbols/ (Scryfall's
	 * card-symbol pictures, copied from the workspace's tools/commander-print/howto/symbols/). The operator, 3 December 2026:
	 * "please do the symbols everywhere". A symbol with no picture there stops the build: copy its picture in, and add it
	 * to HAVE.
	 */
	let { text } = $props();
	const HAVE = new Set(['1', '2', 'B', 'C', 'G', 'R', 'T', 'U', 'W']);
	// what a screen reader says for each symbol
	const SAY = { W: 'white mana', U: 'blue mana', B: 'black mana', R: 'red mana', G: 'green mana', C: 'colourless mana', T: 'tap' };
	const say = (s) => SAY[s] ?? `${s} mana`;
	// split keeps each {X} as its own part, at the odd places
	const parts = $derived(
		text.split(/\{([^{}]{1,3})\}/).map((part, i) => {
			if (i % 2 === 0) return { text: part };
			if (!HAVE.has(part)) throw new Error(`Mana.svelte: no picture for {${part}} in static/symbols/, in "${text}"`);
			return { symbol: part };
		})
	);
</script>

{#each parts as part}{#if part.symbol}<img class="ms" src="/symbols/{part.symbol}.svg" alt={say(part.symbol)} width="16" height="16" />{:else}{part.text}{/if}{/each}
