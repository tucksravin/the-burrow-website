<script>
	import { about, day, label, pct, run, runs, shortName } from '#lib/data/sim.js';
	import { everyDeck } from '#lib/data/decks.js';
	import { SO_FAR } from '#lib/data/runs.js';
	import Blocks from '#lib/components/Blocks.svelte';
	import OrbRow from '#lib/components/OrbRow.svelte';

	const title = 'The data · The Burrow';
	const description = 'What a computer found when it played the Burrow’s decks against each other: where things stand, and every run, newest first.';
	const total = runs.reduce((n, r) => n + r.games, 0);

	// the latest read of every deck: one column for each league in SO_FAR.columns, then the deck led by its second
	// commander in the newest league that played it so (its <deck>-alt list, not a trial package). A deck's own list in a
	// run is the row that is not led by its second commander.
	const cols = SO_FAR.columns.map(run).filter(Boolean);
	const own = (r, key) => r?.rows.find((x) => x.deck === key && !x.trades?.second);
	const second = (key) => {
		for (const r of runs) {
			const row = r.rows.find((x) => x.deck === key && x.trades?.second && x.list.endsWith('-alt'));
			if (row) return { row, run: r };
		}
	};
	const read = everyDeck
		.filter((d) => cols.some((r) => own(r, d.key)))
		.map((d) => ({ deck: d, cells: cols.map((r) => own(r, d.key)), alt: second(d.key) }))
		.sort((a, b) => {
			// by the newest read each deck has, strongest first
			const at = (x) => x.cells.findLastIndex(Boolean);
			return at(b) - at(a) || b.cells[at(b)].rate - a.cells[at(a)].rate;
		});
	// a cell's note: which version of the deck played, where it is not the list as it prints
	const note = (row, r) => {
		const v = label(row, r.name).variant;
		return v === 'as it prints' ? '' : v;
	};
	const predicted = (eight) => run('pick1')?.predict?.eights.find((e) => e.lists.length === eight.length && eight.every((l) => e.lists.includes(l)));
	const latest = runs[0];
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
		<p class="eyebrow">Keeping it even</p>
		<h1>The data</h1>
		<p class="lead">
			A computer has played these decks against each other {total.toLocaleString('en-GB')} times so far, four at a
			table, in {runs.length} runs. Here is where things stand, then every run, newest first, each with its own page.
		</p>
		<p class="status">
			The computer is a clumsy player. It blocks rarely and picks on whoever is weakest. Read the numbers as a guide;
			real games with real people are the test.
		</p>
	</div>
</header>

