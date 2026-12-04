// The how-to-play pages (the operator, 3 December 2026: "add a 'how to play magic' page, look up references and
// resources for how others teach it and stay on them"; two pages, one for the new player and one for the friend who
// teaches, the worked example on the mice). Their order follows the teaching order Wizards' own material uses: the
// goal, mana and lands, the kinds of card, a turn, combat, and the stack last (workspace
// decisions/2026-12-04-1822-burrow-how-to-play-page.md has the sources).
import mice from './lists/mice.json';

const SCRY = (id) => `https://cards.scryfall.io/normal/front/${id[0]}/${id[1]}/${id}.jpg`;

/** A mice card's picture as the site shows it in the list: as printed where the site keeps that, else its official printing. */
export function pic(name) {
	const all = [...mice.commanders, ...mice.groups.flatMap((g) => g.cards), ...mice.sideboard];
	const c = all.find((x) => x.name === name);
	if (!c) throw new Error(`not in the mice's list: ${name}`);
	if (c.art?.file) return c.art.file;
	if (c.img) return c.img;
	if (c.lands?.length) return SCRY(c.lands[0].print);
	throw new Error(`no picture for ${name}`);
}

/** The mice's first four turns, a hand that could happen, each turn with the cards it shows. */
export const turns = [
	{
		title: 'Before the game',
		cards: ['Mabel, Heir to Cragflame'],
		text: [
			'Mabel waits beside you, face up, in the command zone. She isn’t in your hand, and she can’t be drawn: she is always there to cast.',
			'You draw seven: a Mountain, a Plains, Command Tower, Heartfire Hero, Nettle Guard, Mabel’s Mettle and Sword of the Squeak. Three lands and cheap cards: keep it.'
		]
	},
	{
		title: 'Turn 1',
		cards: ['Mountain', 'Heartfire Hero'],
		text: [
			'Draw a card. Play the Mountain, tap it for {R}, and cast Heartfire Hero, a 1/1.',
			'It can’t attack yet: a creature has to wait until your next turn. Say “done” and the next player goes.'
		]
	},
	{
		title: 'Turn 2',
		cards: ['Plains', 'Nettle Guard'],
		text: [
			'Draw, then play the Plains. Tap both lands for {1}{W} and cast Nettle Guard, a 3/1.',
			'Heartfire Hero has waited a turn, so it attacks. Pick an opponent: nobody has a creature to block with, so they lose 1 life. Nettle Guard waits.'
		]
	},
	{
		title: 'Turn 3',
		cards: ['Command Tower', 'Mabel, Heir to Cragflame'],
		text: [
			'Play Command Tower: it taps for either of your colours. Three lands pay {1}{R}{W}: cast Mabel from the command zone.',
			'Her text makes your other mice bigger: Heartfire Hero is a 2/2 now, Nettle Guard a 4/2. She also makes Cragflame, an Equipment token. Attack with the Hero and the Guard; Mabel is new, so she waits.'
		]
	},
	{
		title: 'Turn 4',
		cards: ["Mabel's Mettle", 'Heartfire Hero'],
		text: [
			'Play a land you drew. Pay {2} to equip Cragflame to Mabel: haste, so she can attack at once. Keep two lands untapped.',
			'Attack with Mabel and Heartfire Hero. An opponent blocks the Hero with a 3/3. Now, before damage, cast Mabel’s Mettle, an instant, for {1}{W}: the Hero gets +2/+2, and being targeted gives it a +1/+1 counter too. It hits as a 5/5, wins the fight and lives.'
		]
	}
];

/** Further reading, each loaded and read on 4 December 2026. */
export const reading = [
	['How to Play', 'Wizards of the Coast', 'https://magic.wizards.com/en/gameplay/how-to-play', 'The official basics in four steps: setting up, casting spells, a turn, combat.'],
	['Commander', 'Wizards of the Coast', 'https://magic.wizards.com/en/formats/commander', 'The official page for the way these decks play: the command zone, 40 life, commander damage.'],
	['EDH Rules: How to Play Commander', 'EDHREC', 'https://edhrec.com/articles/edh-rules-how-to-play-commander', 'The Commander rules in plain words, with the free first mulligan.'],
	['How to Be New at Threat Assessment', 'EDHREC', 'https://edhrec.com/articles/how-to-be-new-at-threat-assessment-in-commander', 'Who to attack in a four-player game, and why life totals mislead.'],
	['Manners Matters', 'Star City Games', 'https://articles.starcitygames.com/articles/manners-matters/', 'Table manners: saying what you do, keeping turns moving, scooping.'],
	['Keyword glossary', 'Wizards of the Coast', 'https://magic.wizards.com/en/keyword-glossary', 'What each keyword on a card means, when the reference card runs out.']
];

/** For the friend who teaches: the guides the teaching page draws on. */
export const teaching = [
	['5 Tips for Teaching Magic', 'Gavin Verhey, Wizards of the Coast', 'https://wpn.wizards.com/en/news/gavin-verhey-5-tips-teaching-magic', 'The goal first, then mana, then combat; open hands; take-backs.'],
	['How to Teach Magic', 'Wizards of the Coast, 2017', 'https://magic.wizards.com/en/news/feature/how-teach-magic-2017-08-31', 'The order to teach in, and why the stack can wait.'],
	['An Educator’s Guide to Teaching Magic', 'EDHREC', 'https://edhrec.com/articles/an-educators-guide-to-teaching-magic-the-gathering/', 'A staged path from the basics to Commander; tell the table someone is learning.'],
	['How to Be a Veteran Commander Player Around Newbies', 'EDHREC', 'https://edhrec.com/articles/how-to-be-a-veteran-commander-player-around-newbies', 'What the experienced players at the table can do.'],
	['Teaching Magic', 'Star City Games', 'https://articles.starcitygames.com/articles/teaching-magic/', 'Patience, one tip at a time, and not playing their turn for them.'],
	['5 Tips for Teaching Magic', 'Card Kingdom', 'https://blog.cardkingdom.com/five-tips-for-teaching-magic/', 'Permission to be confused, and finding what they enjoy.'],
	['Ten Beginner Mistakes', 'Wizards of the Coast, 2007', 'https://magic.wizards.com/en/news/feature/ten-beginner-mistakes-2007-07-14', 'What new players get wrong, from not attacking to blocking too much.'],
	['Introducing Commander Brackets', 'Wizards of the Coast', 'https://magic.wizards.com/en/news/announcements/introducing-commander-brackets-beta', 'The talk before a game about how strong the decks are.']
];
