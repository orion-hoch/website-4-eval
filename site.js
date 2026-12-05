const $ = s => document.querySelector(s);
const pct = m => m.walked / 12 * 100;

$('#bars').innerHTML = MODELS.map((m, k) =>
  `<li class="${k ? '' : 'lead'}"><span class="caps">${m.n}</span><span><i class="bar" style="width:${pct(m)}%"></i></span><b>${m.walked.toFixed(1)}</b></li>`
).join('') + '<li class="axis caps" aria-hidden="true"><span></span><span><i>0</i><i>3</i><i>6</i><i>9</i><i>12</i></span><span></span></li>';

$('#board tbody').innerHTML = MODELS.map((m, k) =>
  `<tr class="${k ? '' : 'lead'}">
    <td class="rank">${String(k + 1).padStart(2, '0')}</td>
    <td class="name caps">${m.n}</td>
    <td class="lab">${m.lab}</td>
    <td class="track"><i class="bar" style="width:${pct(m)}%"></i></td>
    <td>${m.walked.toFixed(1)}</td>
    <td>${m.done} of ${RUNS}</td>
    <td>${m.quota}%</td>
    <td>${m.kept}%</td>
    <td>${m.gap > 0 ? '+' : m.gap < 0 ? '−' : ''}${Math.abs(m.gap)}</td>
  </tr>`
).join('');

let picked = 0;
const svg = $('#lines'), picks = $('#picks'), readout = $('#readout');

picks.innerHTML = MODELS.map((m, k) => `<button type="button" data-k="${k}">${m.n}</button>`).join('');
picks.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  picked = +b.dataset.k;
  draw();
});

function draw() {
  const w = svg.clientWidth, h = Math.round(Math.max(220, Math.min(340, w * .5)));
  const L = 30, R = 22, T = 8, B = 30;
  const x = i => L + i * (w - L - R) / 11, y = v => T + (1 - v / 100) * (h - T - B);
  const path = m => m.surv.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const short = w < 460;
  let s = '';
  for (let r = 0; r <= RUNS; r++) {
    const yy = y(r * 100 / RUNS);
    s += `<line x1="${L}" x2="${w - R}" y1="${yy}" y2="${yy}" stroke="${r ? '#26262b' : '#f1eee7'}" stroke-width="${r ? 1 : 1.5}"/>`;
    s += `<text x="${L - 12}" y="${yy + 4}" text-anchor="end">${r}</text>`;
  }
  MONTHS.forEach((m, i) => { s += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle">${short ? m[0] : m}</text>`; });
  MODELS.forEach((m, k) => { if (k !== picked) s += `<polyline points="${path(m)}" fill="none" stroke="#56565c" stroke-width="1.5"/>`; });
  s += `<polyline points="${path(MODELS[picked])}" fill="none" stroke="#28e68c" stroke-width="4" stroke-linejoin="round" stroke-linecap="square"/>`;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.setAttribute('height', h);
  svg.innerHTML = s;

  const m = MODELS[picked], last = m.surv.findIndex(v => v === 0);
  svg.setAttribute('aria-label', `Runs still going each month for ${m.n}: ${m.surv.map(v => v / 100 * RUNS).join(', ')}`);
  readout.innerHTML = `<b>${m.n}</b> finished the year in ${m.done} of ${RUNS} runs` +
    (last < 0 ? '.' : `. Its last run stopped in ${MONTHS[last]}.`);
  picks.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', k === picked));
}

draw();
addEventListener('resize', draw);
document.fonts && document.fonts.ready.then(draw);
