/* Mesin situs: routing hash, sidebar, kuis, flashcard, glosarium, kalkulator, generator soal hitungan */
{
const P = window.PAGES || [], QZ = window.QZ || {}, FC = window.FC || {}, GL = window.GL || [];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {get(k, d) {try {const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v)} catch (e) {return d}}, set(k, v) {try {localStorage.setItem(k, JSON.stringify(v))} catch (e) {}}};
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
let cur = null;

/* ---------- navigasi ---------- */
const tabs = $('#tabs');
tabs.innerHTML = P.filter(p => !p.hidden).map(p => `<a href="#${p.id}" data-id="${p.id}" style="--c:${p.color}">${p.label}</a>`).join('');

function render(id, anchor) {
  const p = P.find(x => x.id === id) || P[0];
  if (cur !== p.id) {
    cur = p.id;
    document.documentElement.style.setProperty('--acc', p.color);
    $('#main').innerHTML = p.html;
    $$('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.id === p.id));
    const on = $('#tabs a.on'); if (on) on.scrollIntoView({block: 'nearest', inline: 'center'});
    const hs = $$('#main .sec');
    $('#side').innerHTML = hs.length ? '<b>Daftar isi</b>' + hs.map(h => `<a href="#${h.id}">${esc(h.dataset.t || h.querySelector('h2')?.textContent || h.id)}</a>`).join('') : '';
    $('#side').style.display = hs.length ? '' : 'none';
    document.title = (p.title || p.label) + ' · Mikrobiologi Dasar';
    init($('#main'));
  }
  if (anchor) {const el = document.getElementById(anchor); if (el) el.scrollIntoView(); }
  else window.scrollTo(0, 0);
}
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (!h) return render(P[0].id);
  if (P.some(p => p.id === h)) return render(h);
  const p = P.find(x => x.html.includes(`id="${h}"`));
  if (p) return render(p.id, h);
  render(P[0].id);
}
addEventListener('hashchange', route);

