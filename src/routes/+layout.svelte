<script>
	import '../app.css';
	import Footer from '#lib/components/Footer.svelte';
	import Gallery from '#lib/components/Gallery.svelte';
	import Gate from '#lib/components/Gate.svelte';
	import Nav from '#lib/components/Nav.svelte';

	import { afterNavigate, onNavigate } from '$app/navigation';
	import { closeGallery } from '#lib/gallery.svelte.js';
	import { page } from '$app/state';

	let { children } = $props();

	// Moving between pages: the old page fades out and the new one fades in and rises a little, so it is plain that
	// the page changed. Browsers with view transitions cross-fade; the rest get the fade-in alone (see app.css).
	// A jump within one page (a # link) is left to the browser's own scroll.
	// The stylesheet scrolls smoothly for jumps within a page. Between pages that would animate the scroll reset
	// under the fade (the new page arriving half-way down and sliding up), so it is switched off for the change.
	onNavigate((navigation) => {
		// a card on show belongs to the page being left (the Back button would otherwise leave it open over the next)
		closeGallery();
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;
		document.documentElement.style.scrollBehavior = 'auto';
		if (!document.startViewTransition) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
	afterNavigate(() => {
		requestAnimationFrame(() => {
			document.documentElement.style.scrollBehavior = '';
			// smooth scrolling starts only once the page has arrived, so an address with a # opens at its place and does not slide there
			document.documentElement.classList.add('ready');
		});
	});
</script>

<Gate />
<Nav />
{#key page.url.pathname}
	<div class="page">{@render children()}</div>
{/key}
<Footer />
<Gallery />
