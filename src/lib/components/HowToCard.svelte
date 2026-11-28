<script>
	// A deck's how-to card, front and back. Each opens full size.
	let { deck } = $props();
	const sides = $derived([
		['a', `${deck.name}: the front of its how-to card, with the plan and what to do each turn`],
		['b', `${deck.name}: the back of its how-to card, with cards to look for, what to remember and the words on its cards`]
	]);
</script>

<div class="pair">
	{#each sides as [side, alt]}
		<a href="/img/{deck.key}-{side}.jpg" target="_blank" rel="noopener">
			<img src="/img/{deck.key}-{side}.jpg" width="520" height="728" loading="lazy" {alt} />
		</a>
	{/each}
</div>
