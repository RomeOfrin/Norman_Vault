/*
 * Norman's Vault: single-page budgeting app, no build step.
 *
 * Data is a flat set of small documents keyed by id and discriminated by `k`:
 *   a account, t transaction, b budget, r recurring rule, s settings.
 * Balances are never stored; they are summed from the transaction ledger.
 */

const $ = (s) => document.querySelector(s),
  NAME = 'Norman',
  sp = $('#sp'),
  sh = $('#sh');
const IC = {
  home: '<path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9 16c1.5 1.5 4.5 1.5 6 0"/>',
  wallet:
    '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M4 7l11-3v3"/><circle cx="16.5" cy="13.5" r="1"/>',
  history: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  filter:
    '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  trf: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
  inc: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
  exp: '<path d="M12 20V8M7 13l5-5 5 5M5 4h14"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  note: '<path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v5h5M9 14h6M9 17h4"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  kp: '<path d="M6 4h.01M12 4h.01M18 4h.01M6 9h.01M12 9h.01M18 9h.01M6 14h.01M12 14h.01M18 14h.01" stroke-width="3"/><path d="M9 19l3 3 3-3"/>',
  bk: '<path d="M9 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6-7z" fill="currentColor"/><path d="M12.5 9.5l5 5M17.5 9.5l-5 5" stroke="#451a1c"/>',
  flag: '<path d="M6 21V4M6 5h11l-2 4 2 4H6"/>',
  plan: '<circle cx="12" cy="12" r="9"/><path d="M12 3v9h9"/>',
  trend: '<path d="M3 7l6 6 4-4 8 8"/><path d="M15 17h6v-6"/>',
  Food: '<path d="M6 3v5a2 2 0 0 0 4 0V3M8 10v11M17 21V3c-2.3 1.3-3.5 3.8-3.5 7 0 1.7 1.2 2.6 3.5 2.6"/>',
  Transport:
    '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v2M16 18v2M8 14.5h.01M16 14.5h.01"/>',
  Shopping: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  Bills: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  Phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
  Health: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>',
  Entertainment: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>',
  Education: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
  Other:
    '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  Salary:
    '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  Bonus:
    '<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M3 7h18v3H3zM12 7v13M12 7c-1-3-5-3.5-5-1s3 1 5 1zM12 7c1-3 5-3.5 5-1s-3 1-5 1z"/>',
  Freelance: '<rect x="5" y="5" width="14" height="10" rx="2"/><path d="M3 19h18"/>',
  Commission: '<path d="M6 20V11M12 20V5M18 20v-6"/>',
  Business: '<path d="M4 9l1.5-5h13L20 9z"/><path d="M5 9v11h14V9M10 20v-6h4v6"/>',
  Interest: '<circle cx="12" cy="12" r="9"/><path d="M9 15l6-6M9 9h.01M15 15h.01"/>',
  incd: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  cash: '<rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 12h.01M17.5 12h.01"/>',
  debit: '<path d="M3 10l9-6 9 6zM5 20h14M6 10v7M10 10v7M14 10v7M18 10v7"/>',
  credit: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>',
};
IC.ewallet = IC.wallet;
const I = (n, s = 22) =>
  `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;
const ti = (n, c, s) =>
  `<i class="${s == 1 ? 'cs' : 'ic' + (s == 2 ? ' m2' : '')}" style="--c:${c}">${I(n, s == 1 ? 16 : s == 2 ? 22 : 24)}</i>`;
const MARK =
  '<svg class="mark" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0c0c0c"/><circle cx="32" cy="32" r="19" fill="none" stroke="#e5544f" stroke-width="4"/><circle cx="32" cy="32" r="4" fill="#e5544f"/><path d="M32 13v6M32 45v6M13 32h6M45 32h6" stroke="#e5544f" stroke-width="3" stroke-linecap="round"/></svg>';
const CE = [
    ['Food', '#e07b25'],
    ['Transport', '#4a86f0'],
    ['Shopping', '#d94fa6'],
    ['Bills', '#d9a91c'],
    ['Phone', '#7c5ce0'],
    ['Health', '#e5544f'],
    ['Entertainment', '#2fb5a8'],
    ['Education', '#3aa0e8'],
    ['Other', '#8e95a6'],
  ],
  CI = [
    ['Salary', '#3fa65c'],
    ['Bonus', '#6c6cf0'],
    ['Freelance', '#e07b25'],
    ['Commission', '#2b9ae6'],
    ['Business', '#4cb86a'],
    ['Interest', '#d9a91c'],
    ['Other', '#8e95a6'],
  ],
  CM = {};
[...CE, ...CI].forEach(([n, c]) => (CM[n] = c));
const COL = ['#3e5b48', '#357a45', '#2f7a78', '#3b64b8', '#6a4fb0', '#b84c47'],
  TL = { debit: 'Debit', cash: 'Cash', ewallet: 'E-wallet', credit: 'Credit card' };
const KK = [
  ['bk', 'o1'],
  ['AC', 'o1'],
  ['%', 'o'],
  ['÷', 'o'],
  '7',
  '8',
  '9',
  ['×', 'o'],
  '4',
  '5',
  '6',
  ['−', 'o'],
  '1',
  '2',
  '3',
  ['+', 'o'],
  '00',
  '0',
  '.',
  ['=', 'eqk'],
];
// D is the synced data. F, AF, BF and RF are the working copies behind the
// transaction, account, budget and recurring-payment sheets.
let D = { a: [], t: [], b: [], r: [], rate: 58 },
  pm = 0,
  BF = null,
  RF = null,
  seen = 0,
  recDone = 0,
  ot,
  col,
  ok = 0,
  slow = 0,
  err = '',
  tab = 'home',
  seg = 'Day',
  hid = 0,
  q = '',
  fd = '',
  fdo = 0,
  sr = 0,
  fl = {},
  co = {},
  F = null,
  AF = null,
  SR = '',
  arm = 0,
  lastAc = '';
const P = (n, c) =>
  (c == 'USD' ? '$' : '₱') +
  Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const php = (n, c) => (c == 'USD' ? n * D.rate : n),
  uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
  dk = (ts) => new Date(ts).toLocaleDateString('en-CA'),
  A = (id) => D.a.find((a) => a.id == id);
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const lt = (ts) => new Date(ts - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16),
  tl = (ts) => new Date(ts).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
const tip = (m) => {
  const p = $('.tp');
  if (p) p.textContent = m;
};
// Opening balances are ledger entries (ty 'open'), so every balance is a plain sum.
// For a transfer, `am` is in the source currency and `am2` is what the destination received.
function bals() {
  const b = {};
  D.a.forEach((a) => (b[a.id] = 0));
  D.t.forEach((t) => {
    if (!(t.ac in b)) return;
    if (t.ty == 'exp') b[t.ac] -= t.am;
    else if (t.ty == 'trf') {
      b[t.ac] -= t.am;
      if (t.to in b) b[t.to] += t.am2 ?? t.am;
    } else b[t.ac] += t.am;
  });
  return b;
}
// Small evaluator instead of eval(): × and ÷ bind tighter than + and −.
function ev(s) {
  const t = s.match(/\d+\.?\d*|[+−×÷]/g) || [],
    r = [];
  for (let i = 0; i < t.length; i++) {
    const x = t[i];
    if (x == '×' || x == '÷') {
      const l = +r.pop(),
        n = +t[++i];
      r.push(x == '×' ? l * (n || 1) : n ? l / n : l);
    } else r.push(x);
  }
  let v = +r[0] || 0;
  for (let i = 1; i < r.length; i += 2) {
    const n = +r[i + 1] || 0;
    v = r[i] == '+' ? v + n : v - n;
  }
  return v;
}
function press(k) {
  let s = F.ex;
  const O = /[+−×÷]/;
  if (k == 'AC') s = '';
  else if (k == 'bk') s = s.slice(0, -1);
  else if (k == '=') {
    const r = ev(s);
    s = r > 0 && isFinite(r) ? String(+r.toFixed(2)) : '';
  } else if (k == '%') {
    const m = s.match(/\d+\.?\d*$/);
    if (m) s = s.slice(0, -m[0].length) + String(+(m[0] / 100).toFixed(6));
  } else if (O.test(k)) {
    if (!s) return;
    s = O.test(s.slice(-1)) ? s.slice(0, -1) + k : s + k;
  } else if (k == '.') {
    const n = s.split(O).pop();
    if (n.includes('.')) return;
    s += n ? '.' : '0.';
  } else {
    const n = s.split(O).pop();
    if (s.length >= 16 || (k == '00' && (!n || n == '0'))) return;
    if (n == '0') s = s.slice(0, -1);
    s += k;
  }
  F.ex = s;
}
function row(t) {
  const a = A(t.ac) || { name: '?', cur: 'PHP' };
  if (t.ty == 'open')
    return `<div class="tm">${tl(t.ts)}</div><div class="tx">${ti('flag', '#e5544f')}<div class="m"><b>Beginning balance</b><span class="mu">${esc(a.name)}</span></div><div class="r"><b class="pos">${t.am < 0 ? '-' : '+'}${P(t.am, a.cur)}</b></div></div>`;
  const R = t.ty == 'trf',
    E = t.ty == 'exp',
    b = R && A(t.to),
    c = t.cat || 'Other',
    i0 = !E && !R && c == 'Other',
    [ic, cl, nm] = R
      ? ['trf', '#4a86f0', 'Transfer']
      : i0
        ? ['incd', '#e5544f', 'Income']
        : [c, CM[c] || '#8e95a6', c];
  const sub = [R ? 'To ' + (b ? esc(b.name) : '?') : '', esc(t.note || '')]
    .filter(Boolean)
    .join(' • ');
  return `<div class="tm">${tl(t.ts)}</div><div class="tx" data-a="et" data-id="${t.id}">${ti(ic, cl)}<div class="m"><b>${esc(nm)}</b>${sub ? `<span class="mu">${sub}</span>` : ''}</div><div class="r"><b class="${E || R ? '' : 'pos'}">${R ? '' : E ? '-' : '+'}${P(t.am, a.cur)}</b><br><span class="chip">${I('wallet', 14)}${esc(a.name)}</span></div></div>`;
}
function groups(l, n) {
  const g = {};
  l.forEach((t) => (g[dk(t.ts)] ??= []).push(t));
  const e = Object.entries(g).sort((x, y) => (x[0] < y[0] ? 1 : -1));
  return n ? e.slice(0, n) : e;
}
const dlab = (k) =>
  k == dk(Date.now())
    ? 'Today'
    : k == dk(Date.now() - 864e5)
      ? 'Yesterday'
      : new Date(k + 'T12:00').toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        });
function dayH(k, l) {
  const s = (ty) => l.filter((t) => t.ty == ty).reduce((n, t) => n + php(t.am, A(t.ac)?.cur), 0),
    e = s('exp'),
    i = s('inc');
  return `<div class="dh" data-a="co" data-v="${k}"><span class="tri${co[k] ? ' cl' : ''}">${I('chev', 20)}</span><div><b>${dlab(k)}</b><div class="ey">${new Date(k + 'T12:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div></div><div class="pls">${e ? `<span class="pl">-${P(e)}</span>` : ''}${i ? `<span class="pl">+${P(i)}</span>` : ''}</div></div>${co[k] ? '' : l.map(row).join('')}`;
}
const flt = () =>
  D.t.filter(
    (t) =>
      (!fd || dk(t.ts) == fd) &&
      (!fl.ty || t.ty == fl.ty) &&
      (!fl.ac || t.ac == fl.ac || t.to == fl.ac) &&
      (!q || [t.cat, t.note, A(t.ac)?.name].join(' ').toLowerCase().includes(q)),
  );
const hl = () => {
  const g = groups(flt());
  return g.length
    ? g.map(([k, x]) => dayH(k, x)).join('')
    : '<div class="card mu" style="margin-top:14px">No transactions match.</div>';
};
function home() {
  const now = new Date(),
    h = now.getHours(),
    ex = D.t.filter((t) => t.ty == 'exp'),
    cv = (t) => php(t.am, A(t.ac)?.cur),
    sm = (l) => l.reduce((s, t) => s + cv(t), 0);
  const mS = new Date(now.getFullYear(), now.getMonth(), 1).getTime(),
    wS = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - ((now.getDay() + 6) % 7),
    ).getTime(),
    tk = dk(now);
  const tot = sm(
      {
        Day: ex.filter((t) => dk(t.ts) == tk),
        Week: ex.filter((t) => t.ts >= wS),
        Month: ex.filter((t) => t.ts >= mS),
      }[seg],
    ),
    mex = sm(ex.filter((t) => t.ts >= mS)),
    min = sm(D.t.filter((t) => t.ty == 'inc' && t.ts >= mS));
  const msg = !D.a.length
    ? 'Add your first account in Wallet, then log spending with the + button.'
    : mex > min
      ? "Spending is ahead of the income you've logged this month. Check your balances and any income you haven't logged."
      : `You've used ${min ? Math.round((mex / min) * 100) : 0}% of the income you've logged this month.`;
  const d7 = [...Array(7)].map((_, i) => {
      const d = new Date(now.getTime() - (6 - i) * 864e5);
      return [
        d.toLocaleDateString('en-US', { weekday: 'narrow' }),
        sm(ex.filter((t) => dk(t.ts) == dk(d))),
      ];
    }),
    mx = Math.max(1, ...d7.map((x) => x[1])),
    gr = groups(
      D.t.filter((t) => t.ty != 'open'),
      3,
    );
  return `<div class="bar"><span></span><button class="pill" data-a="set">${I('gear')}</button></div><div class="ey">${now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div><h1>Good ${h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'}, <b>${NAME}</b>!</h1>
 <div class="band">${MARK}<div class="bub">${msg}</div></div>
 <div class="row2"><div class="card"><div class="ey">Last 7 days</div><div class="bars">${d7.map((d, i) => `<div><i style="height:${Math.max(4, (d[1] / mx) * 64)}px;opacity:${i == 6 ? 1 : 0.4}"></i>${d[0]}</div>`).join('')}</div></div>
 <div class="card"><b style="font-size:20px">${{ Day: 'Today', Week: 'This week', Month: 'This month' }[seg]}</b><div class="big" style="font-size:${Math.max(16, Math.min(28, Math.floor(112 / (P(tot).length * 0.6))))}px">${I('trend', 20)}<span>${P(tot)}</span></div><div class="sg">${['Day', 'Week', 'Month'].map((s) => `<button class="${s == seg ? 'on' : ''}" data-a="sg" data-v="${s}">${s}</button>`).join('')}</div></div></div>
 ${D.b.length || !D.a.length ? '' : `<button class="card bgc" data-a="tab" data-v="plan"><i class="ic" style="--c:#e5544f">${I('plan')}</i><div class="m"><b>Set your first budget</b><span class="mu" style="white-space:normal">Start with one category limit. Food or shopping is usually the quickest win.</span></div></button>`}<div class="vr"><button data-a="tab" data-v="hist">View all${I('chev', 18)}</button></div>${gr.length ? gr.map(([k, l]) => `<h3>${dlab(k)}</h3>${l.map(row).join('')}`).join('') : '<div class="card mu" style="margin-top:12px">Nothing logged yet.</div>'}`;
}
function acc(a, b) {
  const c = a.ty == 'credit';
  return `<div class="ac" style="background:${COL[a.cl || 0]}" data-a="ea" data-id="${a.id}"><div class="ai">${I(a.ty, 24)}</div><div class="m"><b>${esc(a.name)}</b><span>${TL[a.ty]} • ${a.cur}${c && a.due ? ` • due day ${a.due}` : ''}</span></div><div class="r"><b>${hid ? '••••' : (b < 0 && !c ? '-' : '') + P(b, a.cur)}</b><span>${c ? (b < 0 ? 'Owed' : 'Credit') + (a.lim ? ' • ' + P(a.lim + b, a.cur) + ' left' : '') : 'Included'}</span></div></div>`;
}
function wallet() {
  const b = bals(),
    nw = D.a.reduce((s, a) => s + php(b[a.id] || 0, a.cur), 0);
  return `<div class="bar"><span></span><button class="pill" data-a="ea" data-id="new">${I('plus')}</button></div><h1>Accounts</h1><div class="mu" style="margin:-6px 0 4px">Manage your wallets and balances</div>
 <div class="band">${MARK}<div class="bub"><div class="ey">Net worth</div><div class="big" style="margin:4px 0 0">${hid ? '••••••' : (nw < 0 ? '-' : '') + P(nw)}</div><button class="eye" data-a="eye">${I('eye')}</button></div></div>
 ${
   D.a.length
     ? D.a.map((a) => acc(a, b[a.id] || 0)).join('')
     : `<div class="card"><b>Start with an account</b><div class="mu" style="margin:6px 0 4px">Pick a type, then enter what it holds today.</div><div class="chs">${Object.keys(
         TL,
       )
         .map(
           (k) =>
             `<button class="ch" data-a="ea" data-id="new" data-v="${k}">${I(k, 16)}${TL[k]}</button>`,
         )
         .join('')}</div></div>`
 }
 ${D.a.some((a) => a.cur == 'USD') ? `<div class="mu" style="margin-top:12px">USD is counted at ₱${D.rate} per $1. Change it in settings.</div>` : ''}`;
}
function hist() {
  return `<div class="bar"><span></span><div class="g"><button class="pill" data-a="sr">${I('search')}</button><span class="pill"><button data-a="cal">${I('cal')}</button><button data-a="flt">${I('filter')}</button></span></div></div>${sr ? `<input id="q" class="in" placeholder="Search notes and categories" value="${esc(q)}">` : ''}${fdo ? `<div class="chs"><input id="fd" type="date" class="in" style="flex:1;margin:0" value="${fd}"><button class="ch" data-a="cd">Clear</button></div>` : ''}<div id="hl">${hl()}</div>`;
}
const bm = (b) => {
    const f = new Date(b.from || Date.now());
    return f.getFullYear() * 12 + f.getMonth();
  },
  MI = (k) => new Date(Math.floor(k / 12), k % 12, 1).getTime(),
  FQ = { d: 'Daily', w: 'Weekly', b: 'Every 2 weeks', m: 'Monthly', y: 'Yearly' };
