import { error } from '@sveltejs/kit';
import { runs } from '#lib/data/sim.js';

// One page for each finished run, at /data/<run>. All are built ahead of time; a new run in sim.json gets one by itself.
export const entries = () => runs.map((r) => ({ run: r.name }));

export function load({ params }) {
	if (!runs.some((r) => r.name === params.run)) error(404, 'No such run');
	return { name: params.run };
}
