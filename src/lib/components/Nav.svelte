<script>
	import { page } from '$app/state';
	import Stump from './Stump.svelte';

	const links = [
		['/#decks', 'The decks', (p) => p.startsWith('/decks')],
		['/#cards', 'The cards', () => false],
		['/box', 'The box', (p) => p.startsWith('/box')],
		['/games', 'The games', (p) => p === '/games']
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
		</ul>
		<a class="say" href="/#thoughts"><span class="long">Tell me what you think</span><span class="short">Your thoughts</span></a>
	</div>
</nav>
