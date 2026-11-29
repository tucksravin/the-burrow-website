// The computer's games, as the site shows them. sim.json is written by tools/export_sim.py from the operator's
// workspace repo; a new run appears here, on /games and on the deck pages without any change to this file.
import sim from './sim.json';
import { allDecks } from './decks.js';

export const EVEN = 0.25;
export const runs = sim.runs;

const VARIANT = { '': 'all-animal list', up: 'stronger list' };

/** What to call one list of one run: its deck, and which version of the deck it is. */
export function label(row) {
	if (row.list === 'alela') return { name: 'The faeries', variant: 'my own deck, for comparison' };
	const d = allDecks.find((x) => x.key === row.deck);
	const suffix = row.list.split('-').slice(1).join('-');
	return { name: d?.name ?? row.list, variant: VARIANT[suffix] ?? `the “${suffix}” list`, deck: d };
}

/** Is this the list that goes in the deck's sleeve? */
export const inSleeve = (row) => standing(row) === 'in' && sim.sleeve[row.deck] === row.list;

/** Whether the deck is one of the eight, was cut, or is not part of the set at all. */
export function standing(row) {
	const d = allDecks.find((x) => x.key === row.deck);
	return !d ? 'outside' : d.cut ? 'cut' : 'in';
}

/** Every result a deck has, newest run first. */
export const resultsFor = (key) =>
	runs.map((run) => ({ run, rows: run.rows.filter((r) => r.deck === key) })).filter((x) => x.rows.length);

export const pct = (x) => `${Math.round(x * 100)}%`;

/**
 * One list beside the list it was made from, in the same run: the change in win rate in points, and the range that
 * change is good to (95%, the two rates taken as independent). The sim's own lift report reads the runs the same way.
 */
export function change(row, base) {
	const d = row.rate - base.rate;
	const se = Math.sqrt((row.rate * (1 - row.rate)) / row.games + (base.rate * (1 - base.rate)) / base.games);
	const lo = Math.round((d - 1.96 * se) * 100);
	const hi = Math.round((d + 1.96 * se) * 100);
	return { points: Math.round(d * 100), lo, hi, verdict: lo > 0 ? 'It helped.' : hi < 0 ? 'It made things worse.' : 'Not shown either way.' };
}