// Leftover rolls forward month by month from the budget's first month. Only a positive
// remainder carries; overspending does not shrink next month's limit.
function carry(b, y, m) {
  if (!b.ro) return 0;
  let c = 0;
  for (let k = Math.max(bm(b), y * 12 + m - 60); k < y * 12 + m; k++)
    c = Math.max(0, b.lim + c - (spend(MI(k), MI(k + 1))[b.cat] || 0));
  return c;
}
// Occurrence n is computed from the start date, not as "previous + interval", so a payment
// on the 31st returns to the 31st after a short month instead of drifting to the 28th.
function due(r, n) {
  const s = new Date(r.st),
    y = s.getFullYear(),
    m = s.getMonth(),
    d = s.getDate(),
    H = s.getHours(),
    M = s.getMinutes();
  if (r.fq == 'd') return new Date(y, m, d + n, H, M).getTime();
  if (r.fq == 'w') return new Date(y, m, d + 7 * n, H, M).getTime();
  if (r.fq == 'b') return new Date(y, m, d + 14 * n, H, M).getTime();
  const mm = r.fq == 'm' ? m + n : m + 12 * n;
  return new Date(y, mm, Math.min(d, new Date(y, mm + 1, 0).getDate()), H, M).getTime();
}
const skip = (r) => {
  let k = r.n || 0;
  while (due(r, k) <= Date.now() && k < (r.n || 0) + 1000) k++;
  return k;
};
function rrow(r) {
  const a = A(r.ac) || { name: '?', cur: 'PHP' },
    X = r.ty == 'exp',
    c = r.cat || 'Other',
    i0 = !X && c == 'Other',
    on = r.on !== false;
  return `<div class="card" style="margin-top:10px;${on ? '' : 'opacity:.55'}" data-a="rd" data-id="${r.id}"><div class="lg" style="padding:0">${ti(i0 ? 'incd' : c, i0 ? '#e5544f' : CM[c] || '#8e95a6', 2)}<div class="m"><b>${esc(r.note || (i0 ? 'Income' : c))}</b><span class="mu">${FQ[r.fq]} • ${on ? 'next ' + new Date(due(r, r.n || 0)).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'paused'} • ${esc(a.name)}</span></div><div class="r"><b class="${X ? '' : 'pos'}">${X ? '-' : '+'}${P(r.am, a.cur)}</b></div></div></div>`;
}
const rf = () => {
  const f = RF,
    L = f.ty == 'exp' ? CE : CI;
  return `<div class="hd"><h2>${f.id ? 'Edit recurring' : 'New recurring'}</h2><button data-a="x">${I('x')}</button></div><div class="chs">${[
    ['exp', 'Expense'],
    ['inc', 'Income'],
  ]
    .map(
      ([k, n]) =>
        `<button class="ch${f.ty == k ? ' on' : ''}" data-a="rty" data-v="${k}">${n}</button>`,
    )
    .join(
      '',
    )}</div><div class="lb">Amount</div><input id="ra" class="in" inputmode="decimal" value="${esc(f.am)}"><div class="lb">Account</div><div class="chs">${D.a.map((a) => `<button class="ch${a.id == f.ac ? ' on' : ''}" data-a="rac" data-v="${a.id}">${esc(a.name)}</button>`).join('')}</div><div class="lb">Category</div><div class="cw" style="padding:0;margin-top:8px">${L.map(([c, k]) => `<button class="cc${c == f.cat ? ' on' : ''}" data-a="rca" data-v="${c}">${ti(c, k, 1)}${c}</button>`).join('')}</div><div class="lb">Note</div><input id="rn" class="in" placeholder="e.g. Rent" value="${esc(f.note)}">${
    f.id
      ? `<div class="lb">Repeats ${FQ[f.fq].toLowerCase()}</div>`
      : `<div class="lb">Repeats</div><div class="chs">${Object.entries(FQ)
          .map(
            ([k, n]) =>
              `<button class="ch${f.fq == k ? ' on' : ''}" data-a="rfq" data-v="${k}">${n}</button>`,
          )
          .join(
            '',
          )}</div><div class="lb">First payment date</div><input id="rs" type="date" class="in" value="${f.sd}">`
  }<div class="tp" style="padding:10px 0 0"></div><button class="sv" data-a="rsv">Save</button>${f.id ? `<button class="dl" data-a="rps">${f.on === false ? 'Resume' : 'Pause'}</button><button class="dl" data-a="rdl">Delete</button>` : ''}`;
};
function rsv() {
  const f = RF,
    am = +f.am;
  if (!(am > 0)) return tip('Enter an amount.');
  const old = f.id && D.r.find((z) => z.id == f.id);
  if (f.id && !old) return dis();
  const st = old ? old.st : new Date(f.sd + 'T09:00').getTime();
  if (isNaN(st)) return tip('Pick a start date.');
  const r = {
    k: 'r',
    id: f.id || uid('r'),
    ty: f.ty,
    am,
    ac: f.ac,
    cat: f.cat || 'Other',
    note: f.note.trim(),
    fq: old ? old.fq : f.fq,
    st,
    n: old ? old.n || 0 : 0,
    on: old ? old.on !== false : true,
  };
  col.doc(r.id).set(r);
  runRec([r]);
  dis();
}
const spend = (s, e) => {
  const o = {};
  D.t.forEach((t) => {
    if (t.ty == 'exp' && t.ts >= s && t.ts < e) {
      const c = t.cat || 'Other';
      o[c] = (o[c] || 0) + php(t.am, A(t.ac)?.cur);
    }
  });
  return o;
};
function plan() {
  const n = new Date(),
    y = n.getFullYear(),
    m = n.getMonth() + pm,
    s = new Date(y, m, 1),
    bl = D.b.filter((b) => bm(b) <= y * 12 + m),
    sp0 = spend(s.getTime(), new Date(y, m + 1, 1).getTime()),
    pv = spend(new Date(y, m - 1, 1).getTime(), s.getTime()),
    sum = (o) => Object.values(o).reduce((a, b) => a + b, 0),
    tot = sum(sp0),
    pt = sum(pv),
    cs = Object.entries(sp0).sort((p, r) => r[1] - p[1]);
  let off = 0;
  const seg = cs
      .map(([c, v]) => {
        const p = (v / tot) * 100,
          x = `<circle r="15.9155" cx="21" cy="21" fill="none" stroke="${CM[c] || '#8e95a6'}" stroke-width="6" stroke-dasharray="${p} ${100 - p}" stroke-dashoffset="${-off}"/>`;
        off += p;
        return x;
      })
      .join(''),
    dl = pt ? Math.round(((tot - pt) / pt) * 100) : 0;
  return `<div class="bar"><span></span></div><h1>Plan</h1>
 <div class="ms"><button data-a="pm" data-v="-1"><span style="display:grid;transform:rotate(90deg)">${I('chev', 20)}</span></button><b>${s.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</b><button data-a="pm" data-v="1"><span style="display:grid;transform:rotate(-90deg)">${I('chev', 20)}</span></button></div>
 <div class="card"><div class="ey">Spent</div><div class="big" style="margin:6px 0 2px">${P(tot)}</div><div class="mu">${pt ? `${dl > 0 ? '+' : ''}${dl}% vs ${new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'long' })}` : 'No spending in the previous month'}</div>
 ${tot ? `<div style="display:flex;justify-content:center;margin-top:16px"><svg class="dn" viewBox="0 0 42 42" width="150" height="150"><circle r="15.9155" cx="21" cy="21" fill="none" stroke="#1c1c1e" stroke-width="6"/><g transform="rotate(-90 21 21)">${seg}</g></svg></div>` : '<div class="mu" style="margin-top:12px">No spending logged this month.</div>'}</div>
 ${tot ? `<h3>By category</h3>${cs.map(([c, v]) => `<div class="lg">${ti(c, CM[c] || '#8e95a6', 2)}<div class="m"><b>${c}</b><span class="mu">${Math.round((v / tot) * 100)}%</span></div><div class="r"><b>${P(v)}</b></div></div>`).join('')}` : ''}
 <div class="sx"><h3>Budgets</h3><button class="va" data-a="bd">Add</button></div>${
   bl.length
     ? bl
         .map((b) => {
           const cr = carry(b, y, m),
             av = b.lim + cr,
             s0 = sp0[b.cat] || 0,
             r = s0 / av,
             c = r >= 1 ? '#e5544f' : r >= 0.8 ? '#d9a91c' : '#3fa65c';
           return `<div class="card" style="margin-top:10px" data-a="bd" data-id="${b.id}"><div class="lg" style="padding:0">${ti(b.cat, CM[b.cat] || '#8e95a6', 2)}<div class="m"><b>${b.cat}</b><span class="mu">${P(s0)} of ${P(av)}${cr > 0 ? ' • +' + P(cr) + ' carried' : ''}</span></div><div class="r"><b style="color:${c}">${r >= 1 ? P(s0 - av) + ' over' : P(av - s0) + ' left'}</b></div></div><div class="bg2"><i style="width:${Math.min(100, r * 100)}%;background:${c}"></i></div></div>`;
         })
         .join('')
     : '<div class="card mu">No budgets for this month. Tap Add to set a limit for a category.</div>'
 }
 <div class="sx"><h3>Recurring</h3><button class="va" data-a="rd">Add</button></div>${D.r.length ? D.r.map(rrow).join('') : '<div class="card mu">No recurring payments. Tap Add for bills, subscriptions or regular income.</div>'}`;
}
const bf = () =>
  `<div class="hd"><h2>${BF.id ? 'Edit budget' : 'New budget'}</h2><button data-a="x">${I('x')}</button></div><div class="lb">Category</div><div class="cw" style="padding:0;margin-top:8px">${CE.map(([c, k]) => `<button class="cc${c == BF.cat ? ' on' : ''}" data-a="bc" data-v="${c}">${ti(c, k, 1)}${c}</button>`).join('')}</div><div class="lb">Monthly limit (PHP)</div><input id="bl" class="in" inputmode="decimal" value="${esc(BF.lim)}"><div class="chs"><button class="ch${BF.ro ? ' on' : ''}" data-a="bro">Carry leftover to next month</button></div><div class="tp" style="padding:10px 0 0"></div><button class="sv" data-a="bsv">Save</button>${BF.id ? '<button class="dl" data-a="bdl">Delete budget</button>' : ''}`;
