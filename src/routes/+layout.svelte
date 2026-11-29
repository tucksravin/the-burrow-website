<script>
	import '../app.css';
	import Footer from '#lib/components/Footer.svelte';
	import Gallery from '#lib/components/Gallery.svelte';
	import Nav from '#lib/components/Nav.svelte';

	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';

	let { children } = $props();

	// Moving between pages: the old page fades out and the new one fades in and rises a little, so it is plain that
	// the page changed. Browsers with view transitions cross-fade; the rest get the fade-in alone (see app.css).
	// A jump within one page (a # link) is left to the browser's own scroll.
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<Nav />
{#key page.url.pathname}
	<div class="page">{@render children()}</div>
{/key}
<Footer />
<Gallery />
