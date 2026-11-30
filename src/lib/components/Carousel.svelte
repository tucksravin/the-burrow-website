<script>
	// A row of things to step through sideways: whole cards in view, never one cut in half at desktop width,
	// with its controls under it: Before, Next and a count between them. The row itself is the browser's own sideways scroll with snapping, so a swipe,
	// a trackpad and the keyboard all work, and with scripts off it is still a row that scrolls.
	// How many show at once is set in the stylesheet (`--per` on `.carousel`), so it follows the width of the page.
	import { onMount } from 'svelte';

	/** @type {{ count: number, label: string, children: import('svelte').Snippet<[number]> }} */
	let { count, label, children } = $props();

	let track = $state();
	let current = $state(0);
	let last = $state(0); // the furthest position: the count less the whole cards in view
	let per = $state(1); // whole cards in view
	let ready = $state(false);

	const step = () => {
		const [a, b] = track.children;
		return b ? b.offsetLeft - a.offsetLeft : track.clientWidth;
	};
	function measure() {
		per = Math.max(1, Math.floor(parseFloat(getComputedStyle(track).getPropertyValue('--per')) || 1));
		last = Math.max(0, count - per);
		follow();
	}
	function follow() {
		const end = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
		current = end ? last : Math.min(last, Math.round(track.scrollLeft / step()));
	}
	function go(i) {
		const to = Math.max(0, Math.min(last, i));
		const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		track.scrollTo({ left: to * step(), behavior: calm ? 'auto' : 'smooth' });
	}
	// Arrow keys step the row while one of its own controls has focus.
	function key(event) {
		if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
		event.preventDefault();
		go(current + (event.key === 'ArrowRight' ? 1 : -1));
	}

	onMount(() => {
		measure();
		ready = true;
		const watch = new ResizeObserver(measure);
		watch.observe(track);
		return () => watch.disconnect();
	});
</script>

<div class="carousel" role="region" aria-roledescription="carousel" aria-label={label}>
	<div class="track" bind:this={track} onscroll={follow}>
		{#each Array(count) as _, i (i)}
			<div class="slide" role="group" aria-roledescription="slide" aria-label="{i + 1} of {count}">
				{@render children(i)}
			</div>
		{/each}
	</div>
	<!-- the controls keep their room before the script arrives, so nothing below jumps -->
	<div class="ccontrols">
		{#if ready && last > 0}
			<!-- The controls are in the Incidental Fox manner: words, not arrows; a count in the slug line, not dots.
			     aria-disabled, not disabled: a button at the end keeps the keyboard's place. -->
			<button type="button" class="cbtn" aria-disabled={current === 0 ? 'true' : undefined} onclick={() => go(current - 1)} onkeydown={key}>Before</button>
			<p class="ccount" aria-live="polite" aria-atomic="true">
				{#if per > 1}{current + 1} to {current + per} of {count}{:else}{current + 1} of {count}{/if}
			</p>
			<button type="button" class="cbtn" aria-disabled={current === last ? 'true' : undefined} onclick={() => go(current + 1)} onkeydown={key}>Next</button>
		{/if}
	</div>
</div>