// Entry animation is opt-in: only navigation passes `a`. Otherwise every data refresh
// would replay it.
function render(a) {
  const m = $('#main');
  m.className = a ? 'in' : '';
  if (err) m.innerHTML = `<div class="card" style="margin-top:80px">${esc(err)}</div>`;
  else if (!ok)
    m.innerHTML = `<div class="card" style="margin-top:80px">${slow ? 'Your vault is slow to load. Check your connection and keep this page open.' : 'Opening your vault…'}</div>`;
  else m.innerHTML = { home, wallet, plan, hist }[tab]();
  document
    .querySelectorAll('.nvi button')
    .forEach((b) => b.classList.toggle('on', b.dataset.v == tab));
}
function fm() {
  const f = F,
    R = f.ty == 'trf',
    a = A(f.ac),
    cur = a?.cur || 'PHP',
    v = ev(f.ex),
    to = A(f.to),
    need = R && to && to.cur != cur,
    good = v > 0 && a && (!R || (to && (!need || +f.a2 > 0)));
  const use = {};
  D.t.forEach((t) => {
    if (t.cat) use[t.ty + t.cat] = (use[t.ty + t.cat] || 0) + 1;
  });
  const ord = (f.ty == 'exp' ? CE : CI)
      .map((x) => x[0])
      .sort((p, r) => (use[f.ty + r] || 0) - (use[f.ty + p] || 0)),
    list = f.all ? ord : ord.slice(0, 6),
    ex = f.ex || '0',
    fs = ex.length > 9 ? 44 : ex.length > 6 ? 60 : 84,
    tc = f.ty == 'exp' ? '#f87777' : '#e8484d';
  return `<div class="gr"></div><div class="fh"><button class="cb" data-a="x">${I('x')}</button><div class="sgm">${
    R
      ? '<span class="on" style="background:#e8484d">Transfer</span>'
      : [
          ['exp', 'Expense', '#f87777'],
          ['inc', 'Income', '#e8484d'],
        ]
          .map(
            ([k, n, c]) =>
              `<button class="${f.ty == k ? 'on' : ''}"${f.ty == k ? ` style="background:${c}"` : ''} data-a="ty" data-v="${k}">${n}</button>`,
          )
          .join('')
  }</div><label class="cb">${I('cal')}<input id="dt" type="datetime-local" value="${lt(f.ts)}"></label></div>
 <div class="sb"><button class="am" data-a="kp"><span class="cu">${cur == 'USD' ? '$' : '₱'}</span><b class="an${v ? '' : ' z'}" style="font-size:${fs}px">${esc(ex)}</b></button><div class="pv">${/[+−×÷]/.test(f.ex) && v ? '= ' + P(v, cur) : ''}</div>
 <label class="nt">${I('note')}<input id="nt" placeholder="Add a note…" autocomplete="off" value="${esc(f.note)}"></label>
 ${
   R
     ? `<div class="cr"><span class="ey">To account</span></div><div class="cw">${D.a
         .filter((x) => x.id != f.ac)
         .map(
           (x) =>
             `<button class="cc${x.id == f.to ? ' on' : ''}" data-a="to" data-v="${x.id}">${ti(x.ty, COL[x.cl || 0], 1)}${esc(x.name)}</button>`,
         )
         .join(
           '',
         )}</div>${need ? `<label class="nt" style="margin-top:14px"><b>${to.cur == 'USD' ? '$' : '₱'}</b><input id="a2" inputmode="decimal" placeholder="Amount received" value="${esc(f.a2)}"></label>` : ''}`
     : `<div class="cr"><span class="ey">Category</span><button class="va${f.all ? ' up' : ''}" data-a="all">${f.all ? 'Show less' : 'View all'}${I('chev', 16)}</button></div><div class="cw">${list.map((c) => `<button class="cc${c == f.cat ? ' on' : ''}" data-a="ca" data-v="${c}">${ti(c, CM[c], 1)}${c}</button>`).join('')}</div>`
 }
 ${f.id ? '<div style="padding:14px 18px"><button class="dl" data-a="del">Delete transaction</button></div>' : ''}</div>
 <div class="fx">${f.pk ? `<div class="pk">${D.a.map((x) => `<button class="pi${x.id == f.ac ? ' on' : ''}" data-a="ac" data-v="${x.id}">${ti(x.ty, COL[x.cl || 0], 1)}${esc(x.name)}</button>`).join('')}</div>` : ''}
 ${
   f.kp
     ? `<div class="kpn"><div class="kg">${KK.map((k) => {
         const [l, c] = typeof k == 'string' ? [k, ''] : k;
         return `<button class="${c}" data-a="k" data-v="${l}">${l == 'bk' ? I('bk', 26) : l}</button>`;
       }).join(
         '',
       )}</div><div class="kb"><button class="cp${v ? '' : ' dim'}" data-a="cpy">${I('copy', 18)}Copy</button><button class="cp" data-a="pst">${I('note', 18)}Paste</button><button class="kh" data-a="kh">${I('kp', 26)}</button></div></div>`
     : ''
 }
 <div class="tp"></div><div class="bb"><button class="as" data-a="pk">${a ? ti(a.ty, COL[a.cl || 0], 2) : ''}<div><div class="ey">${R ? 'From' : 'Account'}</div><b>${esc(a?.name || 'Select')}</b></div>${I('chev', 20)}</button><button class="sv2${good ? ' on' : ''}"${good ? ` style="background:${R ? '#e8484d' : tc}"` : ''} data-a="sv">Save ${{ exp: 'Expense', inc: 'Income', trf: 'Transfer' }[f.ty]}</button></div></div>`;
}
function sv() {
  const f = F,
    am = +ev(f.ex).toFixed(2);
  if (!(am > 0) || !A(f.ac)) return;
  const o = { k: 't', id: f.id || uid('t'), ty: f.ty, ac: f.ac, am, ts: f.ts, note: f.note || '' };
  if (f.ty == 'trf') {
    const b = A(f.to);
    if (!b) return;
    o.to = f.to;
    o.am2 = b.cur == A(f.ac).cur ? am : +(+f.a2 || 0).toFixed(2);
    if (!(o.am2 > 0)) return;
  } else o.cat = f.cat || 'Other';
  lastAc = f.ac;
  col.doc(o.id).set(o);
  dis();
}
function nw(ty) {
  if (!D.a.length || (ty == 'trf' && D.a.length < 2)) {
    AF = { name: '', ty: 'debit', cur: 'PHP', cl: 0, ob: '', lim: '', due: '' };
    return show(af());
  }
  F = {
    ty,
    ac: A(lastAc) ? lastAc : D.a[0].id,
    to: '',
    ex: '',
    cat: '',
    note: '',
    ts: Date.now(),
    a2: '',
    kp: 1,
    all: 0,
    pk: 0,
  };
  show(fm(), 1);
}
function af() {
  const f = AF,
    c = f.ty == 'credit';
  return `<div class="hd"><h2>${f.id ? 'Edit account' : 'New account'}</h2><button data-a="x">${I('x')}</button></div><div class="lb">Name</div><input id="name" class="in" value="${esc(f.name)}" placeholder="e.g. Savings">
 <div class="lb">Type</div><div class="chs">${Object.keys(TL)
   .map(
     (k) =>
       `<button class="ch ${k == f.ty ? 'on' : ''}" data-a="aty" data-v="${k}">${I(k, 16)}${TL[k]}</button>`,
   )
   .join('')}</div>
 <div class="lb">Currency</div><div class="chs">${['PHP', 'USD'].map((k) => `<button class="ch ${k == f.cur ? 'on' : ''}" data-a="acu" data-v="${k}">${k}</button>`).join('')}</div>
 <div class="lb">Color</div><div class="chs">${COL.map((x, i) => `<button class="dot ${i == f.cl ? 'on' : ''}" style="background:${x}" data-a="acl" data-v="${i}"></button>`).join('')}</div>
 <div class="lb">${c ? 'Amount owed now' : 'Beginning balance'}</div><input id="ob" class="in" inputmode="decimal" value="${esc(f.ob)}">
 ${c ? `<div class="lb">Credit limit</div><input id="lim" class="in" inputmode="decimal" value="${esc(f.lim)}"><div class="lb">Payment due day of the month</div><input id="due" class="in" inputmode="numeric" value="${esc(f.due)}">` : ''}
 <div class="tp" style="padding:10px 0 0"></div><button class="sv" data-a="sa">Save</button>${f.id ? '<button class="dl" data-a="da">Delete account</button>' : ''}`;
}
function sa() {
  const f = AF;
  if (!f.name.trim()) return tip('Name the account.');
  const id = f.id || uid('a'),
    ob = +f.ob || 0,
    am = f.ty == 'credit' ? -Math.abs(ob) : ob,
    old = D.t.find((t) => t.id == 'o' + id);
  col.doc(id).set({
    k: 'a',
    id,
    name: f.name.trim(),
    ty: f.ty,
    cur: f.cur,
    cl: f.cl,
    lim: +f.lim || 0,
    due: +f.due || 0,
    o: f.o ?? D.a.length,
  });
  if (am)
    col
      .doc('o' + id)
      .set({ k: 't', id: 'o' + id, ty: 'open', ac: id, am, ts: old ? old.ts : Date.now() });
  else if (old) col.doc('o' + id).delete();
  dis();
}
function fs() {
  const c = (k, l) =>
    `<div class="chs">${l.map(([x, n]) => `<button class="ch ${fl[k] == x ? 'on' : ''}" data-a="fl" data-k="${k}" data-v="${esc(x)}">${esc(n)}</button>`).join('')}</div>`;
  return `<div class="hd"><h2>Filter</h2><button data-a="x">${I('x')}</button></div><div class="lb">Type</div>${c(
    'ty',
    [
      ['exp', 'Expense'],
      ['inc', 'Income'],
      ['trf', 'Transfer'],
    ],
  )}<div class="lb">Account</div>${c(
    'ac',
    D.a.map((a) => [a.id, a.name]),
  )}<button class="sv" data-a="x">Done</button><button class="dl" data-a="fc">Clear filters</button>`;
}
const st = () =>
  `<div class="hd"><h2>Settings</h2><button data-a="x">${I('x')}</button></div><div class="lb">USD to PHP rate</div><input id="rt" class="in" inputmode="decimal" value="${esc(SR)}"><div class="mu" style="margin-top:8px">Counts USD accounts and spending in your PHP totals. Update it when the rate moves.</div><div class="lb">Backup</div><div class="chs"><button class="ch" data-a="csv">Download CSV</button><button class="ch" data-a="jsn">Download JSON</button><button class="ch" data-a="imp">Import JSON</button></div><div class="tp" style="padding:10px 0 0"></div><button class="sv" data-a="ssv">Save</button>`;
