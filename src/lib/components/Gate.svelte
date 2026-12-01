<script>
	// The word at the door. The whole site waits behind one shared word (the operator, 30 November 2026), kept in
	// this browser once given. It is a courtesy, not a lock: the pages are sent whole and only hidden by app.css
	// until <html> has the class `open`, and the repo is public. The word is compared by its SHA-256, here and in
	// the small script in src/app.html that opens the door before the page paints; change both together.
	import Stump from './Stump.svelte';

	const WORD = '1ac09381f5c3327761e0a4e5e6166b14dda10d9f2b766def0e6a326f87244f6d';
	let wrong = $state(false);

	async function knock(event) {
		event.preventDefault();
		const said = new FormData(event.currentTarget).get('word').trim().toLowerCase();
		const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(said));
		const hash = [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
		wrong = hash !== WORD;
		if (wrong) return;
		try {
			localStorage.setItem('burrow-word', hash);
		} catch {}
		document.documentElement.classList.add('open');
		// an address with a # was opened while its place was hidden
		if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
	}
</script>

<main class="gate">
	<form onsubmit={knock}>
		<p class="sign"><Stump /><span>The Burrow</span></p>
		<h1>What’s the word?</h1>
		<p><label for="word">This is a small site for friends. Say the word and come in.</label></p>
		<p class="gaterow">
			<input id="word" name="word" type="password" autocomplete="current-password" autocapitalize="none" required aria-describedby="gatenote" />
			<button type="submit" class="btn">Come in</button>
		</p>
		<p class="formnote" id="gatenote" role="status">{wrong ? 'That is not the word.' : ''}</p>
		<noscript><p class="formnote">The door needs scripts turned on.</p></noscript>
	</form>
</main>
