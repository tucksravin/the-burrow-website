// The how-to-play pages (the operator, 3 December 2026: "add a 'how to play magic' page, look up references and
// resources for how others teach it and stay on them"; two pages, one for the new player and one for the friend who
// teaches, the worked example on the mice). Their order follows the one Wizards' own teaching uses (Gavin Verhey, How to
// Teach Magic, 2017): the goal, mana, the kinds of card, then deal and play, combat once a creature can attack, the
// stack later. The workspace's decisions/2026-12-04-1822-burrow-how-to-play-page.md and -1833-*.md have the sources
// and the five-lens review.
import mice from './lists/mice.json';

const SCRY = (id, size) => `https://cards.scryfall.io/${size}/front/${id[0]}/${id[1]}/${id}.jpg`;

/**
 * A mice card's or token's picture as the deck prints it: as printed where the site keeps that, a basic land in the
 * sleeve's own printing, else the official printing. size is Scryfall's: 'normal' for the page, 'large' for the gallery.
 */
const ALL = [...mice.commanders, ...mice.groups.flatMap((g) => g.cards), ...mice.sideboard, ...(mice.tokens ?? [])];

export function pic(name, size = 'normal') {
	const c = ALL.find((x) => x.name === name);
	if (!c) throw new Error(`not in the mice's list: ${name}`);
	if (c.art?.file) return c.art.file;
	if (c.lands?.length) return SCRY(c.lands[0].print, size);
	if (c.img) return c.img.replace('/normal/', `/${size}/`);
	throw new Error(`no picture for ${name}`);
}

/** The mice's first four turns, a hand that could happen, each turn with the cards it shows. */
export const turns = [
	{
		title: 'Before the game',
		cards: ['Mabel, Heir to Cragflame'],
		text: [
			'Mabel waits beside you, face up, in the command zone. She isn’t in your deck, so she can’t be drawn: she is always there to cast.',
			'You draw seven: a Mountain, a Plains, Command Tower, Heartfire Hero, Nettle Guard, Mabel’s Mettle and Sword of the Squeak (for later). Three lands and cheap cards: keep it.'
		]
	},
	{
		title: 'Turn 1',
		cards: ['Mountain', 'Heartfire Hero'],
		text: [
			'Draw a card: with four players, even whoever goes first draws. Play the Mountain, tap it for {R}, and cast Heartfire Hero, a 1/1.',
			'It can’t attack yet: a new creature waits until your next turn. Say “done”, and the player on your left goes.'
		]
	},
	{
		title: 'Turn 2',
		cards: ['Plains', 'Nettle Guard'],
		text: [
			'Draw, then play the Plains. Tap both lands for {1}{W}, the Mountain’s red paying the {1}, and cast Nettle Guard, a 3/1.',
			'Heartfire Hero has waited its turn, so it can attack. Pick an opponent with no creatures out: they can’t block, so they lose 1 life. Nettle Guard waits.'
		]
	},
	{
		title: 'Turn 3',
		cards: ['Command Tower', 'Mabel, Heir to Cragflame', 'Cragflame'],
		text: [
			'Draw, then play Command Tower: it taps for either of your colours. Three lands pay {1}{R}{W}: cast Mabel from the command zone.',
			'Her card makes your other mice bigger: Heartfire Hero is a 2/2 now, Nettle Guard a 4/2. She also makes Cragflame, an Equipment token. Attack the player across from you with the Hero and the Guard; nobody blocks, so they take 6. Mabel is new, so she waits.'
		]
	},
	{
		title: 'Turn 4',
		cards: ["Mabel's Mettle", 'Heartfire Hero'],
		text: [
			'Draw a second Mountain and play it. Cragflame’s card says “equip {2}”: pay that in your main phase to attach it to a creature. Tap the two Mountains and attach it to Mabel. She is a 4/4 now, with vigilance (attacking won’t tap her), trample and haste. She waited last turn, so she could attack anyway; haste would have let her go on turn 3, had there been mana left to equip.',
			'Keep the Plains and Command Tower untapped. Attack the same player with Mabel and Heartfire Hero; Nettle Guard stays home to block. They block the Hero with a 3/3.',
			'Now, after blockers are chosen and before damage, cast Mabel’s Mettle, an instant, for {1}{W}. It targets, or picks out, two of your creatures: the Hero gets +2/+2, and Mabel +1/+1. The Hero’s own card adds a +1/+1 counter the first time each turn one of your spells targets it. A counter is a marker, and it stays.',
			'The Hero deals 5 to the blocker and takes 3, so the blocker dies and the Hero lives. Mabel, a 5/5 now, isn’t blocked: that player loses 5, and those 5 count as commander damage too.'
		]
	}
];