// Closing plays an exit animation before hiding. show() cancels the pending hide so a
// quick reopen is not hidden by a stale timer.
const show = (h, f) => {
    clearTimeout(ot);
    sh.classList.remove('out');
    sp.className = 'sp' + (f ? ' f' : '');
    sh.hidden = false;
    sp.innerHTML = h;
  },
  dis = () => {
    if (sh.hidden || sh.classList.contains('out')) return;
    F = AF = null;
    arm = 0;
    sh.classList.add('out');
    ot = setTimeout(() => {
      sh.hidden = true;
      sh.classList.remove('out');
    }, 230);
  };
const gd = () => {
    const f = F,
      a = A(f.ac),
      to = A(f.to);
    return ev(f.ex) > 0 && !!a && (f.ty != 'trf' || (!!to && (to.cur == a.cur || +f.a2 > 0)));
  },
  upd = () => {
    const b = $('.sv2');
    if (!b || !F) return;
    const g = gd();
    b.classList.toggle('on', g);
    b.style.background = g ? (F.ty == 'exp' ? '#f87777' : '#e8484d') : '';
  };
const re = () => {
    const s = $('.sb'),
      y = s ? s.scrollTop : 0;
    sp.innerHTML = fm();
    const n = $('.sb');
    if (n) n.scrollTop = y;
  },
  ra = () => {
    sp.innerHTML = af();
  };
