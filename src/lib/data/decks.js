// The decks of the Burrow: the eight in the set, the later adds and the one that was cut. What the site says about each,
// joined to its how-to text and its lid drawing. README.md says where howto.json and lids/ come from.
import howto from './howto.json';
// The second commander's full plan, in the how-to card's shape, for each of the sixteen printed decks, as its second how-to
// card prints it (tools/commander-print/howto/second.json in the workspace repo). A deck added later without one shows
// the one-line plan in its list's `second` instead.
import secondPlans from './second.json';

const svgs = import.meta.glob('./lids/*.svg', { query: '?raw', import: 'default', eager: true });

/** Whether a card's name in a list shows its picture, from Scryfall, when pointed at or tapped. The operator's call. */
export const CARD_PICTURES = true;

export const COLOURS = { W: 'white', U: 'blue', B: 'black', R: 'red', G: 'green' };

// In the order they appear on the page: the name on the lid, the colours (as the five orbs),
// and one line a newcomer can hold in their head.
// The eight as the operator set them on 1 December 2026: "push bears and cats to later and replace them with lizards and
// turtles. That gives every deck a range of ways to be played" (`EIGHT` in tools/commander-print/fetch.py in the workspace repo).
const IN_THE_SET = [
	['frogs', 'The frogs', 'GU', 'Frogs that hop out of the pond and back in, to do their trick again.'],
	['bello', 'The raccoons', 'RG', 'Raccoons whose furniture comes alive, but only on your turn.'],
	['mice', 'The mice', 'RW', 'Brave mice and a legendary sword.'],
	['otters', 'The otters', 'UR', 'Otters, and every spell you cast that is not a creature makes them bigger.'],
	['squirrels', 'The squirrels', 'BG', 'Every token you make brings a squirrel with it.'],
	['fox', 'The foxes', 'W', 'One fox wearing every enchantment in the deck.'],
	['lizards', 'The lizards', 'BR', 'Lizards that poke every opponent, every turn, and grow from it.'],
	['turtles', 'The turtles', 'GU', 'Turtles too tough to kill, and the toughest one hits hardest.']
];

// The later adds: decks wired into the print path after the eight, not part of the set (`LATER_SET` in fetch.py). The
// wolves, rabbits, lizards and turtles were named on 30 November 2026, the diggers that evening; on 1 December the bears
// and cats moved here from the eight (and the lizards and turtles went the other way), and the bats, birds and rats came
// back from the cut, built as side decks. The lines of the decks new to the site are first drafts, from their how-to cards.
const LATER = [
	['bears', 'The bears', 'G', "A forest’s worth of bears. Each new one makes another bigger, or picks a fight."],
	['cats', 'The cats', 'GW', 'An army of cats, and one of them always pounces harder.'],
	['wolves', 'The wolves', 'RGW', 'A pack of wolves led by Voja, drawing a card for every wolf each time he attacks.'],
	['rabbits', 'The rabbits', 'GW', 'Rabbits that multiply, then grow together every time Finneas attacks.'],
	['diggers', 'The diggers', 'RG', 'Badgers and moles who play two lands a turn, and dig up more.'],
	['bats', 'The bats', 'WB', 'Flying bats that drain the table a little with every attack.'],
	['birds', 'The birds', 'WU', 'Almost every creature flies, and the flock attacks every turn.'],
	['rats', 'The rats', 'B', 'A swarm of rats, with one more arriving at every combat.']
];

// How each later add came to be one, under its name on its page.
const LATER_STATUS = {
	bears: 'One of the eight until 1 December 2026, when it moved to the later adds.',
	cats: 'One of the eight until 1 December 2026, when it moved to the later adds.',
	bats: 'Cut on 28 November 2026, and back as a later add on 1 December, rebuilt as a side deck.',
	birds: 'Cut on 28 November 2026, and back as a later add on 1 December, rebuilt as a side deck.',
	rats: 'Cut on 28 November 2026, and back as a later add on 1 December, rebuilt as a side deck.'
};

