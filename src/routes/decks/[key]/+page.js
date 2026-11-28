import { error } from '@sveltejs/kit';
import { allDecks, deck } from '#lib/data/decks.js';

const lists = import.meta.glob('#lib/data/lists/*.json', { import: 'default' });

// One page for each deck, in the set or cut. All are built ahead of time.
export const entries = () => allDecks.map((d) => ({ key: d.key }));

export async function load({ params }) {
	const list = lists[`/src/lib/data/lists/${params.key}.json`];
	if (!deck(params.key) || !list) error(404, 'No such deck');
	// The deck itself is looked up on the page by its key: the lid drawings are big. Its list comes from here.
	return { key: params.key, list: await list() };
}
