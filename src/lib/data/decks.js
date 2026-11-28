// The eight decks of the Burrow: what the site says about each, joined to its how-to text and its lid drawing.
// README.md says where howto.json and lids/ come from and how to refresh them.
import howto from './howto.json';

const svgs = import.meta.glob('./lids/*.svg', { query: '?raw', import: 'default', eager: true });

/** Every card, sideboard and token of every deck. Each deck's list is at `${LISTS}#<key>`. */
export const LISTS = 'https://claude.ai/artifact/P5QGcms7qSNXENzHiFbXwP';

export const COLOURS = { W: 'white', U: 'blue', B: 'black', R: 'red', G: 'green' };

// In the order they appear on the page: the name on the lid, the colours (as the five orbs),
// and one line a newcomer can hold in their head.
const SITE = [
	['frogs', 'The frogs', 'GU', 'Frogs that hop out of the pond and back in, to do their trick again.'],
	['cats', 'The cats', 'GW', 'An army of cats, and one of them always pounces harder.'],
	['bello', "Bello's furniture", 'RG', 'The furniture comes alive, but only on your turn.'],
	['mice', 'The mice', 'RW', 'Brave mice and a legendary sword.'],
	['otters', 'The otters', 'UR', 'Otters, and every spell you cast makes them bigger.'],
	['squirrels', 'The squirrels', 'BG', 'Every token you make brings a squirrel with it.'],
	['fox', 'The foxes', 'W', 'One fox wearing every enchantment in the deck.'],
	['bears', 'The bears', 'G', "A forest's worth of bears. Each new one makes another bigger, or picks a fight."]
];

/** The lid drawing's viewBox and paths, with the black fill taken off so it takes the page's ink. */
function lid(key) {
	const svg = svgs[`./lids/${key}.svg`];
	if (!svg) throw new Error(`no lid drawing for ${key}`);
	return {
		viewBox: svg.match(/viewBox="([^"]+)"/)[1],
		paths: (svg.match(/<path[^>]*>/g) ?? []).join('').replaceAll('fill="#000"', '')
	};
}

/** The how-to cards write mana as {1}; the page says it in words. */
const mana = (text) => text.replaceAll('{1}', '1 mana').replaceAll('{2}', '2 mana');

export const decks = SITE.map(([key, name, colours, line]) => {
	const h = howto[key];
	if (!h) throw new Error(`no how-to text for ${key}`);
	return {
		key,
		name,
		line,
		colours: [...colours],
		commander: h.commander,
		plan: mana(h.plan),
		eachTurn: h.each_turn.map(mana),
		lid: lid(key)
	};
});

if (decks.length !== Object.keys(howto).length) throw new Error("the site's decks must be the decks in howto.json");

export const deck = (key) => decks.find((d) => d.key === key);
