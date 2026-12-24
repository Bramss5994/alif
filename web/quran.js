/* =====================================================================
   Alif — Le Coran : lecteur complet, cours de tajwid, petites sourates
   Texte : Coran uthmani (lecture Hafs), Complexe du Roi Fahd (via quran-json, CC BY-SA 4.0)
   Traduction : Muhammad Hamidullah (révisée). Récitation : Mahmoud Khalil Al-Husary (mu'allim),
   fichiers EveryAyah. Phonétique française et couleurs du tajwid : générées pour Alif.
   Règle d'or : le texte du Coran n'est JAMAIS lu par la voix de synthèse, seulement par le récitateur.
   ===================================================================== */

const QAUDIO_BASE = 'https://everyayah.com/data/Husary_Muallim_128kbps/';
const pad3 = n => String(n).padStart(3, '0');
const ayahUrl = (s, v) => QAUDIO_BASE + pad3(s) + pad3(v) + '.mp3';
const arNum = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const stripTags = h => h.replace(/<[^>]+>/g, '');
const qInfo = n => QURAN_INDEX[n - 1];           // [n, nom arabe, translit, nom fr, M/D, nb versets]
const qName = n => qInfo(n)[2];
const qFr = n => qInfo(n)[3];
const qVerse = (s, v) => (QURAN.data[s] || [])[v - 1];  // [html, phonétique, traduction]

QURAN.get = function (n) {
  if (this.data[n]) return Promise.resolve(this.data[n]);
  return new Promise((res, rej) => {
    const sc = document.createElement('script');
    sc.src = 'quran/s' + pad3(n) + '.js';
    sc.onload = () => res(this.data[n]);
    sc.onerror = () => rej(new Error('sourate introuvable'));
    document.head.appendChild(sc);
  });
};