/* side highlight */
addEventListener('scroll', () => {
  const hs = $$('#main .sec'); let act = null;
  for (const h of hs) if (h.getBoundingClientRect().top < 140) act = h.id;
  $$('#side a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + act));
}, {passive: true});

/* ---------- pencarian global ---------- */
const idx = [];
P.forEach(p => {
  const d = document.createElement('div'); d.innerHTML = p.html;
  d.querySelectorAll('.sec').forEach(s => idx.push({page: p, id: s.id, t: s.dataset.t || s.querySelector('h2')?.textContent || '', txt: s.textContent.toLowerCase()}));
});
const sr = $('#srch'), box = $('#srchres');
sr.addEventListener('input', () => {
  const v = sr.value.trim().toLowerCase();
  if (v.length < 3) {box.style.display = 'none'; return}
  const hits = idx.filter(x => x.txt.includes(v)).slice(0, 25);
  const g = GL.filter(x => (x[0] + ' ' + x[1]).toLowerCase().includes(v)).slice(0, 8);
  box.innerHTML = (hits.map(x => `<a href="#${x.id}">${esc(x.t)}<small>${esc(x.page.label)}</small></a>`).join('') +
    g.map(x => `<a href="#glosarium">${esc(x[0])}<small>Glosarium: ${esc(x[1].slice(0, 90))}…</small></a>`).join('')) || '<a>Tidak ada hasil</a>';
  box.style.display = 'block';
});
document.addEventListener('click', e => {if (!box.contains(e.target) && e.target !== sr) box.style.display = 'none'});
box.addEventListener('click', () => {box.style.display = 'none'; sr.value = ''});

/* ---------- komponen ---------- */
function init(root) {
  $$('[data-quiz]', root).forEach(quiz);
  $$('[data-fc]', root).forEach(flash);
  $$('[data-gloss]', root).forEach(gloss);
  $$('[data-calc]', root).forEach(calc);
  $$('[data-gen]', root).forEach(gen);
  $$('.done-chk input', root).forEach(c => {
    const k = 'mk-done-' + c.dataset.k; c.checked = store.get(k, false);
    c.addEventListener('change', () => {store.set(k, c.checked); progress()});
  });
  progress();
}
function progress() {
  const all = []; P.forEach(p => {const m = p.html.match(/data-k="[^"]+"/g); if (m) all.push(...m.map(s => s.slice(8, -1)))});
  const done = all.filter(k => store.get('mk-done-' + k, false)).length;
  $$('.prog i').forEach(i => i.style.width = (all.length ? done / all.length * 100 : 0) + '%');
  $$('.progtxt').forEach(t => t.textContent = `${done} dari ${all.length} bab ditandai paham`);
}

/* kuis */
function quiz(el) {
  const id = el.dataset.quiz, data = QZ[id]; if (!data) {el.textContent = 'Kuis belum tersedia'; return}
  if (!/-lama$/.test(id)) data.forEach(q => {
    if (q._m || !Array.isArray(q.o) || typeof q.a !== 'number' || q.o.some(o => /^[A-G]\. |jawaban|Jawaban/.test(o))) return;
    q._m = 1; let h = 11; for (const c of q.q) h = (h * 31 + c.charCodeAt(0)) % 2147483647;
    const ans0 = q.o[q.a], o = q.o.slice();
    for (let i = o.length - 1; i > 0; i--) {h = (h * 16807) % 2147483647; const j = h % (i + 1); [o[i], o[j]] = [o[j], o[i]]}
    q.o = o; q.a = o.indexOf(ans0);
  });
  let order = data.map((_, i) => i);
  const saved = store.get('mk-q-' + id, {});
  const tagsOf = q => q.t ? q.t.split(',').map(t => t.trim()) : [];
  const tags = [...new Set(data.flatMap(tagsOf))]; let tf = '';
  el.classList.add('quiz');
  const draw = () => {
    el.innerHTML = `<div class="qbar"><button class="btn f" data-a="shuf">Acak urutan</button><button class="btn" data-a="rev">Tampilkan semua pembahasan</button><button class="btn" data-a="reset">Ulangi</button>${tags.length > 1 ? `<select class="tf" aria-label="Saring per topik" style="min-height:44px;border-radius:999px;padding:0 12px;font:700 14px Nunito"><option value="">Semua topik</option>${tags.map(t => `<option${t === tf ? ' selected' : ''}>${t}</option>`).join('')}</select>` : ''}<span class="score"></span></div>` +
      order.filter(i => !tf || tagsOf(data[i]).includes(tf)).map((i, n) => {
        const q = data[i], opts = q.o || ['Benar', 'Salah'];
        return `<div class="q" data-i="${i}"><div class="qt"><b class="no">${q.no || n + 1}</b>${q.t ? q.t.split(',').map(t => `<span class="tag">${t.trim()}</span>`).join('') : ''}${q.d ? '<span class="tag dbt">kunci perlu dicermati</span>' : ''}<div>${q.q}</div></div>${q.img || ''}
        <div class="opts">${opts.map((o, j) => `<button class="opt" data-j="${j}">${/^[A-G]\. /.test(o) ? '' : String.fromCharCode(65 + j) + '. '}${o}</button>`).join('')}</div>
        <div class="exp"><span class="k">Jawaban: ${ans(q, opts)}</span><div>${q.e || ''}</div>${q.k ? `<span class="src">${q.k}</span>` : ''}${q.d ? `<span class="dbtn"><b>Catatan keraguan:</b> ${q.d}</span>` : ''}</div></div>`;
      }).join('');
    $$('.q', el).forEach(qe => {const i = +qe.dataset.i; if (saved[i] != null) mark(qe, i, saved[i], false)});
    score();
  };
  const ok = (q, j) => Array.isArray(q.a) ? q.a.includes(j) : (typeof q.a === 'boolean' ? (q.a ? 0 : 1) === j : q.a === j);
  function ans(q, opts) {
    if (typeof q.a === 'boolean') return q.a ? 'Benar (True)' : 'Salah (False)';
    const arr = Array.isArray(q.a) ? q.a : [q.a];
    return arr.map(j => (/^[A-G]\. /.test(opts[j]) ? '' : String.fromCharCode(65 + j) + '. ') + opts[j]).join(' / ');
  }
  function mark(qe, i, j, save = true) {
    const q = data[i]; qe.classList.add('done');
    $$('.opt', qe).forEach(b => {const k = +b.dataset.j; if (ok(q, k)) b.classList.add('ok'); else if (k === j) b.classList.add('no')});
    if (save) {saved[i] = j; store.set('mk-q-' + id, saved)}
  }
  function score() {
    const n = Object.keys(saved).length, c = Object.entries(saved).filter(([i, j]) => ok(data[i], j)).length;
    $('.score', el).textContent = `Skor ${c}/${n} dijawab · total ${data.length} soal`;
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('opt')) {const qe = b.closest('.q'), i = +qe.dataset.i; if (qe.classList.contains('done')) return; mark(qe, i, +b.dataset.j); score(); return}
    if (b.dataset.a === 'shuf') {order.sort(() => Math.random() - .5); draw()}
    if (b.dataset.a === 'rev') {el.classList.toggle('reveal'); b.textContent = el.classList.contains('reveal') ? 'Sembunyikan pembahasan' : 'Tampilkan semua pembahasan'}
    if (b.dataset.a === 'reset') {for (const k in saved) delete saved[k]; store.set('mk-q-' + id, saved); order = data.map((_, i) => i); draw()}
  });
  el.addEventListener('change', e => {if (e.target.classList.contains('tf')) {tf = e.target.value; draw()}});
  draw();
}

/* flashcard */
function flash(el) {
  const d = FC[el.dataset.fc] || [];
  el.classList.add('fc');
  el.innerHTML = d.map(([a, b]) => `<div class="fcard" tabindex="0" data-a="${esc(a)}" data-b="${esc(b)}">${a}</div>`).join('');
  el.addEventListener('click', e => {const c = e.target.closest('.fcard'); if (!c) return; const f = c.classList.toggle('flip'); c.innerHTML = f ? c.dataset.b : c.dataset.a});
  el.addEventListener('keydown', e => {if (e.key === 'Enter' || e.key === ' ') {e.preventDefault(); e.target.click()}});
}

/* glosarium */
function gloss(el) {
  const cats = [...new Set(GL.map(g => g[2]))];
  el.innerHTML = `<div class="calc" style="grid-template-columns:2fr 1fr"><div><label for="gq">Cari istilah</label><input id="gq" placeholder="contoh: kemolitotrof, MIC, anammox"></div><div><label for="gc">Kelompok</label><select id="gc"><option value="">Semua (${GL.length})</option>${cats.map(c => `<option>${c}</option>`).join('')}</select></div></div><div class="tw"><table class="stack"><thead><tr><th>Istilah</th><th>Arti sederhana</th><th>Bab</th></tr></thead><tbody></tbody></table></div>`;
  const tb = $('tbody', el), q = $('#gq', el), c = $('#gc', el);
  const f = () => {const v = q.value.toLowerCase(), cc = c.value;
    const r = GL.filter(g => (!cc || g[2] === cc) && (g[0] + ' ' + g[1]).toLowerCase().includes(v)).sort((a, b) => a[0].localeCompare(b[0]));
    tb.innerHTML = r.map(g => `<tr><td><b>${g[0]}</b></td><td>${g[1]}</td><td>${g[2]}</td></tr>`).join('') || '<tr><td colspan="3">Tidak ditemukan</td></tr>'};
  q.addEventListener('input', f); c.addEventListener('change', f); f();
}

/* ---------- kalkulator ---------- */
const sci = (x, d = 2) => {if (!isFinite(x)) return '–'; if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); if (e >= -2 && e < 4) return (+x.toFixed(d + 1)).toLocaleString('id-ID'); return `${(x / 10 ** e).toFixed(d).replace('.', ',')} × 10<sup>${e}</sup>`};
const num = v => parseFloat(String(v).replace(',', '.'));
const MPN = {'000': '<3', '001': 3, '010': 3, '011': 6.1, '020': 6.2, '030': 9.4, '100': 3.6, '101': 7.2, '102': 11, '110': 7.4, '111': 11, '120': 11, '121': 15, '130': 16, '200': 9.2, '201': 14, '202': 20, '210': 15, '211': 20, '212': 27, '220': 21, '221': 28, '222': 35, '230': 29, '231': 36, '300': 23, '301': 38, '302': 64, '310': 43, '311': 75, '312': 120, '313': 160, '320': 93, '321': 150, '322': 210, '323': 290, '330': 240, '331': 460, '332': 1100, '333': '>1100'};
window.MPNT = MPN;
const CALC = {
  cfu: {t: 'Hitungan cawan (CFU/ml)', f: [['n', 'Jumlah koloni pada cawan', 150], ['p', 'Faktor pengenceran tabung (mis. 100000 untuk 1:10⁵)', 100000], ['v', 'Volume yang dicawankan (ml)', 0.1]],
    run: ({n, p, v}) => {const fp = p / v, r = n * fp; return {big: `${sci(r)} CFU/ml`, steps: [`Faktor pengenceran cawan = pengenceran tabung ÷ volume = ${p.toLocaleString('id-ID')} ÷ ${v} = ${sci(fp)}`, `CFU/ml = koloni × faktor = ${n} × ${sci(fp)} = ${sci(r)}`, n < 30 ? 'Peringatan: < 30 koloni → TSUD (terlalu sedikit untuk dihitung), secara statistik tidak dipakai.' : n > 300 ? 'Peringatan: > 300 koloni → TBUD (terlalu banyak untuk dihitung), tidak dipakai.' : 'Koloni 30–300: memenuhi syarat statistik.']}}},
  dil: {t: 'Desain pengenceran: volume sampel (X) dan pengencer (Y)', f: [['tot', 'Volume total tiap tabung (ml)', 10], ['fac', 'Pengenceran per tahap (mis. 10 atau 100)', 10]],
    run: ({tot, fac}) => {const x = tot / fac, y = tot - x; return {big: `X = ${sci(x)} ml, Y = ${sci(y)} ml`, steps: [`Pengenceran 1:${fac} artinya sampel = 1/${fac} dari volume total`, `X (sampel) = ${tot} ÷ ${fac} = ${sci(x)} ml`, `Y (NaCl 0,85%) = ${tot} − ${sci(x)} = ${sci(y)} ml`, `Contoh di panduan: 0,1 ml + 9,9 ml = 1:100; 1 ml + 9 ml = 1:10`]}}},
  mpn: {t: 'MPN 3 seri tabung (0,1 / 0,01 / 0,001 ml)', f: [['a', 'Tabung positif seri 1 (pengenceran 10⁻¹)', 3], ['b', 'Tabung positif seri 2 (10⁻²)', 2], ['c', 'Tabung positif seri 3 (10⁻³)', 1], ['m', 'Pengenceran tabung tengah (10⁻² → isi 0,01)', 0.01]],
    run: ({a, b, c, m}) => {const key = `${a | 0}${b | 0}${c | 0}`, v = MPN[key]; if (v == null) return {big: 'Kombinasi tidak ada di tabel ringkas', steps: ['Gunakan tabel MPN lengkap']};
      const nv = typeof v === 'number' ? v * (1 / m) / 100 : v; return {big: `${typeof nv === 'number' ? sci(nv) : nv} MPN/ml`, steps: [`Kombinasi tabung positif = ${a}-${b}-${c} → nilai tabel MPN = ${v}`, `Rumus panduan: MPN/ml = nilai tabel × (1/pengenceran tabung tengah) ÷ 100`, typeof v === 'number' ? `= ${v} × (1/${m}) ÷ 100 = ${sci(nv)} MPN/ml` : 'Nilai di batas tabel, laporkan sebagai < atau >.']}}},
  hemo: {t: 'Hemasitometer Neubauer', f: [['n', 'Jumlah sel terhitung', 400], ['k', 'Jumlah kotak kecil yang dihitung (5 kotak besar = 80)', 80], ['p', 'Faktor pengenceran (1 bila tidak diencerkan)', 1]],
    run: ({n, k, p}) => {const A = k * 0.0025, V = A * 0.1, perml = n / V * 1000 * p; return {big: `${sci(perml)} sel/ml`, steps: [`Luas = ${k} × 0,0025 mm² = ${sci(A)} mm²`, `Volume = luas × kedalaman 0,1 mm = ${sci(V)} mm³`, `Sel/mm³ = ${n} ÷ ${sci(V)} = ${sci(n / V)}`, `1 ml = 1000 mm³ → ${sci(n / V)} × 1000 = ${sci(n / V * 1000)} sel/ml`, p > 1 ? `× faktor pengenceran ${p} = ${sci(perml)} sel/ml` : 'Tanpa pengenceran.', 'Jalan pintas: sel/ml = (jumlah sel ÷ jumlah kotak kecil) × 4 × 10⁶ × pengenceran']}}},
  od: {t: 'Turbidimetri: %T ⇄ OD', f: [['t', 'Persen transmitans (%T)', 50]],
    run: ({t}) => {const od = 2 - Math.log10(t); return {big: `OD = ${od.toFixed(3).replace('.', ',')}`, steps: [`OD (absorbansi) = 2 − log %T`, `= 2 − log ${t} = 2 − ${Math.log10(t).toFixed(3)} = ${od.toFixed(3)}`, 'Makin keruh (sel makin banyak) → %T turun → OD naik. Kalibrasi blanko medium steril: %T = 100, A = 0.']}}},
  med: {t: 'Massa bubuk medium', f: [['g', 'Komposisi pada label (gram per liter)', 20], ['v', 'Volume medium yang dibuat (ml)', 480]],
    run: ({g, v}) => {const m = g * v / 1000; return {big: `${sci(m)} gram`, steps: [`Massa = (g/L) × volume (L)`, `= ${g} × ${v}/1000 = ${sci(m)} g`, 'Panduan: NA 2 g/100 ml (= 20 g/L). Agar (pemadat) 1,5–2% ditambahkan SEBELUM sterilisasi.']}}},
  gen: {t: 'Pertumbuhan eksponensial & waktu generasi', f: [['n0', 'Jumlah sel awal N₀', 1000], ['t', 'Lama fase log (menit)', 120], ['g', 'Waktu generasi g (menit)', 20]],
    run: ({n0, t, g}) => {const n = t / g, N = n0 * 2 ** n, k = Math.log(2) / g; return {big: `N = ${sci(N)} sel`, steps: [`Jumlah generasi n = t ÷ g = ${t} ÷ ${g} = ${sci(n)}`, `N = N₀ × 2ⁿ = ${n0} × 2^${sci(n)} = ${sci(N)}`, `Laju pertumbuhan spesifik μ = ln2 ÷ g = ${k.toFixed(4)} per menit`, 'Kebalikannya: n = (log N − log N₀) ÷ log 2 = 3,3 × (log N − log N₀)']}}}
};
function calc(el) {
  const c = CALC[el.dataset.calc]; if (!c) return;
  el.innerHTML = `<div class="card"><h4 style="margin-top:0">${c.t}</h4><div class="calc"><div>${c.f.map(([k, l, d]) => `<label for="c-${el.dataset.calc}-${k}">${l}</label><input id="c-${el.dataset.calc}-${k}" data-k="${k}" inputmode="decimal" value="${d}">`).join('')}</div><div class="res"><span>Hasil</span><span class="big"></span><ol></ol></div></div></div>`;
  const run = () => {const v = {}; $$('input', el).forEach(i => v[i.dataset.k] = num(i.value)); const r = c.run(v); $('.big', el).innerHTML = r.big; $('ol', el).innerHTML = r.steps.map(s => `<li>${s}</li>`).join('')};
  el.addEventListener('input', run); run();
}

