<script>
	// A Netlify form. The prerendered markup below is what Netlify’s form detection reads at deploy time.
	// With script it sends in place and says so; without script it posts the plain way.
	import { decks, laterDecks, cutDecks } from '#lib/data/decks.js';
	import CommanderSearch from './CommanderSearch.svelte';
	import Lid from './Lid.svelte';

	let note = $state('');
	let sending = $state(false);
	let pick = $state('Not sure yet');
	const picked = $derived(decks.find((d) => d.name === pick));

	async function send(event) {
		event.preventDefault();
		const form = event.currentTarget;
		sending = true;
		note = 'Sending…';
		try {
			const r = await fetch('/', {
				method: 'POST',
				headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
				body: new URLSearchParams(new FormData(form)).toString()
			});
			if (!r.ok) throw new Error(String(r.status));
			form.reset();
			note = 'Thank you. That reached me.';
		} catch {
			note = 'That didn’t send. Please try again in a minute.';
		} finally {
			sending = false;
		}
	}
</script>

<form class="studded" name="burrow-thoughts" method="POST" data-netlify="true" netlify-honeypot="nest" onsubmit={send}>
	<input type="hidden" name="form-name" value="burrow-thoughts" />
	<p class="hp" aria-hidden="true"><label>Leave this empty <input name="nest" tabindex="-1" autocomplete="off" /></label></p>
	<label><span>Your name <small>needed</small></span> <input name="name" autocomplete="name" required /></label>
	<label>
		Have you played Magic?
		<select name="played">
			<option value="">Choose one</option>
			<option>Never</option>
			<option>A little</option>
			<option>Plenty</option>
		</select>
	</label>
	<label>
		Which deck would you pick up first?
		<select name="deck" bind:value={pick}>
			<option>Not sure yet</option>
			{#each decks as deck}<option>{deck.name}</option>{/each}
		</select>
	</label>
	{#if picked}
		{#key picked.key}
			<div class="picked">
				<Lid deck={picked} />
				<p><b>{picked.name}.</b> <i>{picked.tagline}</i></p>
			</div>
		{/key}
	{/if}
	<label>
		Would you bring a later add, or the cut circus, into the eight?
		<select name="bring_back">
			<option>No</option>
			{#each [...laterDecks, ...cutDecks] as deck}<option>{deck.name}</option>{/each}
		</select>
	</label>
	<CommanderSearch />
	<label><span>What you think <small>needed</small></span> <textarea name="thoughts" rows="6" required></textarea></label>
	<button class="btn" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send'}</button>
	<p class="formnote" role="status">{note}</p>
</form>
