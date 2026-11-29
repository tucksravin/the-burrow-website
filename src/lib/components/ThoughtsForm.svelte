<script>
	// A Netlify form. The prerendered markup below is what Netlify's form detection reads at deploy time.
	// With script it sends in place and says so; without script it posts the plain way.
	import { decks, cutDecks } from '#lib/data/decks.js';

	let note = $state('');
	let sending = $state(false);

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
			note = "That didn't send. The form only works on the live site; if this is it, try again in a minute.";
		} finally {
			sending = false;
		}
	}
</script>

<form name="burrow-thoughts" method="POST" data-netlify="true" netlify-honeypot="nest" onsubmit={send}>
	<input type="hidden" name="form-name" value="burrow-thoughts" />
	<p class="hp"><label>Leave this empty <input name="nest" tabindex="-1" autocomplete="off" /></label></p>
	<label>Your name <input name="name" autocomplete="name" required /></label>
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
		<select name="deck">
			<option>Not sure yet</option>
			{#each decks as deck}<option>{deck.name}</option>{/each}
		</select>
	</label>
	<label>
		Would you bring back one that was cut?
		<select name="bring_back">
			<option>No</option>
			{#each cutDecks as deck}<option>{deck.name}</option>{/each}
		</select>
	</label>
	<label>What you think <textarea name="thoughts" rows="6" required></textarea></label>
	<button class="btn" type="submit" disabled={sending}>Send</button>
	<p class="formnote" role="status">{note}</p>
</form>