/* ---------- generator soal hitungan acak ---------- */
const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a, pick = a => a[R(0, a.length - 1)];
const GEN = {
  cfu() {const e = R(3, 7), v = pick([0.1, 1, 0.5]), n = R(31, 290); const fp = 10 ** e / v;
    return [`Dari tabung pengenceran 10⁻${e}, sebanyak ${String(v).replace('.', ',')} ml dicawankan (metode sebar/tuang) dan tumbuh ${n} koloni. Berapa CFU/ml sampel awal?`,
      [`Faktor pengenceran cawan = 10${'⁻'}${e} × ${String(v).replace('.', ',')} → dibalik: ${sci(fp)}`, `CFU/ml = ${n} × ${sci(fp)} = ${sci(n * fp)} CFU/ml`, `Koloni ${n} ada di rentang 30–300 sehingga sah dipakai.`]]},
  cfu2() {const e = R(4, 6), a = R(120, 290), b = R(12, 29);
    return [`Cawan pengenceran 10⁻${e} (1 ml) berisi ${a} koloni, cawan 10⁻${e + 1} (1 ml) berisi ${b} koloni. Tentukan CFU/ml dan cawan mana yang dipakai.`,
      [`Cawan 10⁻${e + 1}: ${b} koloni < 30 → TSUD, tidak dipakai`, `Cawan 10⁻${e}: ${a} koloni (30–300) → dipakai`, `CFU/ml = ${a} × 10^${e} = ${sci(a * 10 ** e)} CFU/ml`]]},
  dil() {const s = pick([[0.1, 9.9, 100], [1, 9, 10], [0.5, 4.5, 10], [0.1, 0.9, 10], [1, 99, 100]]);
    return [`Kamu ingin membuat pengenceran 1:${s[2]} dengan volume total ${String(s[0] + s[1]).replace('.', ',')} ml. Berapa volume sampel (X) dan NaCl 0,85% (Y)?`, [`X = volume total ÷ ${s[2]} = ${String(s[0]).replace('.', ',')} ml`, `Y = total − X = ${String(s[1]).replace('.', ',')} ml`, `Cek: (${String(s[0]).replace('.', ',')}) ÷ (${String(s[0]).replace('.', ',')} + ${String(s[1]).replace('.', ',')}) = 1/${s[2]}`]]},
  mpn() {const keys = Object.keys(MPN).filter(k => typeof MPN[k] === 'number'), k = pick(keys);
    return [`Uji MPN 3 seri (10⁻¹, 10⁻², 10⁻³; tiap tabung diinokulasi 1 ml) memberi tabung positif ${k[0]}-${k[1]}-${k[2]}. Dengan tabel MPN (nilai = ${MPN[k]}), berapa MPN/ml?`,
      [`Kombinasi ${k[0]}-${k[1]}-${k[2]} → tabel = ${MPN[k]}`, `MPN/ml = ${MPN[k]} × (1/10⁻²) ÷ 100 = ${MPN[k]} MPN/ml`, `Tabung positif = keruh + ada gas di tabung Durham (LSTB, coliform).`]]},
  hemo() {const big = R(3, 5), n = R(60, 400), p = pick([1, 10, 100]), k = big * 16, c = n / k * 4e6 * p;
    return [`Pada hemasitometer Neubauer dihitung ${n} sel khamir dalam ${big} kotak besar (masing-masing 16 kotak kecil). Suspensi ${p > 1 ? 'diencerkan ' + p + '×' : 'tidak diencerkan'}. Berapa sel/ml?`,
      [`Kotak kecil = ${big} × 16 = ${k}; luas = ${k} × 0,0025 = ${sci(k * 0.0025)} mm²`, `Volume = ${sci(k * 0.0025)} × 0,1 mm = ${sci(k * 0.00025)} mm³`, `Sel/ml = ${n} ÷ ${sci(k * 0.00025)} mm³ × 1000 ${p > 1 ? '× ' + p : ''} = ${sci(c)} sel/ml`]]},
  od() {const t = R(15, 95); return [`Pembacaan spektrofotometer (620 nm) suatu biakan E. coli = ${t} %T. Berapa nilai OD-nya?`, [`OD = 2 − log %T`, `= 2 − log ${t} = 2 − ${Math.log10(t).toFixed(3)} = ${(2 - Math.log10(t)).toFixed(3)}`]]},
  med() {const g = pick([20, 23, 28, 30, 39]), v = pick([150, 250, 300, 480, 750, 1200]);
    return [`Label botol medium tertulis ${g} g/L. Berapa gram bubuk untuk membuat ${v} ml medium?`, [`m = ${g} × ${v}/1000`, `= ${sci(g * v / 1000)} g`]]},
  gen() {const g = pick([20, 30, 40, 60]), t = g * R(3, 10), n0 = pick([100, 500, 1000, 5000]);
    return [`Bakteri dengan waktu generasi ${g} menit, jumlah awal ${n0} sel, tumbuh di fase log selama ${t} menit. Berapa jumlah selnya?`, [`n = ${t}/${g} = ${t / g} generasi`, `N = ${n0} × 2^${t / g} = ${sci(n0 * 2 ** (t / g))} sel`]]},
  gen2() {const n0 = pick([1e3, 1e4, 1e5]), n = R(4, 9), t = R(2, 6) * 60, N = n0 * 2 ** n;
    return [`Populasi naik dari ${sci(n0)} menjadi ${sci(N)} sel/ml dalam ${t} menit fase log. Berapa waktu generasinya?`, [`n = (log N − log N₀)/log 2 = (${Math.log10(N).toFixed(3)} − ${Math.log10(n0).toFixed(3)})/0,301 = ${n}`, `g = t/n = ${t}/${n} = ${(t / n).toFixed(1)} menit`]]},
  mic() {const ab = ['Ampisilin', 'Tetrasiklin', 'Streptomisin', 'Vankomisin'], v = ab.map(() => pick([0.25, 0.5, 1, 2, 4, 8])); const mi = Math.min(...v), w = ab[v.indexOf(mi)];
    return [`Nilai MIC terhadap S. aureus: ${ab.map((a, i) => a + ' ' + String(v[i]).replace('.', ',') + ' µg/ml').join('; ')}. Antibiotik mana yang paling efektif (bakteri paling sensitif)?`, [`MIC = konsentrasi terendah yang sudah menghambat pertumbuhan`, `Makin KECIL MIC → makin sedikit antibiotik yang dibutuhkan → makin efektif/sensitif`, `Jawaban: ${w} (MIC ${String(mi).replace('.', ',')} µg/ml)${v.filter(x => x === mi).length > 1 ? ' (ada nilai sama, keduanya setara)' : ''}`]]},
  biogas() {const v = R(100, 900), p = R(55, 65); return [`Digester anaerob menghasilkan ${v} m³ biogas/hari dengan kadar metana ${p}%. Berapa m³ CH₄/hari dan energinya (≈ 35,8 MJ/m³ CH₄)?`, [`CH₄ = ${v} × ${p}% = ${(v * p / 100).toFixed(1)} m³/hari`, `Energi = ${(v * p / 100).toFixed(1)} × 35,8 = ${(v * p / 100 * 35.8).toFixed(0)} MJ/hari (pengayaan teknik lingkungan; kadar 55–65% sesuai slide)`]]}
};
function gen(el) {
  const types = el.dataset.gen.split(',');
  el.innerHTML = `<div class="qbar"><button class="btn f">Buat soal baru</button><span class="score">Soal hitungan acak tak terbatas</span></div><div class="gl"></div>`;
  const gl = $('.gl', el);
  const mk = () => {const [q, s] = GEN[pick(types)](); gl.insertAdjacentHTML('afterbegin', `<div class="q"><div class="qt">${q}</div><details><summary>Lihat pembahasan langkah demi langkah</summary><ol>${s.map(x => `<li>${x}</li>`).join('')}</ol></details></div>`)};
  $('button', el).addEventListener('click', mk); mk(); mk();
}

route();
}
