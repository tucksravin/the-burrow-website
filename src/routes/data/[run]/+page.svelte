<script>
	import { about, change, day, inSleeve, label, lifts, pct, pEven, points, pText, run as find, runs, se, seconds, shortName, standing } from '#lib/data/sim.js';
	import { everyDeck } from '#lib/data/decks.js';
	import Blocks from '#lib/components/Blocks.svelte';
	import OrbRow from '#lib/components/OrbRow.svelte';
	import WinChart from '#lib/components/WinChart.svelte';

	let { data } = $props();
	const run = $derived(find(data.name));
	const text = $derived(about(run.name));
	const heading = $derived(text.title ?? `The run called ${run.name}`);
	const at = $derived(runs.indexOf(run));
	const older = $derived(runs[at + 1]);
	const newer = $derived(runs[at - 1]);
	const title = $derived(`${heading} · The data · The Burrow`);
	const description = $derived(text.for ?? `${run.games.toLocaleString('en-GB')} of the computer’s games with the Burrow’s decks.`);
	const name = (row) => label(row, run.name);
	// the lists in the deck order of the front page, each deck's own list before its second commander's
	const order = (row) => {
		const i = everyDeck.findIndex((d) => d.key === row.deck);
		return (i < 0 ? 99 : i) * 2 + (row.trades?.second ? 1 : 0);
	};
	const played = $derived([...run.rows].sort((a, b) => order(a) - order(b)));
	const sign = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
	// cards as a reader says them: "4 Plains", not "Plains, Plains, Plains, Plains"
	const said = (cards) => {
		const count = new Map();
		for (const c of cards) {
			const n = typeof c === 'string' ? c : c.name;
			count.set(n, (count.get(n) ?? 0) + (typeof c === 'string' ? 1 : c.q));
		}
		return [...count].map(([n, q]) => (q > 1 ? `${q} ${n}` : n));
	};
	// a rebuilt list's reason as the record gives it, less two things: its aside naming who asked (the page speaks as
	// him), and the rate it opens with, written before the standings were corrected (the page shows the corrected one)
	const reason = (t) => t.why.replace(/ \(the operator[^)]*\)/, '').replace(/^\d+% in \w+: /, '');
	const fresh = (t) => (t.into ?? []).filter((c) => typeof c !== 'string' && c.where === 'new').map((c) => c.name);
	const pairs = $derived(lifts(run));
	const thePairs = $derived(seconds(run));
	const predict = $derived(run.predict);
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
		<p class="eyebrow">A run of the computer’s games · {text.when ?? day(run.date)}</p>
		<h1>{heading}</h1>
		{#if text.for}<p class="lead">{text.for}</p>{/if}
		<p class="status">
			{run.games.toLocaleString('en-GB')} games, four at a table, {run.rows.length} lists. Its name in the records is
			<span class="runname">{run.name}</span>.
		</p>
	</div>
</header>

<main class="runpage">
	{#if text.why?.length}
		<section class="wrap" id="why">
			<p class="eyebrow">Why it ran</p>
			<h2>What it was for</h2>
			<div class="prose"><Blocks blocks={text.why} /></div>
		</section>
		<OrbRow />
	{/if}

	<section class="wrap" id="played">
		<p class="eyebrow">What it played</p>
		<h2>{run.rows.length} lists</h2>
		{#if text.played?.length}<div class="prose"><Blocks blocks={text.played} /></div>{/if}
		<ul class="tokens playedlist">
			{#each played as row (row.list)}
				{@const l = name(row)}
				{@const t = row.trades}
				<li>
					<b>{#if l.deck}<a href="/decks/{l.deck.slug}">{l.name}</a>{:else}{l.name}{/if}</b>
					<span class="q">{l.variant}{inSleeve(row) ? ' · the hundred in the sleeve today' : standing(row) === 'cut' ? ' · cut' : standing(row) === 'later' ? ' · a later add' : ''}</span>
					{#if t?.second && t.was}
						<span class="what">
							Led by {t.second} in place of {t.was}.
							{#if t.out?.length}Out: {said(t.out.filter((c) => c !== t.second)).join(', ')}. In: {said(t.into.filter((c) => c !== t.was)).join(', ')}.{:else}The same hundred, with {shortName(t.was)} among the ninety-nine.{/if}
						</span>
					{:else if t?.second && t.out}
						<!-- a trial package for the second commander: traded from the package that printed then -->
						<span class="what">
							A package tried for {shortName(t.second)}. Against the package that printed then, out: {said(t.out).join(', ')}. In: {said(t.into).join(', ')}.
						</span>
					{:else if t?.out}
						<span class="what">
							{#if t.against === row.list}
								Changed since <a href="/data/{t.since}">the round before</a>: {reason(t)}.
							{:else}
								Rebuilt from the list as it printed{#if t.made_in !== run.name}, in <a href="/data/{t.made_in}">the round before</a>{/if}: {reason(t)}.
							{/if}
							Out: {said(t.out).join(', ')}. In: {said(t.into).join(', ')}.
							{#if fresh(t).length}<em>New to the deck, each needing a picture: {fresh(t).join(', ')}.</em>{/if}
						</span>
					{/if}
				</li>
			{/each}
		</ul>
		<p class="aside tradenote">
			“The hundred in the sleeve today” means the list played is, card for card and with the same commander, the
			hundred that prints for its deck now. Every deck’s page has its full list.
		</p>
	</section>

	<OrbRow />

	<section class="wrap run" id="games">
		<p class="eyebrow">The run’s own numbers</p>
		<h2>{run.games.toLocaleString('en-GB')} games</h2>
		<p class="sub">Each list’s win rate, with the range it is good to. <a href="/data#read">How to read them.</a></p>
		<WinChart rows={run.rows} run={run.name} />

		{#if thePairs.length}
			<h3>Each deck beside its second commander</h3>
			<ul class="tokens liftlist">
				{#each thePairs as { r, b }}
					{@const c = change(r, b)}
					<li>
						<b>{name(b).name}</b> <span class="q">led by {shortName(r.trades.second)}, against {shortName(r.trades.was)}</span>
						<span class="what">
							{pct(b.rate)} to {pct(r.rate)}: {sign(c.points)} {Math.abs(c.points) === 1 ? 'point' : 'points'} ± {points(c.se)} (standard error), good to {sign(c.lo)} to {sign(c.hi)}, {pText(c.p)}. {c.verdict === 'It helped.' ? 'Stronger.' : c.verdict === 'It made things worse.' ? 'Weaker.' : c.verdict} {shortName(r.trades.second)} was cast in {pct(r.commander)} of games.
						</span>
					</li>
				{/each}
			</ul>
		{/if}

		{#if pairs.length}
			<h3>Did the stronger lists help?</h3>
			<ul class="tokens liftlist">
				{#each pairs as { r, b }}
					{@const l = name(r)}
					{@const c = change(r, b)}
					<li>
						<b>{l.name}</b> <span class="q">{l.variant}, against {name(b).variant === l.variant ? 'the same' : name(b).variant}</span>
						<span class="what">
							{pct(b.rate)} to {pct(r.rate)}: {sign(c.points)} {Math.abs(c.points) === 1 ? 'point' : 'points'} ± {points(c.se)} (standard error), good to {sign(c.lo)} to {sign(c.hi)}, {pText(c.p)}. {c.verdict}{text.liftNotes?.[r.list] ? ' ' + text.liftNotes[r.list] : ''}
						</span>
					</li>
				{/each}
			</ul>
		{/if}

		{#if predict}
			<h3>Each eight in a league of its own, predicted</h3>
			<p class="sub">
				One strength fitted to every list from {predict.games.toLocaleString('en-GB')} games of
				{#each predict.runs as r, i}{i ? ' and ' : ''}<a href="/data/{r}">{about(r).title ?? r}</a>{/each}, then every table of
				four drawn from the eight. Each single rate is good to about ±7 points.
			</p>
			<div class="scroll">
				<table class="simtable predicted">
					<thead>
						<tr>
							<th scope="col">List</th>
							{#each predict.eights as e, i}<th scope="col">Eight {i + 1}<small>spread {Math.round(e.spread * 100)} points</small></th>{/each}
						</tr>
					</thead>
					<tbody>
						{#each [...new Set(predict.eights.flatMap((e) => e.lists))].sort((a, b) => (predict.eights[0].predicted[b] ?? predict.eights[1].predicted[b]) - (predict.eights[0].predicted[a] ?? predict.eights[1].predicted[a])) as list}
							{@const row = run.rows.find((r) => r.list === list) ?? runs.flatMap((r) => r.rows).find((r) => r.list === list)}
							<tr>
								<th scope="row">{name(row).name}<small>{name(row).variant}</small></th>
								{#each predict.eights as e}<td>{e.predicted[list] === undefined ? '' : pct(e.predicted[list])}</td>{/each}
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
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
							{@const l = name(row)}
							<tr>
								<th scope="row">{l.name}<small>{l.variant}{inSleeve(row) ? ' · in the sleeve' : standing(row) === 'cut' ? ' · cut' : standing(row) === 'later' ? ' · a later add' : ''}</small></th>
								<td>{row.games}</td><td>{row.wins}</td><td>{pct(row.rate)}</td><td>± {points(se(row))}</td><td>{pct(row.lo)}–{pct(row.hi)}</td><td>{pText(pEven(row)).replace('p ', '').replace('= ', '')}</td><td>{pct(row.first_out)}</td><td>{row.place.toFixed(2)}</td><td>{pct(row.commander)}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</details>
	</section>

	{#if text.showed?.length || text.next?.length}
		<OrbRow />
		<section class="wrap" id="showed">
			{#if text.showed?.length}
				<p class="eyebrow">What it showed</p>
				<h2>The read</h2>
				<div class="prose"><Blocks blocks={text.showed} /></div>
			{/if}
			{#if text.next?.length}
				<h3 class="nexthead">What came next</h3>
				<div class="prose"><Blocks blocks={text.next} /></div>
			{/if}
		</section>
	{/if}

	<nav class="wrap turn" aria-label="Other runs">
		{#if older}<a href="/data/{older.name}"><span>Earlier run</span>{about(older.name).title ?? older.name}</a>{:else}<span></span>{/if}
		<a href="/data"><span>Every run</span>The data</a>
		{#if newer}<a href="/data/{newer.name}"><span>Later run</span>{about(newer.name).title ?? newer.name}</a>{:else}<span></span>{/if}
	</nav>

	<section class="thoughts ask">
		<div class="wrap">
			<h2>Seen something the computer missed?</h2>
			<p><a class="btn dark" href="/#thoughts">Tell me what you think</a></p>
		</div>
	</section>
</main>
