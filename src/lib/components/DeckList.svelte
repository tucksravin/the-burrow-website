<script>
	import Mana from '#lib/components/Mana.svelte';
	// A deck’s full list: the hundred cards by type, the sideboard, the tokens, and a button to copy the list.
	// With pictures on, the list reads as names, and pointing at one (or tapping it) shows the card; a switch turns
	// the whole list into pictures. The choice is remembered in this browser.
	// A card's picture is its official printing, from Scryfall (`img`). A card printed with art no official printing
	// has carries `art`: whose it is and where it came from. When that has a `file`, it is the card as printed, kept
	// on this site, and it is the picture shown. The swaps are a table at the foot, one row each.
	import { onMount } from 'svelte';
	import { openGallery } from '#lib/gallery.svelte.js';
	import { curly } from '#lib/data/decks.js';

	// `beside`: anything the page puts on the row with the Names / Pictures switch (the deck page's every-card link).
	// `marked`: names of cards to mark as put in (the second commander's package), in the hundred and in pictures.
	let { deck, list, pictures = true, beside, marked = [] } = $props();
	const isIn = (card) => !card.token && marked.includes(card.name);

	let shown = $state(null); // { img, name, left, top, width }
	let pinned = $state(null); // the card whose picture a tap is holding open
	let copied = $state('');
	let clearing;
	let text = $state();
	let view = $state('names'); // 'names' (the default) or 'cards'
	let flippedCards = $state([]); // flip cards turned over in the pictures view, by name
	const turn = (card) => () => (flippedCards = flippedCards.includes(card.name) ? flippedCards.filter((n) => n !== card.name) : [...flippedCards, card.name]);

	onMount(() => {
		try {
			if (pictures && localStorage.getItem('deck-view') === 'cards') view = 'cards';
		} catch {}
	});
	function setView(v) {
		view = v;
		hide();
		try {
			localStorage.setItem('deck-view', v);
		} catch {}
	}

	const all = $derived([...list.commanders, ...list.groups.flatMap((g) => g.cards)]);
	// every pictured card in the order the list shows them, at Scryfall’s larger size, for the gallery
	const tokens = $derived((list.tokens ?? []).map((t) => ({ ...t, token: true })));
	/** The picture a card is shown with: as printed where the site keeps that, or else its official printing. */
	const pic = (card) => card.art?.file ?? card.img;
	const title = (card) => (card.token ? `${card.name} token` : card.name);
	const pictured = $derived([...all, ...list.sideboard, ...tokens].filter(pic));
	const large = $derived(
		pictured.map((c) => ({
			src: c.art?.file ?? c.img.replace('/normal/', '/large/'),
			alt: title(c),
			flip: !!c.flip,
			caption: !c.art ? title(c) : c.art.file ? `${title(c)}, as printed. ${credit(c.art)}` : `${title(c)}. Printed with other art: ${credit(c.art).toLowerCase()}`
		}))
	);
	const zoom = (card) => () => openGallery(large, pictured.indexOf(card));
	const asText = $derived(all.map((c) => `${c.q ?? 1} ${c.name}`).join('\n'));
	const tokenCount = $derived(tokens.reduce((n, t) => n + t.copies, 0));

	/** Whose picture it is, for a card printed with other art. */
	function credit(art) {
		if (art.kind === 'fan card') return `A fan-made card by ${art.artist}`;
		return `Art by ${art.artist}, from ${art.from}${art.set ? ` (${art.set})` : ''}`;
	}
	// the cards and tokens printed with other art, and those of them the list cannot show as printed
	const swapped = $derived([...all, ...list.sideboard, ...tokens].filter((c) => c.art));
	const asPrinted = $derived(swapped.filter((c) => c.art.file).length);
	/** Where a swap's picture came from, as the table names it. */
	function source(art) {
		const host = art.link ? new URL(art.link).hostname : '';
		if (host.endsWith('scryfall.com')) return 'Scryfall';
		if (host.endsWith('artstation.com')) return 'ArtStation';
		if (host.endsWith('google.com')) return 'Google Drive';
		return host;
	}

	function place(card, x, y) {
		const vw = window.innerWidth;
		const vh = window.innerHeight;
		const width = Math.min(300, Math.round(vw * 0.72));
		const height = Math.round((width * 680) / 488);
		let left = x + 20;
		if (left + width > vw - 8) left = x - 20 - width;
		if (left < 8) left = Math.max(8, (vw - width) / 2);
		// never over the bar across the top
		const bar = (document.querySelector('nav.site')?.getBoundingClientRect().bottom ?? 0) + 8;
		const top = Math.max(bar, Math.min(y - height / 2, vh - 8 - height));
		clearTimeout(hiding);
		shown = { img: pic(card), name: title(card), left, top, width };
	}
	// card names as the reader sees them: a curly apostrophe. The copied list keeps the plain one.
	const pretty = (name) => curly(name);
	const over = (card) => (event) => {
		if (!pinned) place(card, event.clientX, event.clientY);
	};
	const focus = (card) => (event) => {
		if (pinned) return;
		const r = event.currentTarget.getBoundingClientRect();
		place(card, r.right, r.top + r.height / 2);
	};
	// Leaving a name hides the picture a moment later, so crossing the gap to the next name does not blink it off.
	let hiding;
	const leave = () => {
		clearTimeout(hiding);
		hiding = setTimeout(() => {
			if (!pinned) shown = null;
		}, 90);
	};
	const tap = (card) => (event) => {
		event.stopPropagation();
		if (pinned === card) return hide();
		const r = event.currentTarget.getBoundingClientRect();
		place(card, r.right, r.top + r.height / 2);
		pinned = card;
	};
	function hide() {
		pinned = null;
		shown = null;
	}

	async function copy() {
		try {
			await navigator.clipboard.writeText(asText);
			copied = 'Copied ✓';
			clearTimeout(clearing);
			clearing = setTimeout(() => (copied = ''), 2200);
		} catch {
			text.closest('details').open = true;
			text.focus();
			text.select();
			copied = 'Select the text below and copy it';
		}
	}
