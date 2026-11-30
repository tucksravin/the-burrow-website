<script>
	// A row of things to step through sideways: whole cards in view, never one cut in half at desktop width,
	// with arrows and dots under it. The row itself is the browser's own sideways scroll with snapping, so a swipe,
	// a trackpad and the keyboard all work, and with scripts off it is still a row that scrolls.
	// How many show at once is set in the stylesheet (`--per` on `.carousel`), so it follows the width of the page.
	import { onMount } from 'svelte';

	/** @type {{ count: number, label: string, children: import('svelte').Snippet<[number]> }} */
	let { count, label, children } = $props();

	let track = $state();
	let current = $state(0);
	let last = $state(0); // the furthest position: the count less the whole cards in view
	let ready = $state(false);

	const step = () => {
		const [a, b] = track.children;
		return b ? b.offsetLeft - a.offsetLeft : track.clientWidth;
	};
	function measure() {
		const per = Math.max(1, Math.floor(parseFloat(getComputedStyle(track).getPropertyValue('--per')) || 1));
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
			<!-- aria-disabled, not disabled: an arrow at the end keeps the keyboard's place -->
			<button type="button" class="cbtn" aria-label="The ones before" aria-disabled={current === 0 ? 'true' : undefined} onclick={() => go(current - 1)} onkeydown={key}>
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 19l-7-7 7-7" /></svg>
			</button>
			<div class="cdots">
				{#each Array(last + 1) as _, i (i)}
					<button type="button" class="cdot" aria-label="Go to {i + 1} of {last + 1}" aria-current={current === i ? 'true' : undefined} onclick={() => go(i)} onkeydown={key}><span></span></button>
				{/each}
			</div>
			<button type="button" class="cbtn" aria-label="The next ones" aria-disabled={current === last ? 'true' : undefined} onclick={() => go(current + 1)} onkeydown={key}>
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
			</button>
		{/if}
	</div>
</div>
