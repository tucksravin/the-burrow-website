<script>
	// A wrong address: nobody is home. Netlify serves this through 404.html (see vite.config.js).
	import { page } from '$app/state';
	import { decks } from '#lib/data/decks.js';
	import Stump from '#lib/components/Stump.svelte';
</script>

<svelte:head>
	<title>Nobody’s home · The Burrow</title>
</svelte:head>

<header class="hero lost">
	<div class="wrap">
		<div class="loststump"><Stump label="The Burrow’s stump" /></div>
		<p class="eyebrow">{page.status === 404 ? 'No such page' : 'Something went wrong'}</p>
		<h1>Nobody’s home in this burrow</h1>
		<p class="lead">
			{page.status === 404 ? 'That address leads nowhere. Try one of these doors.' : 'That did not load. Try one of these doors.'}
		</p>
		<ul class="parade" aria-label="The eight decks">
			{#each decks as d (d.key)}
				<li>
					<a href="/decks/{d.slug}" aria-label={d.name} title={d.name}>
						<svg viewBox={d.lid.viewBox} fill="currentColor" aria-hidden="true">{@html d.lid.paths}</svg>
					</a>
				</li>
			{/each}
		</ul>
		<p class="actions"><a class="btn" href="/">The front page</a><a class="btn quiet" href="/box">The box</a></p>
	</div>
</header>
