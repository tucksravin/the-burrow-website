<script>
	import { page } from '$app/state';
	import Stump from './Stump.svelte';

	const links = [
		['/#decks', 'The decks', (p) => p.startsWith('/decks')],
		['/#cards', 'The cards', () => false],
		['/box', 'The box', (p) => p === '/box'],
		['/#even', 'Keeping it even', () => false]
	];
</script>

<nav class="site" aria-label="The Burrow">
	<div class="wrap">
		<a class="home" href="/" aria-current={page.url.pathname === '/' ? 'page' : undefined}>
			<Stump /><span>The Burrow</span>
		</a>
		<ul>
			{#each links as [href, label, here]}
				<li><a {href} aria-current={here(page.url.pathname) ? 'page' : undefined}>{label}</a></li>
			{/each}
			<li><a class="say" href="/#thoughts">Tell me what you think</a></li>
		</ul>
	</div>
</nav>
