<script>
	/**
	 * Text with each mana or tap symbol ({2}, {G}, {T} …) drawn as the card prints it, from static/symbols/ (Scryfall's
	 * card-symbol pictures, copied from the workspace's tools/commander-print/howto/symbols/). The operator, 3 December 2026:
	 * "please do the symbols everywhere". A symbol with no picture stays as text.
	 */
	let { text } = $props();
	const HAVE = new Set(['1', '2', 'B', 'C', 'G', 'R', 'T', 'U', 'W']);
	// what a screen reader says for each symbol
	const SAY = { W: 'white mana', U: 'blue mana', B: 'black mana', R: 'red mana', G: 'green mana', C: 'colourless mana', T: 'tap' };
	const say = (s) => SAY[s] ?? `${s} mana`;
	const parts = $derived(text.split(/(\{[0-9WUBRGCTX]{1,2}\})/));
</script>

{#each parts as part}{#if /^\{.{1,2}\}$/.test(part) && HAVE.has(part.slice(1, -1))}<img class="ms" src="/symbols/{part.slice(1, -1)}.svg" alt=" {say(part.slice(1, -1))} " width="16" height="16" />{:else}{part}{/if}{/each}
