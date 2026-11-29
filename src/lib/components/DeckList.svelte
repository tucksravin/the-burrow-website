<script>
	// A deck's full list: the hundred cards by type, the sideboard, the tokens, and a button to copy the list.
	// With pictures on, the list reads as names, and pointing at one (or tapping it) shows the card, from Scryfall;
	// a switch turns the whole list into pictures. The choice is remembered in this browser.
	import { onMount } from 'svelte';
	import { openGallery } from '#lib/gallery.svelte.js';

	let { deck, list, pictures = true } = $props();

	let shown = $state(null); // { img, name, left, top, width }
	let pinned = $state(null);
	let copied = $state('');
	let text = $state();
	let view = $state('names'); // 'names' (the default) or 'cards'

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
	// every pictured card in the order the list shows them, at Scryfall's larger size, for the gallery
	const pictured = $derived([...all, ...list.sideboard].filter((c) => c.img));
	const large = $derived(pictured.map((c) => ({ src: c.img.replace('/normal/', '/large/'), alt: c.name, caption: c.name })));
	const zoom = (card) => () => openGallery(large, pictured.indexOf(card));
	const asText = $derived(all.map((c) => `${c.q ?? 1} ${c.name}`).join('\n'));
	const tokenCount = $derived(list.tokens?.reduce((n, t) => n + t.copies, 0) ?? 0);

	function place(card, x, y) {
		const vw = window.innerWidth;
		const vh = window.innerHeight;
		const width = Math.min(300, Math.round(vw * 0.72));
		const height = Math.round((width * 680) / 488);
		let left = x + 20;
		if (left + width > vw - 8) left = x - 20 - width;
		if (left < 8) left = Math.max(8, (vw - width) / 2);
		const top = Math.max(8, Math.min(y - height / 2, vh - 8 - height));
		shown = { img: card.img, name: card.name, left, top, width };
	}
	const over = (card) => (event) => {
		if (!pinned) place(card, event.clientX, event.clientY);
	};
	const focus = (card) => (event) => {
		if (pinned) return;
		const r = event.currentTarget.getBoundingClientRect();
		place(card, r.right, r.top + r.height / 2);
	};
	const leave = () => {
		if (!pinned) shown = null;
	};
	const tap = (card) => (event) => {
		event.stopPropagation();
		if (pinned === card.name) return hide();
		const r = event.currentTarget.getBoundingClientRect();
		place(card, r.right, r.top + r.height / 2);
		pinned = card.name;
	};
	function hide() {
		pinned = null;
		shown = null;
	}

	async function copy() {
		try {
			await navigator.clipboard.writeText(asText);
			copied = 'Copied';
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

{#snippet name(card)}
	{#if view === 'cards' && card.img}
		<button type="button" class="ci" onclick={zoom(card)} aria-label="{card.name}, shown large">
			<img src={card.img} alt={card.name} width="488" height="680" loading="lazy" />
			{#if card.q}<span class="count">× {card.q}</span>{/if}
		</button>
	{:else if view === 'cards'}
		<span class="ci blank"><span>{card.name}</span>{#if card.q}<span class="count">× {card.q}</span>{/if}</span>
	{:else if pictures && card.img}
		<button
			type="button"
			class="cn"
			aria-pressed={pinned === card.name}
			onmouseenter={over(card)}
			onmousemove={over(card)}
			onmouseleave={leave}
			onfocus={focus(card)}
			onblur={leave}
			onclick={tap(card)}>{card.name}</button
		>
	{:else}
		{card.name}
	{/if}
{/snippet}

<div class="list" class:cards={view === 'cards'}>
	{#if pictures}
		<p class="viewrow" role="group" aria-label="Show the list as">
			<button type="button" class="vbtn" aria-pressed={view === 'names'} onclick={() => setView('names')}>Names</button>
			<button type="button" class="vbtn" aria-pressed={view === 'cards'} onclick={() => setView('cards')}>Pictures</button>
		</p>
	{/if}
	<p class="commander">
		<span class="slug">{list.commanders.length > 1 ? 'Commanders' : 'Commander'}</span>
		{#each list.commanders as card, i}{#if i}{' and '}{/if}{@render name(card)}{/each}
	</p>
	<div class="groups">
		{#each list.groups as group}
			<div class="grp">
				<p class="slug">{group.name} · {group.count}</p>
				<ul>
					{#each group.cards as card}
						<li>{#if card.q && view === 'names'}<span class="q">{card.q}</span>{' '}{/if}{@render name(card)}</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>

	<p class="copyrow">
		<button type="button" class="btn dark" onclick={copy}>Copy the list</button>
		<span class="formnote" role="status">{copied}</span>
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
		{#if list.tokens.length}
			<div class="scroll">
				<table>
					<thead><tr><th scope="col">Token</th><th scope="col">What it is</th><th scope="col">Copies</th></tr></thead>
					<tbody>
						{#each list.tokens as token}
							<tr><td>{token.name}</td><td>{token.what}</td><td>{token.copies}</td></tr>
						{/each}
					</tbody>
				</table>
			</div>
		{:else}
			<p class="sub">This deck needs no token cards.</p>
		{/if}
	{/if}
</div>

{#if shown}
	<img
		class="preview"
		src={shown.img}
		alt={shown.name}
		width="488"
		height="680"
		style="left: {shown.left}px; top: {shown.top}px; width: {shown.width}px"
	/>
{/if}
