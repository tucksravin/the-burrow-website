<script>
	// The full plans: the order pack the bench makes for the test boxes. Every part to cut, the files to cut from,
	// and the working instructions as they stand, written for the one building it.
	import { marked } from 'marked';
	import order from '#lib/data/box/ORDER.md?raw';
	import parts from '#lib/data/box/parts.json';
	import Rule from '#lib/components/Rule.svelte';

	const title = 'The full plans · The Burrow';
	const description = 'Every part of the Burrow’s deck box, the files to cut them from, what to buy and how it goes together.';

	// The instructions open with a list of files, which this page shows as pictures; the rest is rendered as written.
	const intro = order.slice(order.indexOf('\n') + 1, order.indexOf('## The files')).trim();
	const files = order.slice(order.indexOf('## The files'), order.indexOf('### ')).replace('## The files', '').trim();
	const rest = order.slice(order.indexOf('## Where and in what'));
	// The instructions are the bench's own text. Three things are changed for a reader here, and nothing else: the note
	// to whoever maintains the file is dropped; "the operator" is the one speaking, so it becomes "I"; and sizes are
	// written with a multiplication sign.
	const forReaders = (md) =>
		md
			.replace(/ Made by `doc-src\/order\.py`; do not edit by hand\./, '')
			.replace(/which the operator has said is fine \(([^)]*)\)/g, 'which I am happy with')
			.replace(/the operator['’]s pick/g, 'my pick')
			.replace(/(?<=\d(?: mm)?) x (?=\d)/g, ' × ');
	const html = (md) => marked
			.parse(forReaders(md), { gfm: true })
			.replace(/(?<=[\p{L}\p{N}.,!?])&#39;/gu, '’')
			.replace(/&#39;/g, '‘')
			.replace(/(?<=[\p{L}\p{N}.,!?)])&quot;/gu, '”')
			.replace(/&quot;/g, '“');
	const sections = rest
		.split(/\n(?=## )/)
		.map((chunk) => ({ title: chunk.match(/^## (.*)/)[1], id: chunk.match(/^## (.*)/)[1].toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''), body: html(chunk.replace(/^## .*\n/, '')) }));
	const materials = [...new Set(parts.map((p) => p.material))];
	const total = parts.reduce((n, p) => n + (parseInt(p.count) || 0), 0);
	// one scale for every tile, so a small part looks small
	const widest = Math.max(...parts.map((p) => +p.viewBox.split(' ')[2]));
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="https://the-burrow.tuckerlemos.com/og.jpg" />
</svelte:head>

<header class="hero boxhero">
	<div class="wrap">
		<p class="crumb"><a href="/box">The box</a> <span aria-hidden="true">/</span> the full plans</p>
		<p class="eyebrow">For the one building it</p>
		<h1>The full plans</h1>
		<p class="lead">
			Every part of the box, the files to cut them from, what to buy, and how it goes together. This is the working
			pack for the first two test boxes, as it stands today.
		</p>
		<p class="status">Nothing here has been cut. Every fit is from the drawings, and the instructions say where they are unsure.</p>
		<p class="actions">
			<a class="btn" href="/box/test-boxes.zip" download>The whole pack (.zip)</a>
			<a class="btn quiet" href="/box/deck-box-standard.pdf">The concept sheet (PDF)</a>
		</p>
	</div>
</header>

<main>
	<section class="wrap" id="parts">
		<p class="eyebrow">The parts</p>
		<h2>{parts.length} files, {total} pieces</h2>
		<div class="prose plans-md">{@html html(intro)}{@html html(files)}</div>
		<p class="sub">
			Drawn here at one scale, so a small part looks small. Thin lines are cuts; solid shapes are engraved.
		</p>
		{#each materials as material}
			<h3 class="mat">{material}</h3>
			<div class="partgrid">
				{#each parts.filter((p) => p.material === material) as part}
					{@const w = +part.viewBox.split(' ')[2]}
					<figure class="part" class:dark={part.folder === 'dark'} class:walnut={part.folder === 'walnut'} class:clear={part.folder === 'clear'}>
						<div class="pic">
							<svg viewBox={part.viewBox} style="width: {(w / widest) * 100}%" role="img" aria-label="{part.name}, as cut">{@html part.body}</svg>
						</div>
						<figcaption>
							<b>{part.name}</b>
							<span>× {part.count} · {part.size.replaceAll(' x ', ' × ')} mm{part.engraved ? ' · engraved' : ''}</span>
							<span class="get">
								<a href="/box/parts/{part.folder}/{part.stem}.svg" download>SVG</a>
								{#if part.dxf}<a href={part.dxf} download>DXF</a>{/if}
							</span>
						</figcaption>
					</figure>
				{/each}
			</div>
		{/each}
	</section>

	<Rule />

	<section class="wrap" id="contents">
		<p class="eyebrow">The instructions</p>
		<h2>As written for the build</h2>
		<p class="sub">
			These are the working notes, copied whole. “I” is whoever drew the box; “you” is whoever is cutting it. The shopping list names where each thing was first
			found; the magnets and paint have since been bought, some from other sellers.
		</p>
		<ul class="jump">
			{#each sections as s}<li><a href="#{s.id}">{s.title}</a></li>{/each}
		</ul>
	</section>

	{#each sections as s}
		<section class="wrap plans-md" id={s.id}>
			<h2>{s.title}</h2>
			{@html s.body}
		</section>
	{/each}

	<section class="thoughts ask">
		<div class="wrap">
			<h2>Built one of these before?</h2>
			<p><a class="btn dark" href="/#thoughts">Tell me what I’ve missed</a></p>
		</div>
	</section>
</main>
