// "How it plays", opened over the front page: which of the eight decks is on show, or -1 for none.
// Deck.svelte opens it; Plays.svelte, on the front page, shows it and pages through the decks.
export const plays = $state({ index: -1 });
