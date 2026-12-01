<script>
	// Every card of a deck as it prints, large enough to look each one over: the hundred in the sleeves (the commander
	// first, a basic land once for each different picture, with its count), the sideboard and the tokens.
	// A card printed with other art shows the site's own picture of it (`art.file`) and is marked; every other card
	// shows the printing in the sleeve (`print`, a Scryfall id), from Scryfall. A tap opens a card large.
	import { curly, deck as find } from '#lib/data/decks.js';
	import { openGallery } from '#lib/gallery.svelte.js';

	let { data } = $props();
	const deck = $derived(find(data.key));
	const list = $derived(data.list);
	let only = $state(false); // show only the cards printed with other art

	const scry = (id, size) => `https://cards.scryfall.io/${size}/front/${id[0]}/${id[1]}/${id}.jpg`;
	function credit(art) {
		if (art.kind === 'fan card') return `A fan-made card by ${art.artist}`;
		return `Art by ${art.artist}, from ${art.from}${art.set ? ` (${art.set})` : ''}`;
	}
	/** One tile: a card, its picture as printed at two sizes, how many are printed, and whether its art was changed. */
	function tile(card, { count = card.q ?? 1, print = card.print, token = false } = {}) {
		const name = token ? `${card.name} token` : card.name;
		const file = card.art?.file;
		return {
			name,
			count,
			what: token ? card.what : null,
			changed: !!card.art,
			src: file ?? (print ? scry(print, 'normal') : card.img),
			large: file ?? (print ? scry(print, 'large') : card.img?.replace('/normal/', '/large/')),
			caption: card.art ? `${name}${file ? ', as printed' : ''}. ${credit(card.art)}` : name
		};
	}
	const tiles = (card) => (card.lands ? card.lands.map((l) => tile(card, { count: l.q, print: l.print })) : [tile(card)]);
	const sum = (ts) => ts.reduce((n, t) => n + t.count, 0);

	const sleeve = $derived([
		{ name: list.commanders.length > 1 ? 'Commanders' : 'Commander', tiles: list.commanders.flatMap(tiles) },
		...list.groups.map((g) => ({ name: g.name, tiles: g.cards.flatMap(tiles) }))
	]);
	const side = $derived(list.sideboard.flatMap(tiles));
	const tokens = $derived((list.tokens ?? []).map((t) => tile(t, { count: t.copies, token: true })));
	const sections = $derived([
		{ id: 'sleeve', name: 'In the sleeves', groups: sleeve },
		{ id: 'sideboard', name: 'The sideboard', groups: [{ name: null, tiles: side }] },
		{ id: 'tokens', name: 'Tokens', groups: [{ name: null, tiles: tokens }] }
	].map((s) => ({ ...s, all: s.groups.flatMap((g) => g.tiles) })));
	const every = $derived(sections.flatMap((s) => s.all));
	const changed = $derived(every.filter((t) => t.changed).length);
	const seen = $derived(only ? every.filter((t) => t.changed) : every);
	const large = $derived(seen.map((t) => ({ src: t.large, alt: t.name, caption: t.count > 1 ? `${t.caption} × ${t.count}` : t.caption })));

	const counts = $derived(
		`${sum(sections[0].all)} in the sleeves, ${sum(side)} in the sideboard` + (tokens.length ? ` and ${sum(tokens)} token cards` : '')
	);
	const title = $derived(`${deck.name}, every card as it prints · The Burrow`);
	const description = $derived(`Every card of ${deck.name.toLowerCase()} as it prints: the hundred in the sleeves, the sideboard and the tokens.`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="https://the-burrow.tuckerlemos.com/og/{deck.slug}.jpg" />
</svelte:head>

<header class="hero deckhero boxhero" style="--deck-a: var(--o{deck.colours[0]}); --deck-b: var(--o{deck.colours.at(-1)})">
	<div class="wrap">
		<p class="crumb"><a href="/decks/{deck.slug}">{deck.name}</a> <span aria-hidden="true">/</span> every card as it prints</p>
		<p class="eyebrow">As it prints</p>
		<h1>{deck.name}</h1>
		<p class="lead">
			Every card that prints for this deck, one by one: {counts}. {changed} of the pictures here are not an official
			printing’s, and each of those is marked.
		</p>
	</div>
</header>

<main class="printed">
	<div class="wrap printbar">
		<p class="viewrow" role="group" aria-label="Show">
			<button type="button" class="vbtn" aria-pressed={!only} onclick={() => (only = false)}>Every card</button>
			<button type="button" class="vbtn" aria-pressed={only} onclick={() => (only = true)}>Other art only · {changed}</button>
		</p>
		<p class="printjump">
			{#each sections as s}{#if s.all.length}<a href="#{s.id}">{s.name}</a>{/if}{/each}
		</p>
	</div>

	{#each sections as s}
		{@const shown = only ? s.all.filter((t) => t.changed) : s.all}
		{#if s.all.length}
			<section class="wrap" id={s.id}>
				<h2>{s.name} · {sum(s.all)}</h2>
				<p class="sub">
					{#if s.id === 'sleeve'}
						The hundred, the commander first. A basic land is shown once for each different picture, with how many print.
					{:else if s.id === 'sideboard'}
						One of each, printed with the deck and kept in its box.
					{:else}
						{s.all.length} different token cards; the count on each is how many print.
					{/if}
					{#if only}{shown.length ? `Showing the ${shown.length} with other art.` : 'None of these has other art.'}{/if}
				</p>
				{#each s.groups as g}
					{@const ts = only ? g.tiles.filter((t) => t.changed) : g.tiles}
					{#if ts.length}
						{#if g.name}<h3 class="slug">{g.name} · {sum(g.tiles)}</h3>{/if}
						<ul class="tiles">
							{#each ts as t}
								<li>
									<button type="button" class="ci" onclick={() => openGallery(large, seen.indexOf(t))} aria-label="{t.name}, shown large">
										<img src={t.src} alt={t.name} width="488" height="680" loading="lazy" />
										{#if t.count > 1}<span class="count">× {t.count}</span>{/if}
									</button>
									<p class="tname">{curly(t.name)}{#if t.changed}<span class="mark">other art</span>{/if}</p>
								</li>
							{/each}
						</ul>
					{/if}
				{/each}
			</section>
		{/if}
	{/each}

	<section class="wrap">
		<p class="picnote">
			The {changed} marked “other art” are shown from this site’s own files, as they print; the table under
			<a href="/decks/{deck.slug}#list">the deck’s list</a> names each one’s artist and source. Every other picture is the printing in the sleeve, served by Scryfall.
			Magic cards and their art belong to Wizards of the Coast, and the other pictures to the artists named. These are proxies for the table, not for sale.
		</p>
		<p class="listlink"><a class="btn dark" href="/decks/{deck.slug}">Back to {deck.name.toLowerCase()}</a></p>
	</section>
</main>