/* ---------- Lecteur audio du récitateur ---------- */
const QAudio = {
  el: null, list: [], i: 0, rep: 1, k: 0, onStep: null, onEnd: null, playing: false,
  ensure() {
    if (!this.el) {
      this.el = new Audio();
      this.el.preload = 'auto';
      this.el.addEventListener('ended', () => this.step());
      this.el.addEventListener('error', () => this.fail());
    }
    return this.el;
  },
  play(list, opts = {}) {
    try { Speech.seq++; if (Speech.audio) Speech.audio.pause(); if (P.kind === 'android') AlifAndroid.stop(); else if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
    this.halt();
    this.list = (Array.isArray(list) ? list : [list]).map(x => typeof x === 'string' ? { url: x } : x);
    this.i = 0; this.k = 0; this.rep = opts.repeat || 1;
    this.onStep = opts.onStep || null; this.onEnd = opts.onEnd || null;
    this.start();
  },
  start() {
    const it = this.list[this.i];
    if (!it) return this.finish();
    const a = this.ensure();
    a.src = it.url;
    this.playing = true;
    if (this.onStep) this.onStep(it, this.i);
    a.play().catch(e => {
      if (e && e.name === 'NotAllowedError') { this.playing = false; toast('Touche ▶ pour lancer l’écoute.'); }
      else if (e && e.name !== 'AbortError') this.fail();
    });
  },
  step() {
    this.k++;
    if (this.k < this.rep) { this.el.currentTime = 0; this.el.play().catch(() => {}); return; }
    this.k = 0; this.i++;
    if (this.i < this.list.length) this.start(); else this.finish();
  },
  finish() {
    this.playing = false;
    const cb = this.onEnd, st = this.onStep;
    this.onEnd = null;
    if (st) st(null, -1);
    if (cb) cb();
  },
  fail() {
    if (!this.playing) return;
    this.playing = false;
    toast(navigator.onLine === false ? 'Pas de connexion : l’écoute du Coran a besoin d’internet.' : 'Impossible de lire l’audio. Vérifie ta connexion internet.');
    if (this.onStep) this.onStep(null, -1);
  },
  halt() { if (this.el) { try { this.el.pause(); } catch (e) {} } this.playing = false; },
  stop() { const had = this.playing, st = this.onStep; this.halt(); if (had && st) st(null, -1); },
};
window.QAudio = QAudio;

function verseAudio(s, v) { return [{ url: ayahUrl(s, v), s, v }]; }
function surahAudio(s, from) {
  const n = qInfo(s)[5], list = [];
  from = from || 1;
  if (from === 1 && s !== 1 && s !== 9) list.push({ url: ayahUrl(1, 1), s, v: 0 });
  for (let v = from; v <= n; v++) list.push({ url: ayahUrl(s, v), s, v });
  return list;
}
function qPlayBtn(audio, label) {
  const b = el('button', { class: 'btn spk qspk', onclick: e => {
    e.stopPropagation();
    if (QAudio.playing && b.classList.contains('on')) { QAudio.stop(); return; }
    document.querySelectorAll('.qspk.on').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    QAudio.play(audio, { onStep: it => { if (!it) b.classList.remove('on'); } });
  } }, '🔊 ' + (label || 'Écouter'));
  return b;
}

/* ---------- Réglages Coran du profil ---------- */
function qPrefs() {
  if (!profile) return { ph: true, tr: true, tj: true, size: 1, rep: 1 };
  profile.q = Object.assign({ ph: true, tr: true, tj: true, size: 1, rep: 1, mark: null }, profile.q || {});
  return profile.q;
}

/* ---------- Tajwid : couleurs et noms des règles ---------- */
const TJ = {
  g: { name: 'Ghunna', long: 'Ghunna : noun ou mim avec chadda, on chante du nez 2 temps' },
  k: { name: 'Ikhfa', long: 'Ikhfa : le n (ou le m devant ب) est caché, son nasal' },
  d: { name: 'Idgham avec ghunna', long: 'Idgham avec ghunna : le n entre dans la lettre suivante (ي ن م و) en chantant du nez' },
  n: { name: 'Idgham sans ghunna', long: 'Idgham sans ghunna : le n disparaît dans ل ou ر, sans son nasal' },
  m: { name: 'Idgham du mim', long: 'Idgham du mim : un mim entre dans le mim suivant, avec ghunna' },
  q: { name: 'Iqlab', long: 'Iqlab : devant ب, le n devient un m caché (petit mim ۢ)' },
  l: { name: 'Qalqala', long: 'Qalqala : petit rebond sur ق ط ب ج د sans voyelle' },
  a: { name: 'Madd de 4 ou 5 temps', long: 'Madd long (signe ٓ suivi d’une hamza) : 4 ou 5 temps' },
  b: { name: 'Madd de 6 temps', long: 'Madd obligatoire (signe ٓ suivi d’une chadda ou d’un sukun) : 6 temps' },
  s: { name: 'Lettre non prononcée', long: 'Lettre écrite mais non prononcée (alif de liaison, lam solaire…)' },
};
const TJ_ORDER = ['g', 'k', 'd', 'n', 'm', 'q', 'l', 'a', 'b', 's'];
function tjLegend() {
  return el('div', { class: 'tjlegend' }, TJ_ORDER.map(k => el('div', { class: 'tjl' }, el('span', { class: 'tjdot tj-' + k }), el('span', {}, TJ[k].long))));
}
/* Garde une seule règle en surbrillance (occ-ième occurrence de la classe) */
function tjOnly(html, cls, occ) {
  let n = -1;
  return html.replace(/<i class=(\w)>/g, (m, c) => { if (c === cls) { n++; if (n === occ) return '<i class=hl>'; } return '<i>'; });
}
function tjCount(html, cls) { return (html.match(new RegExp('<i class=' + cls + '>', 'g')) || []).length; }
let TJ_CACHE = null;
function tjSamples(cls) {
  if (!TJ_CACHE) {
    TJ_CACHE = {};
    for (const s of [1, ...Array.from({ length: 37 }, (_, i) => 78 + i)]) {
      (QURAN.data[s] || []).forEach((vv, i) => {
        const words = stripTags(vv[0]).split(' ').length;
        if (words > 14) return;
        const re = /<i class=(\w)>/g; let mm; const cnt = {};
        while ((mm = re.exec(vv[0]))) { const c = mm[1]; cnt[c] = (cnt[c] || 0) + 1; (TJ_CACHE[c] = TJ_CACHE[c] || []).push({ s, v: i + 1, occ: cnt[c] - 1 }); }
      });
    }
  }
  return TJ_CACHE[cls] || [];
}

/* ---------- Bloc « verset » ---------- */
function qVerseEl(s, v, opts = {}) {
  const vv = qVerse(s, v);
  if (!vv) return el('div', { class: 'hint' }, 'Verset introuvable.');
  const pr = qPrefs();
  const html = opts.hl ? tjOnly(vv[0], opts.hl, opts.occ || 0) : vv[0];
  const showTj = opts.hl ? true : pr.tj;
  return el('div', { class: 'qverse' + (opts.big ? ' big' : '') },
    el('div', { class: 'ar quran' + (showTj ? '' : ' notj'), dir: 'rtl', lang: 'ar', html: html + ' <span class="qend">﴿' + arNum(v) + '﴾</span>' }),
    (opts.ph !== false && pr.ph) ? el('div', { class: 'qph' }, vv[1]) : null,
    (opts.tr !== false && pr.tr) ? el('div', { class: 'qtr' }, vv[2]) : null,
    el('div', { class: 'qref' }, qName(s) + ' ' + s + ':' + v));
}

/* ---------- Pages de leçon « Coran » ---------- */
function renderQSlide(s, body) {
  if (s.kind === 'q-text') {
    body.append(el('h2', {}, s.title), el('div', { class: 'explain', html: s.text }));
    if (s.letters) body.append(el('div', { class: 'tjletters', dir: 'rtl' }, s.letters.map(g => el('div', { class: 'card tjgroup' },
      el('div', { class: 'tjgl' }, g.label), el('div', { class: 'row center wrap' }, g.l.split(' ').map(c => el('button', { class: 'chip', onclick: () => { const x = LETTERS.find(z => z.c === c); if (x) Speech.speak(x.name); } }, ar(c, 'lg'))))))));
    if (s.ex) s.ex.forEach(x => body.append(el('div', { class: 'qexample' }, qVerseEl(x.s, x.v, { hl: x.hl, occ: x.occ, tr: false }), el('div', { class: 'row center' }, qPlayBtn(verseAudio(x.s, x.v), 'Écouter ce verset')))));
    if (s.legend) body.append(tjLegend());
  } else if (s.kind === 'q-intro') {
    const i = qInfo(s.s);
    body.append(el('div', { class: 'showcase qintro' },
      el('div', { class: 'ar quran qtitle', dir: 'rtl' }, 'سُورَةُ ' + i[1]),
      el('h2', {}, i[2] + ' — ' + i[3]),
      el('p', { class: 'hint' }, i[5] + ' versets · révélée à ' + (i[4] === 'M' ? 'La Mecque' : 'Médine')),
      el('div', { class: 'explain' }, 'On va lire cette sourate verset par verset. Pour chaque verset : écoute le récitateur, lis la phonétique, puis répète à voix haute. À la fin, des exercices t’aideront à la retenir.'),
      el('div', { class: 'row center' }, qPlayBtn(surahAudio(s.s), 'Écouter toute la sourate'))));
  } else if (s.kind === 'q-ayah') {
    const vs = s.vs || [s.v];
    body.append(el('h2', {}, qName(s.s) + ' — ' + (vs.length > 1 ? 'versets ' + vs[0] + ' et ' + vs[vs.length - 1] : 'verset ' + vs[0])));
    vs.forEach(v => body.append(el('div', { class: 'qexample' }, qVerseEl(s.s, v, { big: true }),
      el('div', { class: 'row center' }, qPlayBtn(verseAudio(s.s, v), 'Écouter'), el('button', { class: 'btn ghost', onclick: () => QAudio.play(verseAudio(s.s, v), { repeat: 3 }) }, '🔁 3 fois')))));
    if (qPrefs().ph) body.append(el('p', { class: 'hint hand center' }, 'Écoute, suis la phonétique du doigt, puis répète à voix haute.'));
    setTimeout(() => { if (body.isConnected) QAudio.play(verseAudio(s.s, vs[0])); }, 700);
  }
}
window.renderQSlide = renderQSlide;

/* ---------- Exercices « Coran » ---------- */
function qx(o) {
  const right = o.correct;
  const key = w => w.ar || w.ph || w.t || w.em;
  const wrongs = uniqBy(o.wrongs.filter(w => key(w) !== key(right)), key).slice(0, o.n || 2);
  const opts = shuffle([right, ...wrongs]);
  return { type: 'choice', q: o.q, bigHtml: o.bigHtml, big: o.big, bigQ: o.bigQ, bigPh: o.bigPh, audio: o.audio, audioAfter: o.audioAfter,
    opts, ok: opts.indexOf(right), note: o.note, sayAfter: null, say: o.say || null, autoSay: false };
}
const plainV = (s, v) => stripTags(qVerse(s, v)[0]);
function otherVerses(s, v, n) {
  const N = (QURAN.data[s] || []).length, t = plainV(s, v);
  const c = shuffle(Array.from({ length: N }, (_, i) => i + 1).filter(k => k !== v && plainV(s, k) !== t));
  return c.slice(0, n);
}
function ruleQuestion(s, v, cls, occ) {
  const wrong = shuffle(TJ_ORDER.filter(k => k !== cls && !(cls === 'd' && k === 'g') && !(cls === 'g' && k === 'd'))).slice(0, 2);
  return qx({ q: 'Quelle règle de tajwid s’applique sur la partie surlignée ?', bigHtml: tjOnly(qVerse(s, v)[0], cls, occ), audio: verseAudio(s, v),
    correct: { t: TJ[cls].name }, wrongs: wrong.map(k => ({ t: TJ[k].name })), note: TJ[cls].long });
}
function tjAuto(classes, n) {
  const out = [];
  for (let i = 0; i < n * 4 && out.length < n; i++) {
    const cls = pick(classes), list = tjSamples(cls);
    if (!list.length) continue;
    const x = pick(list);
    out.push(ruleQuestion(x.s, x.v, cls, x.occ));
  }
  return out;
}
/* Exercices d'une sourate (parcours des petites sourates) */
function surahExercises(s) {
  const N = (QURAN.data[s] || []).length, ex = [];
  const vlist = Array.from({ length: N }, (_, i) => i + 1);
  const pv = () => pick(vlist);
  for (let i = 0; i < 2; i++) { // écoute
    const v = pv(), o = otherVerses(s, v, 2);
    ex.push(qx({ q: 'Écoute le récitateur, puis touche le verset que tu entends.', audio: verseAudio(s, v), audioLabel: 'Écouter le verset',
      correct: { ar: plainV(s, v), qf: true }, wrongs: o.map(k => ({ ar: plainV(s, k), qf: true })) }));
  }
  if (N >= 3) for (let i = 0; i < 2; i++) { // verset suivant
    const v = pick(vlist.slice(0, -1)), o = otherVerses(s, v + 1, 3).filter(k => k !== v);
    ex.push(qx({ q: 'Quel verset vient juste après ?', bigHtml: qVerse(s, v)[0], audio: verseAudio(s, v), audioAfter: verseAudio(s, v + 1),
      correct: { ar: plainV(s, v + 1), qf: true }, wrongs: o.slice(0, 2).map(k => ({ ar: plainV(s, k), qf: true })) }));
  }
  for (let i = 0; i < 2; i++) { // bonne phonétique
    const v = pv(), o = otherVerses(s, v, 2);
    ex.push(qx({ q: 'Quelle est la bonne lecture en phonétique ?', bigHtml: qVerse(s, v)[0], audioAfter: verseAudio(s, v),
      correct: { ph: qVerse(s, v)[1] }, wrongs: o.map(k => ({ ph: qVerse(s, k)[1] })) }));
  }
  { // de la phonétique à l'arabe
    const v = pv(), o = otherVerses(s, v, 2);
    ex.push(qx({ q: 'Voici la phonétique d’un verset. Touche le verset écrit en arabe.', bigPh: qVerse(s, v)[1], audioAfter: verseAudio(s, v),
      correct: { ar: plainV(s, v), qf: true }, wrongs: o.map(k => ({ ar: plainV(s, k), qf: true })) }));
  }
  { // sens
    const v = pv(), o = otherVerses(s, v, 2);
    ex.push(qx({ q: 'Quel est le sens de ce verset ?', bigHtml: qVerse(s, v)[0], audio: verseAudio(s, v),
      correct: { t: qVerse(s, v)[2] }, wrongs: o.map(k => ({ t: qVerse(s, k)[2] })) }));
  }
  { // remettre dans l'ordre
    const cand = vlist.filter(v => { const n = plainV(s, v).split(' ').length; return n >= 3 && n <= 8; });
    shuffle(cand).slice(0, 2).forEach(v => {
      const words = plainV(s, v).split(' ');
      if (new Set(words).size !== words.length) return;
      ex.push({ type: 'order', q: 'Remets les mots du verset dans l’ordre (de droite à gauche).', words, fr: qVerse(s, v)[2], ph: qPrefs().ph ? qVerse(s, v)[1] : null, audio: verseAudio(s, v), qf: true, say: null });
    });
  }
  { // mot manquant
    const cand = vlist.filter(v => plainV(s, v).split(' ').length >= 3);
    if (cand.length) {
      const v = pick(cand), words = plainV(s, v).split(' ');
      const okk = words.map((w, i) => i).filter(i => words[i].replace(/[^\u0621-\u064A\u0671]/g, '').length >= 3); const k = okk.length ? pick(okk) : 0;
      const allW = uniqBy(vlist.flatMap(x => plainV(s, x).split(' ')), w => w).filter(w => w !== words[k] && w.replace(/[^\u0621-\u064A\u0671]/g, '').length >= 3);
      if (allW.length >= 2) {
        const shown = words.map((w, i) => i === k ? '……' : w).join(' ');
        ex.push(qx({ q: 'Quel mot manque dans ce verset ?', big: shown, bigQ: true, audio: verseAudio(s, v),
          correct: { ar: words[k], qf: true }, wrongs: shuffle(allW).slice(0, 2).map(w => ({ ar: w, qf: true })) }));
      }
    }
  }
  { // tajwid dans la sourate
    const opts = [];
    vlist.forEach(v => TJ_ORDER.forEach(c => { const n = tjCount(qVerse(s, v)[0], c); for (let o = 0; o < n; o++) if (c !== 's') opts.push({ v, c, o }); }));
    if (opts.length) { const x = pick(opts); ex.push(ruleQuestion(s, x.v, x.c, x.o)); }
  }
  return shuffle(ex);
}

/* ---------- Module : petites sourates ---------- */
const JUZ_AMMA = [1, ...Array.from({ length: 37 }, (_, i) => 114 - i)];
function surahUnit(s) {
  const u = { id: 'qs' + s, icon: arNum(s), get title() { return qName(s) + ' — ' + qFr(s); } };
  Object.defineProperty(u, 'slides', { get() {
    const N = qInfo(s)[5], sl = [{ kind: 'q-intro', s }];
    const step = N > 20 ? 2 : 1;
    for (let v = 1; v <= N; v += step) sl.push(step === 1 ? { kind: 'q-ayah', s, v } : { kind: 'q-ayah', s, vs: v + 1 <= N ? [v, v + 1] : [v] });
    return sl;
  } });
  u.make = () => surahExercises(s);
  return u;
}
const MOD_SOURATES = { id: 'sourates', title: 'Les petites sourates', sub: 'Al-Fâtiha et le Juz ‘Amma, verset par verset avec le récitateur', icon: 'قُلۡ', color: 'teal', units: JUZ_AMMA.map(surahUnit) };

/* ---------- Module : tajwid ---------- */
const ZONES = [
  { z: 'La cavité (bouche et gorge vides)', l: 'ا و ي', note: 'les lettres du madd : alif, waw et ya qui allongent le son' },
  { z: 'Le fond de la gorge', l: 'ء ه' }, { z: 'Le milieu de la gorge', l: 'ع ح' }, { z: 'Le haut de la gorge', l: 'غ خ' },
  { z: 'La langue', l: 'ق ك ج ش ض ل ن ر ط د ت ص ز س ظ ذ ث' },
  { z: 'Les lèvres', l: 'ف ب م' },
];
const ZONE_OF = {};
ZONES.forEach(z => z.l.split(' ').forEach(c => { if (!ZONE_OF[c]) ZONE_OF[c] = z.z; }));
const HEAVY = 'خ ص ض غ ط ق ظ'.split(' ');
const QALQ = 'ق ط ب ج د'.split(' ');
const SUN = 'ت ث د ذ ر ز س ش ص ض ط ظ ل ن'.split(' ');
const MOON = 'ا ب ج ح خ ع غ ف ق ك م ه و ي'.split(' ');
const NOON_RULE = c => 'ءهعحغخ'.includes(c) ? 'Izhar (on prononce le n clairement)' : 'يرملون'.includes(c) ? 'Idgham (le n entre dans la lettre)' : c === 'ب' ? 'Iqlab (le n devient m)' : 'Ikhfa (le n est caché, nasal)';
const NOON_RULES = ['Izhar (on prononce le n clairement)', 'Idgham (le n entre dans la lettre)', 'Iqlab (le n devient m)', 'Ikhfa (le n est caché, nasal)'];
const ALL_LETTERS = 'ء ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي'.split(' ');
const tq = (q, ok, ...bad) => ({ q, ok, bad });
function staticQs(list, n) {
  return shuffle(list).slice(0, n).map(x => qx({ q: x.q, big: x.big, bigQ: x.bigQ, correct: x.okAr ? { ar: x.ok, qf: true } : { t: x.ok }, wrongs: x.bad.map(b => x.okAr ? { ar: b, qf: true } : { t: b }), n: x.bad.length, note: x.note }));
}
function letterQ(c, q, okFn, all) {
  const ok = okFn(c);
  return qx({ q, big: c, correct: { t: ok }, wrongs: shuffle(all.filter(a => a !== ok)).slice(0, 2).map(t => ({ t })) });
}
function articleQs(n) {
  const words = [];
  for (const s of JUZ_AMMA) (QURAN.data[s] || []).forEach(vv => stripTags(vv[0]).split(' ').forEach(w => { if (/^ٱل/.test(w) && w.length > 4 && !/^ٱللَّه/.test(w)) words.push(w); }));
  return shuffle(uniqBy(words, w => w)).slice(0, n).map(w => {
    const moon = w[2] === 'ۡ';
    return qx({ q: 'Dans ce mot, le ل de l’article se prononce-t-il ?', big: w, bigQ: true,
      correct: { t: moon ? 'Oui : lam lunaire (al-…)' : 'Non : lam solaire (la lettre suivante est doublée)' },
      wrongs: [{ t: moon ? 'Non : lam solaire (la lettre suivante est doublée)' : 'Oui : lam lunaire (al-…)' }], n: 1,
      note: moon ? 'Le lam porte un sukun (ۡ) : on le prononce.' : 'Le lam n’a pas de signe et la lettre suivante a une chadda : on ne le prononce pas.' });
  });
}
function tjUnit(id, title, icon, slides, make) { return { id, title, icon, slides, make }; }
const MOD_TAJWID = { id: 'tajwid', title: 'Le tajwid', sub: 'Bien prononcer le Coran : sorties des lettres, règles du noun, madd, arrêts', icon: 'تَجۡوِيد', color: 'saffron', units: [
  tjUnit('tj1', 'Lire la phonétique du Coran', '🔤', [
    { kind: 'q-text', title: 'Lire le Coran même sans lire l’arabe', text: 'Sous chaque verset, Alif écrit la <b>phonétique</b> : les sons de l’arabe avec nos lettres. Elle t’aide à lire tout de suite, mais le but est de passer petit à petit au texte arabe. <br><br>Le plus important : <b>écoute le récitateur</b> et répète après lui. La phonétique ne remplace pas l’oreille.' },
    { kind: 'q-text', title: 'Les sons à connaître', text: '<b>â, î, oû</b> : voyelles longues, on tient le son (2 temps). <br><b>ou</b> : le son « ou » (damma). <br><b>‘</b> : la lettre ع, un son serré du milieu de la gorge. <br><b>’</b> : la hamza, un petit arrêt dans la gorge. <br><b>ḥ</b> : ح, un h soufflé du fond de la gorge. <br><b>kh</b> : خ, comme la jota espagnole. <b>gh</b> : غ, un r grasseyé. <br><b>ch</b> : ش. <b>th</b> : ث (comme « think »). <b>dh</b> : ذ (comme « the »). <br><b>ṣ ḍ ṭ ẓ</b> : lettres épaisses ص ض ط ظ, la bouche pleine. <br><b>q</b> : ق, un k très profond. <br><b>·</b> : petite pause sans reprendre son souffle.' },
    { kind: 'q-text', title: 'Exemple : Al-Fâtiha', text: 'Écoute le premier verset et suis la phonétique.', ex: [{ s: 1, v: 1 }, { s: 1, v: 2 }] },
  ], () => [...staticQs([
    tq('Dans la phonétique, « â » se lit…', 'un « a » long, tenu 2 temps', 'un « a » très court', 'un « o »'),
    tq('Le signe « ‘ » représente…', 'la lettre ع (‘ayn)', 'la hamza', 'une pause'),
    tq('Le signe « ’ » représente…', 'la hamza : petit arrêt dans la gorge', 'la lettre ع (‘ayn)', 'un son nasal'),
    tq('« ḥ » représente…', 'la lettre ح, un h soufflé du fond de la gorge', 'la lettre ه, un h léger', 'la lettre خ'),
    tq('« kh » représente…', 'la lettre خ', 'la lettre ك', 'la lettre ح'),
    tq('« gh » représente…', 'la lettre غ, un r grasseyé', 'la lettre ج', 'la lettre ق'),
    tq('« ch » représente…', 'la lettre ش', 'la lettre س', 'la lettre ص'),
    tq('« dh » représente…', 'la lettre ذ (comme « the » en anglais)', 'la lettre د', 'la lettre ض'),
    tq('« ou » représente…', 'le son « ou » (damma)', 'le son « o »', 'le son « u » français'),
    tq('Les lettres avec un point dessous (ṣ, ḍ, ṭ, ẓ) sont…', 'des lettres épaisses, la bouche pleine', 'des lettres muettes', 'des voyelles longues'),
  ], 6), ...(() => { const out = []; for (const v of shuffle([1, 2, 3, 4, 5, 6, 7]).slice(0, 3)) { const o = otherVerses(1, v, 2); out.push(qx({ q: 'Quelle est la bonne phonétique de ce verset d’Al-Fâtiha ?', bigHtml: qVerse(1, v)[0], audioAfter: verseAudio(1, v), correct: { ph: qVerse(1, v)[1] }, wrongs: o.map(k => ({ ph: qVerse(1, k)[1] })) })); } return out; })()]),

  tjUnit('tj2', 'D’où sortent les lettres (makharij)', '👄', [
    { kind: 'q-text', title: 'Le tajwid, c’est quoi ?', text: 'Le <b>tajwid</b>, c’est réciter le Coran comme il a été révélé : chaque lettre à sa place, avec ses qualités, et les règles qui relient les mots. <br><br>Avant de réciter, on dit : <b>a‘oûdhou billâhi minach-chayṭânir-rajîm</b> (je cherche protection auprès d’Allah contre Satan le maudit), puis la basmala au début de chaque sourate (sauf la sourate 9).' },
    { kind: 'q-text', title: 'Les 5 zones de sortie', text: 'Chaque lettre sort d’un endroit précis. On les regroupe en 5 zones : la <b>cavité</b> (pour allonger les voyelles), la <b>gorge</b>, la <b>langue</b>, les <b>lèvres</b> et le <b>nez</b> (pour la ghunna). <br>Touche une lettre pour entendre son nom.', letters: ZONES.map(z => ({ label: z.z, l: z.l })) },
    { kind: 'q-text', title: 'Les lettres de la gorge', text: 'Elles demandent le plus d’entraînement : <b>ء ه</b> sortent du fond de la gorge, <b>ع ح</b> du milieu, <b>غ خ</b> du haut (près de la bouche). Un francophone les confond souvent : ح n’est pas ه, et ع n’est pas ء.' },
  ], () => [...shuffle(Object.keys(ZONE_OF).filter(c => c !== 'و' && c !== 'ي' && c !== 'ا')).slice(0, 7).map(c => letterQ(c, 'De quelle zone sort cette lettre ?', x => ZONE_OF[x], ZONES.map(z => z.z))),
    ...staticQs([tq('Combien y a-t-il de lettres qui sortent de la gorge ?', '6 : ء ه ع ح غ خ', '3 : ع ح ه', '4 : ء ه ع غ'), tq('La ghunna (son nasal) sort…', 'du nez', 'des lèvres', 'du fond de la gorge'), tq('Quelles lettres sortent des lèvres ?', 'ف ب م (et le waw)', 'ق ك ج', 'ع ح ه')], 2)]),

  tjUnit('tj3', 'Lettres épaisses et qalqala', '💪', [
    { kind: 'q-text', title: 'Les lettres toujours épaisses', text: 'Sept lettres se prononcent toujours avec la bouche pleine (<b>tafkhim</b>) : <b>خ ص ض غ ط ق ظ</b>. On les retient avec la phrase <span class="ar inl" dir="rtl">خُصَّ ضَغْطٍ قِظْ</span>. <br><br>Les autres lettres sont fines, sauf deux cas : le <b>ر</b> est épais avec fatha ou damma et fin avec kasra ; le <b>ل</b> du nom <b>Allâh</b> est épais après fatha ou damma (<i>qâlallâhou</i>) et fin après kasra (<i>bismillâhi</i>).', letters: [{ label: 'Toujours épaisses', l: HEAVY.join(' ') }] },
    { kind: 'q-text', title: 'La qalqala : le petit rebond', text: 'Quand une de ces 5 lettres porte un sukun, on fait un petit <b>rebond</b> pour bien l’entendre : <b>ق ط ب ج د</b> (<span class="ar inl" dir="rtl">قُطْبُ جَدٍّ</span>). Le rebond est plus fort en fin de verset. <br>Dans Alif, la qalqala est en <span class="tjdot tj-l"></span> bleu.', letters: [{ label: 'Lettres de la qalqala', l: QALQ.join(' ') }], ex: [{ s: 112, v: 3, hl: 'l' }, { s: 113, v: 1, hl: 'l' }] },
  ], () => [...shuffle(ALL_LETTERS).slice(0, 4).map(c => letterQ(c, 'Cette lettre est-elle toujours épaisse ?', x => HEAVY.includes(x) ? 'Oui, toujours épaisse' : 'Non', ['Oui, toujours épaisse', 'Non'])),
    ...shuffle(ALL_LETTERS).slice(0, 3).map(c => letterQ(c, 'Cette lettre a-t-elle la qalqala quand elle porte un sukun ?', x => QALQ.includes(x) ? 'Oui, elle rebondit' : 'Non', ['Oui, elle rebondit', 'Non'])),
    ...tjAuto(['l'], 3)]),

  tjUnit('tj4', 'L’article : lam lunaire et lam solaire', '🌙', [
    { kind: 'q-text', title: 'Deux façons de lire « al- »', text: 'Devant les lettres <b>lunaires</b>, on prononce le lam : <b>al-qamar</b>. Dans le Mushaf, il porte un sukun : <span class="ar inl quran" dir="rtl">ٱلۡقَمَرِ</span>. <br><br>Devant les lettres <b>solaires</b>, le lam ne se prononce pas et la lettre suivante est doublée : <b>ach-chams</b>. Le lam n’a aucun signe et la lettre suivante porte une chadda : <span class="ar inl quran" dir="rtl">ٱلشَّمۡسِ</span>.', letters: [{ label: 'Lettres solaires', l: SUN.join(' ') }, { label: 'Lettres lunaires', l: MOON.join(' ') }] },
    { kind: 'q-text', title: 'L’alif de liaison (ٱ)', text: 'Le petit signe sur l’alif <span class="ar inl quran" dir="rtl">ٱ</span> veut dire : on le prononce seulement au début de la lecture. Au milieu, on relie directement au mot précédent : <b>rabbil-‘âlamîn</b>, <b>fil-arḍ</b>. Ces lettres muettes sont en gris dans Alif.', ex: [{ s: 1, v: 2, hl: 's' }] },
  ], () => [...shuffle(ALL_LETTERS.filter(c => c !== 'ء')).slice(0, 4).map(c => letterQ(c, 'Cette lettre est-elle solaire ou lunaire ?', x => SUN.includes(x) ? 'Solaire : le lam ne se prononce pas' : 'Lunaire : on prononce le lam', ['Solaire : le lam ne se prononce pas', 'Lunaire : on prononce le lam'])), ...articleQs(5)]),

  tjUnit('tj5', 'Le noun sakin et le tanwin', 'نۡ', [
    { kind: 'q-text', title: 'Quatre règles selon la lettre qui suit', text: 'Un <b>n sans voyelle</b> (نۡ) ou un <b>tanwin</b> (ـً ـٍ ـٌ, qui se prononce aussi n) change selon la lettre suivante : <br>• <b>Izhar</b> devant les lettres de la gorge : on prononce le n clairement. <br>• <b>Idgham</b> devant <b>ي ر م ل و ن</b> (« yarmaloûn ») : le n entre dans la lettre suivante. Avec ghunna devant ي ن م و, sans ghunna devant ل ر. <br>• <b>Iqlab</b> devant <b>ب</b> : le n devient un m caché (petit mim ۢ). <br>• <b>Ikhfa</b> devant les 15 autres lettres : le n est caché, on le chante du nez.', letters: [{ label: 'Izhar', l: 'ء ه ع ح غ خ' }, { label: 'Idgham', l: 'ي ر م ل و ن' }, { label: 'Iqlab', l: 'ب' }, { label: 'Ikhfa', l: 'ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك' }], legend: false },
    { kind: 'q-text', title: 'Le Mushaf te montre la règle', text: 'Dans le Mushaf de Médine, l’écriture indique déjà la règle : avec <b>izhar</b>, le noun porte un sukun et le tanwin a ses deux traits l’un sur l’autre. Pour <b>l’ikhfa et l’idgham</b>, le noun n’a pas de sukun et les deux traits du tanwin sont décalés. Pour <b>l’iqlab</b>, un petit mim ۢ remplace le sukun.', ex: [{ s: 96, v: 15, hl: 'q' }, { s: 112, v: 4, hl: 'n' }] },
  ], () => [...shuffle(ALL_LETTERS.filter(c => c !== 'ن' || true)).slice(0, 6).map(c => letterQ(c, 'Un noun sakin (نۡ) est suivi de cette lettre. Quelle règle ?', NOON_RULE, NOON_RULES)), ...tjAuto(['k', 'd', 'n', 'q'], 5)]),

  tjUnit('tj6', 'La ghunna et le mim sakin', 'مۡ', [
    { kind: 'q-text', title: 'La ghunna : noun et mim avec chadda', text: 'Quand <b>ن</b> ou <b>م</b> porte une chadda (نّ مّ), on chante du nez pendant <b>2 temps</b> : <b>innâ</b>, <b>thoumma</b>. C’est la ghunna, en vert dans Alif.', ex: [{ s: 108, v: 1, hl: 'g' }] },
    { kind: 'q-text', title: 'Le mim sans voyelle (مۡ)', text: '• Devant <b>ب</b> : <b>ikhfa chafawi</b>, le m est caché avec ghunna (tarmîhim bi-ḥijâra). <br>• Devant <b>م</b> : <b>idgham</b>, les deux mim se fondent avec ghunna. <br>• Devant toutes les autres lettres : <b>izhar chafawi</b>, on prononce bien le m, surtout devant و et ف.', ex: [{ s: 105, v: 4, hl: 'k' }] },
  ], () => [...staticQs([
    tq('Combien de temps dure la ghunna d’un noun avec chadda ?', '2 temps', '4 temps', '6 temps'),
    tq('Un mim sakin (مۡ) est suivi de ب. Quelle règle ?', 'Ikhfa chafawi : m caché avec ghunna', 'Izhar chafawi', 'Iqlab'),
    tq('Un mim sakin (مۡ) est suivi de م. Quelle règle ?', 'Idgham : les deux mim se fondent', 'Ikhfa chafawi', 'Izhar chafawi'),
    tq('Un mim sakin (مۡ) est suivi de و. Quelle règle ?', 'Izhar chafawi : on prononce bien le m', 'Idgham', 'Ikhfa chafawi'),
    tq('Un mim sakin (مۡ) est suivi de ف. Quelle règle ?', 'Izhar chafawi : on prononce bien le m', 'Ikhfa chafawi', 'Iqlab'),
  ], 4), ...tjAuto(['g', 'm', 'k'], 5)]),

  tjUnit('tj7', 'Les madd : allonger le son', '〰️', [
    { kind: 'q-text', title: 'Le madd naturel : 2 temps', text: 'Les trois lettres du madd allongent la voyelle d’avant : <b>ا</b> après fatha (â), <b>و</b> sans signe après damma (oû), <b>ي</b> sans signe après kasra (î). On tient <b>2 temps</b>. <br>Le petit alif (ـٰ), le petit waw (ۥ) et le petit ya (ۦ) s’allongent aussi de 2 temps.' },
    { kind: 'q-text', title: 'Les madd longs (signe ٓ)', text: 'Quand le Mushaf met le signe <b>ٓ</b> au-dessus d’une lettre du madd, on allonge plus : <br>• suivi d’une <b>hamza</b> dans le même mot ou le mot suivant : <b>4 ou 5 temps</b> (en rouge). <br>• suivi d’une <b>chadda</b> ou d’un <b>sukun</b> : <b>6 temps</b>, obligatoire (en rouge foncé), comme <i>waladḍ-ḍâââllîn</i> et les lettres <i>alif-lââm-mîîm</i>. <br>• En fin de verset, quand on s’arrête après une lettre du madd : 2, 4 ou 6 temps au choix (madd ‘âriḍ).', ex: [{ s: 1, v: 7, hl: 'b' }, { s: 110, v: 1, hl: 'a' }] },
  ], () => [...staticQs([
    tq('Combien de temps dure le madd naturel ?', '2 temps', '4 ou 5 temps', '6 temps'),
    tq('Un madd (ٓ) suivi d’une chadda dure…', '6 temps', '2 temps', '1 temps'),
    tq('Un madd (ٓ) suivi d’une hamza dure…', '4 ou 5 temps', '2 temps', '8 temps'),
    tq('Quelles sont les lettres du madd ?', 'ا و ي', 'ق ط ب ج د', 'ن م'),
    tq('En fin de verset (madd ‘âriḍ), on peut allonger…', '2, 4 ou 6 temps', 'seulement 1 temps', 'jamais'),
  ], 4), ...(() => tjAuto(['a', 'b'], 6).map(e => { const isB = e.note === TJ.b.long; return qx({ q: 'Combien de temps dure le madd surligné ?', bigHtml: e.bigHtml, audio: e.audio, correct: { t: isB ? '6 temps' : '4 ou 5 temps' }, wrongs: [{ t: isB ? '4 ou 5 temps' : '6 temps' }, { t: '2 temps' }], note: isB ? TJ.b.long : TJ.a.long }); }))()]),

  tjUnit('tj8', 'S’arrêter en fin de verset (waqf)', '✋', [
    { kind: 'q-text', title: 'Comment on s’arrête', text: 'Quand on s’arrête sur un mot : <br>• la dernière voyelle tombe : <i>al-‘âlamîna</i> → <b>al-‘âlamîn</b> ; <br>• le tanwin « oun » ou « in » tombe : <i>aḥadoun</i> → <b>aḥad</b> ; <br>• le tanwin « an » devient « â » : <i>‘alîman</i> → <b>‘alîmâ</b> ; <br>• le ة se prononce « h » : <i>raḥmatoun</i> → <b>raḥmah</b>. <br>La phonétique d’Alif montre toujours le verset lu jusqu’à l’arrêt.' },
    { kind: 'q-text', title: 'Les signes d’arrêt dans le Mushaf', text: '<span class="ar inl quran">ۘ</span> (petit mim) : arrêt obligatoire. <br><span class="ar inl quran">ۗ</span> (qilâ) : il vaut mieux s’arrêter. <br><span class="ar inl quran">ۚ</span> (petit jim) : on peut s’arrêter ou continuer. <br><span class="ar inl quran">ۖ</span> (silâ) : il vaut mieux continuer. <br><span class="ar inl quran">ۛ</span> (trois points, deux fois) : on s’arrête à l’un des deux, pas aux deux. <br>On ne s’arrête jamais au milieu d’un mot, et on évite de s’arrêter là où le sens serait coupé.' },
  ], () => staticQs([
    tq('Comment s’arrête-t-on sur « رَحِيمٌ » ?', 'raḥîm', 'raḥîmoun', 'raḥîma'),
    tq('Comment s’arrête-t-on sur « عَلِيمًا » ?', '‘alîmâ', '‘alîman', '‘alîmi'),
    tq('Comment s’arrête-t-on sur « رَحۡمَةٌ » ?', 'raḥmah', 'raḥmatoun', 'raḥmata'),
    tq('Comment s’arrête-t-on sur « ٱلۡعَٰلَمِينَ » ?', 'al-‘âlamîn', 'al-‘âlamîna', 'al-‘âlamînoun'),
    tq('Comment s’arrête-t-on sur « أَحَدٌ » ?', 'aḥad', 'aḥadoun', 'aḥadâ'),
    tq('Que veut dire le petit mim ۘ au-dessus d’un mot ?', 'Arrêt obligatoire', 'Il vaut mieux continuer', 'Prosternation'),
    tq('Que veut dire le petit jim ۚ ?', 'On peut s’arrêter ou continuer', 'Arrêt interdit', 'Arrêt obligatoire'),
    tq('Que veut dire le signe ۖ (silâ) ?', 'Il vaut mieux continuer', 'Arrêt obligatoire', 'Fin de la sourate'),
    tq('Que veut dire le signe ۗ (qilâ) ?', 'Il vaut mieux s’arrêter', 'Il vaut mieux continuer', 'Lire plus vite'),
    tq('Les trois points ۛ placés deux fois veulent dire…', 'On s’arrête à l’un des deux, pas aux deux', 'On s’arrête aux deux', 'On ne s’arrête jamais'),
  ], 8)),

  tjUnit('tj9', 'Les signes spéciaux du Mushaf', '📖', [
    { kind: 'q-text', title: 'Petits signes, grande importance', text: '<span class="ar inl quran">ۡ</span> : sukun, la lettre n’a pas de voyelle. <br><span class="ar inl quran">۟</span> (petit rond) : la lettre est écrite mais <b>ne se prononce pas</b> (كَفَرُوا۟). <br><span class="ar inl quran">ۢ</span> (petit mim) : <b>iqlab</b>, le n devient m. <br><span class="ar inl quran">ـٰ</span> (petit alif) : on lit un « â ». <br><span class="ar inl quran">هُۥ</span> <span class="ar inl quran">هِۦ</span> (petit waw, petit ya) : on allonge le pronom « hou », « hi ». <br><span class="ar inl quran">ۜ</span> (petit sin) : petite pause sans respirer (sakt), à 4 endroits. <br><span class="ar inl quran">۩</span> : endroit de prosternation. <span class="ar inl quran">۞</span> : début d’un quart de hizb.' },
    { kind: 'q-text', title: 'Les lettres isolées', text: 'Certaines sourates commencent par des lettres qu’on lit par leur nom : <span class="ar inl quran">الٓمٓ</span> se lit <b>alif-lââm-mîîm</b>, <span class="ar inl quran">يسٓ</span> <b>yâ-sîîn</b>, <span class="ar inl quran">حمٓ</span> <b>ḥâ-mîîm</b>. Leur sens est connu d’Allah seul.' },
  ], () => staticQs([
    tq('Le petit rond (۟) sur une lettre veut dire…', 'La lettre ne se prononce pas', 'On allonge 6 temps', 'Il faut s’arrêter'),
    tq('Le petit mim (ۢ) au-dessus d’un noun veut dire…', 'Iqlab : le n devient m', 'Arrêt obligatoire', 'Prosternation'),
    tq('Le petit waw dans هُۥ veut dire…', 'On allonge « hoû » 2 temps', 'On ne prononce pas le ه', 'On s’arrête'),
    tq('Le signe ۩ indique…', 'Un endroit de prosternation', 'La fin d’une sourate', 'Un madd de 6 temps'),
    tq('Le signe ۞ indique…', 'Le début d’un quart de hizb', 'Une prosternation', 'Un arrêt obligatoire'),
    tq('Le petit sin (ۜ) indique…', 'Une petite pause sans respirer (sakt)', 'Qu’il faut lire un s', 'Une prosternation'),
    tq('Comment lit-on « الٓمٓ » au début de la sourate 2 ?', 'alif-lâm-mîm', 'alam', 'almou'),
    tq('Le petit alif (ـٰ) se lit…', '« â », un a long', 'il ne se lit pas', '« i »'),
  ], 7)),

  tjUnit('tj10', 'Révision du tajwid', '⭐', [
    { kind: 'q-text', title: 'Les couleurs du tajwid dans Alif', text: 'Dans le lecteur du Coran, chaque règle a sa couleur. Tu peux les enlever dans le lecteur avec le bouton « Couleurs ».', legend: true },
  ], () => [...tjAuto(TJ_ORDER.filter(c => c !== 's'), 10), ...shuffle(ALL_LETTERS).slice(0, 2).map(c => letterQ(c, 'Un noun sakin (نۡ) est suivi de cette lettre. Quelle règle ?', NOON_RULE, NOON_RULES))]),
] };

MODULES.push(MOD_TAJWID, MOD_SOURATES);

/* ===================== Le lecteur du Coran ===================== */
function quranHomeCard() {
  const pr = qPrefs(), mk = pr.mark;
  return el('button', { class: 'card qhome louh', onclick: () => go(screenQuran) },
    el('div', { class: 'qhicon ar quran', dir: 'rtl' }, 'ٱلۡقُرۡءَان'),
    el('div', {}, el('div', { class: 'kicker hand' }, mk ? 'Reprendre ta lecture' : 'Lire, écouter, apprendre'),
      el('div', { class: 'ctitle' }, 'Le Coran'),
      el('div', { class: 'csub' }, mk ? qName(mk.s) + ', verset ' + Math.max(1, mk.v) : '114 sourates · arabe, phonétique, traduction et récitation')),
    el('div', { class: 'grow' }), el('div', { class: 'go' }, '▶'));
}
window.quranHomeCard = quranHomeCard;

function screenQuran() {
  const pr = qPrefs();
  const list = el('div', { class: 'list surahs' });
  const draw = f => {
    list.innerHTML = '';
    const nf = (f || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    QURAN_INDEX.filter(i => !nf || String(i[0]) === nf || (i[2] + ' ' + i[3]).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(nf) || i[1].includes(f.trim()))
      .forEach(i => list.append(el('button', { class: 'card surah' + (pr.mark && pr.mark.s === i[0] ? ' cur' : ''), onclick: () => go(screenSurah, i[0]) },
        el('div', { class: 'snum' }, arNum(i[0])),
        el('div', { class: 'sinfo' }, el('div', { class: 'stitle' }, i[2]), el('div', { class: 'ssub' }, i[3] + ' · ' + i[5] + ' versets · ' + (i[4] === 'M' ? 'Mecquoise' : 'Médinoise'))),
        el('div', { class: 'grow' }),
        el('div', { class: 'ar quran sname', dir: 'rtl' }, i[1]))));
  };
  const search = el('input', { class: 'field', type: 'search', placeholder: 'Chercher une sourate (nom ou numéro)…', oninput: e => draw(e.target.value) });
  app.append(...[topbar('Le Coran'),
    el('p', { class: 'lead' }, 'Touche une sourate pour la lire. Touche un verset pour l’écouter avec Mahmoud Khalil Al-Husary.'),
    pr.mark ? el('button', { class: 'card continue louh', 'data-autofocus': true, onclick: () => go(screenSurah, pr.mark.s, pr.mark.v) },
      el('div', { class: 'cicon' }, '🔖'), el('div', {}, el('div', { class: 'kicker hand' }, 'Reprendre'), el('div', { class: 'ctitle' }, qName(pr.mark.s) + ' — verset ' + Math.max(1, pr.mark.v))), el('div', { class: 'grow' }), el('div', { class: 'go' }, '▶')) : null,
    search, list,
    el('p', { class: 'hint small' }, 'Texte : Mushaf de Médine (lecture Hafs), Complexe du Roi Fahd. Traduction : Muhammad Hamidullah (révisée). Récitation : Al-Husary (EveryAyah), nécessite internet. Phonétique et couleurs : Alif.')].filter(Boolean));
  draw('');
}

function screenSurah(n, startV) {
  const pr = qPrefs();
  const info = qInfo(n);
  const wrap = el('div', { class: 'surahwrap panel' }, el('p', { class: 'hint center' }, 'Chargement…'));
  app.append(topbar(info[2] + ' — ' + info[3]), wrap);
  QURAN.get(n).then(data => {
    if (!wrap.isConnected) return;
    wrap.innerHTML = '';
    const verses = el('div', { class: 'ayahs', style: '--qs:' + pr.size });
    const setMark = v => { pr.mark = { s: n, v }; saveStore(); };
    const highlight = it => {
      verses.querySelectorAll('.ayah.playing').forEach(x => x.classList.remove('playing'));
      if (it && it.s === n) {
        const node = verses.querySelector('[data-v="' + it.v + '"]');
        if (node) { node.classList.add('playing'); node.scrollIntoView({ block: 'center', behavior: 'smooth' }); if (it.v) setMark(it.v); }
      }
      playAll.textContent = it ? '⏹ Arrêter' : '🔊 Écouter la sourate';
    };
    const playFrom = v => QAudio.play(surahAudio(n, v), { repeat: pr.rep, onStep: highlight });
    const playOne = v => QAudio.play(verseAudio(n, v), { repeat: pr.rep, onStep: highlight });
    const playAll = el('button', { class: 'btn primary', onclick: () => { if (QAudio.playing) QAudio.stop(); else playFrom(1); } }, '🔊 Écouter la sourate');
    const tog = (key, label) => {
      const b = el('button', { class: 'btn toggle' + (pr[key] ? ' on' : ''), onclick: () => { pr[key] = !pr[key]; saveStore(); b.classList.toggle('on', pr[key]); b.textContent = label + (pr[key] ? ' : oui' : ' : non'); verses.classList.toggle('no-' + key, !pr[key]); } }, label + (pr[key] ? ' : oui' : ' : non'));
      return b;
    };
    const reps = [1, 3, 5, 10];
    const repBtn = el('button', { class: 'btn toggle', onclick: () => { pr.rep = reps[(reps.indexOf(pr.rep) + 1) % reps.length]; saveStore(); repBtn.textContent = '🔁 Répéter : ' + pr.rep + '×'; } }, '🔁 Répéter : ' + pr.rep + '×');
    const size = d => { pr.size = Math.max(0.8, Math.min(1.8, Math.round((pr.size + d) * 10) / 10)); saveStore(); verses.style.setProperty('--qs', pr.size); };
    const legendBox = el('div', { class: 'legendbox', hidden: true }, tjLegend());
    const tools = el('div', { class: 'qtools' }, playAll, repBtn, tog('ph', 'Phonétique'), tog('tr', 'Traduction'), tog('tj', 'Couleurs'),
      el('button', { class: 'btn', onclick: () => size(-0.1) }, 'A−'), el('button', { class: 'btn', onclick: () => size(0.1) }, 'A+'),
      el('button', { class: 'btn ghost', onclick: () => { legendBox.hidden = !legendBox.hidden; } }, '🎨 Légende'));
    ['ph', 'tr', 'tj'].forEach(k => verses.classList.toggle('no-' + k, !pr[k]));
    const head = el('div', { class: 'showcase qhead' },
      el('div', { class: 'ar quran qtitle', dir: 'rtl' }, 'سُورَةُ ' + info[1]),
      el('div', { class: 'hint' }, info[5] + ' versets · révélée à ' + (info[4] === 'M' ? 'La Mecque' : 'Médine')));
    if (n !== 1 && n !== 9) verses.append(el('div', { class: 'ayah basmala', 'data-v': '0' },
      el('div', { class: 'ar quran', dir: 'rtl', html: QURAN_BASMALA[0] }), el('div', { class: 'qph' }, QURAN_BASMALA[1])));
    data.forEach((vv, i) => {
      const v = i + 1;
      verses.append(el('button', { class: 'ayah', 'data-v': String(v), onclick: () => { if (QAudio.playing && verses.querySelector('.ayah.playing[data-v="' + v + '"]')) QAudio.stop(); else { setMark(v); playOne(v); } } },
        el('div', { class: 'ar quran', dir: 'rtl', lang: 'ar', html: vv[0] + ' <span class="qend">﴿' + arNum(v) + '﴾</span>' }),
        el('div', { class: 'qph' }, vv[1]),
        el('div', { class: 'qtr' }, el('b', {}, v + '. '), vv[2])));
    });
    const nav = el('div', { class: 'row navrow' },
      n > 1 ? el('button', { class: 'btn', onclick: () => replace(screenSurah, n - 1) }, '◀ ' + qName(n - 1)) : el('span'),
      el('div', { class: 'grow' }),
      el('button', { class: 'btn ghost', onclick: () => { if (startV == null) setMark(data.length); playFrom(1); } }, '▶ Tout réécouter'),
      n < 114 ? el('button', { class: 'btn primary', onclick: () => replace(screenSurah, n + 1) }, qName(n + 1) + ' ▶') : el('span'));
    wrap.append(head, tools, legendBox, verses, nav);
    if (startV) setTimeout(() => { const node = verses.querySelector('[data-v="' + startV + '"]'); if (node) { node.scrollIntoView({ block: 'center' }); node.focus({ preventScroll: true }); } }, 80);
    else setTimeout(focusDefault, 30);
  }).catch(() => { wrap.innerHTML = ''; wrap.append(el('p', { class: 'hint center' }, 'Impossible d’ouvrir cette sourate.')); });
}
