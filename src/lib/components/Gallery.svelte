<script>
	// A card shown large over the page. Arrow keys, the two side buttons or a swipe move through the set;
	// Escape, the close button or a click outside the card closes it.
	import { untrack } from 'svelte';
	import { gallery, closeGallery } from '#lib/gallery.svelte.js';

	let dialog = $state();
	let startX = null;

	const open = $derived(gallery.index >= 0);
	const item = $derived(open ? gallery.items[gallery.index] : null);
	// a flip card (Kamigawa's) can be turned over to read its other half; each new card starts the right way up
	let flipped = $state(false);
	$effect(() => {
		item;
		flipped = false;
	});
	const many = $derived(gallery.items.length > 1);

	// The picture on show. It changes only once the next one has loaded, so the stage is never an empty box;
	// the pictures either side are fetched ahead.
	let shown = $state(null);
	$effect(() => {
		if (!item) {
			shown = null;
			return;
		}
		const wanted = item;
		// read without watching it: this effect sets `shown`, and must not run again because it did
		if (!untrack(() => shown)) shown = wanted;
		const img = new Image();
		img.onload = img.onerror = () => {
			if (gallery.items[gallery.index] === wanted) shown = wanted;
		};
		img.src = wanted.src;
		const n = gallery.items.length;
		for (const by of [1, -1]) new Image().src = gallery.items[(gallery.index + by + n) % n].src;
	});

	$effect(() => {
		if (!dialog) return;
		if (open && !dialog.open) dialog.showModal();
		if (!open && dialog.open) dialog.close();
	});

	function step(by) {
		const n = gallery.items.length;
		gallery.index = (gallery.index + by + n) % n;
	}
	function key(event) {
		if (!many) return;
		if (event.key === 'ArrowRight') step(1);
		if (event.key === 'ArrowLeft') step(-1);
	}
	function touchend(event) {
		if (startX === null || !many) return;
		const dx = event.changedTouches[0].clientX - startX;
		if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
		startX = null;
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions: the dialog closes on Escape by itself; the click is for the dark around the card -->
<dialog
	bind:this={dialog}
	class="gallery"
	aria-label="A card, shown large"
	onclose={closeGallery}
	onkeydown={key}
	onclick={(e) => e.target === dialog && closeGallery()}
	ontouchstart={(e) => (startX = e.touches[0].clientX)}
	ontouchend={touchend}
>
	{#if item && shown}
		<button type="button" class="gbtn close" aria-label="Close" onclick={closeGallery}>×</button>
		<div class="stage">
			<img src={shown.src} alt={shown.alt} class:waiting={shown !== item} class:flipped={flipped && item.flip} />
		</div>
		{#if item.flip}<button type="button" class="gflip" aria-pressed={flipped} onclick={() => (flipped = !flipped)}>Flip</button>{/if}
		<div class="gfoot">
			{#if many}<button type="button" class="gbtn prev" aria-label="The one before" onclick={() => step(-1)}>‹</button>{/if}
			<p class="gcap">
				{#if many}<span class="count">{gallery.index + 1} of {gallery.items.length}</span>{/if}
				{item.caption ?? item.alt}
			</p>
			{#if many}<button type="button" class="gbtn next" aria-label="The next one" onclick={() => step(1)}>›</button>{/if}
		</div>
	{/if}
</dialog>
