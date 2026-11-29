<script>
	import { change, runs, label, inSleeve, pct, pEven, points, pText, resultsFor, se, sleeveMeasured, standing } from '#lib/data/sim.js';
	import { allDecks } from '#lib/data/decks.js';
	import OrbRow from '#lib/components/OrbRow.svelte';
	import WinChart from '#lib/components/WinChart.svelte';

	const title = 'The data · The Burrow';
	const description = 'What a computer found when it played the Burrow’s decks against each other, a few thousand games at a time.';
	const total = runs.reduce((n, r) => n + r.games, 0);
	const NOTE = {
		lift1: 'The first measuring run: nine of the twelve decks on their all-animal lists (the computer could not play the frogs, the otters or the circus), the weak ones also on a stronger list, and my own faeries deck for comparison.',
		lift2: 'The second run: the stronger lists that worked in the first, and new ones for the decks still behind. The birds, the bats and my faeries, none of them in the set, share the table and win more than their share, so the eight’s rates read lower here than they would among themselves. A third of these games also seated two versions of one deck.'
	};
	// what a closer read of a run found about one list, from the operator's records
	const LIFT_NOTE = {
		'lift2:mice-swords': 'A closer read found most of this came from beating the plain mice at the same table; against other decks the gain was 2 points, not shown.'
	};
	const day = (d) => (d ? new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '');
	// each list beside the list it was made from, in the same run
	// decks of the eight whose sleeve is a list no run has played
	const unmeasured = allDecks.filter((d) => !d.cut && resultsFor(d.key).length && !sleeveMeasured(d.key)).map((d) => d.name.toLowerCase());
	const lifts = (run) =>
		run.rows
			.filter((r) => r.base && run.rows.some((b) => b.list === r.base))
			.map((r) => ({ r, b: run.rows.find((b) => b.list === r.base) }))
			.sort((p, q) => q.r.rate - q.b.rate - (p.r.rate - p.b.rate));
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
			table. This is everything it found, as it stands.
		</p>
		<p class="status">
			The computer is a clumsy player. It blocks rarely, picks on whoever is weakest, and could not play the frogs or
			the otters at all. Read the numbers as a guide; real games with real people are the test.
		</p>
	</div>
</header>

<main>
	<section class="wrap" id="read">
		<p class="eyebrow">Before the numbers</p>
		<h2>How to read them</h2>
		<ul class="three">
			<li><h3>25% is even</h3><p>Four decks at a table, so an even deck wins one game in four. The rule down each chart marks it.</p></li>
			<li><h3>The line is the honest part</h3><p>Each dot is what happened. The line through it is the range the true rate plausibly lies in. Where two lines overlap, the games cannot tell those lists apart.</p></li>
			<li><h3>A list, not a deck</h3><p>Most decks were played in more than one version: an all-animal list, and a stronger list built from its sideboard. Each has its own row. A list with a nickname, such as “full” or “swords”, is a later try at a stronger one.</p></li>
		</ul>
		{#if unmeasured.length}
			<p class="aside sleevenote">
				Sleeves change after a run. A few cards have been swapped since these games in
				{unmeasured.slice(0, -1).join(', ')}{unmeasured.length > 1 ? ' and ' : ''}{unmeasured.at(-1)}, so no row below
				is exactly the list that prints for them. What prints is each deck’s all-animal list with one to four cards
				changed, so the all-animal row is the nearest guide.
			</p>
		{/if}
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
				Two cautions. Sixteen lists are tested in each run, so one p below 0.05 is expected by luck alone; take 0.003
				as the bar if you want to be strict. And the lists share games, four to a table, with several versions of one
				deck in a run, so the rates are not independent and every range here is a little too narrow.
			</p>
		</div>
	</section>

	{#each runs as run, i (run.name)}
		<OrbRow />
		<section class="wrap run" id={run.name}>
			<p class="eyebrow">{i === 0 ? 'The latest run' : 'An earlier run'} · {day(run.date)}</p>
			<h2>{run.games.toLocaleString('en-GB')} games</h2>
			{#if NOTE[run.name]}<p class="sub">{NOTE[run.name]}</p>{/if}
			<WinChart rows={run.rows} />

			{#if lifts(run).length}
				<h3>Did the stronger lists help?</h3>
				<ul class="tokens liftlist">
					{#each lifts(run) as { r, b }}
						{@const l = label(r)}
						{@const c = change(r, b)}
						{@const sign = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0')}
						<li>
							<b>{l.name}</b> <span class="q">{l.variant}, against {label(b).variant === l.variant ? 'the same' : label(b).variant}</span>
							<span class="what">
								{pct(b.rate)} to {pct(r.rate)}: {sign(c.points)} {Math.abs(c.points) === 1 ? 'point' : 'points'} ± {points(c.se)} (standard error), good to {sign(c.lo)} to {sign(c.hi)}, {pText(c.p)}. {c.verdict}{LIFT_NOTE[`${run.name}:${r.list}`] ? ' ' + LIFT_NOTE[`${run.name}:${r.list}`] : ''}
							</span>
						</li>
					{/each}
				</ul>
			{/if}

			<details class="astext">
				<summary>Every number, as a table</summary>
				<div class="scroll">
					<table class="simtable">
						<thead>
							<tr><th scope="col">List</th><th scope="col">Games</th><th scope="col">Wins</th><th scope="col">Win rate</th><th scope="col">Std. error</th><th scope="col">Good to</th><th scope="col">p against even</th><th scope="col">First out</th><th scope="col">Average finish</th><th scope="col">Commander cast</th></tr>
						</thead>
						<tbody>
							{#each run.rows as row}
								{@const l = label(row)}
								<tr>
									<th scope="row">{l.name}<small>{l.variant}{inSleeve(row) ? ' · in the sleeve' : standing(row) === 'cut' ? ' · cut' : ''}</small></th>
									<td>{row.games}</td><td>{row.wins}</td><td>{pct(row.rate)}</td><td>± {points(se(row))}</td><td>{pct(row.lo)}–{pct(row.hi)}</td><td>{pText(pEven(row)).replace('p ', '').replace('= ', '')}</td><td>{pct(row.first_out)}</td><td>{row.place.toFixed(2)}</td><td>{pct(row.commander)}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</details>
		</section>
	{/each}

	<section class="thoughts ask">
		<div class="wrap">
			<h2>Seen something the computer missed?</h2>
			<p><a class="btn dark" href="/#thoughts">Tell me what you think</a></p>
		</div>
	</section>
</main>
