import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// SvelteKit 3 takes its configuration here; there is no svelte.config.js.
// adapter-static writes every prerendered page to build/, which is what Netlify publishes.
export default defineConfig({
	plugins: [sveltekit({ adapter: adapter() })]
});
