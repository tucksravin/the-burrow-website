<script>
	import Mana from '#lib/components/Mana.svelte';
	import { everyDeck, CARD_PICTURES, colourNames, curly, deck as find, switchNames } from '#lib/data/decks.js';
	import { about, day, inSleeve, label, pct, pEven, points, pText, resultsFor, se, sleeveMeasured } from '#lib/data/sim.js';
	import Rule from '#lib/components/Rule.svelte';
	import DeckList from '#lib/components/DeckList.svelte';
	import HowToCard from '#lib/components/HowToCard.svelte';
	import Lid from '#lib/components/Lid.svelte';
	import Orb from '#lib/components/Orb.svelte';
	import OrbRow from '#lib/components/OrbRow.svelte';

	let { data } = $props();
	const deck = $derived(find(data.key));
	const colours = $derived(colourNames(deck));
	// every run that played this deck; the section shows the runs of the commander leading the page (a list led by the
	// second commander carries `trades.second`; every other list is the first commander's)
	const allResults = $derived(resultsFor(deck.key));
	// the newest runs in full; the rest fold away
	const RECENT = 3;
	const lit = $derived(deck.colours.join(''));
	const at = $derived(everyDeck.indexOf(deck));
	const before = $derived(everyDeck[(at + everyDeck.length - 1) % everyDeck.length]);
	const after = $derived(everyDeck[(at + 1) % everyDeck.length]);
	const title = $derived(`${deck.name} · The Burrow`);
	const description = $derived(`${deck.name}, led by ${deck.commander}. ${deck.line}`);
	// how many of the deck's cards and tokens are printed with art no official printing has
	const withArt = $derived(
		[...data.list.commanders, ...data.list.groups.flatMap((g) => g.cards), ...data.list.sideboard, ...(data.list.tokens ?? [])].filter((c) => c.art)
	);
	const otherArt = $derived(withArt.length);
	// and how many of those the list shows as printed, from this site's own files
	const asPrinted = $derived(withArt.filter((c) => c.art.file).length);
	// a later add: how many of its cards and tokens will print with other art, whose pictures are still to come
	const pending = $derived(
		[...data.list.commanders, ...data.list.groups.flatMap((g) => g.cards), ...data.list.sideboard, ...(data.list.tokens ?? [])].filter((c) => c.pending).length
	);
	// The deck's two commanders: the first, on its how-to card, and the second with its package of swaps (alternates.json
	// in the workspace). The bar under the site's own switches the whole page between them: the hero's line, the plan,
	// and the hundred, with the cards new to it marked. The address ends #second while the second leads.
	const second = $derived(data.list.second ?? null);
	let lead = $state(0); // 0: the first commander, 1: the second
	const fromHash = () => (typeof location !== 'undefined' && location.hash === '#second' ? 1 : 0);
	// Read after the page has hydrated, not before: the prerendered page is the first commander's, and Svelte does not
	// correct a picture's src that differs at hydration, so reading #second earlier left the second's page with the
	// first commander's how-to card pictures (found 2 December 2026).
	$effect(() => {
		data.key;
		lead = fromHash();
	});
	function setLead(i) {
		lead = i;
		history.replaceState(history.state, '', i ? '#second' : location.pathname + location.search);
	}
	const shownList = $derived(lead && second ? { ...second, tokens: data.list.tokens } : data.list);
	const firstName = $derived(data.list.commanders[0].name);
	const secondName = $derived(second?.commanders[0].name);
	const names = (l) => [...l.commanders, ...l.groups.flatMap((g) => g.cards)].map((c) => c.name);
	// whether the second commander was already in the hundred, and whether the first stays in the second's
	const secondWasIn = $derived(second ? names(data.list).includes(secondName) : false);
	const firstStays = $derived(second ? names(second).includes(firstName) : false);
	// the package as the reader sees it: each name once, with its count (a basic land can move by several)
	const tally = (list) => [...list.reduce((m, n) => m.set(n, (m.get(n) ?? 0) + 1), new Map())];
	// the cards marked in the second hundred: those new to it, not a basic land whose count changed
	const putIn = $derived(second ? second.in.filter((n) => !names(data.list).includes(n)) : []);
	// which commander leads the page now, 0 or 1 (a deck with no second is always led by its first)
	const leading = $derived(lead && second ? 1 : 0);
	// The plan shown: the second's own where one is written (the eight). A later add shows its one-line plan and keeps
	// the first commander's other parts, labelled as the first's.
	const how = $derived(leading && deck.secondPlan ? deck.secondPlan : deck);
	const onlyLine = $derived(leading && !deck.secondPlan);
	const leader = $derived(curly(leading ? secondName : firstName));
	const results = $derived(
		allResults.map(({ run, rows }) => ({ run, rows: rows.filter((r) => !!r.trades?.second === !!leading) })).filter((x) => x.rows.length)
	);
	// the names on the switch's buttons
	const buttonNames = $derived(second ? switchNames(firstName, secondName) : []);
	// The bar sits just under the site's bar, whose height changes (two rows on a phone, fonts arriving), so it is measured.
	let navH = $state(0);
	$effect(() => {
		const nav = document.querySelector('nav.site');
		if (!nav) return;
		const ro = new ResizeObserver(() => (navH = nav.offsetHeight));
		ro.observe(nav);
		return () => ro.disconnect();
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={deck.og ? `https://the-burrow.tuckerlemos.com/og/${deck.slug}.jpg` : 'https://the-burrow.tuckerlemos.com/og.jpg'} />
</svelte:head>

<!-- #second typed or pasted into the address takes the page to the second, and no # at all to the first; a jump to
	any other place on the page leaves the commander as it is -->
<svelte:window onhashchange={() => { if (location.hash === '#second' || !location.hash) lead = fromHash(); }} />

<!-- every deck has the bar, so the previous and next are always there (the operator, 2 December 2026: from the circus,
	which has no second commander, he could go back but not on); the switch is only for a deck with a second -->
<div class="cmdbar" class:single={!second} style={navH ? `--nav-h: ${navH}px` : undefined}>
		<div class="wrap">
			<p class="cmdname"><span class="slug">Led by</span> <b>{leader}</b></p>
			{#if second}
			<p class="cmdswitch" role="group" aria-label="Lead the deck with">
				<button type="button" aria-pressed={leading === 0} onclick={() => setLead(0)}><span>First</span>{buttonNames[0]}</button>
				<button type="button" aria-pressed={leading === 1} onclick={() => setLead(1)}><span>Second</span>{buttonNames[1]}</button>
			</p>
			{/if}
			<!-- the bottom of the page's previous and next, here too (the operator, 2 December 2026) -->
			<nav class="cmdturn" aria-label="Other decks">
				<a href="/decks/{before.slug}" aria-label="Previous deck: {before.name}"><span>Previous</span>{before.name}</a>
				<a href="/decks/{after.slug}" aria-label="Next deck: {after.name}"><span>Next</span>{after.name}</a>
			</nav>
		</div>
	</div>

<header class="hero deckhero" class:cut={deck.cut} data-set-aside={deck.cut ? 'set aside 28 Nov' : undefined} style="--deck-a: var(--o{deck.colours[0]}); --deck-b: var(--o{deck.colours.at(-1)})">
	<div class="wrap">
		<div class="hero-grid">
			<div class="hero-text">
				<p class="eyebrow">{deck.cut ? 'Cut from the set' : deck.later ? 'A later add' : 'One of the eight'}</p>
				<h1>{deck.name}</h1>
				<p class="tagline" style="--n: {(leading && deck.secondTagline ? deck.secondTagline : deck.tagline).length}">{leading && deck.secondTagline ? deck.secondTagline : deck.tagline}</p>
				<p class="who">led by {leader}{#if second}, or by {curly(leading ? firstName : secondName)}{/if}</p>
				<p class="meta">
					<span class="orbs" role="img" aria-label={colours}>
						{#each deck.colours as colour}<Orb {colour} />{/each}
					</span>
					<span class="colours">{colours}</span>
				</p>
				<p class="lead">{leading && deck.secondLine ? deck.secondLine : deck.line}</p>
				{#if deck.cut}
					<p class="status">Cut on 28 November 2026. Its list is kept, and it might come back some day.</p>
				{:else if deck.later}
					<p class="status">{deck.status}</p>
				{/if}
			</div>
			<Lid {deck} />
		</div>
	</div>
</header>

<main>
	{#if deck.cut}
		<section class="wrap" id="why">
			<p class="eyebrow">Why it was cut</p>
			<h2>{deck.whyTitle}</h2>
			<p class="sub">The set started as twelve decks, and eight stayed.</p>
			<div class="prose">
				{#each deck.why as reason}<p>{reason}</p>{/each}
				<p class="aside">
					Nothing was thrown away. The list, the how-to card and the lid drawing are all kept, so the deck can come
					back if the set changes around it.
				</p>
			</div>
		</section>
		<OrbRow {lit} />
	{/if}

	<section class="wrap" id="plays">
		<p class="eyebrow">How it plays</p>
		<h2>{deck.cut ? 'The plan it had' : 'The plan'}</h2>
		{#if second}<p class="sub">With {leader} leading.</p>{/if}
		<div class="split plan">
			<div class="prose">
				<p class="big"><Mana text={onlyLine ? curly(second.plan) : how.plan} /></p>
				{#if onlyLine}
					<p class="aside">The rest of this plan is {curly(firstName)}’s, the first commander’s, from the deck’s how-to card.</p>
				{/if}
				<h3>Each turn</h3>
				<ol>
					{#each how.eachTurn as step}<li><Mana text={step} /></li>{/each}
				</ol>
				<h3>Remember</h3>
				<ul class="facts">
					{#each how.remember as thing}<li><Mana text={thing} /></li>{/each}
				</ul>
			</div>
			<div class="prose">
				<h3>Cards to look for</h3>
				<dl class="terms">
					{#each how.lookFor as { card, why }}
						<dt>{card}</dt>
						<dd><Mana text={why} /></dd>
					{/each}
				</dl>
				<h3>Words on its cards</h3>
				<dl class="terms">
					{#each how.words as { word, means }}
						<dt>{word}</dt>
						<dd><Mana text={means} /></dd>
					{/each}
				</dl>
			</div>
		</div>
	</section>

	<Rule />

	<section class="wrap" id="list">
		<p class="eyebrow">Every card</p>
		<h2>{deck.cut ? 'The list it had' : 'The full list'}</h2>
		<p class="sub">
			{#if deck.cut}
				The hundred cards as they stood when the deck was cut.
			{:else}
				The hundred cards that go in the sleeves, {deck.later ? 'as they will be printed' : 'as they were ordered on 6 December 2026'}.
			{/if}
			{#if CARD_PICTURES}Point at a name, or tap it, to see the card, or switch the whole list to pictures.{/if}
		</p>
		{#if second}
			<div class="leadbar">
				<p class="slug">{leading ? `The hundred ${leader} leads` : 'Two ways to lead it'}</p>
				{#if leading}
					<div class="package">
						{#if second.out.length}
							<div>
								<h3 class="slug">Takes out · {second.out.length}</h3>
								<ul>{#each tally(second.out) as [name, n]}<li>{curly(name)}{#if n > 1}{' '}<span class="q">× {n}</span>{/if}</li>{/each}</ul>
							</div>
							<div>
								<h3 class="slug">Puts in · {second.in.length}</h3>
								<ul>{#each tally(second.in) as [name, n]}<li>{curly(name)}{#if n > 1}{' '}<span class="q">× {n}</span>{/if}{#if name === secondName}<span class="q"> · leads</span>{/if}</li>{/each}</ul>
							</div>
						{/if}
						<p class="sub">
							{#if !second.out.length}The same hundred, with no cards swapped.{/if}
							{#if secondWasIn}{curly(secondName)} moves up from the ninety-nine to lead.{/if}
							{firstStays ? `${curly(firstName)} plays in the ninety-nine instead.` : `${curly(firstName)} goes in the box.`}
							{#if putIn.length}The cards new to the hundred are marked in the list; the ones taken out ride in the sideboard.{/if}
						</p>
					</div>
				{:else}
					<p class="sub leadhint">This is the hundred {curly(firstName)} leads. Switch to {curly(secondName)} in the bar at the top to see the hundred it leads, with the cards it swaps marked.</p>
				{/if}
			</div>
		{/if}
		<DeckList {deck} list={shownList} pictures={CARD_PICTURES} marked={leading ? putIn : []}>
			{#snippet beside()}
				{#if CARD_PICTURES && deck.printed}
					<p class="everylink"><a class="btn dark" href="/decks/{deck.slug}/printed">Every card as it prints</a></p>
				{/if}
			{/snippet}
		</DeckList>
		{#if CARD_PICTURES}
			<p class="picnote">
				{#if !deck.printed && !deck.cut}
					{#if pending}{pending} of this deck’s cards and tokens will print with other art, and those pictures follow.{/if}
					Until then every picture is an official printing served by Scryfall: the printing chosen for the sleeve where one is chosen, otherwise the one whose art best suits the deck.
				{:else if otherArt && asPrinted === otherArt}
					{otherArt} of this deck’s cards and tokens print with other art. Those are shown as they print, and the table above names each one’s artist and source.
					Every other picture is an official printing served by Scryfall, the one whose art best suits the deck, which is not always the printing in the sleeve.
				{:else if asPrinted}
					{otherArt} of this deck’s cards and tokens print with other art. {asPrinted} of them are shown as they print; the table above names each one’s artist and source.
					Every other picture is an official printing served by Scryfall, the one whose art best suits the deck, which is not always the printing in the sleeve.
				{:else}
					Card pictures are served by Scryfall. Each shows the printing whose art best suits the deck, which is not always the printing in the sleeve.
					{#if otherArt}{otherArt} of this deck’s cards and tokens print with other art; the table above names each one’s artist and source.{/if}
				{/if}
				Magic cards and their art belong to Wizards of the Coast{#if otherArt}, and the other pictures to the artists named. These are proxies for the table, not for sale{/if}.
			</p>
		{/if}
	</section>

	<Rule />

	{#if (!deck.cut && !deck.later) || allResults.length}
		<section class="wrap" id="result">
			<p class="eyebrow">Keeping it even</p>
			<h2>How it did against the computer</h2>
			{#if second}<p class="sub">With {leader} leading.</p>{/if}
			<div class="prose">
				{#if results.length}
					<p>
						Played in {results.length} {results.length === 1 ? 'run' : 'runs'} of the computer’s games, newest first.
						An even table of four wins 25%.
					</p>
					{#snippet played({ run, rows })}
						<h3 class="runhead"><a href="/data/{run.name}">{about(run.name).title ?? run.name}</a> <span class="q">· {about(run.name).when ?? day(run.date)} · {run.games.toLocaleString('en-GB')} games</span></h3>
						<ul class="numbers results">
							{#each rows as row}
								<li class:prints={inSleeve(row)}>
									<b>{pct(row.rate)}</b>
									<span>{label(row, run.name).variant}{inSleeve(row) ? ', the hundred in the sleeve today' : ''}<br />± {points(se(row))} points, likely {pct(row.lo)}–{pct(row.hi)}<br />{pText(pEven(row))} against even</span>
								</li>
							{/each}
						</ul>
					{/snippet}
					{#each results.slice(0, RECENT) as result}{@render played(result)}{/each}
					{#if results.length > RECENT}
						<details class="more">
							<summary>{results.length - RECENT} earlier {results.length - RECENT === 1 ? 'run' : 'runs'}</summary>
							{#each results.slice(RECENT) as result}{@render played(result)}{/each}
						</details>
					{/if}
					{#if !deck.cut && !leading && !sleeveMeasured(deck.key)}
						<p>
							<b>The hundred in the sleeve is none of these.</b> Cards have been swapped since these games, so read the
							nearest list as a guide.
						</p>
					{/if}
					<p class="aside">
						Games played by a computer, which blocks rarely and picks on whoever is weakest. Each run had other lists in
						it, so compare a deck with itself, not one run with another.
						<a href="/data#read">How to read these numbers</a>, and <a href="/data">all the data, with where things stand.</a>
					</p>
				{:else if leading}
					<p class="big">No games yet with {leader} leading.</p>
					<p class="aside">The computer has played this deck only under {curly(firstName)}. Switch to {buttonNames[0]} in the bar at the top for those numbers, or see <a href="/data">all the data</a>.</p>
				{:else}
					<p class="big">No numbers yet. The computer could not play this deck in its first two runs.</p>
					<p class="aside">
						A league that includes it is being set up, and real games with real people are the real test. <a href="/data">How the rest of the set did.</a>
					</p>
				{/if}
			</div>
		</section>

		<Rule />
	{/if}

	{#if deck.howtoCard}
	<section class="wrap" id="card">
		<div class="split cardsplit">
			<div>
		<p class="eyebrow">Help in the box</p>
		<h2>{leading ? 'Its second how-to card' : 'Its how-to card'}</h2>
		<p class="sub">
			{#if deck.cut}
				The card that would have gone in the box, front and back. Tap one to read it large.
			{:else}
				{#if second && deck.secondPlan}
					The box holds two how-to cards, one for each commander. This one is {leader}’s, front and back. Tap one to read it large.
				{:else}
					The card that goes in the box with the deck, front and back. Tap one to read it large.
				{/if}
			{/if}
		</p>
			</div>
			<div class="cardpair"><HowToCard {deck} second={!!(leading && deck.secondPlan)} /></div>
		</div>
	</section>

	{/if}

	<nav class="wrap turn" aria-label="Other decks">
		<a href="/decks/{before.slug}"><span>Previous</span>{before.name}</a>
		<a href="/#decks"><span>All of them</span>The decks</a>
		<a href="/decks/{after.slug}"><span>Next</span>{after.name}</a>
	</nav>

	{#if !deck.cut}
		<section class="thoughts ask">
			<div class="wrap">
				<h2>Would you pick this one up?</h2>
				<p><a class="btn dark" href="/#thoughts">Tell me what you think</a></p>
			</div>
		</section>
	{/if}
</main>

