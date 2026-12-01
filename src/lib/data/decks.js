// The decks of the Burrow: the eight in the set, the later adds and the four that were cut. What the site says about each,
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

// The later adds: side decks wired into the print path after the eight, not part of the set (the operator,
// 30 November 2026: "the rabbits lizards and wolves should be listed as later adds, not part of the core 8 yet"; the
// turtles and diggers joined them that evening). `LATER` in tools/commander-print/fetch.py in the workspace repo.
// The bats, birds and rats have side lists too, but are not wired in, so they stay with the cut. Their lid drawings
// were drawn on 1 December 2026, in the bench's brushkeisai.py. The lines are first drafts written for the site, from each deck's how-to card.
const LATER = [
	['wolves', 'The wolves', 'RGW', 'A pack of wolves led by Voja, drawing a card for every wolf each time he attacks.'],
	['lizards', 'The lizards', 'BR', 'Lizards that poke every opponent, every turn, and grow from it.'],
	['rabbits', 'The rabbits', 'GW', 'Rabbits that multiply, then grow together every time Finneas attacks.'],
	['turtles', 'The turtles', 'GU', 'Turtles too tough to kill, and the toughest one hits hardest.'],
	['diggers', 'The diggers', 'RG', 'Badgers and moles who play two lands a turn, and dig up more.']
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
			'The birds won 40% of the computer’s games in its first run and 35% in its second, where an even table wins 25%.',
			'The deck has 45 creatures that fly. The eight decks that stayed have eight flyers and 15 creatures with reach between them, so almost nothing could block a bird.',
			'It was the last deck out, to bring the set to eight: two tables of four.'
		]
	],
	[
		'bats',
		'The bats',
		'WB',
		'Flying bats that drain the table a little with every attack.',
		[
			'The bats came out to bring the printing down to two orders.',
			'They had also won 37% of the computer’s games in its first run and 31% in its second, where an even table wins 25%.',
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
			'The computer could not play it, so there are no numbers to say how it would have done.',
			'With it gone, no deck in the set is black and red.'
		]
	],
	[
		'rats',
		'The rats',
		'B',
		'A swarm of rats, with one more arriving at every combat.',
		[
			'On its all-animal list the deck won 18% of the computer’s first run, where an even table wins 25%. A stronger list was built for it and did worse: 14%.',
			'It also plays most like the squirrels. Both fill the table with small tokens, and the squirrels do it better.'
		]
	]
];

/** The lid drawing's viewBox and paths, with the black fill taken off so it takes the page's ink. A later add may have none (a blank lid). */
function lid(key, later) {
	const svg = svgs[`./lids/${key}.svg`];
	if (!svg && later) return null;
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
// foxes and bears. The cats', the otters', the later adds' and the four cut decks' are first drafts written for the site.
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
	wolves: 'Never alone.',
	lizards: 'A little scorch for everyone.',
	rabbits: 'There are always more of them.',
	turtles: 'Slow and steady wins.',
	diggers: 'Always digging for more.'
};

// The heading over each cut deck's reasons. Drafts written for the site, in the taglines' voice.
const WHY_TITLE = {
	birds: 'Nobody could reach them',
	bats: 'One deck too many',
	circus: 'Not an animal in the ring',
	rats: 'Outnumbered by squirrels'
};

// A deck's address on the site, where it differs from its key in the copied data. The raccoons' deck is `bello`
// in the print path, after its commander; the operator calls it the raccoons everywhere (28 November 2026).
const SLUG = { bello: 'raccoons' };

/** Straight quotes in copied text, curled: an apostrophe or closing quote after a letter, digit or stop; an opening quote elsewhere. */
export const curly = (text) =>
	text
		.replace(/(?<=[\p{L}\p{N}.,!?])'/gu, '’')
		.replace(/'/g, '‘')
		.replace(/(?<=[\p{L}\p{N}.,!?])"/gu, '”')
		.replace(/"/g, '“');

function build([key, name, colours, line, why], cut, later = false) {
	const h = howto[key];
	if (!h) throw new Error(`no how-to text for ${key}`);
	return {
		key,
		slug: SLUG[key] ?? key,
		name,
		tagline: TAGLINE[key],
		whyTitle: WHY_TITLE[key] ?? null,
		line,
		cut,
		later,
		why: why ?? [],
		colours: [...colours],
		commander: curly(h.commander),
		plan: curly(mana(h.plan)),
		eachTurn: h.each_turn.map((t) => curly(mana(t))),
		lookFor: h.look_for.map(({ card, why }) => ({ card: curly(card), why: curly(mana(why)) })),
		remember: h.remember.map((t) => curly(mana(t))),
		words: h.words.map(({ word, means }) => ({ word, means: curly(mana(means)) })),
		lid: lid(key, later)
	};
}

/** The eight decks in the set. */
export const decks = IN_THE_SET.map((d) => build(d, false));
/** The later adds: wired in after the eight, not part of the set yet. */
export const laterDecks = LATER.map((d) => build(d, false, true));
/** The four that were cut. They might come back some day. */
export const cutDecks = CUT.map((d) => build(d, true));
/** The eight and the four that were cut: every deck the computer's games and the data page know. */
export const allDecks = [...decks, ...cutDecks];
/** Every deck with a page on the site, in the front page's order: the eight, the later adds, the cut. */
export const everyDeck = [...decks, ...laterDecks, ...cutDecks];

if (everyDeck.length !== Object.keys(howto).length) throw new Error("the site's decks must be the decks in howto.json");

/** A deck by its address on the site, or by its key in the data. */
export const deck = (id) => everyDeck.find((d) => d.slug === id) ?? everyDeck.find((d) => d.key === id);
export const colourNames = (d) => d.colours.map((c) => COLOURS[c]).join(' and ');