const STORE_KEY = 'norman-vault:v1';

// Persistence sits behind doc()/onSnapshot() so the UI never touches localStorage directly
// and a hosted backend can replace this without changing the rest of the app.
// Writes are coalesced into one commit per tick: bulk imports and recurring catch-up would
// otherwise re-serialise the whole store for every document.
function createLocalStore(key) {
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const docs = JSON.parse(localStorage.getItem(key) || '{}');
  const listeners = new Set();
  let queued = false;

  const snapshot = () => ({ docs: Object.values(docs).map((d) => ({ data: () => clone(d) })) });
  const commit = () => {
    if (queued) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      try {
        localStorage.setItem(key, JSON.stringify(docs));
      } catch (e) {
        toast('Could not save: browser storage is full or blocked.');
      }
      listeners.forEach((fn) => fn(snapshot()));
    });
  };

  return {
    doc: (id) => ({
      set: async (data) => {
        docs[id] = clone(data);
        commit();
      },
      delete: async () => {
        delete docs[id];
        commit();
      },
    }),
    setMany(list) {
      list.forEach((d) => (docs[d.id] = clone(d)));
      commit();
    },
    onSnapshot(fn) {
      listeners.add(fn);
      queueMicrotask(() => fn(snapshot()));
    },
  };
}

