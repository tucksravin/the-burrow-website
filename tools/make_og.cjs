// Draw the pictures a link shows when it is texted or posted: static/og.jpg for the site and
// static/og/<deck>.jpg for each deck, 1200 x 630. Needs Playwright with Chromium (not a dependency of the site).
//
//   usage: node tools/make_og.cjs        (from the repo's root, after npm install)
//
// The decks' names, colours and taglines are read from src/lib/data/decks.js, so run it again when one changes.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.dirname(__dirname);
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const font = (p) => 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'node_modules', p)).toString('base64');

const src = read('src/lib/data/decks.js');
const rows = [...src.matchAll(/\n\t\[\n?\s*'(\w+)',\s*\n?\s*(['"])(.*?)\2,\s*\n?\s*'([WUBRG]+)'/g)].map((m) => ({ key: m[1], name: m[3], colours: m[4] }));
const tag = Object.fromEntries([...src.slice(src.indexOf('const TAGLINE'), src.indexOf('};', src.indexOf('const TAGLINE'))).matchAll(/\t(\w+): '(.*)',/g)].map((m) => [m[1], m[2]]));
const slug = (k) => (k === 'bello' ? 'raccoons' : k);
const ORB = { W: '#f4e7b8', U: '#5cc4d6', B: '#6b625a', R: '#d6502f', G: '#9cc23e' };
const lid = (k) => {
	const s = read(`src/lib/data/lids/${k}.svg`);
	return `<svg viewBox="${s.match(/viewBox="([^"]+)"/)[1]}" fill="currentColor">${(s.match(/<path[^>]*>/g) || []).join('').replaceAll('fill="#000"', '')}</svg>`;
};
const stump = (() => {
	const s = read('src/lib/assets/stump.svg');
	return `<svg viewBox="${s.match(/viewBox="([^"]+)"/)[1]}" fill="currentColor">${(s.match(/<path[^>]*>/g) || []).join('')}</svg>`;
})();

const css = `
@font-face { font-family: F; src: url(${font('@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2')}); font-weight: 100 900; }
@font-face { font-family: F; font-style: italic; src: url(${font('@fontsource-variable/fraunces/files/fraunces-latin-full-italic.woff2')}); font-weight: 100 900; }
@font-face { font-family: N; src: url(${font('@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2')}); font-weight: 200 800; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; color: #f6e9c9; font-family: N, serif; display: grid; align-items: center; padding: 0 80px; }
h1 { font-family: F, serif; font-weight: 300; font-variation-settings: "SOFT" 100, "WONK" 1; letter-spacing: -0.02em; line-height: 0.95; }
.eyebrow { font-size: 22px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #d8c07a; margin-bottom: 18px; }
.mark { display: flex; align-items: center; gap: 12px; font-family: F, serif; font-size: 30px; font-variation-settings: "SOFT" 100, "WONK" 1; color: #f6e9c9; position: absolute; left: 80px; bottom: 44px; }
.mark svg { width: 54px; height: 54px; color: #d8c07a; }
.orbs { display: flex; gap: 10px; position: absolute; right: 80px; bottom: 56px; }
.orbs i { width: 22px; height: 22px; border-radius: 50%; border: 2px solid #0b0805; box-shadow: inset 3px 3px 4px rgba(255,255,255,.5), inset -3px -3px 4px rgba(0,0,0,.25); }`;

const site = `<style>${css}
body { background: radial-gradient(120% 95% at 78% 40%, #3a2613 0%, #2a1a0e 40%, #15100a 80%); }
h1 { font-size: 150px; } .lead { font-size: 36px; line-height: 1.3; max-width: 17em; color: #eadfc4; margin-top: 22px; }
.parade { display: grid; grid-template-columns: repeat(8, 1fr); gap: 22px; align-items: center; position: absolute; left: 80px; right: 80px; bottom: 120px; color: #d8c07a; }
.parade svg { width: 100%; height: 74px; }
main { margin-top: -150px; }</style>
<main><p class="eyebrow">Eight storybook-critter Commander decks</p><h1>The Burrow</h1>
<p class="lead">Magic decks for friends who have never played. One animal each.</p></main>
<div class="parade">${['frogs', 'cats', 'bello', 'mice', 'otters', 'squirrels', 'fox', 'bears'].map(lid).join('')}</div>
<div class="mark">${stump}</div><div class="orbs">${'WUBRG'.split('').map((c) => `<i style="background:${ORB[c]}"></i>`).join('')}</div>`;

const deck = (d) => `<style>${css}
body { background: radial-gradient(120% 95% at 80% 42%, color-mix(in srgb, ${ORB[d.colours[0]]} 26%, #3a2613) 0%, color-mix(in srgb, ${ORB[d.colours.at(-1)]} 13%, #2a1a0e) 40%, #15100a 80%); grid-template-columns: 1.15fr 0.85fr; gap: 40px; }
h1 { font-size: ${d.name.length > 12 ? 96 : 116}px; } .tagline { font-family: F, serif; font-style: italic; font-weight: 350; font-size: ${(tag[d.key] || '').length > 28 ? 40 : 46}px; line-height: 1.15; color: #d8c07a; margin-top: 20px; font-variation-settings: "SOFT" 100, "WONK" 1; }
.art { color: #d8c07a; display: grid; place-items: center; } .art svg { width: 100%; max-height: 380px; }
main { margin-top: -60px; }</style>
<main><p class="eyebrow">The Burrow</p><h1>${d.name}</h1><p class="tagline">${tag[d.key] || ''}</p></main>
<div class="art">${lid(d.key)}</div>
<div class="mark">${stump}<span>The Burrow</span></div><div class="orbs">${d.colours.split('').map((c) => `<i style="background:${ORB[c]}"></i>`).join('')}</div>`;

(async () => {
	if (rows.length !== 12) throw new Error(`expected twelve decks in decks.js, found ${rows.length}`);
	fs.mkdirSync(path.join(root, 'static/og'), { recursive: true });
	const browser = await chromium.launch();
	const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
	const shoot = async (html, file) => {
		await page.setContent(`<!doctype html><meta charset="utf-8">${html}`);
		await page.evaluate(() => document.fonts.ready);
		await page.screenshot({ path: path.join(root, file), type: 'jpeg', quality: 86 });
	};
	await shoot(site, 'static/og.jpg');
	for (const d of rows) await shoot(deck(d), `static/og/${slug(d.key)}.jpg`);
	await browser.close();
	console.log('drew og.jpg and', rows.length, 'deck pictures');
})();
