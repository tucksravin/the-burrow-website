import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// SvelteKit 3 takes its configuration here; there is no svelte.config.js.
// adapter-static writes every prerendered page to build/, which is what Netlify publishes.
export default defineConfig({
	// 404.html is the page Netlify serves for an address that does not exist; it shows src/routes/+error.svelte.
	plugins: [sveltekit({ adapter: adapter({ fallback: '404.html' }) })]
});
