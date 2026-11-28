import { error } from '@sveltejs/kit';
import { allDecks, deck } from '#lib/data/decks.js';

// One page for each deck, in the set or cut. All are built ahead of time.
export const entries = () => allDecks.map((d) => ({ key: d.key }));

export function load({ params }) {
	if (!deck(params.key)) error(404, 'No such deck');
	// Only the key crosses to the page, which looks the deck up itself: the lid drawings are big.
	return { key: params.key };
}