// The decks whose how-to cards and cards as printed are on this site. Since 1 December 2026 (site-art rebuilt at a9163d3,
// and the how-to cards drawn with `render.py howto eight later`) that is all sixteen the print path prints, and the
// circus's how-to card. A deck added to the print path later shows its how-to text without the card, and has no page of
// every card as it prints, until it is rendered: add it here then.
const SIXTEEN = ['bello', 'fox', 'frogs', 'mice', 'otters', 'squirrels', 'lizards', 'turtles', 'bears', 'cats', 'wolves', 'rabbits', 'diggers', 'bats', 'birds', 'rats'];
const HOWTO_CARD = new Set([...SIXTEEN, 'circus']);
const PRINTED = new Set(SIXTEEN);
// The decks with a picture of their own for links shared elsewhere (static/og/<slug>.jpg); the rest use the site's.
const OG = new Set(['bats', 'bears', 'birds', 'cats', 'circus', 'fox', 'frogs', 'mice', 'otters', 'bello', 'rats', 'squirrels']);

// The one that was cut (28 November 2026), and why. It is on record in the operator's workspace repo; check there before changing it.
// The bats, birds and rats were cut with it, and came back as later adds on 1 December 2026.
const CUT = [
	[
		'circus',
		'The circus',
		'BR',
		'Performers who are worth more leaving the stage than staying on it.',
		[
			'The circus was the least critter of the twelve: a troupe of devils, and the one deck with no animal leading it.',
			'The computer could not play it, so there are no numbers to say how it would have done.'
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

// The second commander's few words, shown under the deck's name while the second leads its page (the operator, 1 December
// 2026: "there need to be different taglines for the different commanders also"). First drafts written for the site from
// each commander's plan, for him to approve. Every deck with a second commander has one.
const SECOND_TAGLINE = {
	bello: 'More raccoons, more mana.',
	fox: 'Nothing gets through the fur.',
	frogs: 'Bigger spells, bigger frog.',
	mice: 'Strength in numbers.',
	otters: 'Twice the splash.',
	squirrels: 'One becomes two.',
	lizards: 'What’s yours is ours.',
	turtles: 'Put down roots.',
	bears: 'Bigger bears, sooner.',
	cats: 'Every pounce leaves its mark.',
	wolves: 'A friend in every fight.',
	rabbits: 'Twice as big every hop.',
	diggers: 'Go on, block him.',
	bats: 'Every loss is their loss.',
	birds: 'Wings up, every turn.',
	rats: 'Lose one, gain a swarm.'
};

// The second commander's one line, shown under the deck's name in place of the deck's own line while the second leads its
// page (the operator, 2 December 2026: "the hero description has to also change when you switch the commander"). First
// drafts written for the site from each second commander's plan (second.json), in the lines' voice, for him to approve.
const SECOND_LINE = {
	bello: 'Every raccoon is mana for Muerra, and big turns pay you back.',
	fox: 'Foxes start at 40 life, and nothing hurts them once Rune-Tail flips.',
	frogs: 'Big spells grow Berta, and she turns the spare mana into Fractals.',
	mice: 'A crowd of mice arriving at once, and Mabel grows each one.',
	otters: 'The first spell of each kind is cast twice, if an opponent draws for it.',
	squirrels: 'Tokens become mana, and Hazel copies one every turn.',
	lizards: 'Outlaw lizards that cast spells from an opponent’s own deck.',
	turtles: 'A wall of turtles, and a card and a land each time Gretchen is paid.',
	bears: 'Big bears that cost less, and charge together.',
	cats: 'Cats pumped before combat keep the growth for good.',
	wolves: 'Every wolf that arrives picks a fight, and Voja comes first.',
	rabbits: 'Counters on rabbits, and they double every time one attacks.',
	diggers: 'An 8/4 mole that gets another combat every time he is blocked.',
	bats: 'Small bats that hurt every opponent when they die.',
	birds: 'Every bird attacks, and Kangee makes them hit harder.',
	rats: 'Rats that only black creatures can block, and more of them every turn.'
};

// The heading over the cut deck's reasons. A draft written for the site, in the taglines' voice.
const WHY_TITLE = {
	circus: 'Not an animal in the ring'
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

/** A commander's plan as the page shows it: the how-to card's fields, with mana in words and quotes curled. */
function plays(h) {
	return {
		commander: curly(h.commander),
		plan: curly(mana(h.plan)),
		eachTurn: h.each_turn.map((t) => curly(mana(t))),
		lookFor: h.look_for.map(({ card, why }) => ({ card: curly(card), why: curly(mana(why)) })),
		remember: h.remember.map((t) => curly(mana(t))),
		words: h.words.map(({ word, means }) => ({ word, means: curly(mana(means)) }))
	};
}

/**
 * The two commanders' names for a switch's buttons: each up to its comma ("Muerra", "Bello"), or both whole where
 * that would read the same ("Mabel, Heir to Cragflame" and "Mabel, Valley Hero").
 */
export function switchNames(first, second) {
	const cut = (n) => n.split(',')[0];
	return cut(first) === cut(second) ? [curly(first), curly(second)] : [curly(cut(first)), curly(cut(second))];
}

function build([key, name, colours, line, why], cut, later = false) {
	const h = howto[key];
	if (!h) throw new Error(`no how-to text for ${key}`);
	return {
		key,
		slug: SLUG[key] ?? key,
		name,
		tagline: TAGLINE[key],
		secondTagline: SECOND_TAGLINE[key] ?? null,
		secondLine: SECOND_LINE[key] ?? null,
		whyTitle: WHY_TITLE[key] ?? null,
		line,
		cut,
		later,
		status: later ? (LATER_STATUS[key] ?? 'A side deck, wired in after the eight. It is not part of the set yet.') : null,
		howtoCard: HOWTO_CARD.has(key),
		printed: PRINTED.has(key),
		og: OG.has(key),
		why: why ?? [],
		colours: [...colours],
		...plays(h),
		// the second commander's full plan, where one is written; null for a later add and the cut
		secondPlan: secondPlans[key] ? plays(secondPlans[key]) : null,
		lid: lid(key, later)
	};
}

/** The eight decks in the set. */
export const decks = IN_THE_SET.map((d) => build(d, false));
/** The later adds: wired in after the eight, not part of the set yet. */
export const laterDecks = LATER.map((d) => build(d, false, true));
/** The one that was cut. */
export const cutDecks = CUT.map((d) => build(d, true));
/** The eight and the cut. */
export const allDecks = [...decks, ...cutDecks];
/** The decks with a page of every card as it prints. */
export const printedDecks = [...decks, ...laterDecks].filter((d) => d.printed);
/** Every deck with a page on the site, in the front page's order: the eight, the later adds, the cut. */
export const everyDeck = [...decks, ...laterDecks, ...cutDecks];

if (everyDeck.length !== Object.keys(howto).length) throw new Error("the site's decks must be the decks in howto.json");
for (const d of printedDecks) if (!d.secondTagline) throw new Error(`no second commander's tagline for ${d.key}`);
for (const d of printedDecks) if (!d.secondLine) throw new Error(`no second commander's line for ${d.key}`);
for (const d of printedDecks) if (!d.secondPlan) throw new Error(`no second commander's plan for ${d.key} in second.json`);
for (const key of Object.keys(secondPlans).filter((k) => !k.startsWith('_')))
	if (!everyDeck.some((d) => d.key === key)) throw new Error(`second.json has a plan for ${key}, which the site does not show`);

/** A deck by its address on the site, or by its key in the data. */
export const deck = (id) => everyDeck.find((d) => d.slug === id) ?? everyDeck.find((d) => d.key === id);
export const colourNames = (d) => d.colours.map((c) => COLOURS[c]).join(' and ');
