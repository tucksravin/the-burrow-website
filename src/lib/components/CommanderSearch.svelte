<script>
	// "Suggest a commander": a box that searches every card that can lead a Commander deck, as you type, through
	// Scryfall's public search. The name picked (or simply typed) is sent with the form as `commander`.
	// Without script, or if the search cannot be reached, it is a plain text box and still sends.
	import { openGallery } from '#lib/gallery.svelte.js';

	let value = $state('');
	let found = $state([]);
	let open = $state(false);
	let at = $state(-1);
	let picked = $state(null);
	let state = $state(''); // '', 'looking', 'none', 'down'
	let timer;
	let blurTimer;
	let request;
	let input;

	// the form empties this box when it has sent; the card picked goes with it
	$effect(() => {
		if (!value) picked = null;
	});
	// leaving the page: stop the clocks and any question still out
	$effect(() => () => {
		clearTimeout(timer);
		clearTimeout(blurTimer);
		request?.abort();
	});

	const face = (card) => card.image_uris ?? card.card_faces?.[0]?.image_uris ?? null;

	function typed() {
		picked = null;
		at = -1;
		clearTimeout(timer);
		request?.abort();
		const q = value.trim();
		if (q.length < 2) {
			found = [];
			open = false;
			state = '';
			return;
		}
		state = 'looking';
		// a short wait, so a word typed quickly is one question and not six (Scryfall asks for no more than ten a second)
		timer = setTimeout(() => look(q), 280);
	}

	// What is typed is a name, never search syntax: each word is asked for as part of a name ("t:goblin" finds nothing).
	const asNames = (q) => q.split(/\s+/).map((w) => w.replace(/["\\]/g, '')).filter(Boolean).map((w) => `name:"${w}"`).join(' ');

	async function look(q) {
		request = new AbortController();
		const url = 'https://api.scryfall.com/cards/search?' + new URLSearchParams({ q: `is:commander game:paper ${asNames(q)}`, order: 'edhrec', unique: 'cards' });
		try {
			const r = await fetch(url, { signal: AbortSignal.any([request.signal, AbortSignal.timeout(8000)]), headers: { Accept: 'application/json' } });
			if (r.status === 404) {
				found = [];
				state = 'none';
			} else if (!r.ok) {
				throw new Error(String(r.status));
			} else {
				// Scryfall matches the letters anywhere in a name ("otter" finds "Plotter"), most played first. Names with a
				// word that starts with what was typed go to the top; the order is otherwise Scryfall's.
				const words = q.toLowerCase().split(/\s+/);
				const starts = (card) => words.every((w) => card.name.toLowerCase().split(/[\s,'’-]+/).some((part) => part.startsWith(w)));
				const data = (await r.json()).data;
				found = [...data.filter(starts), ...data.filter((c) => !starts(c))].slice(0, 7);
				state = '';
			}
			// the answer may come after the reader has moved on to another box; the list stays shut then
			open = input === document.activeElement;
		} catch (e) {
			// a newer question replaced this one; a question that ran out of time falls through to "not answering"
			if (e.name === 'AbortError') return;
			found = [];
			open = false;
			state = 'down';
		}
	}

	function choose(card) {
		value = card.name;
		picked = card;
		open = false;
		found = [];
		state = '';
	}

	function key(event) {
		if (event.key === 'Escape') {
			open = false;
			return;
		}
		if (!open || !found.length) return;
		if (event.key === 'ArrowDown') {
			event.preventDefault();
			at = (at + 1) % found.length;
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			at = (at - 1 + found.length) % found.length;
		} else if (event.key === 'Enter') {
			// Enter with the list open never sends the form: it takes the name marked, or just shuts the list
			event.preventDefault();
			if (at >= 0) choose(found[at]);
			else open = false;
		}
	}
</script>

<div class="cmdr">
	<label for="commander">Suggest a commander <small>(any legendary creature you think deserves a deck)</small></label>
	<div class="cmdr-box">
		<input
			id="commander"
			name="commander"
			autocomplete="off"
			autocapitalize="words"
			spellcheck="false"
			placeholder="Start typing a card’s name"
			role="combobox"
			aria-expanded={open}
			aria-controls={open ? 'commander-found' : undefined}
			aria-autocomplete="list"
			aria-activedescendant={at >= 0 ? `commander-${at}` : undefined}
			bind:value
			bind:this={input}
			oninput={typed}
			onkeydown={key}
			onblur={() => (blurTimer = setTimeout(() => (open = false), 150))}
			onfocus={() => (open = found.length > 0)}
		/>
		{#if open}
			<ul id="commander-found" role="listbox" aria-label="Commanders that match">
				{#each found as card, i (card.id)}
					<!-- svelte-ignore a11y_click_events_have_key_events: the keyboard chooses through the text box, with the arrow keys and Enter -->
					<li id="commander-{i}" role="option" aria-selected={i === at} class:at={i === at} onmousedown={(e) => e.preventDefault()} onclick={() => choose(card)}>
						<b>{card.name}</b>
						<span>{card.type_line}</span>
					</li>
				{/each}
				{#if state === 'none'}<li class="empty" role="option" aria-selected="false" aria-disabled="true">No commander by that name. Send it anyway if you like.</li>{/if}
			</ul>
		{/if}
	</div>
	<p class="formnote" role="status">
		{#if state === 'looking'}Looking…{:else if state === 'down'}The card search is not answering. Type the name and it will still send.{/if}
	</p>
	{#if picked && face(picked)}
		<div class="picked cmdr-picked">
			<button type="button" class="zoom" onclick={() => openGallery([{ src: face(picked).large, alt: picked.name, caption: picked.name }], 0)} aria-label="{picked.name}, shown large">
				<img src={face(picked).normal} alt={picked.name} width="488" height="680" />
			</button>
			<p><b>{picked.name}.</b> {picked.type_line}. <i>Say why in the box below, if you like.</i></p>
		</div>
	{/if}
</div>
