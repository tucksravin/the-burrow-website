import { error } from '@sveltejs/kit';
import { everyDeck } from '#lib/data/decks.js';

const lists = import.meta.glob('#lib/data/lists/*.json', { import: 'default' });

// One page for each deck: in the set, a later add, or cut. All are built ahead of time.
export const entries = () => everyDeck.map((d) => ({ key: d.slug }));

export async function load({ params }) {
	const found = everyDeck.find((d) => d.slug === params.key);
	const list = found && lists[`/src/lib/data/lists/${found.key}.json`];
	if (!list) error(404, 'No such deck');
	// The deck itself is looked up on the page by its key: the lid drawings are big. Its list comes from here.
	return { key: found.key, list: await list() };
}
