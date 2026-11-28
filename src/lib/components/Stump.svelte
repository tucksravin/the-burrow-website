<script>
	// The Burrow's logo: a treehouse in a stump, drawn with one brush. It takes the colour of the text around it.
	import svg from '#lib/assets/stump.svg?raw';

	let { label = '' } = $props();
	const viewBox = svg.match(/viewBox="([^"]+)"/)[1];
	const paths = (svg.match(/<path[^>]*>/g) ?? []).join('');
</script>

<svg class="stump" {viewBox} fill="currentColor" role={label ? 'img' : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : 'true'}>
	{@html paths}
</svg>
