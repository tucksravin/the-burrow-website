import { error } from '@sveltejs/kit';
import { decks, laterDecks } from '#lib/data/decks.js';

const lists = import.meta.glob('#lib/data/lists/*.json', { import: 'default' });

// Every card as it prints: a page for each of the sixteen decks the print path prints, the eight and the later adds.
// The circus is not printed, so has none.
const printed = [...decks, ...laterDecks];
export const entries = () => printed.map((d) => ({ key: d.slug }));

export async function load({ params }) {
	const found = printed.find((d) => d.slug === params.key);
	const list = found && lists[`/src/lib/data/lists/${found.key}.json`];
	if (!list) error(404, 'No such deck');
	return { key: found.key, list: await list() };
}
