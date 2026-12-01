<script>
	// Win rates of one run, one row a list: a dot at the rate, a line across the range the truth plausibly lies in,
	// and a rule at 25%, which is an even table of four. Sorted as the run sorted them, best first.
	import { EVEN, inSleeve, label, pct, pEven, points, pText, se, standing } from '#lib/data/sim.js';

	// `run` is the run's name, so a list can be named as that run knew it
	let { rows, run = '' } = $props();
	// the scale runs to 50%, or further (to the next ten) if a list's range ever reaches past it
	const max = $derived(Math.ceil(Math.max(0.5, ...rows.map((r) => r.hi)) * 10) / 10);
	let tip = $state(null);
	const x = $derived.by(() => (v) => `${(Math.min(v, max) / max) * 100}%`);
	const ticks = $derived([0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].filter((t) => t <= max + 1e-9));
</script>

<div class="winchart" role="group" aria-label="Win rate of each list, with the range it is good to">
	<div class="wrow axis" aria-hidden="true">
		<span></span>
		<span class="track">
			{#each ticks as t}<i class="tick" style="left: {x(t)}">{pct(t)}</i>{/each}
			<i class="tick even" style="left: {x(EVEN)}">even</i>
		</span>
		<span class="colhead">rate ± std. error</span>
		<span class="colhead">against even</span>
	</div>
	{#each rows as row (row.list)}
		{@const l = label(row, run)}
		{@const kind = standing(row)}
		<!-- Each row holds a reading that shows on hover. The keyboard reaches it through the deck's link; a row with no
		     link (my own deck) takes the focus itself. -->
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<div
			class="wrow {kind}"
			role="group"
			aria-label="{l.name}, {l.variant}{inSleeve(row) ? ', in the sleeve' : kind === 'cut' ? ', cut' : kind === 'later' ? ', a later add' : ''}: {pct(row.rate)}"
			class:sleeve={inSleeve(row)}
			tabindex={l.deck ? undefined : 0}
			onmouseenter={() => (tip = row.list)}
			onmouseleave={() => (tip = null)}
			onfocusin={() => (tip = row.list)}
			onfocusout={() => (tip = null)}
		>
			<span class="who">
				{#if l.deck}<a href="/decks/{l.deck.slug}">{l.name}</a>{:else}{l.name}{/if}
				<small>{l.variant}{inSleeve(row) ? ' · in the sleeve' : kind === 'cut' ? ' · cut' : kind === 'later' ? ' · a later add' : ''}</small>
			</span>
			<span class="track">
				<i class="evenline" style="left: {x(EVEN)}"></i>
				<i class="range" style="left: {x(row.lo)}; width: calc({x(row.hi)} - {x(row.lo)})"></i>
				<i class="dot" style="left: {x(row.rate)}"></i>
			</span>
			<span class="val">{pct(row.rate)}<small>± {points(se(row))}</small></span>
			<span class="pval" class:far={pEven(row) < 0.05}>{pText(pEven(row))}</span>
			{#if tip === row.list}
				<span class="tip">
					<b>{l.name}, {l.variant}</b>
					{row.wins} wins in {row.games} games: {pct(row.rate)} ± {points(se(row))} (standard error), good to
					{pct(row.lo)}–{pct(row.hi)}. Against an even 25%, {pText(pEven(row))}. First out in
					{pct(row.first_out)} of games; average finish {row.place.toFixed(2)} of 4; commander cast in {pct(row.commander)}.
				</span>
			{/if}
		</div>
	{/each}
	<p class="key" aria-hidden="true">
		<span><i class="dot k-sleeve"></i> the hundred in the sleeve today</span>
		<span><i class="dot k-in"></i> another list of one of the eight</span>
		<span><i class="dot k-out"></i> a later add, cut, or not a Burrow deck</span>
		<span><i class="range k-range"></i> the range it is good to</span>
	</p>
</div>
