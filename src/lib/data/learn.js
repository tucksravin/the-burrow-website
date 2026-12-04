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
export function pic(name, size = 'normal') {
	const all = [...mice.commanders, ...mice.groups.flatMap((g) => g.cards), ...mice.sideboard, ...(mice.tokens ?? [])];
	const c = all.find((x) => x.name === name);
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
		cards: ['Mabel, Heir to Cragflame', 'Cragflame'],
		text: [
			'Play Command Tower: it taps for either of your colours. Three lands pay {1}{R}{W}: cast Mabel from the command zone.',
			'Her card makes your other mice bigger: Heartfire Hero is a 2/2 now, Nettle Guard a 4/2. She also makes Cragflame, an Equipment token. Attack with the Hero and the Guard; nobody blocks, so that’s 6 damage. Mabel is new, so she waits.'
		]
	},
	{
		title: 'Turn 4',
		cards: ["Mabel's Mettle", 'Heartfire Hero'],
		text: [
			'Draw a second Mountain and play it. Mabel waited last turn, so she can attack now. Tap the two Mountains for {2} and equip Cragflame to her: she is a 4/4 with trample, and vigilance, so attacking won’t tap her. Keep the Plains and Command Tower untapped.',
			'Attack with Mabel and Heartfire Hero; Nettle Guard stays home to block. An opponent blocks the Hero with a 3/3. Now, after blockers are chosen and before damage, cast Mabel’s Mettle, an instant, for {1}{W}. The Hero gets +2/+2, and being targeted gives it a +1/+1 counter, which stays. Its second target is Mabel, for +1/+1. The Hero hits as a 5/5, wins the fight and lives.'
		]
	}
];

/** Further reading for the new player, each loaded and read on 4 December 2026. [title, by, address, what it is] */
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
	['Verhey', 'How to Teach Magic', 'Gavin Verhey, Wizards of the Coast, 2017', 'https://magic.wizards.com/en/news/feature/how-teach-magic-2017-08-31', 'The order to teach in, open hands, and why the stack can wait. His 2018 “5 Tips for Teaching Magic” is the short version.'],
	['EDHREC', 'An Educator’s Guide to Teaching Magic', 'EDHREC', 'https://edhrec.com/articles/an-educators-guide-to-teaching-magic-the-gathering/', 'A staged path from the basics to Commander; tell the table someone is learning.'],
	['EDHREC', 'How to Be a Veteran Commander Player Around Newbies', 'EDHREC', 'https://edhrec.com/articles/how-to-be-a-veteran-commander-player-around-newbies', 'What the experienced players at the table can do.'],
	['Star City Games', 'Teaching Magic', 'Reid Duke, Star City Games', 'https://articles.starcitygames.com/articles/teaching-magic/', 'Patience, small tips, praise, and not playing their turn for them.'],
	['Card Kingdom', '5 Tips for Teaching Magic', 'Card Kingdom', 'https://blog.cardkingdom.com/five-tips-for-teaching-magic/', 'Permission to be confused, and finding what they enjoy.'],
	['Wizards, 2007', 'Ten Beginner Mistakes', 'Wizards of the Coast, 2007', 'https://magic.wizards.com/en/news/feature/ten-beginner-mistakes-2007-07-14', 'What new players get wrong, from not attacking to blocking too much.'],
	['Star City Games', 'Manners Matters', 'Star City Games', 'https://articles.starcitygames.com/articles/manners-matters/', 'The talk before a game about what kind of game everyone wants.'],
	['Wizards', 'Introducing Commander Brackets', 'Wizards of the Coast', 'https://magic.wizards.com/en/news/announcements/introducing-commander-brackets-beta', 'Words for how strong the decks at a table are.'],
	['PlayGroup', 'How to Play Commander: Rules and Your First Game', 'PlayGroup', 'https://playgroup.gg/commander/how-to-play', 'Turn order, commander damage, and how long games take, from games logged with its own tools.']
];
