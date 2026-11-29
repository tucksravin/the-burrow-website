<script>
	// A deck’s how-to card, front and back. A click opens it large in the gallery; without script the link
	// opens the full-size picture instead.
	import { openGallery } from '#lib/gallery.svelte.js';

	let { deck } = $props();
	const sides = $derived([
		['a', `${deck.name}: the front of its how-to card, with the plan and what to do each turn`, 'front'],
		['b', `${deck.name}: the back of its how-to card, with cards to look for, what to remember and the words on its cards`, 'back']
	]);
	const items = $derived(
		sides.map(([side, alt, face]) => ({ src: `/img/full/${deck.key}-${side}.jpg`, alt, caption: `${deck.name}: its how-to card, ${face}` }))
	);
	const show = (i) => (event) => {
		event.preventDefault();
		openGallery(items, i);
	};
</script>

<div class="pair">
	{#each sides as [side, alt], i}
		<a href="/img/full/{deck.key}-{side}.jpg" onclick={show(i)}>
			<img src="/img/{deck.key}-{side}.webp" width="520" height="728" loading="lazy" {alt} />
		</a>
	{/each}
</div>
