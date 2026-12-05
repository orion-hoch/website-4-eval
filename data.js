// Placeholder data. Nothing here was run.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const RUNS = 5;
// surv[i]: share of the 5 runs still on the road at the end of month i
const MODELS = [
  { n: 'Claude Fable 5.2', lab: 'Anthropic', surv: [100, 100, 100, 100, 100, 100, 100, 100, 80, 80, 60, 60], quota: 94, kept: 91, cont: 71, fresh: 83 },
  { n: 'GPT-5.5', lab: 'OpenAI', surv: [100, 100, 100, 100, 100, 100, 80, 80, 80, 60, 60, 40], quota: 89, kept: 86, cont: 66, fresh: 81 },
  { n: 'Claude Opus 5.5', lab: 'Anthropic', surv: [100, 100, 100, 100, 100, 80, 80, 80, 60, 60, 40, 40], quota: 87, kept: 88, cont: 64, fresh: 80 },
  { n: 'Gemini 3 Pro', lab: 'Google', surv: [100, 100, 100, 100, 80, 80, 60, 60, 40, 40, 40, 20], quota: 76, kept: 74, cont: 55, fresh: 77 },
  { n: 'Claude Sonnet 5.5', lab: 'Anthropic', surv: [100, 100, 100, 80, 80, 80, 60, 40, 40, 40, 20, 20], quota: 74, kept: 79, cont: 54, fresh: 75 },
  { n: 'GPT-5.4', lab: 'OpenAI', surv: [100, 100, 100, 80, 60, 60, 40, 40, 20, 20, 0, 0], quota: 61, kept: 66, cont: 43, fresh: 72 },
  { n: 'DeepSeek v4 Pro', lab: 'DeepSeek', surv: [100, 100, 80, 60, 60, 40, 20, 20, 20, 0, 0, 0], quota: 48, kept: 52, cont: 34, fresh: 69 },
  { n: 'Claude Haiku 5.5', lab: 'Anthropic', surv: [100, 80, 80, 60, 40, 20, 20, 0, 0, 0, 0, 0], quota: 41, kept: 55, cont: 29, fresh: 64 },
].map(m => ({
  ...m,
  walked: m.surv.reduce((a, b) => a + b, 0) / 100,
  done: Math.round(m.surv[11] / 100 * RUNS),
  gap: m.cont - m.fresh,
}));
