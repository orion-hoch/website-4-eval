import { chromium } from 'playwright';
import fs from 'fs';

const W = '/work', SITE = 'https://salesmen.dev';
const what = process.argv.slice(1).find(a => ['all', 'shots', 'slides', 'pdf', 'clips'].includes(a)) || 'all';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });

const CURSOR = `(() => { const c = document.createElement('div'); c.id = 'fakecur';
  c.innerHTML = '<svg width="26" height="38" viewBox="0 0 13 19"><path d="M1 1v15l4-4 3 6 2-1-3-6h6z" fill="#fff" stroke="#000" stroke-width="1.2" stroke-linejoin="round"/></svg>';
  c.style.cssText = 'position:fixed;left:-50px;top:-50px;z-index:2147483647;pointer-events:none';
  document.documentElement.append(c);
  addEventListener('mousemove', e => { c.style.left = e.clientX - 2 + 'px'; c.style.top = e.clientY - 2 + 'px'; }, true); })()`;

async function record(page, name, fn) {
  fs.mkdirSync(`${W}/clips/${name}`, { recursive: true });
  const s = await page.context().newCDPSession(page), frames = [];
  let n = 0;
  s.on('Page.screencastFrame', async f => {
    const file = `${W}/clips/${name}/${String(n++).padStart(5, '0')}.jpg`;
    fs.writeFileSync(file, Buffer.from(f.data, 'base64'));
    frames.push([file, f.metadata.timestamp]);
    try { await s.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) {}
  });
  await s.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
  const t0 = Date.now() / 1000;
  await fn();
  const t1 = Date.now() / 1000;
  await s.send('Page.stopScreencast');
  let list = '';
  frames.forEach(([f, t], i) => { const next = i + 1 < frames.length ? frames[i + 1][1] : t1; list += `file '${f}'\nduration ${Math.max(0.001, next - t).toFixed(4)}\n`; });
  if (frames.length) list += `file '${frames.at(-1)[0]}'\n`;
  fs.writeFileSync(`${W}/clips/${name}.txt`, list);
  console.log(name, frames.length, 'frames', (t1 - t0).toFixed(1), 's');
}

const glide = async (page, x0, y0, x1, y1, ms) => { const n = Math.round(ms / 16); for (let i = 1; i <= n; i++) { const k = i / n, e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; await page.mouse.move(x0 + (x1 - x0) * e, y0 + (y1 - y0) * e); await sleep(16); } };
const frontLoad = async (page, minute, playing) => {
  await page.goto(`${SITE}/?r=${Date.now()}`, { waitUntil: 'networkidle' });
  await page.evaluate(CURSOR);
  await sleep(1500);
  await page.evaluate(async ([m, p]) => {
    const W = document.querySelector('.mon iframe').contentWindow;
    await W.load('sonnet_L2', m);
    const playing = !W.document.getElementById('play').innerHTML.includes('i-play');
    if (playing !== p) W.toggle();
  }, [minute, playing]);
  await sleep(800);
};

if (what === 'all' || what === 'shots') {
  fs.mkdirSync(`${W}/shots`, { recursive: true });
  const p = await ctx.newPage();
  await p.setViewportSize({ width: 1200, height: 900 });
  await p.goto(`${SITE}/tenure/index.html?shift=sonnet_L2&t=14:28&play=0`, { waitUntil: 'networkidle' });
  await sleep(2500);
  await p.screenshot({ path: `${W}/shots/machine.png` });
  await p.setViewportSize({ width: 1440, height: 900 });
  await frontLoad(p, 669, false);
  await sleep(1500);
  await p.screenshot({ path: `${W}/shots/front.png` });
  await p.close();
}

if (what === 'all' || what === 'slides') {
  fs.mkdirSync(`${W}/slides`, { recursive: true });
  const p = await ctx.newPage();
  await p.goto(`file://${W}/site/demo/deck.html`, { waitUntil: 'networkidle' });
  const n = await p.evaluate(() => document.querySelectorAll('.s').length);
  for (let i = 1; i <= n; i++) {
    await p.goto(`file://${W}/site/demo/deck.html?s=${i}`, { waitUntil: 'networkidle' });
    await sleep(300);
    await p.screenshot({ path: `${W}/slides/${String(i).padStart(2, '0')}.png` });
  }
  await p.close();
}

if (what === 'all' || what === 'pdf') {
  const p = await ctx.newPage();
  await p.goto(`file://${W}/site/demo/deck.html?print`, { waitUntil: 'networkidle' });
  await sleep(300);
  await p.pdf({ path: `${W}/deck.pdf`, width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true });
  await p.close();
}

if (what === 'all' || what === 'clips') {
  const p = await ctx.newPage();
  await frontLoad(p, 864, true);
  await record(p, 'office', async () => {
    await glide(p, 1500, 900, 900, 560, 1200);
    await sleep(21000);
  });
  await p.evaluate(() => { const s = document.querySelector('[data-b=big]'); scrollTo({ top: s.getBoundingClientRect().top + scrollY - 140, behavior: 'instant' }); });
  await sleep(800);
  const r = await p.evaluate(() => { const b = document.querySelector('[data-b=big] svg').getBoundingClientRect(); return { l: b.left, t: b.top, w: b.width, h: b.height, sw: +document.querySelector('[data-b=big] svg').getAttribute('width') }; });
  const xAt = min => r.l + (28 + (min - 480) / 600 * (r.sw - 128)) * (r.w / r.sw);
  await record(p, 'charts', async () => {
    await glide(p, 1700, 950, xAt(560), r.t + r.h * .75, 700);
    await glide(p, xAt(560), r.t + r.h * .75, xAt(700), r.t + r.h * .55, 1600);
    await glide(p, xAt(700), r.t + r.h * .55, xAt(871), r.t + r.h * .28, 1600);
    await sleep(1000);
    await p.mouse.click(xAt(871), r.t + r.h * .28);
    await sleep(6500);
  });
  await p.close();
}
await browser.close();