function download(filename, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exp(kind) {
  const day = dk(Date.now());
  if (kind == 'jsn') {
    const backup = {
      exported: new Date().toISOString(),
      usdToPhp: D.rate,
      accounts: D.a,
      transactions: D.t,
      budgets: D.b,
      recurring: D.r,
    };
    download('norman-vault-' + day + '.json', JSON.stringify(backup, null, 2), 'application/json');
  } else {
    const cell = (v) => {
      v = String(v ?? '');
      return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
    };
    const name = (id) => A(id)?.name || '';
    const TYPE = { exp: 'Expense', inc: 'Income', trf: 'Transfer', open: 'Beginning balance' };
    const rows = [
      [
        'Date',
        'Type',
        'Category',
        'Account',
        'To account',
        'Amount',
        'Currency',
        'Amount received',
        'Received currency',
        'Note',
      ],
      ...[...D.t]
        .reverse()
        .map((t) => [
          lt(t.ts).replace('T', ' '),
          TYPE[t.ty],
          t.cat || '',
          name(t.ac),
          name(t.to),
          t.am,
          A(t.ac)?.cur || '',
          t.ty == 'trf' ? (t.am2 ?? t.am) : '',
          t.ty == 'trf' ? A(t.to)?.cur || '' : '',
          t.note || '',
        ]),
    ];
    download(
      'norman-vault-' + day + '.csv',
      rows.map((r) => r.map(cell).join(',')).join('\n'),
      'text/csv',
    );
  }
  tip('Downloaded.');
}

async function importData(file) {
  try {
    const data = JSON.parse(await file.text());
    const docs = [
      ...(data.accounts || []),
      ...(data.transactions || []),
      ...(data.budgets || []),
      ...(data.recurring || []),
    ];
    if (!docs.length || !docs.every((d) => d && d.id && d.k)) throw new Error('unrecognised file');
    col.setMany(docs);
    if (data.usdToPhp > 0) col.doc('settings').set({ k: 's', id: 'settings', rate: data.usdToPhp });
    toast('Imported ' + docs.length + ' records.');
  } catch (e) {
    tip("That file isn't a Norman's Vault export.");
  }
}

let tt;
const toast = (m) => {
  const e = $('#ts');
  e.textContent = m;
  e.classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => e.classList.remove('on'), 3200);
};
// Runs on load. Nothing can fire in the background, so missed payments are backfilled here.
// Ids are deterministic, so two devices catching up at once write the same documents.
function runRec(L) {
  let c = 0;
  (L || D.r).forEach((r) => {
    if (r.on === false || !A(r.ac)) return;
    let n = r.n || 0,
      x = 0;
    for (; due(r, n) <= Date.now() && x < 120; n++, x++) {
      const ts = due(r, n),
        id = 'x' + r.id + ts;
      col.doc(id).set({
        k: 't',
        id,
        ty: r.ty,
        ac: r.ac,
        am: r.am,
        ts,
        cat: r.cat || 'Other',
        note: r.note || '',
        rc: r.id,
      });
      c++;
    }
    if (x) col.doc(r.id).set({ ...r, n });
  });
  if (c) toast(c + (c > 1 ? ' recurring payments' : ' recurring payment') + ' logged.');
}
// Stagger delays for the entry animation. nth-child cannot take an index variable.
document.head.append(
  Object.assign(document.createElement('style'), {
    textContent:
      [...Array(14)]
        .map(
          (_, i) =>
            `#main.in>:nth-child(${i + 1}),#main.in #hl>:nth-child(${i + 1}){animation-delay:${i * 40}ms}`,
        )
        .join('') +
      '#main.in>:nth-child(n+15),#main.in #hl>:nth-child(n+15){animation-delay:560ms}',
  }),
);
// Two-tap confirm instead of a modal dialog.
const two = (b, fn) => {
  if (arm == b.dataset.a) {
    arm = 0;
    fn();
  } else {
    arm = b.dataset.a;
    b.classList.add('arm');
    tip('Tap again to confirm.');
  }
};
document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.id == 'sh') return dis();
  const el = t.closest('[data-a]'),
    a = el && el.dataset.a,
    v = el && el.dataset.v,
    id = el && el.dataset.id;
  if (a != arm) arm = 0;
  if (a != 'fab') {
    $('#mn').hidden = true;
    $('.fab').classList.remove('x');
  }
  if (!a) return;
  try {
    switch (a) {
      case 'tab':
        tab = v;
        if (v == 'plan') pm = 0;
        render(1);
        scrollTo(0, 0);
        break;
      case 'fab': {
        const m = $('#mn');
        m.hidden = !m.hidden;
        $('.fab').classList.toggle('x', !m.hidden);
        break;
      }
      case 'nx':
      case 'ni':
      case 'nt':
        nw({ nx: 'exp', ni: 'inc', nt: 'trf' }[a]);
        break;
      case 'ty':
        F.ty = v;
        F.cat = '';
        re();
        break;
      case 'k':
        press(v);
        re();
        break;
      case 'kp':
        F.kp = 1;
        re();
        break;
      case 'kh':
        F.kp = 0;
        re();
        break;
      case 'all':
        F.all = !F.all;
        re();
        break;
      case 'pk':
        F.pk = !F.pk;
        re();
        break;
      case 'ac':
        F.ac = v;
        F.pk = 0;
        if (F.to == v) F.to = '';
        re();
        break;
      case 'to':
        F.to = v;
        re();
        break;
      case 'ca':
        F.cat = F.cat == v ? '' : v;
        re();
        break;
      case 'cpy':
        if (ev(F.ex) > 0) {
          navigator.clipboard?.writeText(String(+ev(F.ex).toFixed(2))).then(
            () => tip('Copied.'),
            () => tip('Copy is blocked here.'),
          );
        }
        break;
      case 'pst':
        navigator.clipboard
          .readText()
          .then((s) => {
            const n = parseFloat(s.replace(/[^0-9.]/g, ''));
            if (n > 0) {
              F.ex = String(+n.toFixed(2));
              re();
            } else tip('Nothing to paste.');
          })
          .catch(() => tip('Paste is blocked here.'));
        break;
      case 'sv':
        sv();
        break;
      case 'del':
        two(el, () => {
          col.doc(F.id).delete();
          dis();
        });
        break;
      case 'et': {
        const x = D.t.find((z) => z.id == id);
        F = {
          id,
          ty: x.ty,
          ac: x.ac,
          to: x.to || '',
          ex: String(x.am),
          cat: x.cat || '',
          note: x.note || '',
          ts: x.ts,
          a2: x.ty == 'trf' && x.am2 != x.am ? String(x.am2) : '',
          kp: 1,
          all: 0,
          pk: 0,
        };
        show(fm(), 1);
        break;
      }
      case 'x':
        dis();
        break;
      case 'sg':
        seg = v;
        render();
        break;
      case 'eye':
        hid = !hid;
        render();
        break;
      case 'sr':
        sr = !sr;
        render();
        if (sr) $('#q').focus();
        break;
      case 'cal':
        fdo = !fdo;
        render();
        break;
      case 'cd':
        fd = '';
        fdo = 0;
        render();
        break;
      case 'co':
        co[v] = !co[v];
        $('#hl').innerHTML = hl();
        break;
      case 'flt':
        show(fs());
        break;
      case 'fl':
        fl[el.dataset.k] = fl[el.dataset.k] == v ? '' : v;
        sp.innerHTML = fs();
        render();
        break;
      case 'fc':
        fl = {};
        sp.innerHTML = fs();
        render();
        break;
      case 'ea': {
        const x = id != 'new' && A(id);
        if (x) {
          const o = D.t.find((z) => z.id == 'o' + id);
          AF = {
            id,
            name: x.name,
            ty: x.ty,
            cur: x.cur,
            cl: x.cl || 0,
            ob: o ? String(x.ty == 'credit' ? -o.am : o.am) : '',
            lim: x.lim || '',
            due: x.due || '',
            o: x.o,
          };
        } else AF = { name: '', ty: v || 'debit', cur: 'PHP', cl: 0, ob: '', lim: '', due: '' };
        show(af());
        break;
      }
      case 'aty':
        AF.ty = v;
        ra();
        break;
      case 'acu':
        AF.cur = v;
        ra();
        break;
      case 'acl':
        AF.cl = +v;
        ra();
        break;
      case 'sa':
        sa();
        break;
      case 'da':
        two(el, () => {
          D.r.filter((z) => z.ac == AF.id).forEach((z) => col.doc(z.id).delete());
          D.t.filter((z) => z.ac == AF.id || z.to == AF.id).forEach((z) => col.doc(z.id).delete());
          col.doc(AF.id).delete();
          dis();
        });
        break;
      case 'set':
        SR = String(D.rate);
        show(st());
        break;
      case 'pm':
        pm += +v;
        render(1);
        break;
      case 'bro':
        BF.ro = !BF.ro;
        sp.innerHTML = bf();
        break;
      case 'rd': {
        if (!D.a.length) return nw('exp');
        const x = id && D.r.find((z) => z.id == id);
        RF = x
          ? {
              id,
              ty: x.ty,
              am: String(x.am),
              ac: x.ac,
              cat: x.cat || '',
              note: x.note || '',
              fq: x.fq,
              sd: '',
              on: x.on,
            }
          : {
              ty: 'exp',
              am: '',
              ac: A(lastAc) ? lastAc : D.a[0].id,
              cat: '',
              note: '',
              fq: 'm',
              sd: dk(Date.now()),
              on: true,
            };
        show(rf());
        break;
      }
      case 'rty':
        RF.ty = v;
        RF.cat = '';
        sp.innerHTML = rf();
        break;
      case 'rac':
        RF.ac = v;
        sp.innerHTML = rf();
        break;
      case 'rca':
        RF.cat = RF.cat == v ? '' : v;
        sp.innerHTML = rf();
        break;
      case 'rfq':
        RF.fq = v;
        sp.innerHTML = rf();
        break;
      case 'rsv':
        rsv();
        break;
      case 'rps': {
        const x = D.r.find((z) => z.id == RF.id);
        if (x) {
          const on = x.on === false;
          col.doc(x.id).set({ ...x, on, n: on ? skip(x) : x.n || 0 });
        }
        dis();
        break;
      }
      case 'rdl':
        two(el, () => {
          col.doc(RF.id).delete();
          dis();
        });
        break;
      case 'csv':
      case 'jsn':
        exp(a);
        break;
      case 'imp':
        $('#im').click();
        break;
      case 'bd': {
        const x = id && D.b.find((z) => z.id == id);
        BF = x
          ? { id, cat: x.cat, lim: String(x.lim), ro: x.ro !== false, from: x.from }
          : { cat: '', lim: '', ro: true };
        show(bf());
        break;
      }
      case 'bc':
        BF.cat = v;
        sp.innerHTML = bf();
        break;
      case 'bsv': {
        const l = +BF.lim;
        if (!BF.cat || !(l > 0)) return tip('Pick a category and enter a limit.');
        if (BF.id && BF.id != 'b' + BF.cat) col.doc(BF.id).delete();
        col.doc('b' + BF.cat).set({
          k: 'b',
          id: 'b' + BF.cat,
          cat: BF.cat,
          lim: l,
          ro: !!BF.ro,
          from: BF.from || MI(new Date().getFullYear() * 12 + new Date().getMonth()),
        });
        dis();
        break;
      }
      case 'bdl':
        two(el, () => {
          col.doc(BF.id).delete();
          dis();
        });
        break;
      case 'ssv': {
        const r = +SR;
        if (!(r > 0)) return tip('Enter a rate above zero.');
        col.doc('settings').set({ k: 's', id: 'settings', rate: r });
        dis();
        break;
      }
    }
    if (
      !sh.hidden &&
      [
        'ty',
        'ca',
        'to',
        'ac',
        'aty',
        'acu',
        'acl',
        'bc',
        'fl',
        'rty',
        'rac',
        'rca',
        'rfq',
        'bro',
      ].includes(a)
    ) {
      const n = sp.querySelector(v == null ? `[data-a="${a}"]` : `[data-a="${a}"][data-v="${v}"]`);
      n && n.classList.add('pop');
    }
  } catch (x) {
    tip('Could not save: ' + (x.message || x));
  }
});
document.addEventListener('input', (e) => {
  const t = e.target,
    i = t.id;
  if (i == 'q') {
    q = t.value.toLowerCase();
    $('#hl').innerHTML = hl();
  } else if (i == 'rt') SR = t.value;
  else if (i == 'bl') BF.lim = t.value;
  else if (i == 'ra') RF.am = t.value;
  else if (i == 'rn') RF.note = t.value;
  else if (i == 'rs') RF.sd = t.value;
  else if (F) {
    if (i == 'nt') F.note = t.value;
    else if (i == 'a2') {
      F.a2 = t.value;
      upd();
    } else if (i == 'dt' && t.value) {
      F.ts = new Date(t.value).getTime();
    }
  } else if (AF) AF[i] = t.value;
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id == 'fd') {
    fd = t.value;
    $('#hl').innerHTML = hl();
  } else if (t.id == 'im' && t.files[0]) {
    importData(t.files[0]);
    t.value = '';
  }
});
document.addEventListener('focusin', (e) => {
  if (F && (e.target.id == 'nt' || e.target.id == 'a2')) {
    F.kp = 0;
    const k = $('.kpn');
    if (k) k.hidden = true;
  }
});
$('.nv').innerHTML = `<div class="nvi">${[
  ['home', 'home', 'Home'],
  ['wallet', 'wallet', 'Wallet'],
  ['plan', 'plan', 'Plan'],
  ['hist', 'history', 'History'],
]
  .map(([k, i, n]) => `<button data-a="tab" data-v="${k}">${I(i)}<span>${n}</span></button>`)
  .join('')}</div><button class="fab" data-a="fab" aria-label="Add">${I('plus')}</button>`;
