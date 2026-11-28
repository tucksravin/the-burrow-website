<script>
	import Orb from './Orb.svelte';
</script>

<div class="orbrow" aria-hidden="true">
	{#each 'WUBRG' as colour}<Orb {colour} />{/each}
</div>
