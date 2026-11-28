/* Shared by all three pages. Demo storage: this browser only (localStorage).
   On the live WordPress/WooCommerce version the same data lives on the server. */
const C = { RATE: 16, HOURS: 2, INCLUDED: 6, EXTRA: 2, FEE: 2, MAXP: 20, DAYS: 180,
  SLOTS: ['10:00 – 12:00', '13:00 – 15:00', '16:00 – 18:00'],
  FLYER: '#' /* paste the flyer download link here */ };
/* Types shown in the Conduct a workshop drop-down. Holders can also write their own. */
C.TYPES = ['Painting', 'Drawing', 'Ceramics', 'Printmaking', 'Textiles', 'Photography', 'Sculpture', 'Mixed media'];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '£' + Number(n).toFixed(2);
const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const todayIso = () => iso(new Date());
const fmt = s => new Date(s + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const KEY = 'hva_workshops_v1', BKEY = 'hva_bookings_v1';
/* In this demo, anything not made by the seed data counts as yours. On the live site it is the logged-in member. */
/* Only types of upcoming workshops, so the Attend drop-down never lists types nobody is running. */
const typesInUse = () => [...new Set(all().filter(w => w.date >= todayIso() && w.type).map(w => w.type))].sort((a, b) => a.localeCompare(b));
const isMine = w => !/^sample/.test(w.id);
function getB() { try { const b = JSON.parse(localStorage.getItem(BKEY)); return Array.isArray(b) ? b : []; } catch (e) { return []; } }
function putB(b) { try { localStorage.setItem(BKEY, JSON.stringify(b)); return true; } catch (e) { return false; } }
const left = w => Math.max(0, w.maxp - (w.booked || 0));
const thumb = w => w.img ? `<img src="${w.img}" alt="">` : '<div class="th">Workshop image</div>';
const list = a => a && a.length ? `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p class="sm">[Point]</p>';

function seed() {
  const d = n => iso(new Date(Date.now() + n * 864e5));
  const base = { host: '[Sample holder]', maxp: 8, price: 10, who: ['[Sample: who it is for]'], learn: ['[Sample: what you will learn]'], take: ['[Sample: what you take away]'], info: '[Sample additional information]', codes: [{ c: 'FRIEND', t: 'amt', v: 2 }], img: '', booked: 0 };
  return [
    { ...base, id: 'sample1', group: 'sample1', date: d(5), slot: C.SLOTS[0], title: '[Sample workshop one]', type: 'Painting' },
    { ...base, id: 'sample2', group: 'sample2', date: d(5), slot: C.SLOTS[2], title: '[Sample workshop two]', type: 'Ceramics', booked: 8 },
    { ...base, id: 'sample3', group: 'sample3', date: d(12), slot: C.SLOTS[1], title: '[Sample workshop three]', type: 'Drawing' }
  ];
}
function all() {
  let w; try { w = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!Array.isArray(w)) { w = seed(); put(w); }
  return w;
}
function put(w) {
  try { localStorage.setItem(KEY, JSON.stringify(w)); return true; }
  catch (e) { alert('Sorry, that could not be saved (the image may be too large).'); return false; }
}

/* Calendar with dots. o = { ym, sel, hold, onPick(date), onNav(ym) } */
function cal(root, o) {
  const [y, m] = o.ym.split('-').map(Number), first = (new Date(y, m - 1, 1).getDay() + 6) % 7, n = new Date(y, m, 0).getDate();
  const ws = all().filter(o.filter || (() => true)), today = todayIso(), max = iso(new Date(Date.now() + C.DAYS * 864e5));
  let h = `<div class="head"><button type="button" class="btn g" data-nav="-1" aria-label="Previous month">&larr;</button><strong>${new Date(y, m - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</strong><button type="button" class="btn g" data-nav="1" aria-label="Next month">&rarr;</button></div><div class="grid">`;
  h += ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<div class="wd">${d}</div>`).join('') + '<div></div>'.repeat(first);
  for (let i = 1; i <= n; i++) {
    const d = `${y}-${pad(m)}-${pad(i)}`, c = ws.filter(w => w.date === d).length, off = d < today || (o.hold && d > max);
    h += `<button type="button" class="d${d === o.sel ? ' s' : ''}" data-d="${d}"${off ? ' disabled' : ''} aria-label="${i}, ${c} workshop${c === 1 ? '' : 's'}">${i}<span class="m">${'<i class="dt"></i>'.repeat(Math.min(c, 3))}</span></button>`;
  }
  root.innerHTML = h + '</div>';
  $$('[data-nav]', root).forEach(b => b.onclick = () => { const dt = new Date(y, m - 1 + Number(b.dataset.nav), 1); o.onNav(dt.getFullYear() + '-' + pad(dt.getMonth() + 1)); });
  $$('.d:not([disabled])', root).forEach(b => b.onclick = () => o.onPick(b.dataset.d));
}

document.addEventListener('DOMContentLoaded', () => {
  const r = $('#reset');
  if (r) r.onclick = () => { if (confirm('Clear all demo workshops and start again?')) { localStorage.removeItem(KEY); localStorage.removeItem(BKEY); location.reload(); } };
});
