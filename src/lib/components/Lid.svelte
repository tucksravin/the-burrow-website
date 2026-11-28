<script>
	// A box lid: pale planed wood in a walnut frame, the deck's animal burned in.
	let { deck } = $props();
</script>

<div class="lid">
	<svg viewBox={deck.lid.viewBox} role="img" aria-label="{deck.name}: the drawing for its box lid" fill="currentColor">
		{@html deck.lid.paths}
	</svg>
</div>
