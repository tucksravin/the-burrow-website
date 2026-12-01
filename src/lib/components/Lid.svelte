<script>
	// A box lid: pale planed wood in a walnut frame, the deck's animal burned in. A later add has no drawing yet,
	// so its lid is the bare wood with a note.
	let { deck } = $props();
</script>

<div class="lid" class:blank={!deck.lid}>
	{#if deck.lid}
		<svg viewBox={deck.lid.viewBox} role="img" aria-label="{deck.name}: the drawing for its box lid" fill="currentColor">
			{@html deck.lid.paths}
		</svg>
	{:else}
		<p>No lid drawn yet</p>
	{/if}
</div>
