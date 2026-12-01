import { error } from '@sveltejs/kit';
import { printedDecks } from '#lib/data/decks.js';

const lists = import.meta.glob('#lib/data/lists/*.json', { import: 'default' });

// Every card as it prints: a page for each deck whose cards as printed are on the site (`PRINTED` in decks.js).
export const entries = () => printedDecks.map((d) => ({ key: d.slug }));

export async function load({ params }) {
	const found = printedDecks.find((d) => d.slug === params.key);
	const list = found && lists[`/src/lib/data/lists/${found.key}.json`];
	if (!list) error(404, 'No such deck');
	return { key: found.key, list: await list() };
}
