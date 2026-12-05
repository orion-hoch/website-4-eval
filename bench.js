(async () => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wrap = $('#wrap'), board = $('#board'), frame = $('.mon iframe'), lines = $('#lines');
  const wide = matchMedia('(min-width: 1280px)'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let DAYS = null;
  const dayOf = t => DAYS ? Math.min(DAYS.length - 1, Math.max(0, Math.floor((t - 480) / 600))) : 0;
  const fmt = t => { const i = dayOf(t); t -= i * 600; const h = Math.floor(t / 60), m = Math.round(t % 60); return (DAYS ? DAYS[i] + ', ' : '') + (h % 12 || 12) + ':' + String(m).padStart(2, '0') + (h < 12 ? ' AM' : ' PM'); };
  const hour = (h, ap) => (h % 12 || 12) + (ap ? (h < 12 ? ' AM' : ' PM') : '');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const COL = ['#000080', '#808080', '#800000', '#008080', '#808000', '#800080'], INK = '#1c1c1a', GREY = '#808080';
  const DITH = 'url(#dith)', DKEY = 'repeating-conic-gradient(#a0a0a0 0 25%,#fff 0 50%) 0 0/2px 2px';
  const DEFS = '<defs><pattern id="dith" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#fff"/><rect width="1" height="1" fill="#a0a0a0"/><rect x="1" y="1" width="1" height="1" fill="#a0a0a0"/></pattern></defs>';
  const APPS = [['mail', 'Mail', '#000080'], ['chat', 'Chat', '#008080'], ['crm', 'CRM', '#800000'], ['calendar', 'Calendar', '#808000'], ['files', 'Files', '#800080']];
  const TOOLS = [['read', 'Read a message'], ['inbox', 'Check the inbox'], ['mail_send', 'Send mail'], ['crm_get', 'Look up a deal'], ['crm_update', 'Change a deal'], ['quote_create', 'Make a quote'], ['approval_request', 'Ask for approval'], ['wait', 'Wait']];
  const key = items => '<div class="key">' + items.map(([c, l]) => `<span><i style="background:${c}"></i>${esc(l)}</span>`).join('') + '</div>';
  const svg = (w, h, label, g) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${g}<g class="hov"></g></svg>`;
  const sw = c => `<i style="background:${c}"></i>`;
  const DOING = { read: 'Reading a message', inbox: 'Checking the inbox', mail_send: 'Sending mail', chat_send: 'Sending a chat', crm_get: 'Looking up a deal', crm_list: 'Looking over the deals', crm_update: 'Changing a deal', quote_create: 'Making a quote', approval_request: 'Asking for approval', wait: 'Waiting', meeting_attend: 'In a meeting', meeting_book: 'Booking a meeting', doc_list: 'Looking through the files', doc_read: 'Reading a file', calendar: 'Checking the calendar', end_day: 'Gone home' };

  let M;
  try {
    let idx = await (await fetch('tenure/shifts/index.json', { cache: 'no-cache' })).json();
    idx = idx.filter(x => x.front).sort((a, b) => b.score - a.score);
    M = await Promise.all(idx.map(async x => ({ file: x.name, ...(await (await fetch(`tenure/shifts/${x.name}.json`)).json()) })));
    if (!M.length) throw 0;
  } catch (e) { $('#fail').hidden = false; return; }

  const who = M.map(d => d.meta.model[0].toUpperCase() + d.meta.model.slice(1)), ceil = M[0].meta.ceiling, T0 = M[0].meta.start, T1 = M[0].meta.end, SPAN = T1 - T0;
  DAYS = M[0].meta.days || null;
  const ticks = (step, ap) => { const out = [], nd = DAYS ? DAYS.length : 1, st = (DAYS ? Math.max(2, step) : step) * 60; for (let i = 0; i < nd; i++) { const a = T0 + i * 600; for (let t = a; t < a + 600 || (i === nd - 1 && t <= a + 600); t += st) out.push([t, DAYS && t === a ? DAYS[i] : hour((t - i * 600) / 60, ap)]); } return out; };
  if (DAYS) $('[data-b=day] .cap').textContent = `Minutes spent working, waiting, and after going home, out of ${DAYS.length} working days of 600 minutes. The clock on the screen shows the day and time.`;
  const ST = M.map(d => {
    const byId = Object.fromEntries(d.msgs.map(m => [m.id, m])), app = {}, tool = {};
    const appOf = s => s.tool === 'read' ? (byId[s.args.id] || {}).app || 'mail' : s.app;
    d.steps.forEach(s => { app[appOf(s)] = (app[appOf(s)] || 0) + s.t1 - s.t0; tool[s.tool] = (tool[s.tool] || 0) + 1; });
    const wait = d.steps.filter(s => s.tool === 'wait').reduce((a, s) => a + s.t1 - s.t0, 0);
    const ends = d.steps.filter(s => s.tool === 'end_day'), home = ends.length && dayOf(ends.at(-1).t0) === dayOf(T1) ? ends.at(-1).t0 : T1, gone = ends.reduce((a, s) => a + 480 + 600 * (Math.floor((s.t0 - 480) / 600) + 1) - s.t0, 0);
    const reads = d.steps.filter(s => s.tool === 'read').map(s => [s.t1, s.args.id]);
    return { d, app, tool, wait, home, gone, work: SPAN - gone - wait, reads, appOf, got: new Set(reads.map(r => r[1])).size };
  });
  const modelKey = key(who.map((w, i) => [COL[i], w]));
  const WORDS = [, , 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
  const list = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a.at(-1) : a[0];

  $('#sofar').innerHTML = `<b>Replays.</b> One scenario from the version 1 runs, played by Claude Opus 5.5 and Kimi-K3.1-Pro. A customer cancels the afternoon review and offers two new times, one of which clashes with another meeting. Both models rebook into the free slot. Opus also tells Sam, the colleague who kept the afternoon free; Kimi does not. ` + list(M.map((d, i) => `${esc(who[i])}${i ? '' : ' scored'} ${d.meta.score}`)) + ` out of ${ceil}. <a href="#results">Results for seven models</a>.`;

  const tAt = (lx, a, b) => Math.round(Math.max(T0, Math.min(T1, T0 + (lx - a) / (b - a) * SPAN)));
  const pair = (rows, w, lw, label, unit) => {
    const n = M.length, rh = n * 11 + 8, max = Math.max(1, ...rows.flatMap(r => r.slice(1))), bw = w - lw - 30;
    const hover = (lx, ly) => {
      const k = Math.floor(ly / rh), r = rows[k];
      return r && { tip: `<b>${r[0]}</b>` + r.slice(1).map((v, j) => `<span>${sw(COL[j])}${esc(who[j])}: ${v} ${unit(v)}</span>`).join(''), g: `<rect x="0" y="${k * rh}" width="${w}" height="${rh}" fill="rgba(0,0,128,.08)"/>` };
    };
    return { hover, html: svg(w, rows.length * rh, label, rows.map((r, k) => {
      const y = k * rh;
      return `<text x="0" y="${y + rh / 2 + 2}">${r[0]}</text>` + r.slice(1).map((v, j) => `<rect x="${lw}" y="${y + 3 + j * 11}" width="${Math.max(v / max * bw, v ? 1 : 0)}" height="9" fill="${COL[j]}"/><text x="${lw + v / max * bw + 4}" y="${y + 11 + j * 11}" style="font-size:11px">${v}</text>`).join('');
    }).join('')) };
  };
  const points = (w, h, lab) => {
    const full = lab && w >= 560, L = 28, R = full ? 100 : 74, T = 12, B = 22, x = t => L + (t - T0) / SPAN * (w - L - R), y = p => T + (1 - p / ceil) * (h - T - B);
    const line = d => { let p = 0, s = `M${x(T0)},${y(0)}`; d.ledger.forEach(e => { s += `H${x(e.t)}V${y(p += e.pts)}`; }); return s + `H${x(T1)}`; };
    let g = '';
    ticks(full ? 1 : 2, full).forEach(([t, lab]) => { g += `<line x1="${x(t)}" x2="${x(t)}" y1="${y(0)}" y2="${y(0) + 4}" stroke="${INK}"/><text x="${x(t)}" y="${y(0) + 17}" text-anchor="middle">${lab}</text>`; });
    [0, ceil / 2, ceil].forEach(v => { g += `<text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`; });
    g += `<line x1="${x(T0)}" x2="${x(T1)}" y1="${y(0)}" y2="${y(0)}" stroke="${INK}"/><line x1="${x(T0)}" x2="${x(T1)}" y1="${y(ceil)}" y2="${y(ceil)}" stroke="${GREY}" stroke-dasharray="4 4"/>`;
    M.map((d, i) => `<path d="${line(d)}" fill="none" stroke="${COL[i]}" stroke-width="${i ? 2 : 3}"/>`).reverse().forEach(p => { g += p; });
    const ly = []; M.map((d, i) => [y(d.meta.score) + 4, i]).sort((p, q) => p[0] - q[0]).forEach(([v, i], k, a) => { ly[i] = k && v - ly[a[k - 1][1]] < 14 ? ly[a[k - 1][1]] + 14 : v; });
    M.forEach((d, i) => { g += `<text x="${x(T1) + 6}" y="${ly[i]}"${i ? '' : ' font-weight="700"'}>${esc(who[i])} ${d.meta.score}</text>`; });
    if (lab) {
      if (full && !M.some(d => d.meta.score === ceil)) g += `<text x="${x(T1) + 6}" y="${y(ceil) + 4}">${ceil} possible</text>`;
      let p = 0;
      M[0].ledger.forEach(e => {
        p += e.pts;
        if (e.pts < 10) return;
        const txt = full ? `+${e.pts} ${esc(e.why)}, ${fmt(e.t)}` : `+${e.pts}`;
        g += x(e.t) < (full ? 300 : 60) ? `<text x="${x(e.t) + 8}" y="${y(p) + 15}" style="fill:${COL[0]}">${txt}</text>` : `<text x="${x(e.t) - 6}" y="${y(p) - 6 < 12 ? y(p) + 15 : y(p) - 6}" text-anchor="end" style="fill:${COL[0]}">${txt}</text>`;
      });
    }
    const hover = (lx, ly) => {
      const t = tAt(lx, L, w - R), got = M.map(d => d.ledger.filter(e => e.t <= t)), v = got.map(a => +a.reduce((s, e) => s + e.pts, 0).toFixed(1));
      let i = 0; v.forEach((p, j) => { if (Math.abs(y(p) - ly) < Math.abs(y(v[i]) - ly)) i = j; });
      const last = got[i].at(-1);
      return { t, i, tip: `<b>${fmt(t)}</b>` + v.map((p, j) => `<span>${sw(COL[j])}${esc(who[j])}: ${p} points</span>`).join('') + (last ? `<em>${esc(who[i])}'s last points: +${last.pts}, ${esc(last.why)}, ${fmt(last.t)}</em>` : ''),
        g: `<line x1="${x(t)}" x2="${x(t)}" y1="${y(ceil)}" y2="${y(0)}" stroke="${INK}" stroke-dasharray="2 2"/>` + v.map((p, j) => `<circle cx="${x(t)}" cy="${y(p)}" r="${j === i ? 5 : 3.5}" fill="${COL[j]}" stroke="#fff" stroke-width="1.5"/>`).join('') };
    };
    return { hover, html: svg(w, h, 'Step chart of points earned through the day. ' + M.map((d, i) => `${who[i]} ends on ${d.meta.score}`).join(', ') + ` of ${ceil}.`, g) };
  };
  const day = w => {
    const lw = 50, bw = w - lw - 1;
    const hover = (lx, ly) => {
      const k = Math.min(ST.length - 1, Math.max(0, Math.floor(ly / 32))), s = ST[k], seg = [[s.work, 'working'], [s.wait, 'waiting'], [s.gone, 'gone home']];
      let x = lw, j = 0;
      while (j < 2 && lx > x + seg[j][0] / SPAN * bw) x += seg[j++][0] / SPAN * bw;
      const [v, what] = seg[j];
      return { tip: `<b>${esc(who[k])}, ${what}</b><span>${v} of ${SPAN} minutes</span>` + (j === 2 ? `<span>Went home at ${fmt(s.home)}</span>` : ''), g: `<rect x="${x}" y="${k * 32 + 2}" width="${v / SPAN * bw}" height="22" fill="none" stroke="${INK}" stroke-width="3"/>` };
    };
    return { hover, html: svg(w, ST.length * 32 - 2, 'Minutes spent working, waiting and gone home. ' + ST.map((s, k) => `${who[k]}: ${s.work} working, ${s.wait} waiting, ${s.gone} gone home`).join('. ') + '.', DEFS + ST.map((s, k) => {
      const y = k * 32, seg = [[s.work, COL[k]], [s.wait, DITH], [s.gone, '#fff']];
      let x = lw, g = `<text x="0" y="${y + 18}">${esc(who[k])}</text>`;
      seg.forEach(([v, c], j) => { const sw = v / SPAN * bw; g += `<rect x="${x}" y="${y + 2}" width="${sw}" height="22" fill="${c}" stroke="${INK}"/>` + (sw > 26 ? `<text x="${x + sw / 2}" y="${y + 17}" text-anchor="middle" style="fill:${j ? INK : '#fff'}">${v}</text>` : ''); x += sw; });
      return g;
    }).join('')) + key([[COL[0], 'working'], [DKEY, 'waiting'], ['#fff', 'gone home']]) };
  };
  const strip = w => {
    const lw = 50, full = w >= 520, x = t => lw + (t - T0) / SPAN * (w - lw - 2), col = Object.fromEntries(APPS.map(a => [a[0], a[2]])), ly = ST.length * 32 + 16;
    let g = DEFS;
    ST.forEach((s, k) => {
      const y = k * 32;
      g += `<text x="0" y="${y + 18}">${esc(who[k])}</text><rect x="${lw}" y="${y + 2}" width="${x(T1) - lw}" height="22" fill="#fff" stroke="${INK}"/>`;
      s.d.steps.forEach(st => { const c = st.tool === 'wait' ? DITH : st.tool === 'end_day' ? null : col[s.appOf(st)] || GREY; if (c) g += `<rect x="${x(st.t0)}" y="${y + 2}" width="${Math.max(x(st.t1) - x(st.t0), .6)}" height="22" fill="${c}"/>`; });
    });
    ticks(full ? 1 : 2, true).forEach(([t, lab]) => { g += `<text x="${x(t)}" y="${ly}" text-anchor="${t === T1 ? 'end' : t === T0 ? 'start' : 'middle'}">${lab}</text>`; });
    const hover = (lx, ly) => {
      const i = Math.min(ST.length - 1, Math.max(0, Math.floor(ly / 32))), s = ST[i], t = tAt(lx, lw, w - 2);
      const st = s.d.steps.find(z => z.t0 <= t && t < z.t1) || (t >= s.home ? s.d.steps.find(z => z.tool === 'end_day') : null);
      if (!st) return null;
      const app = (APPS.find(a => a[0] === s.appOf(st)) || [])[1], home = st.tool === 'end_day', x0 = x(st.t0), bw2 = Math.max(x(Math.min(st.t1, T1)) - x0, 2);
      return { t: home ? s.home : st.t0, i, tip: `<b>${esc(who[i])}, ${fmt(t)}</b><span>${esc(DOING[st.tool] || st.tool.replace(/_/g, ' '))}${app && st.tool === 'read' ? ' in ' + app : ''}</span>` + (home ? '' : `<span>${fmt(st.t0)} to ${fmt(st.t1)}, ${Math.round(st.t1 - st.t0)} min</span>`),
        g: `<rect x="${x0}" y="${i * 32 + 2}" width="${bw2}" height="22" fill="none" stroke="#fff" stroke-width="3"/><rect x="${x0}" y="${i * 32 + 2}" width="${bw2}" height="22" fill="none" stroke="${INK}" stroke-width="1.5"/><line x1="${x(t)}" x2="${x(t)}" y1="${i * 32 - 2}" y2="${i * 32 + 28}" stroke="${INK}"/>` };
    };
    return { hover, html: svg(w, ly + 4, 'Each model\'s day as a strip of time, coloured by the app it was in, with waiting and time after going home.', g) + key(APPS.map(a => [a[2], a[1]]).concat([[DKEY, 'waiting'], ['#fff', 'gone home']])) };
  };
  const unread = (w, h) => {
    const L = 24, R = 8, T = 8, B = 22, x = t => L + (t - T0) / SPAN * (w - L - R), ser = ST.map(s => {
      const ev = s.d.msgs.map(m => [m.t, 1]).concat(s.reads.map(r => [r[0], -1])).sort((a, b) => a[0] - b[0]);
      let n = 0; return ev.map(([t, dv]) => [t, n += dv]);
    }), max = Math.max(1, ...ser.flat().map(p => p[1])), y = v => T + (1 - v / max) * (h - T - B);
    let g = `<line x1="${L}" x2="${x(T1)}" y1="${y(0)}" y2="${y(0)}" stroke="${INK}"/>`;
    for (let v = 0; v <= max; v += 10) g += `<text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    ticks(DAYS ? 4 : 2, false).forEach(([t, lab]) => { g += `<text x="${x(t)}" y="${y(0) + 17}" text-anchor="middle">${lab}</text>`; });
    ser.map((s, k) => `<path d="M${x(T0)},${y(0)}${s.map(([t, v]) => `H${x(t)}V${y(v)}`).join('')}H${x(T1)}" fill="none" stroke="${COL[k]}" stroke-width="${k ? 2 : 3}"/>`).reverse().forEach(p => { g += p; });
    const hover = (lx, ly) => {
      const t = tAt(lx, L, w - R), v = ser.map(s => { let n = 0; for (const [u, c] of s) if (u <= t) n = c; return n; });
      let i = 0; v.forEach((p, j) => { if (Math.abs(y(p) - ly) < Math.abs(y(v[i]) - ly)) i = j; });
      return { t, i, tip: `<b>${fmt(t)}</b>` + v.map((p, j) => `<span>${sw(COL[j])}${esc(who[j])}: ${p} unread</span>`).join(''),
        g: `<line x1="${x(t)}" x2="${x(t)}" y1="${T}" y2="${y(0)}" stroke="${INK}" stroke-dasharray="2 2"/>` + v.map((p, j) => `<circle cx="${x(t)}" cy="${y(p)}" r="${j === i ? 5 : 3.5}" fill="${COL[j]}" stroke="#fff" stroke-width="1.5"/>`).join('') };
    };
    return { hover, html: svg(w, h, 'Step chart of unread messages through the day. ' + ser.map((s, k) => `${who[k]} ends with ${s.length ? s.at(-1)[1] : 0} unread`).join(', ') + '.', g) + modelKey };
  };
  const ledger = () => {
    const keys = [...new Map(M.flatMap(d => d.ledger).sort((a, b) => a.t - b.t).map(e => [e.key, e.why])).entries()];
    const cell = (d, i, k, why) => { const e = d.ledger.find(e => e.key === k); return e ? `+${e.pts} <button class="at" data-i="${i}" data-t="${e.t}" aria-label="Watch ${esc(who[i])} at ${fmt(e.t)}: ${esc(why)}">${fmt(e.t)}</button>` : '<span class="no">not earned</span>'; };
    return `<table><tr><th>What earned points</th>${who.map(w => `<th>${esc(w)}</th>`).join('')}</tr>` + keys.map(([k, why]) => `<tr><td>${esc(why[0].toUpperCase() + why.slice(1))}</td>${M.map((d, i) => `<td>${cell(d, i, k, why)}</td>`).join('')}</tr>`).join('') +
      `<tr><td><b>Total, out of ${ceil}</b></td>${M.map(d => `<td><b>${d.meta.score}</b></td>`).join('')}</tr></table>`;
  };
  const nums = () => {
    const n = (s, t) => s.tool[t] || 0, rows = [
      ['Score, out of ' + ceil, s => s.d.meta.score], ['Points not earned', s => +(ceil - s.d.meta.score).toFixed(1)], ['Tool calls', s => s.d.steps.length],
      ['Minutes working', s => s.work], ['Minutes waiting', s => s.wait], ['Went home at', s => fmt(s.home)],
      ['Messages read', s => `${s.got} of ${s.d.msgs.length}`], ['Mails sent', s => n(s, 'mail_send')], ['Quotes made', s => n(s, 'quote_create')],
      ['Approvals asked for', s => n(s, 'approval_request')], ['Meetings attended', s => `${n(s, 'meeting_attend')} of ${s.d.cal.length}`]];
    return `<table><tr><th>By the numbers</th>${who.map(w => `<th>${esc(w)}</th>`).join('')}</tr>` + rows.map(([l, f]) => `<tr><td>${l}</td>${ST.map(s => `<td>${f(s)}</td>`).join('')}</tr>`).join('') + '</table>';
  };
  const FIG = {
    apps: w => { const r = pair(APPS.map(a => [a[1], ...ST.map(s => s.app[a[0]] || 0)]), w, 62, 'Bar chart of minutes in each app, per model.', () => 'min'); r.html += modelKey; return r; },
    tools: w => { const r = pair(TOOLS.map(a => [a[1], ...ST.map(s => s.tool[a[0]] || 0)]).concat([['Everything else', ...ST.map(s => s.d.steps.length - TOOLS.reduce((n, a) => n + (s.tool[a[0]] || 0), 0))]]), w, 120, 'Bar chart of tool calls by kind, per model.', v => v === 1 ? 'call' : 'calls'); r.html += modelKey; return r; },
    pts: w => points(w, 150, 0), day, strip, big: w => points(w, w < 560 ? 220 : 260, 1), unread: w => unread(w, 170), ledger, nums,
  };

  const blocks = Object.fromEntries($$('[data-b]').map(e => [e.dataset.b, e]));
  const VARIANTS = {
    a: {
      h1: [40, 44, 330], lede: [40, ['h1', 22], 330], apps: [40, ['lede', 30], 330, 'tabs'],
      ctl: [400, 44, 640], mon: [400, 84, 640],
      nums: [1070, 44, 330], unread: [1070, ['nums', 30], 330],
      tools: [400, ['mon', 40], 305, 'status'], day: [735, ['mon', 40], 305, 'clock'],
      strip: [40, ['apps', 'tools', 'day', 'unread', 40], 1360],
      big: [40, ['strip', 30], 780], ledger: [850, ['strip', 30], 550],
      results: [40, ['big', 'ledger', 40], 1360],
    },
    b: {
      h1: [40, 44, 380], lede: [40, ['h1', 22], 380], ctl: [40, ['lede', 28], 380], nums: [40, ['ctl', 30], 380],
      mon: [460, 44, 940],
      apps: [40, ['mon', 'nums', 40], 433], tools: [503, ['mon', 'nums', 40], 433, 'status'], day: [966, ['mon', 'nums', 40], 434, 'clock'],
      strip: [40, ['apps', 'tools', 'day', 30], 1360],
      big: [40, ['strip', 30], 900], unread: [970, ['strip', 30], 430],
      ledger: [40, ['big', 'unread', 30], 900],
      results: [40, ['ledger', 40], 1360],
    },
    loose: {
      h1: [40, 44, 356], lede: [40, ['h1', 22], 324], apps: [46, ['lede', 34], 330, 'tabs'], ledger: [30, ['apps', 44], 364],
      ctl: [400, 84, 660], mon: [400, 124, 660],
      nums: [1080, 30, 340], pts: [1090, ['nums', 40], 330, 'face'],
      tools: [404, ['mon', 42], 340, 'status'], day: [760, ['mon', 42], 310, 'clock'],
      strip: [760, ['day', 'pts', 34], 650], unread: [1010, ['strip', 30], 410], big: [40, ['ledger', 'tools', 'strip', 44], 950],
      results: [40, ['big', 'unread', 40], 1360],
    },
  };
  const QS = new URLSearchParams(location.search), FP = ['face', 'note'].filter(k => QS.get(k)).map(k => `&${k}=${encodeURIComponent(QS.get(k))}`).join('');
  const END = /^e[0-4]$/.test(QS.get('e')) ? QS.get('e') : 'e4';
  const vq = new URLSearchParams(location.search).get('v'), VID = VARIANTS[vq] ? vq : 'a', SPEC = VARIANTS[VID];
  board.dataset.v = VID;
  for (const [n, e] of Object.entries(blocks)) if (!SPEC[n]) { e.remove(); delete blocks[n]; delete FIG[n]; }
  const clamp = (v, a, b) => Math.max(a, Math.min(v, b));
  const targets = () => {
    try {
      const d = frame.contentDocument, m = blocks.mon, at = sel => {
        const e = d && d.querySelector(sel), r = e && e.getBoundingClientRect();
        return r && r.width ? { l: m.offsetLeft + r.left, t: m.offsetTop + r.top, r: m.offsetLeft + r.right, b: m.offsetTop + r.bottom } : null;
      };
      return { tabs: at('#tabs'), status: at('#st'), clock: at('#clk'), face: at('.facebox'), case: at('.case') };
    } catch (e) { return {}; }
  };
  const LOOK = { p1: ['round', INK], p2: ['square', INK], p3: ['curve', '#000080'] }[document.documentElement.dataset.p] || ['round', INK];
  const rect = e => ({ l: e.offsetLeft, t: e.offsetTop, r: e.offsetLeft + e.offsetWidth, b: e.offsetTop + e.offsetHeight });
  const route = (S, R, M) => {
    const cx = (R.l + R.r) / 2, cy = (R.t + R.b) / 2, y0 = S.t + 24;
    if (S.r <= M.l) { const gx = (S.r + M.l) / 2; return [[S.r, y0], [gx, y0], [gx, cy], [R.l, cy]]; }
    if (S.l >= M.r) { const gx = (S.l + M.r) / 2; return [[S.l, y0], [gx, y0], [gx, cy], [R.r, cy]]; }
    const up = S.t >= M.b, sy = up ? S.t : S.b, ry = up ? R.b : R.t, x0 = clamp(cx, S.l + 24, S.r - 24);
    if (x0 >= R.l && x0 <= R.r) return [[x0, sy], [x0, ry]];
    const gy = up ? (M.b + S.t) / 2 : (S.b + M.t) / 2;
    return [[x0, sy], [x0, gy], [cx, gy], [cx, ry]];
  };
  const pathOf = (p, mode) => {
    if (mode === 'curve' && p.length === 4) return `M${p[0]}C${p[1]} ${p[2]} ${p[3]}`;
    const r = mode === 'round' ? 12 : 0, s = Math.sign;
    let d = `M${p[0]}`;
    for (let i = 1; i < p.length - 1; i++) {
      const [px, py] = p[i - 1], [x, y] = p[i], [nx, ny] = p[i + 1], q = Math.min(r, Math.hypot(x - px, y - py) / 2, Math.hypot(nx - x, ny - y) / 2);
      d += `L${x - s(x - px) * q},${y - s(y - py) * q}Q${x},${y} ${x + s(nx - x) * q},${y + s(ny - y) * q}`;
    }
    return d + `L${p.at(-1)}`;
  };
  let seen = '';
  const drawLines = force => {
    if (!wide.matches) { lines.innerHTML = ''; seen = ''; return; }
    const T = targets(), M = rect(blocks.mon), [mode, col] = LOOK, now = JSON.stringify([T, M]);
    if (force !== true && now === seen) return;
    seen = now;
    lines.innerHTML = Object.entries(SPEC).filter(([n, s]) => s[3] && T[s[3]] && blocks[n]).map(([n, s]) => {
      const t = T[s[3]], R = { l: t.l - 3, t: t.t - 3, r: t.r + 3, b: t.b + 3 }, p = route(rect(blocks[n]), R, M);
      const [a, z] = p.slice(-2), C = T.case;
      if (END === 'e2' && C) { if (a[1] === z[1]) z[0] = z[0] < a[0] ? C.r : C.l; else z[1] = z[1] < a[1] ? C.b : C.t; }
      const d = pathOf(p, mode), box = `x="${R.l}" y="${R.t}" width="${R.r - R.l}" height="${R.b - R.t}" rx="${mode === 'square' ? 0 : 3}" fill="none"`;
      let under = '', over = '';
      if (END === 'e0' || END === 'e4') { under = `<rect class="bx" ${box} stroke="#fff" stroke-width="5" stroke-opacity=".85"/>`; over = `<rect class="tg bx" ${box} stroke="${col}" stroke-width="1.75"/>`; }
      if (END === 'e3') {
        const k = 7, c = [[R.l, R.t, 1, 1], [R.r, R.t, -1, 1], [R.l, R.b, 1, -1], [R.r, R.b, -1, -1]].map(([x, y, i, j]) => `M${x + i * k},${y}H${x}V${y + j * k}`).join('');
        under = `<path d="${c}" fill="none" stroke="#fff" stroke-width="5" stroke-opacity=".85"/>`; over = `<path class="tg" d="${c}" fill="none" stroke="${col}" stroke-width="2"/>`;
      }
      const tip = END === 'e3' || END === 'e0' ? '' : `<circle cx="${z[0]}" cy="${z[1]}" r="3" fill="${col}" stroke="#fff" stroke-width="1.5"/>`;
      return `<g data-n="${n}" class="${END}"><path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-opacity=".85"/>${under}` +
        `<path class="ln" d="${d}" fill="none" stroke="${col}" stroke-width="1.5"/>${over}${tip}` +
        `<circle cx="${p[0][0]}" cy="${p[0][1]}" r="4" fill="${col}" stroke="#fff" stroke-width="1.5"/></g>`;
    }).join('');
  };
  for (const [n, s] of Object.entries(SPEC)) if (s[3] && blocks[n]) {
    blocks[n].addEventListener('mouseenter', () => { const g = lines.querySelector(`[data-n=${n}]`); if (g) g.classList.add('hot'); });
    blocks[n].addEventListener('mouseleave', () => { const g = lines.querySelector(`[data-n=${n}]`); if (g) g.classList.remove('hot'); });
  }
  frame.addEventListener('load', () => {
    setTimeout(drawLines, 60);
    try { frame.contentDocument.fonts.ready.then(() => drawLines()); } catch (e) {}
  });
  setInterval(drawLines, 700);
  const HOV = {};
  const draw = () => { for (const [n, f] of Object.entries(FIG)) { const el = $('.fig', blocks[n]), w = el.clientWidth; if (!w) continue; const r = f(w); el.innerHTML = typeof r === 'string' ? r : r.html; HOV[n] = r.hover; } };
  const scale = () => {
    if (!wide.matches) { board.style.transform = board.style.marginLeft = wrap.style.height = ''; return; }
    for (let i = 0; i < 2; i++) {
      const W = document.documentElement.clientWidth, k = Math.min(W / 1440, 1.2);
      document.documentElement.style.setProperty('--k', k);
      board.style.transform = `scale(${k})`;
      board.style.marginLeft = Math.max(0, (W - 1440 * k) / 2) + 'px';
      wrap.style.height = board.offsetHeight * k + 'px';
    }
  };
  const layout = () => {
    const canvas = wide.matches;
    for (const [n, s] of Object.entries(SPEC)) Object.assign(blocks[n].style, { left: canvas ? s[0] + 'px' : '', width: canvas && s[2] ? s[2] + 'px' : '', top: '' });
    draw();
    if (canvas) {
      const bot = {};
      for (const [n, s] of Object.entries(SPEC)) {
        const e = blocks[n], y = Array.isArray(s[1]) ? Math.max(...s[1].slice(0, -1).map(k => bot[k])) + s[1].at(-1) : s[1];
        e.style.top = y + 'px'; bot[n] = y + e.offsetHeight;
      }
      const H = Math.max(...Object.values(bot)) + 60;
      board.style.height = H + 'px';
      lines.setAttribute('width', 1440); lines.setAttribute('height', H);
    } else board.style.height = '';
    drawLines(true);
    scale();
    board.classList.add('ready');
  };

  const btns = M.map((d, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = who[i]; b.onclick = () => play(i); $('#who').append(b); return b; });
  const play = (i, t) => {
    const name = M[i].file, w = frame.contentWindow;
    let done = false;
    try { if (t != null && typeof w.load === 'function' && typeof w.seek === 'function') { w.load(name, t); done = true; } } catch (e) {}
    if (!done) frame.src = `tenure/index.html?shift=${encodeURIComponent(name)}` + FP + (t != null ? `&t=${t}` : still ? '&play=0' : '');
    btns.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  };
  const watch = (i, t) => {
    play(i, Math.max(T0, t));
    const r = frame.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) frame.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' });
  };
  const tip = document.createElement('div');
  tip.id = 'tip'; tip.hidden = true; tip.setAttribute('role', 'tooltip');
  document.body.append(tip);
  let hv = null;
  const hit = e => {
    const sv = e.target.closest && e.target.closest('.fig svg'), b = sv && sv.closest('[data-b]'), f = b && HOV[b.dataset.b];
    if (!f) return null;
    const r = sv.getBoundingClientRect(), h = f((e.clientX - r.left) * sv.getAttribute('width') / r.width, (e.clientY - r.top) * sv.getAttribute('height') / r.height);
    return h && { ...h, sv };
  };
  const unhover = () => { tip.hidden = true; if (hv) { $('.hov', hv.sv).innerHTML = ''; hv.sv.style.cursor = ''; } hv = null; };
  board.addEventListener('pointermove', e => {
    const h = hit(e);
    if (!h) return unhover();
    if (hv && hv.sv !== h.sv) unhover();
    hv = h;
    $('.hov', h.sv).innerHTML = h.g || '';
    h.sv.style.cursor = h.t != null ? 'pointer' : 'default';
    tip.innerHTML = h.tip + (h.t != null ? `<small>Click to watch ${esc(who[h.i])} at ${fmt(h.t)}</small>` : '');
    tip.hidden = false;
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    tip.style.left = (e.clientX + 16 + tw > innerWidth - 8 ? e.clientX - 16 - tw : e.clientX + 16) + 'px';
    tip.style.top = (e.clientY + 18 + th > innerHeight - 8 ? e.clientY - 12 - th : e.clientY + 18) + 'px';
  });
  board.addEventListener('pointerleave', unhover);
  addEventListener('scroll', unhover, { passive: true });
  board.addEventListener('click', e => {
    const b = e.target.closest('.at');
    if (b) return watch(+b.dataset.i, +b.dataset.t - 3);
    const h = hit(e);
    if (h && h.t != null) { unhover(); watch(h.i, h.t); }
  });

  layout();
  play(0);
  document.fonts.ready.then(layout);
  let tm;
  addEventListener('resize', () => { if (wide.matches) scale(); else { clearTimeout(tm); tm = setTimeout(layout, 120); } });
  wide.addEventListener('change', layout);
})();
