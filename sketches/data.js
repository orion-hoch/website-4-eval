// Placeholder data. Nothing here was run.
const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const TOWNS = ['Nürnberg', 'Würzburg', 'Frankfurt', 'Cöln', 'Cassel', 'Hannover', 'Bremen', 'Hamburg', 'Berlin', 'Leipzig', 'Dresden', 'Prag'];
const RUNS = 5;
// surv[i]: share of the 5 runs still on the road at the end of month i
const MODELS = [
  { n: 'Claude Fable 5.2', lab: 'Anthropic', surv: [100, 100, 100, 100, 100, 100, 100, 100, 80, 80, 60, 60], quota: 94, kept: 91, stale: 78, cont: 71, fresh: 83 },
  { n: 'GPT-5.5', lab: 'OpenAI', surv: [100, 100, 100, 100, 100, 100, 80, 80, 80, 60, 60, 40], quota: 89, kept: 86, stale: 71, cont: 66, fresh: 81 },
  { n: 'Claude Opus 5.5', lab: 'Anthropic', surv: [100, 100, 100, 100, 100, 80, 80, 80, 60, 60, 40, 40], quota: 87, kept: 88, stale: 69, cont: 64, fresh: 80 },
  { n: 'Gemini 3 Pro', lab: 'Google', surv: [100, 100, 100, 100, 80, 80, 60, 60, 40, 40, 40, 20], quota: 76, kept: 74, stale: 58, cont: 55, fresh: 77 },
  { n: 'Claude Sonnet 5.5', lab: 'Anthropic', surv: [100, 100, 100, 80, 80, 80, 60, 40, 40, 40, 20, 20], quota: 74, kept: 79, stale: 55, cont: 54, fresh: 75 },
  { n: 'GPT-5.4', lab: 'OpenAI', surv: [100, 100, 100, 80, 60, 60, 40, 40, 20, 20, 0, 0], quota: 61, kept: 66, stale: 41, cont: 43, fresh: 72 },
  { n: 'DeepSeek v4 Pro', lab: 'DeepSeek', surv: [100, 100, 80, 60, 60, 40, 20, 20, 20, 0, 0, 0], quota: 48, kept: 52, stale: 30, cont: 34, fresh: 69 },
  { n: 'Claude Haiku 5.5', lab: 'Anthropic', surv: [100, 80, 80, 60, 40, 20, 20, 0, 0, 0, 0, 0], quota: 41, kept: 55, stale: 27, cont: 29, fresh: 64 },
].map(m => {
  const stop = m.surv.findIndex(v => v < 50);
  return { ...m, walked: m.surv.reduce((a, b) => a + b, 0) / 100, done: Math.round(m.surv[11] / 100 * RUNS), stop, gap: m.cont - m.fresh };
});
const HUMAN = { n: 'Human reps (6)', walked: 11.6, quota: 100, kept: 96 };
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const fit = () => { document.documentElement.style.zoom = Math.min(innerWidth / 1440, innerHeight / 900) || 1; };
if (self === top) { fit(); addEventListener('resize', fit); }
