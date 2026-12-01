import { error } from '@sveltejs/kit';
import { decks } from '#lib/data/decks.js';

const lists = import.meta.glob('#lib/data/lists/*.json', { import: 'default' });

// Every card as it prints: a page for each of the eight decks in the set. The cut decks are not printed, so have none.
export const entries = () => decks.map((d) => ({ key: d.slug }));

export async function load({ params }) {
	const found = decks.find((d) => d.slug === params.key);
	const list = found && lists[`/src/lib/data/lists/${found.key}.json`];
	if (!list) error(404, 'No such deck');
	return { key: found.key, list: await list() };
}
