<script>
	import Mana from '#lib/components/Mana.svelte';
	// How a deck plays, opened over the front page: its plan, what to do each turn, and its how-to card.
	// Before and Next (or the arrow keys, or a swipe) page through the decks, round and round;
	// Escape, the close button or a click outside closes it. The controls are the carousel's.
	import { plays } from '#lib/plays.svelte.js';
	import { colourNames, switchNames } from '#lib/data/decks.js';
	import HowToCard from './HowToCard.svelte';
	import Orb from './Orb.svelte';

	let { decks } = $props();
	let dialog = $state();
	let sheet = $state();
	let startX = null;

	const open = $derived(plays.index >= 0);
	const deck = $derived(open ? decks[plays.index] : null);
	// The deck's two commanders, as on its own page: a deck with a second commander's plan has the switch, and the
	// second shows that plan, its tagline and its name. The how-to card stays the first commander's.
	const second = $derived(deck?.secondPlan ?? null);
	const leading = $derived(second && plays.lead ? 1 : 0);
	const how = $derived(leading ? second : deck);
	const names = $derived(second ? switchNames(deck.commander, second.commander) : []);

	$effect(() => {
		if (!dialog) return;
		if (open && !dialog.open) dialog.showModal();
		if (!open && dialog.open) dialog.close();
	});
	const close = () => (plays.index = -1);
	function step(by) {
		plays.index = (plays.index + by + decks.length) % decks.length;
		sheet?.scrollTo(0, 0);
	}
	function key(event) {
		// a card opened large from here has the arrow keys while it is open
		if (event.target.closest('dialog') !== dialog) return;
		if (event.key === 'ArrowRight') step(1);
		if (event.key === 'ArrowLeft') step(-1);
	}
	function touchend(event) {
		if (startX === null) return;
		const dx = event.changedTouches[0].clientX - startX;
		if (Math.abs(dx) > 70) step(dx < 0 ? 1 : -1);
		startX = null;
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions: the dialog closes on Escape by itself; the click is for the dark around the sheet -->
<dialog
	bind:this={dialog}
	class="plays"
	aria-labelledby="plays-name"
	onclose={close}
	onkeydown={key}
	onclick={(e) => e.target === dialog && close()}
	ontouchstart={(e) => (startX = e.touches[0].clientX)}
	ontouchend={touchend}
>
	{#if deck}
		<div class="sheet" bind:this={sheet}>
			<button type="button" class="gbtn close" aria-label="Close" onclick={close}>×</button>
			{#key deck.key}
				<div class="playsbody">
					<div class="plays-text">
						<p class="eyebrow">How it plays</p>
						<h2 id="plays-name">{deck.name}</h2>
						<p class="tagline" style="--n: {(leading && deck.secondTagline ? deck.secondTagline : deck.tagline).length}">{leading && deck.secondTagline ? deck.secondTagline : deck.tagline}</p>
						<p class="meta">
							<span class="orbs" role="img" aria-label={colourNames(deck)}>
								{#each deck.colours as colour}<Orb {colour} />{/each}
							</span>
							<span class="who">led by {how.commander}{#if second}, or by {leading ? deck.commander : second.commander}{/if}</span>
						</p>
						{#if second}
							<p class="cmdswitch" role="group" aria-label="Lead the deck with">
								<button type="button" aria-pressed={leading === 0} onclick={() => (plays.lead = 0)}><span>First</span>{names[0]}</button>
								<button type="button" aria-pressed={leading === 1} onclick={() => (plays.lead = 1)}><span>Second</span>{names[1]}</button>
							</p>
						{/if}
						<p class="plan"><Mana text={how.plan} /></p>
						<h3 class="slug">Each turn</h3>
						<ol>
							{#each how.eachTurn as turn}<li><Mana text={turn} /></li>{/each}
						</ol>
						<p class="pairnote"><a href="/decks/{deck.slug}{leading ? '#second' : ''}" aria-label="{deck.name}: its own page">The deck’s own page</a></p>
						<p class="pairnote"><a href="/decks/{deck.slug}#list" aria-label="{deck.name}: the full list of a hundred cards">The full list of a hundred cards</a></p>
					</div>
					<div class="plays-card">
						{#if deck.howtoCard}
							<HowToCard {deck} second={!!leading} />
							<p class="pairnote">{leading ? `${how.commander}’s how-to card` : 'Its how-to card'}, front and back. Tap one to read it large.</p>
						{:else}
							<p class="pairnote">Its how-to card is written; the picture of it follows once it is printed.</p>
						{/if}
					</div>
				</div>
			{/key}
			<div class="ccontrols">
				<button type="button" class="cbtn" onclick={() => step(-1)}>Before</button>
				<p class="ccount" aria-live="polite" aria-atomic="true">{plays.index + 1} of {decks.length}</p>
				<button type="button" class="cbtn" onclick={() => step(1)}>Next</button>
			</div>
		</div>
	{/if}
</dialog>
