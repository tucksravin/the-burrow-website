// The computer's games, as the site shows them. sim.json is written by tools/export_sim.py from the operator's
// workspace repo; a new run appears here, on /data, at /data/<run> and on the deck pages without any change to this
// file. What is written about each run is in runs.js.
import sim from './sim.json';
import { everyDeck } from './decks.js';
import { RUN_TEXT } from './runs.js';

export const EVEN = 0.25;
/** Every finished run, newest first. */
export const runs = sim.runs;
/** A run by its name. */
export const run = (name) => runs.find((r) => r.name === name);
/** What is written about a run: its title, why it ran, what it showed. A run with nothing written still shows. */
export const about = (name) => RUN_TEXT[name] ?? {};

// what the lists are called in the sim, by the first word after the deck's key
const VARIANT = { up: 'stronger list', down: 'toned-down list', sim: 'a measuring list, never printed', print: 'as it printed then', bal: 'after its balancing trades' };

/** A commander's short name: "Goreclaw, Terror of Qal Sisma" is Goreclaw. */
export const shortName = (name) => name.split(',')[0];

/**
 * What to call one list of one run: its deck, and which version of the deck it is. Where the list's name alone would
 * mislead in that run (a later add's first list, an older list), runs.js names it.
 */
export function label(row, runName) {
	if (row.list === 'alela') return { name: 'The faeries', variant: 'my own deck, for comparison' };
	const d = everyDeck.find((x) => x.key === row.deck);
	// the deck's key may itself hold a hyphen, so the suffix is what follows the key, not what follows the first hyphen
	const suffix = row.list.startsWith(row.deck) ? row.list.slice(row.deck.length + 1) : row.list.split('-').slice(1).join('-');
	const named = about(runName).names?.[row.list];
	let variant;
	if (named) variant = named;
	else if (row.trades?.second) variant = `led by ${shortName(row.trades.second)}, its second commander`;
	else if (row.prints) variant = 'as it prints';
	else if (suffix === 'art') variant = 'as it printed then';
	else if (suffix === '') variant = d?.later ? 'its own list' : 'all-animal list';
	else variant = VARIANT[suffix] ?? VARIANT[suffix.split('-')[0]] ?? `the “${suffix}” list`;
	return { name: d?.name ?? row.list, variant, deck: d };
}

/** Is this list, card for card and with the same commander, the hundred that prints for its deck today? */
export const inSleeve = (row) => !!row.prints;

/** Whether the deck is one of the eight, a later add, cut, or not part of the Burrow at all. */
export function standing(row) {
	const d = everyDeck.find((x) => x.key === row.deck);
	return !d ? 'outside' : d.cut ? 'cut' : d.later ? 'later' : 'in';
}

/** True when the exact list in a deck's sleeve was played in some run. Sleeves change after a run; then no row is theirs. */
export const sleeveMeasured = (key) => runs.some((run) => run.rows.some((r) => r.deck === key && inSleeve(r)));

/** Every result a deck has, newest run first. */
export const resultsFor = (key) =>
	runs.map((run) => ({ run, rows: run.rows.filter((r) => r.deck === key) })).filter((x) => x.rows.length);

/** A run's day, as the site writes dates: "1 December 2026". */
export const day = (d) => (d ? new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '');

/** Each list beside the list it was measured against in the same run, the biggest gain first. */
export const lifts = (run) =>
	run.rows
		.filter((r) => r.base && run.rows.some((b) => b.list === r.base))
		.map((r) => ({ r, b: run.rows.find((b) => b.list === r.base) }))
		.sort((p, q) => q.r.rate - q.b.rate - (p.r.rate - p.b.rate));

/** Each list led by its second commander beside its deck's own list in the same run, the strongest deck first. A trial package
 * for the second commander has no `was` (it is traded from the package before it) and is left out. */
export const seconds = (run) =>
	run.rows
		.filter((r) => r.trades?.second && r.trades.was && run.rows.some((b) => b.list === r.trades.against))
		.map((r) => ({ r, b: run.rows.find((b) => b.list === r.trades.against) }))
		.sort((p, q) => q.b.rate - p.b.rate);

export const pct = (x) => `${Math.round(x * 100)}%`;

// --- statistics. Each game has one winner among four lists, so a list's wins in n games are read as a binomial count.

const lgamma = (() => {
	const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.001208650973866179, -0.000005395239384953];
	return (x) => {
		let y = x;
		let t = x + 5.5;
		t -= (x + 0.5) * Math.log(t);
		let ser = 1.000000000190015;
		for (const cj of c) ser += cj / ++y;
		return -t + Math.log((2.5066282746310005 * ser) / x);
	};
})();
const logPmf = (k, n, p) => lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1) + k * Math.log(p) + (n - k) * Math.log(1 - p);

/** The standard error of a win rate, as a fraction: sqrt(p(1-p)/n). */
export const se = (row) => Math.sqrt((row.rate * (1 - row.rate)) / row.games);

/**
 * The p-value of a list's wins against an even table: the chance that a truly even deck (25%) would land at least
 * this far from 25% in this many games. Exact binomial, two-sided: every outcome no likelier than the one seen.
 */
export function pEven(row) {
	const seen = logPmf(row.wins, row.games, EVEN);
	let p = 0;
	for (let k = 0; k <= row.games; k++) {
		const l = logPmf(k, row.games, EVEN);
		if (l <= seen + 1e-9) p += Math.exp(l);
	}
	return Math.min(1, p);
}

// the normal curve's two tails beyond z
function twoTail(z) {
	const x = Math.abs(z) / Math.SQRT2;
	const t = 1 / (1 + 0.3275911 * x);
	const erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
	return 1 - erf;
}

/** A p-value as people write it. */
export const pText = (p) => (p < 0.001 ? 'p < 0.001' : `p = ${p < 0.1 ? p.toFixed(3) : p.toFixed(2)}`);
/** A fraction as points, to one decimal: 0.021 is "2.1". */
export const points = (x) => (x * 100).toFixed(1);

/**
 * One list beside the list it was made from, in the same run: the change in win rate in points, its standard error,
 * the range it is good to (95%), and the p-value of a two-proportion z-test that the two rates are the same.
 * The verdict uses one bar, p below 0.05, in either direction.
 * The sim's own lift report reads the runs the same way.
 */
export function change(row, base) {
	const d = row.rate - base.rate;
	const s = Math.sqrt((row.rate * (1 - row.rate)) / row.games + (base.rate * (1 - base.rate)) / base.games);
	const pooled = (row.wins + base.wins) / (row.games + base.games);
	const sp = Math.sqrt(pooled * (1 - pooled) * (1 / row.games + 1 / base.games));
	const p = sp ? twoTail(d / sp) : 1;
	const lo = Math.round((d - 1.96 * s) * 100);
	const hi = Math.round((d + 1.96 * s) * 100);
	return { points: Math.round(d * 100), se: s, p, lo, hi, verdict: p >= 0.05 ? 'Not shown either way.' : d > 0 ? 'It helped.' : 'It made things worse.' };
}
