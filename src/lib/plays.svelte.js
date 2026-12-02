// "How it plays", opened over the front page: which of the eight decks is on show, or -1 for none.
// Deck.svelte opens it; Plays.svelte, on the front page, shows it and pages through the decks.
// `lead` is which commander the sheet shows, 0 for the first and 1 for the second; it stays as the decks page by.
export const plays = $state({ index: -1, lead: 0 });
