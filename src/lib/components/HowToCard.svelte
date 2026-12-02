<script>
	// A deck’s how-to card, front and back: the first commander’s, or with `second` the second commander’s
	// (static/img/<deck>-second-a.jpg and the rest). A click opens it large in the gallery; without script the link
	// opens the full-size picture instead.
	import { openGallery } from '#lib/gallery.svelte.js';

	let { deck, second = false } = $props();
	const file = $derived(second ? `${deck.key}-second` : deck.key);
	const whose = $derived(second ? 'its second commander’s how-to card' : 'its how-to card');
	const sides = $derived([
		['a', `${deck.name}: the front of ${whose}, with the plan and what to do each turn`, 'front'],
		['b', `${deck.name}: the back of ${whose}, with cards to look for, what to remember and the words on its cards`, 'back']
	]);
	const items = $derived(
		sides.map(([side, alt, face]) => ({ src: `/img/full/${file}-${side}.jpg`, alt, caption: `${deck.name}: ${whose}, ${face}` }))
	);
	const show = (i) => (event) => {
		event.preventDefault();
		openGallery(items, i);
	};
</script>

<div class="pair">
	{#each sides as [side, alt], i}
		<a href="/img/full/{file}-{side}.jpg" onclick={show(i)}>
			<img src="/img/{file}-{side}.webp" width="520" height="728" loading="lazy" {alt} />
		</a>
	{/each}
</div>
