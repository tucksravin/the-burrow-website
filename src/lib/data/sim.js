// The computer's games, as the site shows them. sim.json is written by tools/export_sim.py from the operator's
// workspace repo; a new run appears here, on /data and on the deck pages without any change to this file.
import sim from './sim.json';
import { allDecks } from './decks.js';

export const EVEN = 0.25;
export const runs = sim.runs;

// what the lists are called in the sim, by the first word after the deck's key
const VARIANT = { '': 'all-animal list', up: 'stronger list' };

/** What to call one list of one run: its deck, and which version of the deck it is. */
export function label(row) {
	if (row.list === 'alela') return { name: 'The faeries', variant: 'my own deck, for comparison' };
	const d = allDecks.find((x) => x.key === row.deck);
	// the deck's key may itself hold a hyphen, so the suffix is what follows the key, not what follows the first hyphen
	const suffix = row.list.startsWith(row.deck) ? row.list.slice(row.deck.length + 1) : row.list.split('-').slice(1).join('-');
	return { name: d?.name ?? row.list, variant: VARIANT[suffix] ?? VARIANT[suffix.split('-')[0]] ?? `the “${suffix}” list`, deck: d };
}

/** Is this the list that goes in the deck's sleeve? */
export const inSleeve = (row) => standing(row) === 'in' && sim.sleeve[row.deck] === row.list;

/** Whether the deck is one of the eight, was cut, or is not part of the set at all. */
export function standing(row) {
	const d = allDecks.find((x) => x.key === row.deck);
	return !d ? 'outside' : d.cut ? 'cut' : 'in';
}

/** True when the exact list in a deck's sleeve was played in some run. Sleeves change after a run; then no row is theirs. */
export const sleeveMeasured = (key) => runs.some((run) => run.rows.some((r) => r.deck === key && inSleeve(r)));

/** Every result a deck has, newest run first. */
export const resultsFor = (key) =>
	runs.map((run) => ({ run, rows: run.rows.filter((r) => r.deck === key) })).filter((x) => x.rows.length);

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