</script>

<svelte:window onscroll={() => pinned && hide()} onkeydown={(e) => e.key === 'Escape' && hide()} />
<svelte:document onclick={() => pinned && hide()} />

{#snippet hover(card)}
	<button
		type="button"
		class="cn"
		aria-pressed={pinned === card}
		onmouseenter={over(card)}
		onmousemove={over(card)}
		onmouseleave={leave}
		onfocus={focus(card)}
		onblur={() => (pinned === card ? hide() : leave())}
		onclick={tap(card)}>{pretty(card.name)}</button
	>
{/snippet}

{#snippet name(card)}
	{@const n = card.q ?? (card.token && card.copies > 1 ? card.copies : 0)}
	{#if view === 'cards' && pic(card)}
		<button type="button" class="ci" onclick={zoom(card)} aria-label="{title(card)}{isIn(card) ? ', put in by the package' : ''}, shown large">
			<img src={pic(card)} alt={title(card)} width="488" height="680" loading="lazy" class:flipped={flippedCards.includes(card.name)} />
			{#if n}<span class="count">× {n}</span>{/if}
			{#if isIn(card)}<span class="putin">in</span>{/if}
		</button>
		{#if card.flip}<button type="button" class="cflip" aria-pressed={flippedCards.includes(card.name)} aria-label="Flip {title(card)}" onclick={turn(card)}>Flip</button>{/if}
	{:else if view === 'cards'}
		<span class="ci blank"><span>{pretty(card.name)}</span>{#if n}<span class="count">× {n}</span>{/if}</span>
	{:else if pictures && pic(card)}
		{@render hover(card)}
	{:else}
		{pretty(card.name)}
	{/if}
{/snippet}

<div class="list" class:cards={view === 'cards'}>
	{#if pictures || beside}
		<div class="listbar">
			{#if pictures}
				<p class="viewrow" role="group" aria-label="Show the list as">
					<button type="button" class="vbtn" aria-pressed={view === 'names'} onclick={() => setView('names')}>Names</button>
					<button type="button" class="vbtn" aria-pressed={view === 'cards'} onclick={() => setView('cards')}>Pictures</button>
				</p>
			{/if}
			{@render beside?.()}
		</div>
	{/if}
	<p class="commander">
		<span class="slug">{list.commanders.length > 1 ? 'Commanders' : 'Commander'}</span>
		{#each list.commanders as card, i}{#if i}{' and '}{/if}{@render name(card)}{/each}
	</p>
	<div class="groups">
		{#each list.groups as group}
			<div class="grp">
				<h3 class="slug">{group.name} · {group.count}</h3>
				<ul>
					{#each group.cards as card}
						<li class:new={isIn(card)}>{@render name(card)}{#if card.q && view === 'names'}{' '}<span class="q">× {card.q}</span>{/if}{#if isIn(card) && view === 'names'}{' '}<span class="putin">in</span>{/if}</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>

	<p class="copyrow">
		<button type="button" class="btn dark" onclick={copy}>{copied.startsWith('Copied') ? copied : 'Copy the list'}</button>
		<span class="formnote" role="status">{copied.startsWith('Copied') ? '' : copied}</span>
	</p>
	<details class="astext">
		<summary>The list as plain text</summary>
		<textarea bind:this={text} readonly rows="12" aria-label="{deck.name}: the list as plain text">{asText}</textarea>
	</details>

	{#if list.sideboard.length}
		<h3>The sideboard · {list.sideboard.length}</h3>
		<p class="sub">
			{deck.cut
				? 'The cards that rode beside the hundred, to swap in.'
				: 'Printed with the deck and kept in its box, to swap in: stronger cards, and others that fit its animal.'}
		</p>
		<p class="side">
			{#each list.sideboard as card, i}<span class="nb">{@render name(card)}{view === 'names' && i < list.sideboard.length - 1 ? ',' : ''}</span>{' '}{/each}
		</p>
	{/if}

	{#if list.tokens}
		<h3>Tokens · {tokenCount}</h3>
		{#if tokens.length && view === 'cards'}
			<ul class="tokens">
				{#each tokens as token}
					<li>{@render name(token)}</li>
				{/each}
			</ul>
		{:else if tokens.length}
			<ul class="tokens">
				{#each tokens as token}
					<li><b>{@render name(token)}</b> <span class="q">× {token.copies}</span><span class="what"><Mana text={curly(token.what.replaceAll('.; ', '. '))} /></span></li>
				{/each}
			</ul>
		{:else}
			<p class="sub">This deck needs no token cards.</p>
		{/if}
	{/if}

	{#if swapped.length}
		<h3>Printed with other art · {swapped.length}</h3>
		<p class="sub">
			These print with a picture no official printing has: another artist’s work set into the card’s own frame, or a whole
			card a fan made, the artist named at its foot.
			{#if !pictures}
				Each is credited here, with where its picture came from.
			{:else if asPrinted === swapped.length}
				The list above shows each as it prints; the small picture here is an official printing, to compare.
			{:else if asPrinted}
				The list above shows {asPrinted} of them as they print. The {swapped.length - asPrinted} marked “not shown” are other
				people’s own work, so the list keeps an official printing for those and the link leads to the picture.
			{:else}
				The list above shows an official printing of each; the link leads to the picture it prints with.
			{/if}
		</p>
		<div class="scroll">
			<table class="swaps">
				<thead>
					<tr>
						{#if pictures}<th scope="col"><span class="vh">An official printing</span></th>{/if}
						<th scope="col">Card</th>
						<th scope="col">Art by</th>
						<th scope="col">From</th>
						<th scope="col">Set</th>
						<th scope="col">Link</th>
					</tr>
				</thead>
				<tbody>
					{#each swapped as card}
						<tr>
							{#if pictures}
								<td class="was">
									{#if card.img}<img src={card.img.replace('/normal/', '/small/')} alt="{title(card)}, an official printing" width="146" height="204" loading="lazy" />{/if}
								</td>
							{/if}
							<th scope="row">
								{pretty(title(card))}
								{#if pictures && asPrinted && !card.art.file}<span class="held">not shown</span>{/if}
							</th>
							<td data-label="Art by">{card.art.artist}</td>
							<td data-label="From">{card.art.kind === 'fan card' ? 'A fan-made card' : pretty(card.art.from)}</td>
							<td data-label="Set" class:none={!card.art.set}>{card.art.set ?? '–'}</td>
							<td data-label="Link">{#if card.art.link}<a href={card.art.link} rel="noopener">{source(card.art)}</a>{:else}none on record{/if}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
</div>

{#if shown}
	<div class="preview" style="left: {shown.left}px; top: {shown.top}px; width: {shown.width}px">
		<span>{pretty(shown.name)}</span>
		{#key shown.img}<img src={shown.img} alt={shown.name} width="488" height="680" />{/key}
	</div>
{/if}
