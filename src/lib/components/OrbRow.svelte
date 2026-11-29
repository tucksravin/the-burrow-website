<script>
	// The divider: the five orbs in their ring, as on the card back. With `lit`, only those colours shine.
	import Orb from './Orb.svelte';
	let { lit = 'WUBRG' } = $props();
</script>

<div class="orbring" aria-hidden="true">
	{#each 'WUBRG' as colour, i}<span style="--i: {i}" class:dim={!lit.includes(colour)}><Orb {colour} /></span>{/each}
</div>
