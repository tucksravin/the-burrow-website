import { error } from '@sveltejs/kit';
import { allDecks, deck } from '#lib/data/decks.js';

const lists = import.meta.glob('#lib/data/lists/*.json', { import: 'default' });

// One page for each deck, in the set or cut. All are built ahead of time.
export const entries = () => allDecks.map((d) => ({ key: d.slug }));

export async function load({ params }) {
	const found = allDecks.find((d) => d.slug === params.key);
	const list = found && lists[`/src/lib/data/lists/${found.key}.json`];
	if (!list) error(404, 'No such deck');
	// The deck itself is looked up on the page by its key: the lid drawings are big. Its list comes from here.
	return { key: found.key, list: await list() };
}
