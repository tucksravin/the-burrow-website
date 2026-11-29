// The decks of the Burrow: the eight in the set and the four that were cut. What the site says about each,
// joined to its how-to text and its lid drawing. README.md says where howto.json and lids/ come from.
import howto from './howto.json';

const svgs = import.meta.glob('./lids/*.svg', { query: '?raw', import: 'default', eager: true });

/** Whether a card's name in a list shows its picture, from Scryfall, when pointed at or tapped. The operator's call. */
export const CARD_PICTURES = true;

export const COLOURS = { W: 'white', U: 'blue', B: 'black', R: 'red', G: 'green' };

// In the order they appear on the page: the name on the lid, the colours (as the five orbs),
// and one line a newcomer can hold in their head.
const IN_THE_SET = [
	['frogs', 'The frogs', 'GU', 'Frogs that hop out of the pond and back in, to do their trick again.'],
	['cats', 'The cats', 'GW', 'An army of cats, and one of them always pounces harder.'],
	['bello', 'The raccoons', 'RG', 'Raccoons whose furniture comes alive, but only on your turn.'],
	['mice', 'The mice', 'RW', 'Brave mice and a legendary sword.'],
	['otters', 'The otters', 'UR', 'Otters, and every spell you cast that is not a creature makes them bigger.'],
	['squirrels', 'The squirrels', 'BG', 'Every token you make brings a squirrel with it.'],
	['fox', 'The foxes', 'W', 'One fox wearing every enchantment in the deck.'],
	['bears', 'The bears', 'G', "A forest’s worth of bears. Each new one makes another bigger, or picks a fight."]
];

// The four that were cut on 28 November 2026, and why. The numbers are from the computer’s 2,199 games,
// where an even table wins 25%. They are on record in the operator’s workspace repo; check there before changing one.
const CUT = [
	[
		'birds',
		'The birds',
		'WU',
		'Almost every creature flies, and the flock attacks every turn.',
		[
			'The birds won 40% of the computer’s games, where an even table wins 25%.',
			'The deck has 45 creatures that fly. The eight decks that stayed have 8 flyers and 15 creatures with reach between them, so almost nothing could block a bird. No amount of tuning the other decks would fix that.',
			'It was the last deck out, to bring the set to eight: two tables of four.'
		]
	],
	[
		'bats',
		'The bats',
		'WB',
		'Flying bats that drain the table a little with every attack.',
		[
			'The bats won 37% of the computer’s games, where an even table wins 25%.',
			'Like the birds, they fly: 38 flyers, in a set where almost nothing else leaves the ground or can block what does.'
		]
	],
	[
		'circus',
		'The circus',
		'BR',
		'Performers who are worth more leaving the stage than staying on it.',
		[
			'The circus was the least critter of the twelve: a troupe of devils, and the one deck with no animal leading it.',
			'The computer could not pilot it, so there are no numbers to say how it would have done.',
			'With it gone, no deck in the set is black and red.'
		]
	],
	[
		'rats',
		'The rats',
		'B',
		'A swarm of rats, with one more arriving at every combat.',
		[
			'On its all-rat list the deck won 18% of the computer’s games, where an even table wins 25%. A stronger list was built for it and did worse: 14%.',
			'It also plays most like the squirrels. Both fill the table with small tokens, and the squirrels do it better.'
		]
	]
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

/**
 * The how-to cards write mana as symbols; the page says it in words.
 * {2} is "2 mana", {B} is "black mana", {W}{B} is "white and black mana", {1}{G}{W} is "1 mana plus green and white".
 */
function mana(text) {
	return text.replace(/(?:\{[0-9WUBRG]\})+/g, (run) => {
		const symbols = [...run.matchAll(/\{(.)\}/g)].map((m) => m[1]);
		const generic = symbols.filter((s) => /\d/.test(s)).join('');
		const colours = symbols.filter((s) => COLOURS[s]).map((s) => COLOURS[s]).join(' and ');
		if (generic && colours) return `${generic} mana plus ${colours}`;
		return generic ? `${generic} mana` : `${colours} mana`;
	});
}

// A few words for each deck, under its name. The operator's own (28 November 2026): frogs, raccoons, mice, squirrels,
// foxes and bears. The cats', the otters' and the four cut decks' are first drafts written for the site.
const TAGLINE = {
	frogs: 'Plip plop, plip plop, plip plop.',
	cats: 'Many paws, one pounce.',
	bello: 'Trash attack!',
	mice: 'Tiny but fierce. With swords!',
	otters: 'Every spell makes a splash.',
	squirrels: 'There’s never only one.',
	fox: 'Dress for success.',
	bears: 'There’s always a bigger bear.',
	birds: 'The sky is theirs.',
	bats: 'A little off the top, every bite.',
	circus: 'The show must end.',
	rats: 'There is always another.',
};

// How each of the eight did in the computer's 2,199 games (tools/commander-sim/measure/lift1/standings.json in the
// workspace repo), as wins in a hundred, where an even table is 25. `themed` is the all-animal list, `stronger` the
// stronger list measured beside it, `prints` which of the two is in the sleeve. No entry: the computer could not
// pilot the deck. Few of the games were between these eight alone, so a few points either way mean nothing.
export const EVEN = 25;
const RESULT = {
	cats: { themed: 28, prints: 'themed' },
	bello: { themed: 21, stronger: 38, prints: 'themed' },
	fox: { themed: 11, stronger: 28, prints: 'themed' },
	bears: { themed: 19, stronger: 25, prints: 'stronger' },
	squirrels: { themed: 21, stronger: 25, prints: 'themed' },
	mice: { themed: 20, stronger: 23, prints: 'themed' }
};

// A deck's address on the site, where it differs from its key in the copied data. The raccoons' deck is `bello`
// in the print path, after its commander; the operator calls it the raccoons everywhere (28 November 2026).
const SLUG = { bello: 'raccoons' };

const curly = (text) => text.replaceAll("'", '’');

function build([key, name, colours, line, why], cut) {
	const h = howto[key];
	if (!h) throw new Error(`no how-to text for ${key}`);
	return {
		key,
		slug: SLUG[key] ?? key,
		name,
		tagline: TAGLINE[key],
		result: RESULT[key] ?? null,
		line,
		cut,
		why: why ?? [],
		colours: [...colours],
		commander: curly(h.commander),
		plan: curly(mana(h.plan)),
		eachTurn: h.each_turn.map((t) => curly(mana(t))),
		lookFor: h.look_for.map(({ card, why }) => ({ card: curly(card), why: curly(mana(why)) })),
		remember: h.remember.map((t) => curly(mana(t))),
		words: h.words.map(({ word, means }) => ({ word, means: curly(mana(means)) })),
		lid: lid(key)
	};
}

/** The eight decks in the set. */
export const decks = IN_THE_SET.map((d) => build(d, false));
/** The four that were cut. They might come back some day. */
export const cutDecks = CUT.map((d) => build(d, true));
export const allDecks = [...decks, ...cutDecks];

if (allDecks.length !== Object.keys(howto).length) throw new Error("the site's decks must be the decks in howto.json");

/** A deck by its address on the site, or by its key in the data. */
export const deck = (id) => allDecks.find((d) => d.slug === id) ?? allDecks.find((d) => d.key === id);
export const colourNames = (d) => d.colours.map((c) => COLOURS[c]).join(' and ');