$('#mn').innerHTML = [
  ['nt', 'trf', 'Transfer', ''],
  ['ni', 'inc', 'Income', ''],
  ['nx', 'exp', 'Expense', ''],
]
  .map(
    ([a, i, n, h]) =>
      `<button class="mi" data-a="${a}">${I(i)}<div><b>${n}</b>${h ? `<span class="mu">${h}</span>` : ''}</div></button>`,
  )
  .join('');
render(1);
try {
  col = createLocalStore(STORE_KEY);
  col.onSnapshot(
    (s) => {
      const a = [],
        t = [],
        b = [],
        rr = [];
      s.docs.forEach((d) => {
        const x = d.data();
        if (x.k == 'a') a.push(x);
        else if (x.k == 't') t.push(x);
        else if (x.k == 'b') b.push(x);
        else if (x.k == 'r') rr.push(x);
        else if (x.k == 's') D.rate = x.rate;
      });
      D.a = a.sort((p, r) => (p.o || 0) - (r.o || 0));
      D.t = t.sort((p, r) => r.ts - p.ts);
      D.b = b.sort((p, r) => (p.cat < r.cat ? -1 : 1));
      D.r = rr.sort((p, q) => due(p, p.n || 0) - due(q, q.n || 0));
      ok = 1;
      err = '';
      render(!seen);
      seen = 1;
      // Budgets saved before rollover existed have no start month; stamp them once.
      if (!recDone) {
        recDone = 1;
        D.b
          .filter((x) => !x.from)
          .forEach((x) =>
            col.doc(x.id).set({
              ...x,
              from: MI(new Date().getFullYear() * 12 + new Date().getMonth()),
              ro: true,
            }),
          );
        runRec();
      }
    },
    (e) => {
      err = e.message || 'Storage error.';
      render();
    },
  );
} catch (e) {
  err = 'Browser storage is unavailable. Turn off private browsing and reload.';
  render();
}
setTimeout(() => {
  slow = 1;
  if (!ok && !err) render();
}, 1e4);
