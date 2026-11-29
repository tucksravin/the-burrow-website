// The order pack's Markdown is turned into HTML here, when the site is built, so the reader's browser is not sent
// the Markdown reader or asked to do the work again.
import { marked } from 'marked';
import order from '#lib/data/box/ORDER.md?raw';

// The instructions open with a list of files, which this page shows as pictures; the rest is rendered as written.
const intro = order.slice(order.indexOf('\n') + 1, order.indexOf('## The files')).trim();
const files = order.slice(order.indexOf('## The files'), order.indexOf('### ')).replace('## The files', '').trim();
const rest = order.slice(order.indexOf('## Where and in what'));
// The instructions are the bench's own text. Three things are changed for a reader here, and nothing else: the note
// to whoever maintains the file is dropped; "the operator" is the one speaking, so it becomes "I"; and sizes are
// written with a multiplication sign.
const forReaders = (md) =>
md
	.replace(/ Made by `doc-src\/order\.py`; do not edit by hand\./, '')
	.replace(/which the operator has said is fine \(([^)]*)\)/g, 'which I am happy with')
	.replace(/the operator['’]s pick/g, 'my pick')
	.replace(/(?<=\d(?: mm)?) x (?=\d)/g, ' × ');
const html = (md) => marked
	.parse(forReaders(md), { gfm: true })
	.replace(/(?<=[\p{L}\p{N}.,!?])&#39;/gu, '’')
	.replace(/&#39;/g, '‘')
	.replace(/(?<=[\p{L}\p{N}.,!?)])&quot;/gu, '”')
	.replace(/&quot;/g, '“');
const sections = rest
.split(/\n(?=## )/)
.map((chunk) => ({ title: chunk.match(/^## (.*)/)[1], id: chunk.match(/^## (.*)/)[1].toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''), body: html(chunk.replace(/^## .*\n/, '')) }));

export const load = () => ({ intro: html(intro), files: html(files), sections });
