<script>
	import { page } from '$app/state';
	import Stump from './Stump.svelte';

	// On a phone the bar is two rows. Scrolling down tucks the second away; any scroll up, or the top of the page, brings it back.
	let tucked = $state(false);
	let last = 0;
	function scrolled() {
		const y = window.scrollY;
		if (Math.abs(y - last) < 8) return;
		tucked = y > last && y > 160;
		last = y;
	}

	const links = [
		['/#decks', 'The decks', (p) => p.startsWith('/decks'), 'Decks'],
		['/how-to-play', 'How to play', (p) => p.startsWith('/how-to'), 'Play'],
		['/#cards', 'The cards', () => false, 'Cards'],
		['/box', 'The box', (p) => p.startsWith('/box'), 'Box'],
		['/data', 'The data', (p) => p === '/data', 'Data']
	];
</script>

<svelte:window onscroll={scrolled} />

<nav class="site" class:tucked aria-label="The Burrow">
	<div class="wrap">
		<a class="home" href="/" aria-current={page.url.pathname === '/' ? 'page' : undefined}>
			<Stump /><span>The Burrow</span>
		</a>
		<ul>
			{#each links as [href, label, here, short]}
				<li><a {href} aria-label={short ? label : undefined} aria-current={here(page.url.pathname) ? 'page' : undefined}>{#if short}<span class="long">{label}</span><span class="short">{short}</span>{:else}{label}{/if}</a></li>
			{/each}
		</ul>
		<a class="say" href="/#thoughts"><span class="long">Tell me what you think</span><span class="short">Your thoughts</span></a>
	</div>
</nav>