<main>
	<section class="wrap" id="so-far">
		<p class="eyebrow">So far · as of {day(latest.date)}</p>
		<h2>Where things stand</h2>

		<div class="prose">
			<h3>The question</h3>
			<p class="big">{SO_FAR.question}</p>
			{#if SO_FAR.goal}
				<p>What I want, in my words: “{SO_FAR.goal}”</p>
			{/if}
			{#if SO_FAR.answer}
				<p><b>My answer:</b> {SO_FAR.answer}</p>
			{:else if SO_FAR.waiting}
				<p>
					It is mine to answer, and I have not yet. Nothing that prints has changed for it, and no eight below is
					decided. Where it stands, in my words: “{SO_FAR.waiting}”
				</p>
			{/if}
		</div>

		{#if SO_FAR.plan?.length}
			<h3 class="sofarhead">How it is being settled</h3>
			<ol class="options">
				{#each SO_FAR.plan as step, i}
					<li>
						<p class="opthead"><span class="optno">{i + 1}</span> <b>{step.title}</b></p>
						<ul class="facts">
							{#each step.points as point}<li>{point}</li>{/each}
						</ul>
					</li>
				{/each}
			</ol>
		{/if}

		{#if SO_FAR.options.length}
		<h3 class="sofarhead">The options</h3>
		<ol class="options">
			{#each SO_FAR.options as option, i}
				{@const p = option.eight && predicted(option.eight)}
				<li class:pick={option.pick}>
					<p class="opthead">
						<span class="optno">{i + 1}</span>
						<b>{option.title}</b>
						{#if option.pick}<span class="optpick">recommended in the overnight report</span>{/if}
					</p>
					<ul class="facts">
						{#each option.points as point}<li>{point}</li>{/each}
						{#if p}
							<li>
								Predicted in a league of its own, a spread of {Math.round(p.spread * 100)} points:
								{Object.entries(p.predicted)
									.sort((a, b) => b[1] - a[1])
									.map(([list, v]) => {
										const row = run('pick1').rows.find((r) => r.list === list) ?? run('pool1')?.rows.find((r) => r.list === list);
										return `${label(row).name.replace(/^The /, 'the ')} ${pct(v)}`;
									})
									.join(', ')}.
								<a href="/data/pick1#games">How this is predicted.</a>
							</li>
						{/if}
					</ul>
				</li>
			{/each}
		</ol>
		{/if}

		<h3 class="sofarhead">The latest read of every deck</h3>
		<p class="sub">
			Win rates from three leagues, with the range each is good to: all sixteen on 30 November, the eight under both
			commanders on 3 December, and the eight as they were ordered. Each league had a different field, so compare
			down a column, not across a row. A note under a rate says which version of the deck played, where it was not
			the list as it prints. The last column is the newest league that played the deck under its second commander.
		</p>
		<div class="scroll">
			<table class="simtable readtable">
				<thead>
					<tr>
						<th scope="col">Deck</th>
						{#each cols as r}<th scope="col"><a href="/data/{r.name}">{about(r.name).title ?? r.name}</a><small>{r.name}</small></th>{/each}
						<th scope="col">Led by its second commander</th>
					</tr>
				</thead>
				<tbody>
					{#each read as { deck, cells, alt }}
						<tr class={deck.cut ? 'cut' : deck.later ? 'later' : ''}>
							<th scope="row"><a href="/decks/{deck.slug}">{deck.name}</a><small>{deck.cut ? 'cut' : deck.later ? 'a later add' : 'one of the eight'}</small></th>
							{#each cells as cell, i}
								<td>{#if cell}{pct(cell.rate)} <span class="q">({pct(cell.lo)}–{pct(cell.hi)})</span>{#if note(cell, cols[i])}<small>{note(cell, cols[i])}</small>{/if}{:else}<span class="q">·</span>{/if}</td>
							{/each}
							<td>{#if alt}{pct(alt.row.rate)} <span class="q">({pct(alt.row.lo)}–{pct(alt.row.hi)})</span><small>{shortName(alt.row.trades.second)}, in <a href="/data/{alt.run.name}">{alt.run.name}</a></small>{:else}<span class="q">·</span>{/if}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p class="aside">
			A dot means the deck did not play that league. The first league came before the eight changed on 1 December,
			so a deck’s label is what it is now, not what it was then; the birds, bats and rats played it from their settled
			side lists. Its figures are the corrected standings of 1 December, so a few differ by a point from what was first
			reported that morning.
		</p>

		{#if SO_FAR.settled.length}
			<h3 class="sofarhead">What the earlier runs settled</h3>
			<div class="prose"><Blocks blocks={SO_FAR.settled} /></div>
		{/if}
	</section>

	<OrbRow />

	<section class="wrap" id="read">
		<p class="eyebrow">Before the numbers</p>
		<h2>How to read them</h2>
		<ul class="three">
			<li><h3>25% is even</h3><p>Four decks at a table, so an even deck wins one game in four. The rule down each chart marks it.</p></li>
			<li><h3>The line is the honest part</h3><p>Each dot is what happened. The line through it is the range the true rate plausibly lies in. Where two lines overlap, the games cannot tell those lists apart.</p></li>
			<li><h3>A list, not a deck</h3><p>Most decks were played in more than one version: as it prints, a stronger or toned-down list, or led by its second commander. Each has its own row, and each run’s page says what every list traded.</p></li>
		</ul>
		<div class="prose statnote">
			<h3>The two numbers beside each rate</h3>
			<p>
				<b>± standard error</b> is how far a rate would typically wobble if the same games were played again: the
				square root of p(1 − p)/n, in points. The line on the chart is about two of these either side.
			</p>
			<p>
				<b>p against even</b> is the chance that a truly even deck, one that wins a quarter of the time, would land at
				least this far from 25% in this many games (an exact binomial test, both directions). Small means the list is
				probably not even. For a stronger list beside the one it came from, p is the chance of a gap this wide if the
				two were really the same (a two-proportion z-test).
			</p>
			<p class="aside">
				Two cautions. Up to sixteen lists are tested in a run, so one p below 0.05 is expected by luck alone; take 0.003
				as the bar if you want to be strict. And the lists share games, four to a table, sometimes with several versions
				of one deck in a run, so the rates are not independent and every range here is a little too narrow.
			</p>
		</div>
	</section>

	<OrbRow />

	<section class="wrap" id="runs">
		<p class="eyebrow">Every run, newest first</p>
		<h2>The runs</h2>
		<p class="sub">Each run is a league: a fixed set of lists, played four at a table until it was stopped. Each has its own page, with why it ran, what it played, every number, and what it showed.</p>
		<ol class="posts">
			{#each runs as r (r.name)}
				{@const t = about(r.name)}
				<li class="post">
					<p class="eyebrow">{t.when ?? day(r.date)}</p>
					<h3><a href="/data/{r.name}">{t.title ?? `The run called ${r.name}`}</a></h3>
					{#if t.for}<p>{t.for}</p>{/if}
					<p class="postmeta">{r.games.toLocaleString('en-GB')} games · {r.rows.length} lists · <span class="runname">{r.name}</span> · <a href="/data/{r.name}">Read the report</a></p>
				</li>
			{/each}
		</ol>
	</section>

	<section class="thoughts ask">
		<div class="wrap">
			<h2>Seen something the computer missed?</h2>
			<p><a class="btn dark" href="/#thoughts">Tell me what you think</a></p>
		</div>
	</section>
</main>