/** Further reading for the new player, each loaded and read on 3 December 2026 (PT). [title, by, address, what it is] */
export const reading = [
	['How to Play', 'Wizards of the Coast', 'https://magic.wizards.com/en/how-to-play', 'The official basics in four steps: setting up, casting spells, a turn, combat.'],
	['Commander', 'Wizards of the Coast', 'https://magic.wizards.com/en/formats/commander', 'The official page for the way these decks play: the command zone, 40 life, commander damage.'],
	['EDH Rules: How to Play Commander', 'EDHREC', 'https://edhrec.com/articles/edh-rules-how-to-play-commander', 'The Commander rules in plain words, with the free first mulligan.'],
	['How to Be New at Threat Assessment', 'EDHREC', 'https://edhrec.com/articles/how-to-be-new-at-threat-assessment-in-commander', 'Who to attack in a four-player game, and why life totals mislead.'],
	['Manners Matters', 'Star City Games', 'https://articles.starcitygames.com/articles/manners-matters/', 'Agreeing what kind of game you want, keeping turns moving, not leaving early.'],
	['Keyword Glossary', 'Wizards of the Coast', 'https://magic.wizards.com/en/keyword-glossary', 'What each keyword on a card means, when the reference card runs out.']
];

/** For the friend who teaches: the guides the teaching page draws on. [cited as, title, by, address, what it is] */
export const teaching = [
	['Verhey', 'How to Teach Magic', 'Gavin Verhey, Wizards of the Coast, 2017', 'https://magic.wizards.com/en/news/feature/how-teach-magic-2017-08-31', 'The order to teach in, open hands, and why the stack can wait.'],
	['Verhey, 2018', '5 Tips for Teaching Magic', 'Gavin Verhey, Wizards Play Network, 2018', 'https://wpn.wizards.com/en/news/gavin-verhey-5-tips-teaching-magic', 'The short version of the same method.'],
	['EDHREC, teaching', 'An Educator’s Guide to Teaching Magic', 'EDHREC', 'https://edhrec.com/articles/an-educators-guide-to-teaching-magic-the-gathering/', 'A staged path from the basics to Commander; tell the table someone is learning.'],
	['EDHREC, veterans', 'How to Be a Veteran Commander Player Around Newbies', 'EDHREC', 'https://edhrec.com/articles/how-to-be-a-veteran-commander-player-around-newbies', 'What the experienced players at the table can do.'],
	['EDHREC, rules', 'EDH Rules: How to Play Commander', 'EDHREC', 'https://edhrec.com/articles/edh-rules-how-to-play-commander', 'The Commander rules in plain words.'],
	['EDHREC, threats', 'How to Be New at Threat Assessment', 'EDHREC', 'https://edhrec.com/articles/how-to-be-new-at-threat-assessment-in-commander', 'Why life totals mislead.'],
	['Duke', 'Teaching Magic', 'Reid Duke, Star City Games', 'https://articles.starcitygames.com/articles/teaching-magic/', 'Patience, small tips, praise, and not playing their turn for them.'],
	['Tiernan', 'Manners Matters', 'Erik Tiernan, Star City Games, 2016', 'https://articles.starcitygames.com/articles/manners-matters/', 'The talk before a game about what kind of game everyone wants.'],
	['Irving', '5 Tips for Teaching Magic', 'Simon Irving, Card Kingdom, 2018', 'https://blog.cardkingdom.com/five-tips-for-teaching-magic/', 'Permission to be confused, and finding what they enjoy.'],
	['Wizards, 2007', 'Ten Beginner Mistakes', 'Wizards of the Coast, 2007', 'https://magic.wizards.com/en/news/feature/ten-beginner-mistakes-2007-07-14', 'What new players get wrong, from not attacking enough to chump-blocking too much.'],
	['Brackets', 'Introducing Commander Brackets', 'Wizards of the Coast', 'https://magic.wizards.com/en/news/announcements/introducing-commander-brackets-beta', 'Words for how strong the decks at a table are.'],
	['PlayGroup', 'How to Play Commander: Rules and Your First Game', 'PlayGroup', 'https://playgroup.gg/commander/how-to-play', 'Turn order, commander damage, and how long games take, from games logged with its own tools.']
];
