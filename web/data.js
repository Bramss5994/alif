/* Alif — contenu des leçons.
   Progression inspirée du sommaire du Tome 1 de Médine ; textes, phrases et exercices écrits pour cette appli. */
'use strict';

/* ---------- Outils ---------- */
const ZWJ = '\u200D';
const FATHA = '\u064E', KASRA = '\u0650', DAMMA = '\u064F', SUKUN = '\u0652', SHADDA = '\u0651';
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function sample(a, n) { return shuffle(a).slice(0, n); }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function uniqBy(a, key) { const s = new Set(); return a.filter(x => { const k = key(x); if (s.has(k)) return false; s.add(k); return true; }); }

/* Exercice à choix. correct / wrongs : {ar, t, tr, em} */
function choice(o) {
  const key = w => w.ar || w.t || w.em;
  const wrongs = uniqBy(o.wrongs.filter(w => key(w) !== key(o.correct)), key).slice(0, o.n || 3);
  const opts = shuffle([o.correct, ...wrongs]);
  return { type: 'choice', q: o.q, big: o.big, bigTr: o.bigTr, emoji: o.emoji, pics: o.pics, say: o.say, autoSay: !!o.autoSay,
    opts, ok: opts.indexOf(o.correct), note: o.note, sayAfter: o.sayAfter || o.correct.ar };
}
function order(s, q) { return { type: 'order', q: q || 'Remets les mots dans l’ordre (on lit de droite à gauche).', words: s.ar.split(' '), fr: s.fr, say: s.ar, tr: s.tr }; }
function trace(ar, q, say) { return { type: 'trace', q: q || 'Écris en suivant le modèle avec ton doigt (ou la souris).', ar, say: say || ar }; }

/* ---------- Les 28 lettres ---------- */
const LETTERS = [
  { c: 'ا', name: 'أَلِف', tr: 'alif', k: '', join: false, snd: 'C’est le support des voyelles. Avec une hamza (أ) elle se lit « a », « i » ou « ou ». Après un « a », elle allonge le son : « â ».', w: 'أَسَد', wtr: 'asad', wfr: 'lion', em: '🦁' },
  { c: 'ب', name: 'بَاء', tr: 'bâ’', k: 'b', join: true, snd: 'Comme le « b » de « bébé ». Un point en dessous.', w: 'بَيْت', wtr: 'bayt', wfr: 'maison', em: '🏠' },
  { c: 'ت', name: 'تَاء', tr: 'tâ’', k: 't', join: true, snd: 'Comme le « t » de « tapis ». Deux points au-dessus.', w: 'تُفَّاحَة', wtr: 'touffâḥa', wfr: 'pomme', em: '🍎' },
  { c: 'ث', name: 'ثَاء', tr: 'thâ’', k: 'th', join: true, snd: 'Comme le « th » anglais de « think » : le bout de la langue entre les dents. Trois points au-dessus.', w: 'ثَوْب', wtr: 'thawb', wfr: 'vêtement', em: '👕' },
  { c: 'ج', name: 'جِيم', tr: 'jîm', k: 'j', join: true, snd: 'Comme le « j » de « jardin » (certains disent « dj »). Un point au milieu.', w: 'جَمَل', wtr: 'jamal', wfr: 'chameau', em: '🐪' },
  { c: 'ح', name: 'حَاء', tr: 'ḥâ’', k: 'ḥ', join: true, snd: 'Un « h » soufflé fort, du fond de la gorge, comme quand on souffle sur des lunettes pour les nettoyer. Pas de point.', w: 'حَلِيب', wtr: 'ḥalîb', wfr: 'lait', em: '🥛' },
  { c: 'خ', name: 'خَاء', tr: 'khâ’', k: 'kh', join: true, snd: 'Comme la « jota » espagnole : un son raclé dans la gorge. Un point au-dessus.', w: 'خُبْز', wtr: 'khoubz', wfr: 'pain', em: '🍞' },
  { c: 'د', name: 'دَال', tr: 'dâl', k: 'd', join: false, snd: 'Comme le « d » de « dent ».', w: 'دَجَاجَة', wtr: 'dajâja', wfr: 'poule', em: '🐔' },
  { c: 'ذ', name: 'ذَال', tr: 'dhâl', k: 'dh', join: false, snd: 'Comme le « th » anglais de « this » : la langue entre les dents, avec la voix. Un point au-dessus.', w: 'ذَهَب', wtr: 'dhahab', wfr: 'or', em: '🥇' },
  { c: 'ر', name: 'رَاء', tr: 'râ’', k: 'r', join: false, snd: 'Un « r » roulé avec le bout de la langue, comme en espagnol.', w: 'رَجُل', wtr: 'rajoul', wfr: 'homme', em: '👨' },
  { c: 'ز', name: 'زَاي', tr: 'zây', k: 'z', join: false, snd: 'Comme le « z » de « zèbre ». Un point au-dessus.', w: 'زَرَافَة', wtr: 'zarâfa', wfr: 'girafe', em: '🦒' },
  { c: 'س', name: 'سِين', tr: 'sîn', k: 's', join: true, snd: 'Comme le « s » de « sac ».', w: 'سَمَك', wtr: 'samak', wfr: 'poisson', em: '🐟' },
  { c: 'ش', name: 'شِين', tr: 'chîn', k: 'ch', join: true, snd: 'Comme le « ch » de « chat ». Trois points au-dessus.', w: 'شَمْس', wtr: 'chams', wfr: 'soleil', em: '☀️' },
  { c: 'ص', name: 'صَاد', tr: 'ṣâd', k: 'ṣ', join: true, snd: 'Un « s » épais et profond : la langue appuyée en bas, la bouche un peu arrondie.', w: 'صَابُون', wtr: 'ṣâboûn', wfr: 'savon', em: '🧼' },
  { c: 'ض', name: 'ضَاد', tr: 'ḍâd', k: 'ḍ', join: true, snd: 'Un « d » épais et profond. C’est la lettre typique de l’arabe ! Un point au-dessus.', w: 'ضِفْدَع', wtr: 'ḍifda‘', wfr: 'grenouille', em: '🐸' },
  { c: 'ط', name: 'طَاء', tr: 'ṭâ’', k: 'ṭ', join: true, snd: 'Un « t » épais et profond.', w: 'طَائِرَة', wtr: 'ṭâ’ira', wfr: 'avion', em: '✈️' },
  { c: 'ظ', name: 'ظَاء', tr: 'ẓâ’', k: 'ẓ', join: true, snd: 'Le « th » de « this », mais épais et profond. Un point au-dessus.', w: 'ظَرْف', wtr: 'ẓarf', wfr: 'enveloppe', em: '✉️' },
  { c: 'ع', name: 'عَيْن', tr: '‘ayn', k: '‘', join: true, snd: 'Un son de gorge serré, qui n’existe pas en français. Écoute bien et répète plusieurs fois.', w: 'عَيْن', wtr: '‘ayn', wfr: 'œil', em: '👁️' },
  { c: 'غ', name: 'غَيْن', tr: 'ghayn', k: 'gh', join: true, snd: 'Comme le « r » français de « Paris », bien grasseyé. Un point au-dessus.', w: 'غَيْمَة', wtr: 'ghayma', wfr: 'nuage', em: '☁️' },
  { c: 'ف', name: 'فَاء', tr: 'fâ’', k: 'f', join: true, snd: 'Comme le « f » de « fête ». Un point au-dessus.', w: 'فِيل', wtr: 'fîl', wfr: 'éléphant', em: '🐘' },
  { c: 'ق', name: 'قَاف', tr: 'qâf', k: 'q', join: true, snd: 'Un « k » très profond, prononcé tout au fond de la gorge. Deux points au-dessus.', w: 'قَلَم', wtr: 'qalam', wfr: 'stylo', em: '✏️' },
  { c: 'ك', name: 'كَاف', tr: 'kâf', k: 'k', join: true, snd: 'Comme le « k » de « kilo ».', w: 'كِتَاب', wtr: 'kitâb', wfr: 'livre', em: '📖' },
  { c: 'ل', name: 'لَام', tr: 'lâm', k: 'l', join: true, snd: 'Comme le « l » de « lune ».', w: 'لَيْمُون', wtr: 'laymoûn', wfr: 'citron', em: '🍋' },
  { c: 'م', name: 'مِيم', tr: 'mîm', k: 'm', join: true, snd: 'Comme le « m » de « maman ».', w: 'مَاء', wtr: 'mâ’', wfr: 'eau', em: '💧' },
  { c: 'ن', name: 'نُون', tr: 'noûn', k: 'n', join: true, snd: 'Comme le « n » de « nez ». Un point au-dessus.', w: 'نَجْمَة', wtr: 'najma', wfr: 'étoile', em: '⭐' },
  { c: 'ه', name: 'هَاء', tr: 'hâ’', k: 'h', join: true, snd: 'Un « h » léger et soufflé, comme en anglais « hello ».', w: 'هِلَال', wtr: 'hilâl', wfr: 'croissant de lune', em: '🌙' },
  { c: 'و', name: 'وَاو', tr: 'wâw', k: 'w', join: false, snd: 'Comme le « w » / « ou » de « oui ». Elle sert aussi à allonger le son « ou » : « oû ».', w: 'وَرْدَة', wtr: 'warda', wfr: 'rose', em: '🌹' },
  { c: 'ي', name: 'يَاء', tr: 'yâ’', k: 'y', join: true, snd: 'Comme le « y » de « yaourt ». Elle sert aussi à allonger le son « i » : « î ». Deux points en dessous.', w: 'يَد', wtr: 'yad', wfr: 'main', em: '✋' },
];
const L = Object.fromEntries(LETTERS.map(x => [x.c, x]));
const SHAPE_FAMILIES = ['بتثني', 'جحخ', 'دذ', 'رز', 'سش', 'صض', 'طظ', 'عغ', 'فق', 'كل', 'مه', 'او'];

function letterForms(x) {
  if (x.join) return [
    { f: x.c, lab: 'seule' }, { f: x.c + ZWJ, lab: 'au début' }, { f: ZWJ + x.c + ZWJ, lab: 'au milieu' }, { f: ZWJ + x.c, lab: 'à la fin' }];
  return [{ f: x.c, lab: 'seule' }, { f: ZWJ + x.c, lab: 'attachée (fin)' }];
}
function similarLetters(x, pool, n) {
  const fam = SHAPE_FAMILIES.find(f => f.includes(x.c)) || '';
  const same = shuffle(fam.split('').filter(c => c !== x.c).map(c => L[c]));
  const rest = shuffle(pool.filter(y => y.c !== x.c && !fam.includes(y.c)));
  return same.concat(rest).slice(0, n);
}

/* Syllabes */
const VOW = {
  fatha: { m: FATHA, t: 'a', name: 'fatha' }, kasra: { m: KASRA, t: 'i', name: 'kasra' }, damma: { m: DAMMA, t: 'ou', name: 'damma' },
};
function syl(x, v) {
  if (x.c === 'ا') return { fatha: 'أَ', kasra: 'إِ', damma: 'أُ' }[v];
  return x.c + VOW[v].m;
}
function sylTr(x, v) { return (x.k || '') + VOW[v].t; }
function longSyl(x, v) {
  if (x.c === 'ا') return { fatha: 'آ', kasra: 'إِي', damma: 'أُو' }[v];
  return { fatha: x.c + FATHA + 'ا', kasra: x.c + KASRA + 'ي', damma: x.c + DAMMA + 'و' }[v];
}
function longTr(x, v) { return (x.k || '') + { fatha: 'â', kasra: 'î', damma: 'oû' }[v]; }
function tanSyl(x, v) { return { fatha: x.c + '\u064B' + 'ا', kasra: x.c + '\u064D', damma: x.c + '\u064C' }[v]; }
function tanTr(x, v) { return (x.k || '') + { fatha: 'an', kasra: 'in', damma: 'oun' }[v]; }
const CONSONANTS = LETTERS.filter(x => x.c !== 'ا');

/* ---------- Translittération des mots ---------- */
const TR = {};
const PUNCT = { '؟': ' ?', '،': ',', '.': '.', '!': ' !' };
/* Translittération automatique d’un mot entièrement vocalisé (lecture « à la française ») */
const TCONS = { 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'ḥ', 'خ': 'kh', 'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'ch', 'ص': 'ṣ', 'ض': 'ḍ', 'ط': 'ṭ', 'ظ': 'ẓ', 'ع': '‘', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ء': '’', 'أ': '’', 'إ': '’', 'ؤ': '’', 'ئ': '’', 'ة': 't' };
const SUN_L = 'تثدذرزسشصضطظلن';
const TVOW = { '\u064E': 'a', '\u0650': 'i', '\u064F': 'ou', '\u064B': 'an', '\u064D': 'in', '\u064C': 'oun' };
function autoTr(word) {
  const U = [];
  for (const ch of word) {
    if (/[\u064B-\u0652\u0670]/.test(ch)) { if (U.length) U[U.length - 1].m.push(ch); }
    else if (/[\u0621-\u064A\u0622]/.test(ch)) U.push({ c: ch, m: [] });
  }
  let out = '', skip = new Set(), noShadda = new Set(), lastLongU = false;
  const isWasl = j => U[j] && U[j].c === 'ا' && !U[j].m.length && j > 0 && U[j + 1] && U[j + 1].m.includes(SUKUN);
  const isArt = j => U[j] && U[j].c === 'ا' && !U[j].m.length && U[j + 1] && U[j + 1].c === 'ل' && (!U[j + 1].m.length || U[j + 1].m.includes(SUKUN)) && U[j + 2];
  for (let i = 0; i < U.length; i++) {
    if (skip.has(i)) continue;
    const u = U[i], nx = U[i + 1], m = u.m;
    const has = x => m.includes(x);
    // article ال (début de mot ou après préfixe)
    if (i === 0 && u.c === 'ل' && (has(KASRA) || has(FATHA)) && nx && nx.c === 'ل' && (!nx.m.length || nx.m.includes(SUKUN)) && U[i + 2]) {
      const a2 = U[i + 2];
      out += 'l' + (has(KASRA) ? 'i' : 'a');
      if (SUN_L.includes(a2.c) && a2.m.includes(SHADDA)) { out += TCONS[a2.c] + '-'; noShadda.add(i + 2); } else out += 'l-';
      skip.add(i + 1); continue;
    }
    if (isArt(i)) {
      const a2 = U[i + 2];
      out += (i === 0 ? 'a' : '');
      if (SUN_L.includes(a2.c) && a2.m.includes(SHADDA)) { out += TCONS[a2.c] + '-'; noShadda.add(i + 2); }
      else out += 'l-';
      skip.add(i + 1); lastLongU = false; continue;
    }
    if (u.c === 'ا' || u.c === 'ى') {
      if (has('\u064B')) { out += 'an'; continue; }
      if (lastLongU || (i > 0 && U[i - 1].m.includes('\u064B')) || isWasl(i)) { lastLongU = false; continue; }
      if (i === 0) { out += has(KASRA) ? 'i' : has(DAMMA) ? 'ou' : 'a'; continue; }
      out += 'â'; continue;
    }
    if (u.c === 'آ') { out += (i === 0 ? 'â' : '’â'); continue; }
    if (u.c === 'ة' && !Object.keys(TVOW).some(v => has(v))) { lastLongU = false; continue; }
    let cons = TCONS[u.c] || '';
    if (i === 0 && '’'.includes(cons)) cons = '';
    if (has(SHADDA) && !noShadda.has(i)) cons += cons;
    out += cons;
    lastLongU = false;
    let v = '';
    for (const k of Object.keys(TVOW)) if (has(k)) v = TVOW[k];
    if (has('\u0670')) v = 'â';
    if (v && nx && !nx.m.length) {
      if (v === 'a' && (nx.c === 'ا' || nx.c === 'ى') && !isArt(i + 1) && !isWasl(i + 1)) { v = 'â'; skip.add(i + 1); }
      else if (v === 'i' && nx.c === 'ي') { v = 'î'; skip.add(i + 1); }
      else if (v === 'ou' && nx.c === 'و') { v = 'oû'; skip.add(i + 1); lastLongU = true; }
    }
    if (v === 'a' && nx && (nx.c === 'ا' || nx.c === 'ى') && !nx.m.length && !skip.has(i + 1) && !isArt(i + 1) && !isWasl(i + 1)) { v = 'â'; skip.add(i + 1); }
    out += v;
  }
  return out;
}
function trOf(sentence) {
  const out = [];
  for (const raw of sentence.split(' ')) {
    let w = raw, p = '';
    while (w && PUNCT[w[w.length - 1]] !== undefined) { p = PUNCT[w[w.length - 1]] + p; w = w.slice(0, -1); }
    if (!w) { out.push(p.trim()); continue; }
    out.push((w in TR ? TR[w] : autoTr(w)) + p);
  }
  const s = out.join(' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function addTr(list) { list.forEach(v => { if (v.tr && !(v.ar in TR)) TR[v.ar] = v.tr; }); return list; }
addTr([
  { ar: 'هَذَا', tr: 'hâdhâ' }, { ar: 'ذَلِكَ', tr: 'dhâlika' }, { ar: 'مَا', tr: 'mâ' }, { ar: 'مَنْ', tr: 'man' },
  { ar: 'أَهَذَا', tr: 'a-hâdhâ' }, { ar: 'أَذَلِكَ', tr: 'a-dhâlika' }, { ar: 'وَذَلِكَ', tr: 'wa-dhâlika' }, { ar: 'وَهَذَا', tr: 'wa-hâdhâ' },
  { ar: 'نَعَمْ', tr: 'na‘am' }, { ar: 'لَا', tr: 'lâ' }, { ar: 'أَيْنَ', tr: 'ayna' }, { ar: 'فِي', tr: 'fî' }, { ar: 'عَلَى', tr: '‘alâ' },
  { ar: 'مِنْ', tr: 'min' }, { ar: 'مِنَ', tr: 'mina' }, { ar: 'هَؤُلَاءِ', tr: 'hâ’oulâ’i' }, { ar: 'أُولَئِكَ', tr: 'oulâ’ika' }, { ar: 'لَكِنْ', tr: 'lâkin' }, { ar: 'لَكِنَّ', tr: 'lâkinna' }, { ar: 'هَذِهِ', tr: 'hâdhihi' }, { ar: 'وَهَذِهِ', tr: 'wa-hâdhihi' }, { ar: 'هَذَانِ', tr: 'hâdhâni' }, { ar: 'هَاتَانِ', tr: 'hâtâni' }, { ar: 'ذَاكَ', tr: 'dhâka' }, { ar: 'اللهُ', tr: 'Allâhou' }, { ar: 'اللهِ', tr: 'Allâhi' }, { ar: 'اللهَ', tr: 'Allâha' }, { ar: 'إِلَى', tr: 'ilâ' }, { ar: 'عَمْرٌو', tr: '‘amroun' }, { ar: 'أَنَا', tr: 'anâ' }, { ar: 'أَنْتَ', tr: 'anta' },
]);
function fill(list) {
  const out = list.map(v => Object.assign({}, v, { tr: v.tr || trOf(v.ar) }));
  out.forEach(v => { if (v.tr && !v.ar.includes(' ') && !(v.ar in TR)) TR[v.ar] = v.tr.charAt(0).toLowerCase() + v.tr.slice(1); });
  return out;
}

/* ---------- Module 1 : l’alphabet ---------- */
const ALPHA_GROUPS = [
  { id: 'a1', letters: 'ابتث', title: 'ا ب ت ث' },
  { id: 'a2', letters: 'جحخ', title: 'ج ح خ' },
  { id: 'a3', letters: 'دذرز', title: 'د ذ ر ز' },
  { id: 'a4', letters: 'سشصض', title: 'س ش ص ض' },
  { id: 'a5', letters: 'طظعغ', title: 'ط ظ ع غ' },
  { id: 'a6', letters: 'فقكل', title: 'ف ق ك ل' },
  { id: 'a7', letters: 'منهوي', title: 'م ن ه و ي' },
];
function lettersUpTo(idx) { return ALPHA_GROUPS.slice(0, idx + 1).flatMap(g => g.letters.split('').map(c => L[c])); }

function alphaExercises(group, pool) {
  const ex = [];
  for (const x of group) {
    const others = similarLetters(x, pool.length > 4 ? pool : LETTERS, 3);
    ex.push(choice({ q: 'Écoute bien. Quelle est cette lettre ?', say: x.name, autoSay: true, correct: { ar: x.c }, wrongs: others.map(y => ({ ar: y.c })) }));
    ex.push(choice({ q: 'Comment s’appelle cette lettre ?', big: x.c, correct: { t: x.tr, ar: x.name, noBigAr: true }, wrongs: others.map(y => ({ t: y.tr, ar: y.name })), sayAfter: x.name }));
    ex.push(trace(x.c, 'Écris la lettre ' + x.tr + ' en suivant le modèle.', x.name));
  }
  for (const x of sample(group, Math.min(2, group.length))) {
    if (x.join) {
      const forms = letterForms(x); const fm = pick(forms.slice(1));
      ex.push(choice({ q: 'Cette forme (' + fm.lab + '), c’est quelle lettre ?', big: fm.f, correct: { ar: x.c }, wrongs: similarLetters(x, LETTERS, 3).map(y => ({ ar: y.c })), sayAfter: x.name }));
    }
    ex.push(choice({ q: 'Par quelle lettre commence ce mot ?', big: x.w, bigTr: x.wtr, emoji: x.em, say: x.w, correct: { ar: x.c }, wrongs: similarLetters(x, LETTERS, 3).map(y => ({ ar: y.c })), sayAfter: x.w }));
  }
  return shuffle(ex);
}
function alphaSlides(group, g) {
  return [
    { kind: 'text', title: 'Les lettres ' + g.title, text: group.length + ' nouvelles lettres. Pour chacune : regarde-la se dessiner, écoute son nom et son son, puis découvre ses formes.<br><br>L’arabe s’écrit et se lit <b>de droite à gauche</b> ←.', ar: g.title },
    ...group.map(x => ({ kind: 'letter', letter: x.c })),
  ];
}
const MOD_ALPHA = {
  id: 'alpha', title: 'L’alphabet', sub: 'Les 28 lettres, leurs sons et leurs formes', icon: 'أ ب', color: 'teal',
  units: [
    { id: 'a0', title: 'Bienvenue', icon: '👋', slides: [
      { kind: 'text', title: 'Bienvenue dans Alif !', text: 'On va apprendre ensemble à <b>lire</b> et à <b>écrire</b> l’arabe, pas à pas.<br><br>L’alphabet arabe a <b>28 lettres</b>. Il n’y a pas de majuscules. Les lettres s’attachent entre elles et changent un peu de forme selon leur place dans le mot.', ar: 'بِسْمِ اللهِ', tr: 'bismi-llâh', fr: 'Au nom d’Allah' },
      { kind: 'text', title: 'De droite à gauche', text: 'On commence à droite et on va vers la gauche. Un livre arabe s’ouvre donc « à l’envers » pour nous.<br><br>Les petits signes au-dessus et en dessous des lettres sont les <b>voyelles</b> : on les verra dans le module 2.', ar: 'ا ← ب ← ت', tr: '' },
      { kind: 'text', title: 'Comment ça marche', text: 'Chaque leçon = une petite explication animée, puis des exercices.<br><br>🔊 Appuie sur le haut-parleur pour écouter.<br>⭐ Gagne jusqu’à 3 étoiles par leçon.<br>📺 Sur la télé : les flèches pour bouger, OK pour choisir, Retour pour revenir.', ar: '' },
    ], make: () => [
      choice({ q: 'L’arabe se lit…', correct: { t: 'de droite à gauche ←' }, wrongs: [{ t: 'de gauche à droite →' }, { t: 'de haut en bas ↓' }] }),
      choice({ q: 'Combien de lettres a l’alphabet arabe ?', correct: { t: '28' }, wrongs: [{ t: '26' }, { t: '32' }, { t: '18' }] }),
    ] },
    ...ALPHA_GROUPS.map((g, i) => {
      const group = g.letters.split('').map(c => L[c]);
      return { id: g.id, title: g.title, titleAr: true, icon: g.letters[0], slides: alphaSlides(group, g), make: () => alphaExercises(group, lettersUpTo(i)) };
    }),
    { id: 'a8', title: 'Révision : tout l’alphabet', icon: '🏆', slides: [
      { kind: 'text', title: 'Les 28 lettres', text: 'Bravo, tu as vu toutes les lettres ! Voici l’alphabet complet, dans l’ordre. Appuie sur une lettre pour l’entendre.', ar: '' },
      { kind: 'alphabet' },
    ], make: () => {
      const ex = [];
      for (const x of sample(LETTERS, 8)) ex.push(choice({ q: 'Écoute bien. Quelle est cette lettre ?', say: x.name, autoSay: true, correct: { ar: x.c }, wrongs: similarLetters(x, LETTERS, 3).map(y => ({ ar: y.c })) }));
      for (const x of sample(LETTERS, 5)) ex.push(choice({ q: 'Par quelle lettre commence ce mot ?', big: x.w, bigTr: x.wtr, emoji: x.em, say: x.w, correct: { ar: x.c }, wrongs: similarLetters(x, LETTERS, 3).map(y => ({ ar: y.c })), sayAfter: x.w }));
      const nj = LETTERS.filter(x => !x.join);
      ex.push(choice({ q: 'Laquelle de ces lettres ne s’attache JAMAIS à la lettre suivante ?', correct: { ar: pick(nj).c }, wrongs: sample(LETTERS.filter(x => x.join), 3).map(y => ({ ar: y.c })) }));
      return shuffle(ex);
    } },
  ],
};

/* ---------- Module 2 : les voyelles ---------- */
function vowelUnitEx(v, letters) {
  const ex = [];
  for (const x of letters) {
    ex.push(choice({ q: 'Écoute. Quelle syllabe entends-tu ?', say: syl(x, v), autoSay: true, correct: { ar: syl(x, v) }, wrongs: similarLetters(x, CONSONANTS, 3).map(y => ({ ar: syl(y, v) })) }));
    ex.push(choice({ q: 'Comment se lit cette syllabe ?', big: syl(x, v), correct: { t: sylTr(x, v) }, wrongs: shuffle(Object.keys(VOW).filter(k => k !== v)).map(k => ({ t: sylTr(x, k) })).concat(similarLetters(x, CONSONANTS, 1).map(y => ({ t: sylTr(y, v) }))), sayAfter: syl(x, v) }));
  }
  ex.push(trace(syl(letters[0], v))); ex.push(trace(syl(letters[1], v)));
  return shuffle(ex).slice(0, 12);
}
function threeVowelsEx(letters) {
  const ex = [];
  for (const x of letters) {
    const v = pick(Object.keys(VOW));
    ex.push(choice({ q: 'Écoute. Quelle syllabe entends-tu ?', say: syl(x, v), autoSay: true, correct: { ar: syl(x, v) }, wrongs: Object.keys(VOW).filter(k => k !== v).map(k => ({ ar: syl(x, k) })) }));
  }
  for (const x of sample(letters, 4)) {
    const v = pick(Object.keys(VOW));
    ex.push(choice({ q: 'Quel est le signe de cette voyelle ?', big: syl(x, v), correct: { t: VOW[v].name + ' (' + VOW[v].t + ')' }, wrongs: Object.keys(VOW).filter(k => k !== v).map(k => ({ t: VOW[k].name + ' (' + VOW[k].t + ')' })), sayAfter: syl(x, v) }));
  }
  return shuffle(ex);
}
function sylExamples(v, letters, f, ft) { return letters.map(x => ({ ar: f(x, v), tr: ft(x, v) })); }
const VL1 = ['ب', 'ت', 'د', 'ر', 'س', 'ك', 'ل', 'م', 'ن', 'ف'].map(c => L[c]);
const VL2 = ['ج', 'ح', 'خ', 'ز', 'ش', 'ع', 'ق', 'ه', 'و', 'ي'].map(c => L[c]);

const MOD_VOW = {
  id: 'vow', title: 'Les voyelles', sub: 'Les petits signes qui font parler les lettres', icon: 'بَ بِ بُ', color: 'saffron',
  units: [
    { id: 'v1', title: 'La fatha : « a »', icon: 'بَ', slides: [
      { kind: 'text', title: 'La fatha َ', text: 'Une lettre seule ne se prononce pas : il lui faut une <b>voyelle</b>.<br><br>La <b>fatha</b> est un petit trait <b>au-dessus</b> de la lettre. Elle donne le son <b>« a »</b>.', ar: 'بَ', tr: 'ba' },
      { kind: 'examples', title: 'Écoute et répète', items: sylExamples('fatha', VL1, syl, sylTr) },
    ], make: () => vowelUnitEx('fatha', sample(VL1.concat(VL2), 6)) },
    { id: 'v2', title: 'La kasra : « i »', icon: 'بِ', slides: [
      { kind: 'text', title: 'La kasra ِ', text: 'La <b>kasra</b> est un petit trait <b>en dessous</b> de la lettre. Elle donne le son <b>« i »</b>.', ar: 'بِ', tr: 'bi' },
      { kind: 'examples', title: 'Écoute et répète', items: sylExamples('kasra', VL1, syl, sylTr) },
    ], make: () => vowelUnitEx('kasra', sample(VL1.concat(VL2), 6)) },
    { id: 'v3', title: 'La damma : « ou »', icon: 'بُ', slides: [
      { kind: 'text', title: 'La damma ُ', text: 'La <b>damma</b> est un petit « و » (comme une virgule bouclée) <b>au-dessus</b> de la lettre. Elle donne le son <b>« ou »</b>.', ar: 'بُ', tr: 'bou' },
      { kind: 'examples', title: 'Écoute et répète', items: sylExamples('damma', VL1, syl, sylTr) },
    ], make: () => vowelUnitEx('damma', sample(VL1.concat(VL2), 6)) },
    { id: 'v4', title: 'Les trois ensemble', icon: '🎯', slides: [
      { kind: 'text', title: 'a – i – ou', text: 'Récapitulons avec la lettre ب :<br>• trait au-dessus → <b>ba</b><br>• trait en dessous → <b>bi</b><br>• petit و au-dessus → <b>bou</b>', ar: 'بَ  بِ  بُ', tr: 'ba  bi  bou' },
      { kind: 'examples', title: 'Écoute et compare', items: ['د', 'س', 'ق', 'ع'].flatMap(c => Object.keys(VOW).map(v => ({ ar: syl(L[c], v), tr: sylTr(L[c], v) }))) },
    ], make: () => threeVowelsEx(sample(CONSONANTS, 8)) },
    { id: 'v5', title: 'Le soukoun : pas de voyelle', icon: 'بْ', slides: [
      { kind: 'text', title: 'Le soukoun ْ', text: 'Le <b>soukoun</b> est un petit rond au-dessus de la lettre. Il veut dire : <b>pas de voyelle</b>. La lettre se colle à la syllabe d’avant.<br><br>مِ + نْ = <b>min</b>', ar: 'مِنْ', tr: 'min' },
      { kind: 'examples', title: 'Petits mots avec soukoun', items: fill([
        { ar: 'مِنْ', tr: 'min', fr: 'de' }, { ar: 'عَنْ', tr: '‘an', fr: 'à propos de' }, { ar: 'لَمْ', tr: 'lam', fr: 'ne… pas' }, { ar: 'هَلْ', tr: 'hal', fr: 'est-ce que' },
        { ar: 'قُلْ', tr: 'qoul', fr: 'dis !' }, { ar: 'كَمْ', tr: 'kam', fr: 'combien' }, { ar: 'بَلْ', tr: 'bal', fr: 'mais plutôt' }, { ar: 'قَدْ', tr: 'qad', fr: 'déjà' }]) },
    ], make: () => {
      const W = [['مِنْ', 'min'], ['عَنْ', '‘an'], ['لَمْ', 'lam'], ['هَلْ', 'hal'], ['قُلْ', 'qoul'], ['كَمْ', 'kam'], ['بَلْ', 'bal'], ['قَدْ', 'qad']];
      const ex = W.map(([a, t]) => choice({ q: 'Comment se lit ce mot ?', big: a, correct: { t }, wrongs: sample(W.filter(w => w[0] !== a), 3).map(w => ({ t: w[1] })), sayAfter: a }));
      ex.push(choice({ q: 'Le petit rond ْ au-dessus d’une lettre veut dire…', correct: { t: 'pas de voyelle' }, wrongs: [{ t: 'le son « ou »' }, { t: 'le son « a »' }] }));
      ex.push(trace('مِنْ')); ex.push(trace('كَمْ'));
      return shuffle(ex);
    } },
    { id: 'v6', title: 'Les voyelles longues', icon: 'بَا', slides: [
      { kind: 'text', title: 'â – î – oû', text: 'Pour <b>allonger</b> une voyelle, on ajoute une lettre :<br>• fatha + ا → <b>â</b> (aa)<br>• kasra + ي → <b>î</b> (ii)<br>• damma + و → <b>oû</b> (ouou)<br><br>Tiens le son deux fois plus longtemps.', ar: 'بَا  بِي  بُو', tr: 'bâ  bî  boû' },
      { kind: 'examples', title: 'Court ou long ?', items: ['ب', 'ن', 'ق', 'س'].flatMap(c => [{ ar: syl(L[c], 'fatha'), tr: sylTr(L[c], 'fatha') }, { ar: longSyl(L[c], 'fatha'), tr: longTr(L[c], 'fatha') }]) },
      { kind: 'examples', title: 'Les trois voyelles longues', items: ['ك', 'ف', 'ط', 'ر'].flatMap(c => Object.keys(VOW).map(v => ({ ar: longSyl(L[c], v), tr: longTr(L[c], v) }))) },
    ], make: () => {
      const ex = [];
      for (const x of sample(CONSONANTS, 8)) {
        const v = pick(Object.keys(VOW));
        ex.push(choice({ q: 'Écoute. Court ou long ?', say: longSyl(x, v), autoSay: true, correct: { ar: longSyl(x, v) }, wrongs: [{ ar: syl(x, v) }, { ar: longSyl(x, pick(Object.keys(VOW).filter(k => k !== v))) }] }));
      }
      for (const x of sample(CONSONANTS, 3)) { const v = pick(Object.keys(VOW)); ex.push(choice({ q: 'Comment se lit cette syllabe ?', big: longSyl(x, v), correct: { t: longTr(x, v) }, wrongs: [{ t: sylTr(x, v) }, ...Object.keys(VOW).filter(k => k !== v).map(k => ({ t: longTr(x, k) }))], sayAfter: longSyl(x, v) })); }
      ex.push(trace('بَا')); ex.push(trace('نُو'));
      return shuffle(ex);
    } },
    { id: 'v7', title: 'Le tanwin : « an, in, oun »', icon: 'بٌ', slides: [
      { kind: 'text', title: 'Le tanwin', text: 'Quand la voyelle est <b>doublée</b> à la fin d’un mot, on ajoute un son <b>« n »</b> :<br>• ـًا → <b>an</b><br>• ـٍ → <b>in</b><br>• ـٌ → <b>oun</b><br><br>Il veut souvent dire « un / une » : كِتَابٌ = un livre.', ar: 'كِتَابٌ', tr: 'kitâboun' },
      { kind: 'examples', title: 'Écoute', items: fill([
        { ar: 'كِتَابٌ', tr: 'kitâboun' }, { ar: 'كِتَابًا', tr: 'kitâban' }, { ar: 'كِتَابٍ', tr: 'kitâbin' },
        { ar: 'بَيْتٌ', tr: 'baytoun' }, { ar: 'بَيْتًا', tr: 'baytan' }, { ar: 'بَيْتٍ', tr: 'baytin' }]) },
    ], make: () => {
      const ex = [];
      for (const x of sample(CONSONANTS.filter(y => y.c !== 'ي' && y.c !== 'و'), 7)) {
        const v = pick(Object.keys(VOW));
        ex.push(choice({ q: 'Comment se lit cette fin de mot ?', big: tanSyl(x, v), correct: { t: tanTr(x, v) }, wrongs: [{ t: sylTr(x, v) }, ...Object.keys(VOW).filter(k => k !== v).map(k => ({ t: tanTr(x, k) }))], sayAfter: tanSyl(x, v) }));
      }
      ex.push(choice({ q: 'Comment se lit ce mot ?', big: 'قَلَمٌ', correct: { t: 'qalamoun' }, wrongs: [{ t: 'qalamou' }, { t: 'qalaman' }, { t: 'qalamin' }], sayAfter: 'قَلَمٌ' }));
      ex.push(choice({ q: 'Comment se lit ce mot ?', big: 'وَلَدًا', correct: { t: 'waladan' }, wrongs: [{ t: 'waladoun' }, { t: 'walada' }, { t: 'waladin' }], sayAfter: 'وَلَدًا' }));
      ex.push(trace('بَيْتٌ'));
      return shuffle(ex);
    } },
    { id: 'v8', title: 'La chadda : lettre doublée', icon: 'بّ', slides: [
      { kind: 'text', title: 'La chadda ّ', text: 'La <b>chadda</b> ressemble à un petit « w » au-dessus de la lettre. Elle veut dire que la lettre est <b>doublée</b> : on appuie dessus.<br><br>أُمّ = <b>oumm</b> (on tient le « m »).', ar: 'أُمٌّ', tr: 'oummoun', fr: 'une mère' },
      { kind: 'examples', title: 'Écoute bien la lettre appuyée', items: fill([
        { ar: 'أُمٌّ', tr: 'oummoun', fr: 'mère', em: '👩' }, { ar: 'قِطٌّ', tr: 'qiṭṭoun', fr: 'chat', em: '🐱' }, { ar: 'دُبٌّ', tr: 'doubboun', fr: 'ours', em: '🐻' },
        { ar: 'سُكَّرٌ', tr: 'soukkaroun', fr: 'sucre', em: '🍬' }, { ar: 'حَمَّامٌ', tr: 'ḥammâmoun', fr: 'salle de bain', em: '🛁' }, { ar: 'مُعَلِّمٌ', tr: 'mou‘allimoun', fr: 'enseignant', em: '👨‍🏫' }]) },
    ], make: () => {
      const W = [['أُمٌّ', 'oummoun'], ['قِطٌّ', 'qiṭṭoun'], ['دُبٌّ', 'doubboun'], ['سُكَّرٌ', 'soukkaroun'], ['حَمَّامٌ', 'ḥammâmoun'], ['مُعَلِّمٌ', 'mou‘allimoun']];
      const wrongOf = t => t.replace(/([bmṭkl])\1/, '$1');
      const ex = W.map(([a, t]) => choice({ q: 'Comment se lit ce mot ?', big: a, correct: { t }, wrongs: [{ t: wrongOf(t) }, ...sample(W.filter(w => w[0] !== a), 2).map(w => ({ t: w[1] }))], sayAfter: a }));
      ex.push(choice({ q: 'La chadda ّ veut dire que la lettre est…', correct: { t: 'doublée (on appuie)' }, wrongs: [{ t: 'muette' }, { t: 'longue « â »' }] }));
      ex.push(trace('قِطٌّ'));
      return shuffle(ex);
    } },
    { id: 'v9', title: 'ة et la hamza ء', icon: 'ة', slides: [
      { kind: 'text', title: 'La tâ’ marbouta ة', text: 'Le <b>ة</b> est un « t » qu’on trouve seulement <b>à la fin</b> des mots, souvent féminins.<br><br>Si on s’arrête sur le mot, il se lit « a ». Avec une voyelle, il se lit « t ».', ar: 'مَدْرَسَةٌ', tr: 'madrasatoun (madrasa)', fr: 'une école' },
      { kind: 'text', title: 'La hamza ء', text: 'La <b>hamza</b> est un petit coup de gorge, comme entre les deux « a » de « Ah-ah ! ». Elle se pose souvent sur un support : أ إ ؤ ئ, ou seule : ء.', ar: 'سَأَلَ', tr: 'sa’ala', fr: 'il a demandé' },
      { kind: 'examples', title: 'Écoute', items: fill([
        { ar: 'مَدْرَسَةٌ', tr: 'madrasatoun', fr: 'école', em: '🏫' }, { ar: 'سَيَّارَةٌ', tr: 'sayyâratoun', fr: 'voiture', em: '🚗' }, { ar: 'شَجَرَةٌ', tr: 'chajaratoun', fr: 'arbre', em: '🌳' },
        { ar: 'سَأَلَ', tr: 'sa’ala', fr: 'il a demandé', em: '❓' }, { ar: 'مَاءٌ', tr: 'mâ’oun', fr: 'eau', em: '💧' }, { ar: 'سُؤَالٌ', tr: 'sou’âloun', fr: 'question', em: '🙋' }]) },
    ], make: () => {
      const ex = [];
      ex.push(choice({ q: 'Où trouve-t-on la lettre ة ?', correct: { t: 'seulement à la fin du mot' }, wrongs: [{ t: 'au début du mot' }, { t: 'n’importe où' }] }));
      ex.push(choice({ q: 'Quel mot se termine par une tâ’ marbouta ?', correct: { ar: 'شَجَرَةٌ' }, wrongs: [{ ar: 'كِتَابٌ' }, { ar: 'قَلَمٌ' }, { ar: 'بَيْتٌ' }] }));
      ex.push(choice({ q: 'Quel mot contient une hamza ?', correct: { ar: 'سَأَلَ' }, wrongs: [{ ar: 'جَلَسَ' }, { ar: 'كَتَبَ' }, { ar: 'فَتَحَ' }] }));
      for (const [a, t, e] of [['مَدْرَسَةٌ', 'madrasatoun', '🏫'], ['سَيَّارَةٌ', 'sayyâratoun', '🚗'], ['شَجَرَةٌ', 'chajaratoun', '🌳'], ['مَاءٌ', 'mâ’oun', '💧']])
        ex.push(choice({ q: 'Écoute. Quel mot entends-tu ?', say: a, autoSay: true, correct: { ar: a }, wrongs: sample([['مَدْرَسَةٌ'], ['سَيَّارَةٌ'], ['شَجَرَةٌ'], ['مَاءٌ'], ['سُؤَالٌ']].filter(w => w[0] !== a), 2).map(w => ({ ar: w[0] })) }));
      ex.push(trace('شَجَرَةٌ'));
      return shuffle(ex);
    } },
  ],
};

/* ---------- Module 3 : lire des mots ---------- */
const READ_UNITS = [
  { id: 'r1', title: 'Mots avec la fatha', icon: 'كَتَبَ', intro: 'Des mots où toutes les lettres ont une <b>fatha</b>. Lis syllabe par syllabe : كَ – تَ – بَ = <b>ka-ta-ba</b>.', words: [
    { ar: 'كَتَبَ', tr: 'kataba', fr: 'il a écrit', em: '✍️' }, { ar: 'ذَهَبَ', tr: 'dhahaba', fr: 'il est parti', em: '🚶' }, { ar: 'جَلَسَ', tr: 'jalasa', fr: 'il s’est assis', em: '🪑' },
    { ar: 'فَتَحَ', tr: 'fataḥa', fr: 'il a ouvert', em: '🚪' }, { ar: 'أَكَلَ', tr: 'akala', fr: 'il a mangé', em: '🍽️' }, { ar: 'دَخَلَ', tr: 'dakhala', fr: 'il est entré', em: '➡️' },
    { ar: 'خَرَجَ', tr: 'kharaja', fr: 'il est sorti', em: '⬅️' }, { ar: 'رَجَعَ', tr: 'raja‘a', fr: 'il est revenu', em: '🔙' }] },
  { id: 'r2', title: 'Toutes les voyelles brèves', icon: 'رَجُلٌ', intro: 'Maintenant on mélange <b>a, i, ou</b> et le <b>tanwin</b>. Prends ton temps : une syllabe à la fois.', words: [
    { ar: 'رَجُلٌ', tr: 'rajouloun', fr: 'un homme', em: '👨' }, { ar: 'وَلَدٌ', tr: 'waladoun', fr: 'un garçon', em: '👦' }, { ar: 'جَمَلٌ', tr: 'jamaloun', fr: 'un chameau', em: '🐪' },
    { ar: 'قَمَرٌ', tr: 'qamaroun', fr: 'une lune', em: '🌙' }, { ar: 'عِنَبٌ', tr: '‘inaboun', fr: 'du raisin', em: '🍇' }, { ar: 'أُذُنٌ', tr: 'oudhounoun', fr: 'une oreille', em: '👂' },
    { ar: 'شَرِبَ', tr: 'chariba', fr: 'il a bu', em: '🥤' }, { ar: 'سَمِعَ', tr: 'sami‘a', fr: 'il a entendu', em: '🎧' }] },
  { id: 'r3', title: 'Mots avec soukoun', icon: 'بَحْرٌ', intro: 'Le <b>soukoun</b> ْ colle la lettre à la syllabe d’avant : بَحْ – رٌ = <b>baḥ-roun</b>.', words: [
    { ar: 'بَحْرٌ', tr: 'baḥroun', fr: 'une mer', em: '🌊' }, { ar: 'شَمْسٌ', tr: 'chamsoun', fr: 'un soleil', em: '☀️' }, { ar: 'قَلْبٌ', tr: 'qalboun', fr: 'un cœur', em: '❤️' },
    { ar: 'كَلْبٌ', tr: 'kalboun', fr: 'un chien', em: '🐶' }, { ar: 'بِنْتٌ', tr: 'bintoun', fr: 'une fille', em: '👧' }, { ar: 'مَسْجِدٌ', tr: 'masjidoun', fr: 'une mosquée', em: '🕌' },
    { ar: 'أَرْضٌ', tr: 'arḍoun', fr: 'une terre', em: '🌍' }, { ar: 'خُبْزٌ', tr: 'khoubzoun', fr: 'du pain', em: '🍞' }] },
  { id: 'r4', title: 'Mots avec voyelles longues', icon: 'بَابٌ', intro: 'Repère les <b>ا</b>, <b>و</b> et <b>ي</b> qui allongent les sons : بَا – بٌ = <b>bâ-boun</b>.', words: [
    { ar: 'بَابٌ', tr: 'bâboun', fr: 'une porte', em: '🚪' }, { ar: 'نُورٌ', tr: 'noûroun', fr: 'une lumière', em: '💡' }, { ar: 'فِيلٌ', tr: 'fîloun', fr: 'un éléphant', em: '🐘' },
    { ar: 'كِتَابٌ', tr: 'kitâboun', fr: 'un livre', em: '📖' }, { ar: 'سُوقٌ', tr: 'soûqoun', fr: 'un marché', em: '🛒' }, { ar: 'طَعَامٌ', tr: 'ṭa‘âmoun', fr: 'de la nourriture', em: '🍲' },
    { ar: 'صَابُونٌ', tr: 'ṣâboûnoun', fr: 'du savon', em: '🧼' }, { ar: 'دِيكٌ', tr: 'dîkoun', fr: 'un coq', em: '🐓' }] },
  { id: 'r5', title: 'Mots avec chadda', icon: 'قِطٌّ', intro: 'La <b>chadda</b> ّ double la lettre : قِطّ = <b>qiṭ-ṭ</b>. Appuie bien dessus !', words: [
    { ar: 'أُمٌّ', tr: 'oummoun', fr: 'une mère', em: '👩' }, { ar: 'قِطٌّ', tr: 'qiṭṭoun', fr: 'un chat', em: '🐱' }, { ar: 'دُبٌّ', tr: 'doubboun', fr: 'un ours', em: '🐻' },
    { ar: 'سُكَّرٌ', tr: 'soukkaroun', fr: 'du sucre', em: '🍬' }, { ar: 'حَمَّامٌ', tr: 'ḥammâmoun', fr: 'une salle de bain', em: '🛁' }, { ar: 'تُفَّاحٌ', tr: 'touffâḥoun', fr: 'des pommes', em: '🍎' },
    { ar: 'مُعَلِّمٌ', tr: 'mou‘allimoun', fr: 'un enseignant', em: '👨‍🏫' }, { ar: 'جَدٌّ', tr: 'jaddoun', fr: 'un grand-père', em: '👴' }] },
  { id: 'r6', title: 'Mots avec ة', icon: 'وَرْدَةٌ', intro: 'Beaucoup de mots féminins finissent par <b>ة</b>. Avec le tanwin, elle se lit « toun » : وَرْدَةٌ = <b>wardatoun</b>.', words: [
    { ar: 'وَرْدَةٌ', tr: 'wardatoun', fr: 'une rose', em: '🌹' }, { ar: 'مَدْرَسَةٌ', tr: 'madrasatoun', fr: 'une école', em: '🏫' }, { ar: 'سَيَّارَةٌ', tr: 'sayyâratoun', fr: 'une voiture', em: '🚗' },
    { ar: 'شَجَرَةٌ', tr: 'chajaratoun', fr: 'un arbre', em: '🌳' }, { ar: 'بَقَرَةٌ', tr: 'baqaratoun', fr: 'une vache', em: '🐄' }, { ar: 'نَجْمَةٌ', tr: 'najmatoun', fr: 'une étoile', em: '⭐' },
    { ar: 'حَقِيبَةٌ', tr: 'ḥaqîbatoun', fr: 'un sac', em: '🎒' }, { ar: 'تُفَّاحَةٌ', tr: 'touffâḥatoun', fr: 'une pomme', em: '🍎' }] },
];
READ_UNITS.forEach(u => addTr(u.words));
const ALL_WORDS = READ_UNITS.flatMap(u => u.words);

function wordEx(words, pool) {
  const ex = [];
  for (const w of words) {
    const others = pool.filter(x => x.ar !== w.ar);
    const k = pick(['listen', 'emoji', 'meaning']);
    if (k === 'listen') ex.push(choice({ q: 'Écoute. Quel mot entends-tu ?', say: w.ar, autoSay: true, correct: { ar: w.ar }, wrongs: sample(others, 3).map(x => ({ ar: x.ar })) }));
    else if (k === 'emoji') ex.push(choice({ q: 'Quel mot correspond à l’image ?', emoji: w.em, correct: { ar: w.ar }, wrongs: sample(others, 3).map(x => ({ ar: x.ar })) }));
    else ex.push(choice({ q: 'Que veut dire ce mot ?', big: w.ar, bigTr: w.tr, say: w.ar, correct: { t: w.fr, em: w.em }, wrongs: sample(others, 3).map(x => ({ t: x.fr, em: x.em })) }));
  }
  for (const w of sample(words, 2)) ex.push(trace(w.ar, 'Écris le mot « ' + w.fr + ' ».'));
  return shuffle(ex);
}
const MOD_READ = {
  id: 'read', title: 'Lire des mots', sub: 'Assembler les lettres et les voyelles', icon: 'كَتَبَ', color: 'rose',
  units: READ_UNITS.map(u => ({ id: u.id, title: u.title, icon: u.icon, iconAr: true, slides: [
    { kind: 'text', title: u.title, text: u.intro, ar: u.words[0].ar, tr: u.words[0].tr, fr: u.words[0].fr },
    { kind: 'examples', title: 'Lis, puis écoute pour vérifier', items: u.words, hideUntilTap: false },
  ], make: () => wordEx(u.words, u.words.length > 5 ? u.words : ALL_WORDS) })),
};

/* ---------- Module 4 : Tome 1 (leçons 1 à 6, contenu maison) ---------- */
const V1 = fill([
  { ar: 'بَيْتٌ', tr: 'baytoun', fr: 'une maison', em: '🏠' }, { ar: 'كِتَابٌ', tr: 'kitâboun', fr: 'un livre', em: '📖' }, { ar: 'قَلَمٌ', tr: 'qalamoun', fr: 'un stylo', em: '✏️' },
  { ar: 'بَابٌ', tr: 'bâboun', fr: 'une porte', em: '🚪' }, { ar: 'مَسْجِدٌ', tr: 'masjidoun', fr: 'une mosquée', em: '🕌' }, { ar: 'كُرْسِيٌّ', tr: 'koursiyyoun', fr: 'une chaise', em: '🪑' },
  { ar: 'مِفْتَاحٌ', tr: 'miftâḥoun', fr: 'une clé', em: '🔑' }, { ar: 'سَرِيرٌ', tr: 'sarîroun', fr: 'un lit', em: '🛏️' }, { ar: 'وَلَدٌ', tr: 'waladoun', fr: 'un garçon', em: '👦' },
  { ar: 'قَمِيصٌ', tr: 'qamîṣoun', fr: 'une chemise', em: '👕' }, { ar: 'مَكْتَبٌ', tr: 'maktaboun', fr: 'un bureau', em: '🗄️' },
  { ar: 'دَفْتَرٌ', tr: 'daftaroun', fr: 'un cahier', em: '📒' }, { ar: 'مِنْدِيلٌ', tr: 'mindîloun', fr: 'un mouchoir', em: '🧻' }]);
const V2 = fill([
  { ar: 'طَبِيبٌ', tr: 'ṭabîboun', fr: 'un médecin', em: '🧑‍⚕️', person: true }, { ar: 'طَالِبٌ', tr: 'ṭâliboun', fr: 'un étudiant', em: '🧑‍🎓', person: true },
  { ar: 'مُعَلِّمٌ', tr: 'mou‘allimoun', fr: 'un enseignant', em: '👨‍🏫', person: true }, { ar: 'رَجُلٌ', tr: 'rajouloun', fr: 'un homme', em: '👨', person: true },
  { ar: 'تَاجِرٌ', tr: 'tâjiroun', fr: 'un commerçant', em: '🧑‍💼', person: true },
  { ar: 'قِطٌّ', tr: 'qiṭṭoun', fr: 'un chat', em: '🐱' }, { ar: 'كَلْبٌ', tr: 'kalboun', fr: 'un chien', em: '🐶' }, { ar: 'حِصَانٌ', tr: 'ḥiṣânoun', fr: 'un cheval', em: '🐴' },
  { ar: 'دِيكٌ', tr: 'dîkoun', fr: 'un coq', em: '🐓' }, { ar: 'فَلَّاحٌ', tr: 'fallâḥoun', fr: 'un paysan', em: '👨‍🌾', person: true }]);
const V3 = fill([
  { ar: 'نَجْمٌ', tr: 'najmoun', fr: 'une étoile', em: '⭐' }, { ar: 'قَمَرٌ', tr: 'qamaroun', fr: 'une lune', em: '🌙' }, { ar: 'جَبَلٌ', tr: 'jabaloun', fr: 'une montagne', em: '⛰️' },
  { ar: 'بَحْرٌ', tr: 'baḥroun', fr: 'une mer', em: '🌊' }, { ar: 'جَمَلٌ', tr: 'jamaloun', fr: 'un chameau', em: '🐪' }, { ar: 'فِيلٌ', tr: 'fîloun', fr: 'un éléphant', em: '🐘' },
  { ar: 'سَمَكٌ', tr: 'samakoun', fr: 'un poisson', em: '🐟' },
  { ar: 'حَجَرٌ', tr: 'ḥajaroun', fr: 'une pierre', em: '🪨' }, { ar: 'لَبَنٌ', tr: 'labanoun', fr: 'du lait', em: '🥛' }, { ar: 'سُكَّرٌ', tr: 'soukkaroun', fr: 'du sucre', em: '🍬' }]);
const V4 = fill([
  { ar: 'كَبِيرٌ', tr: 'kabîroun', fr: 'grand' }, { ar: 'صَغِيرٌ', tr: 'ṣaghîroun', fr: 'petit' }, { ar: 'جَدِيدٌ', tr: 'jadîdoun', fr: 'nouveau, neuf' },
  { ar: 'قَدِيمٌ', tr: 'qadîmoun', fr: 'ancien, vieux' }, { ar: 'جَمِيلٌ', tr: 'jamîloun', fr: 'beau' }, { ar: 'نَظِيفٌ', tr: 'naẓîfoun', fr: 'propre' },
  { ar: 'وَسِخٌ', fr: 'sale' }, { ar: 'بَارِدٌ', fr: 'froid' }, { ar: 'حَارٌّ', fr: 'chaud, brûlant' }, { ar: 'ثَقِيلٌ', fr: 'lourd' }, { ar: 'خَفِيفٌ', fr: 'léger' },
  { ar: 'قَرِيبٌ', fr: 'proche' }, { ar: 'بَعِيدٌ', fr: 'loin, lointain' }, { ar: 'مَكْسُورٌ', fr: 'cassé' }, { ar: 'حُلْوٌ', fr: 'sucré, doux' },
  { ar: 'جَالِسٌ', fr: 'assis' }, { ar: 'وَاقِفٌ', fr: 'debout' }, { ar: 'مَرِيضٌ', fr: 'malade' }]);
const V5 = fill([
  { ar: 'فَصْلٌ', tr: 'faṣloun', fr: 'une classe', em: '🏫' }, { ar: 'مَطْبَخٌ', tr: 'maṭbakhoun', fr: 'une cuisine', em: '🍳' }, { ar: 'حَقِيبَةٌ', tr: 'ḥaqîbatoun', fr: 'un sac', em: '🎒' },
  { ar: 'خُبْزٌ', tr: 'khoubzoun', fr: 'du pain', em: '🍞' },
  { ar: 'غُرْفَةٌ', fr: 'une chambre', em: '🛌' }, { ar: 'حَمَّامٌ', fr: 'une salle de bain', em: '🛁' }, { ar: 'دُكَّانٌ', fr: 'une boutique', em: '🏪' }, { ar: 'سَمَاءٌ', fr: 'un ciel', em: '🌌' }, { ar: 'أَيْنَ', tr: 'ayna', fr: 'où ?' }, { ar: 'فِي', tr: 'fî', fr: 'dans' }, { ar: 'عَلَى', tr: '‘alâ', fr: 'sur' }]);
const V6 = fill([
  { ar: 'أَنَا', tr: 'anâ', fr: 'moi, je' }, { ar: 'أَنْتَ', tr: 'anta', fr: 'toi, tu (garçon)' }, { ar: 'مِنْ أَيْنَ', tr: 'min ayna', fr: 'd’où ?' },
  { ar: 'الْمَغْرِبُ', tr: 'al-maghribou', fr: 'le Maroc' }, { ar: 'فَرَنْسَا', tr: 'faransâ', fr: 'la France' }, { ar: 'مِصْرُ', tr: 'miṣrou', fr: 'l’Égypte' },
  { ar: 'الْجَزَائِرُ', tr: 'al-jazâ’irou', fr: 'l’Algérie' }, { ar: 'تُونِسُ', tr: 'toûnisou', fr: 'la Tunisie' }, { ar: 'الْهِنْدُ', tr: 'al-hindou', fr: 'l’Inde' },
  { ar: 'إِلَى', tr: 'ilâ', fr: 'vers, à (destination)' }, { ar: 'ذَهَبَ', tr: 'dhahaba', fr: 'il est allé', em: '🚶' }, { ar: 'خَرَجَ', tr: 'kharaja', fr: 'il est sorti', em: '🚪' }]);

/* Formes définies et compléments (pour la translittération) */
addTr([
  { ar: 'الْكِتَابُ', tr: 'al-kitâbou' }, { ar: 'الْبَيْتُ', tr: 'al-baytou' }, { ar: 'الْقَلَمُ', tr: 'al-qalamou' }, { ar: 'الْمَسْجِدُ', tr: 'al-masjidou' },
  { ar: 'الْوَلَدُ', tr: 'al-waladou' }, { ar: 'الْقَمِيصُ', tr: 'al-qamîṣou' }, { ar: 'الْبَابُ', tr: 'al-bâbou' }, { ar: 'الْكُرْسِيُّ', tr: 'al-koursiyyou' },
  { ar: 'الشَّمْسُ', tr: 'ach-chamsou' }, { ar: 'النَّجْمُ', tr: 'an-najmou' }, { ar: 'الرَّجُلُ', tr: 'ar-rajoulou' }, { ar: 'الدِّيكُ', tr: 'ad-dîkou' },
  { ar: 'السَّرِيرُ', tr: 'as-sarîrou' }, { ar: 'الطَّبِيبُ', tr: 'aṭ-ṭabîbou' }, { ar: 'التَّاجِرُ', tr: 'at-tâjirou' }, { ar: 'الطَّالِبُ', tr: 'aṭ-ṭâlibou' },
  { ar: 'الْقَمَرُ', tr: 'al-qamarou' }, { ar: 'الْجَبَلُ', tr: 'al-jabalou' }, { ar: 'الْفِيلُ', tr: 'al-fîlou' }, { ar: 'الْحِصَانُ', tr: 'al-ḥiṣânou' },
  { ar: 'الْقِطُّ', tr: 'al-qiṭṭou' }, { ar: 'الْمُعَلِّمُ', tr: 'al-mou‘allimou' }, { ar: 'الْخُبْزُ', tr: 'al-khoubzou' }, { ar: 'الْكَلْبُ', tr: 'al-kalbou' },
  { ar: 'الْمَكْتَبِ', tr: 'al-maktabi' }, { ar: 'الْبَيْتِ', tr: 'al-bayti' }, { ar: 'السَّرِيرِ', tr: 'as-sarîri' }, { ar: 'الْفَصْلِ', tr: 'al-faṣli' },
  { ar: 'الْمَسْجِدِ', tr: 'al-masjidi' }, { ar: 'الْحَقِيبَةِ', tr: 'al-ḥaqîbati' }, { ar: 'الْمَطْبَخِ', tr: 'al-maṭbakhi' }, { ar: 'الْكُرْسِيِّ', tr: 'al-koursiyyi' },
  { ar: 'الْمَغْرِبِ', tr: 'al-maghribi' }, { ar: 'مِصْرَ', tr: 'miṣra' }, { ar: 'الْجَزَائِرِ', tr: 'al-jazâ’iri' }, { ar: 'تُونِسَ', tr: 'toûnisa' }, { ar: 'الْهِنْدِ', tr: 'al-hindi' },
  { ar: 'حَامِدٌ', tr: 'ḥâmidoun' }, { ar: 'يَاسِرٌ', tr: 'yâsiroun' }, { ar: 'خَالِدٌ', tr: 'khâlidoun' }, { ar: 'مُحَمَّدٌ', tr: 'mouḥammadoun' },
]);

const S1 = fill([
  { ar: 'هَذَا بَيْتٌ.', fr: 'Ceci est une maison.', em: '🏠' }, { ar: 'هَذَا كِتَابٌ.', fr: 'Ceci est un livre.', em: '📖' },
  { ar: 'هَذَا مَسْجِدٌ.', fr: 'Ceci est une mosquée.', em: '🕌' }, { ar: 'هَذَا وَلَدٌ.', fr: 'Voici un garçon.', em: '👦' },
  { ar: 'هَذَا مِفْتَاحٌ.', fr: 'Ceci est une clé.', em: '🔑' }, { ar: 'هَذَا سَرِيرٌ.', fr: 'Ceci est un lit.', em: '🛏️' },
  { ar: 'هَذَا دَفْتَرٌ.', fr: 'Ceci est un cahier.', em: '📒' }, { ar: 'هَذَا كُرْسِيٌّ.', fr: 'Ceci est une chaise.', em: '🪑' }]);
const S2 = fill([
  { ar: 'مَا هَذَا؟', fr: 'Qu’est-ce que c’est ?' }, { ar: 'هَذَا قَلَمٌ.', fr: 'C’est un stylo.' },
  { ar: 'مَنْ هَذَا؟', fr: 'Qui est-ce ?' }, { ar: 'هَذَا طَبِيبٌ.', fr: 'C’est un médecin.' },
  { ar: 'أَهَذَا بَيْتٌ؟', fr: 'Est-ce une maison ?' }, { ar: 'نَعَمْ، هَذَا بَيْتٌ.', fr: 'Oui, c’est une maison.' },
  { ar: 'أَهَذَا كَلْبٌ؟', fr: 'Est-ce un chien ?' }, { ar: 'لَا، هَذَا قِطٌّ.', fr: 'Non, c’est un chat.' },
  { ar: 'مَنْ هَذَا؟ هَذَا فَلَّاحٌ.', fr: 'Qui est-ce ? C’est un paysan.' }, { ar: 'أَهَذَا طَالِبٌ؟ نَعَمْ.', fr: 'Est-ce un étudiant ? Oui.' }]);
const S3 = fill([
  { ar: 'ذَلِكَ نَجْمٌ.', fr: 'Cela (là-bas) est une étoile.' }, { ar: 'ذَلِكَ جَبَلٌ.', fr: 'Cela (là-bas) est une montagne.' },
  { ar: 'هَذَا قَلَمٌ وَذَلِكَ كِتَابٌ.', fr: 'Ceci est un stylo et cela est un livre.' }, { ar: 'مَا ذَلِكَ؟', fr: 'Qu’est-ce que c’est, là-bas ?' },
  { ar: 'ذَلِكَ قَمَرٌ.', fr: 'Là-bas, c’est la lune.' }, { ar: 'أَذَلِكَ جَمَلٌ؟', fr: 'Est-ce un chameau, là-bas ?' }, { ar: 'لَا، ذَلِكَ حِصَانٌ.', fr: 'Non, c’est un cheval.' },
  { ar: 'هَذَا لَبَنٌ وَذَلِكَ سُكَّرٌ.', fr: 'Ceci est du lait et cela du sucre.' }, { ar: 'أَذَلِكَ حَجَرٌ؟ نَعَمْ، ذَلِكَ حَجَرٌ.', fr: 'Est-ce une pierre, là-bas ? Oui, c’est une pierre.' }]);
const S4 = fill([
  { ar: 'الْبَيْتُ كَبِيرٌ.', fr: 'La maison est grande.' }, { ar: 'الْقَلَمُ جَدِيدٌ.', fr: 'Le stylo est neuf.' },
  { ar: 'الْكِتَابُ قَدِيمٌ.', fr: 'Le livre est vieux.' }, { ar: 'الْمَسْجِدُ جَمِيلٌ.', fr: 'La mosquée est belle.' },
  { ar: 'الْوَلَدُ صَغِيرٌ.', fr: 'Le garçon est petit.' }, { ar: 'الْقَمِيصُ نَظِيفٌ.', fr: 'La chemise est propre.' },
  { ar: 'الْمَاءُ بَارِدٌ.', fr: 'L’eau est froide.' }, { ar: 'الشَّايُ حَارٌّ.', fr: 'Le thé est chaud.' }, { ar: 'الْحَجَرُ ثَقِيلٌ.', fr: 'La pierre est lourde.' },
  { ar: 'الْقَلَمُ مَكْسُورٌ.', fr: 'Le stylo est cassé.' }, { ar: 'الْمَسْجِدُ قَرِيبٌ وَالْجَبَلُ بَعِيدٌ.', fr: 'La mosquée est proche et la montagne est loin.' }]);
const S5 = fill([
  { ar: 'أَيْنَ الْكِتَابُ؟', fr: 'Où est le livre ?' }, { ar: 'الْكِتَابُ عَلَى الْمَكْتَبِ.', fr: 'Le livre est sur le bureau.' },
  { ar: 'الْوَلَدُ فِي الْبَيْتِ.', fr: 'Le garçon est dans la maison.' }, { ar: 'الْقِطُّ عَلَى السَّرِيرِ.', fr: 'Le chat est sur le lit.' },
  { ar: 'الْمُعَلِّمُ فِي الْفَصْلِ.', fr: 'L’enseignant est dans la classe.' }, { ar: 'الْقَلَمُ فِي الْحَقِيبَةِ.', fr: 'Le stylo est dans le sac.' },
  { ar: 'الْخُبْزُ فِي الْمَطْبَخِ.', fr: 'Le pain est dans la cuisine.' }, { ar: 'الطَّالِبُ عَلَى الْكُرْسِيِّ.', fr: 'L’étudiant est sur la chaise.' },
  { ar: 'الْقَمَرُ فِي السَّمَاءِ.', fr: 'La lune est dans le ciel.' }, { ar: 'التَّاجِرُ فِي الدُّكَّانِ.', fr: 'Le commerçant est dans la boutique.' }, { ar: 'أَيْنَ الْوَلَدُ؟ الْوَلَدُ فِي الْغُرْفَةِ.', fr: 'Où est le garçon ? Le garçon est dans la chambre.' }]);
const S6 = fill([
  { ar: 'مِنْ أَيْنَ أَنْتَ؟', fr: 'D’où viens-tu ?' }, { ar: 'أَنَا مِنَ الْمَغْرِبِ.', fr: 'Je viens du Maroc.' },
  { ar: 'أَنَا مِنْ فَرَنْسَا.', fr: 'Je viens de France.' }, { ar: 'حَامِدٌ مِنْ مِصْرَ.', fr: 'Hamid vient d’Égypte.' },
  { ar: 'يَاسِرٌ مِنَ الْجَزَائِرِ.', fr: 'Yasser vient d’Algérie.' }, { ar: 'خَالِدٌ مِنْ تُونِسَ.', fr: 'Khaled vient de Tunisie.' },
  { ar: 'مَنْ هَذَا؟ هَذَا مُحَمَّدٌ.', fr: 'Qui est-ce ? C’est Mohammed.' }, { ar: 'مُحَمَّدٌ مِنَ الْهِنْدِ.', fr: 'Mohammed vient d’Inde.' },
  { ar: 'ذَهَبَ حَامِدٌ إِلَى الْمَسْجِدِ.', fr: 'Hamid est allé à la mosquée.' }, { ar: 'خَرَجَ الْمُعَلِّمُ مِنَ الْفَصْلِ.', fr: 'L’enseignant est sorti de la classe.' },
  { ar: 'ذَهَبَ التَّاجِرُ إِلَى الدُّكَّانِ.', fr: 'Le commerçant est allé à la boutique.' }, { ar: 'خَرَجَ الْوَلَدُ مِنَ الْبَيْتِ.', fr: 'Le garçon est sorti de la maison.' }]);

function vocabEx(vocab, n) {
  const ex = [];
  for (const w of sample(vocab, n)) {
    const others = vocab.filter(x => x.ar !== w.ar);
    const kinds = w.em && others.filter(x => x.em).length >= 2 ? ['meaning', 'emoji', 'listen'] : ['meaning', 'listen'];
    const k = pick(kinds);
    if (k === 'listen') ex.push(choice({ q: 'Écoute. Quel mot entends-tu ?', say: w.ar, autoSay: true, correct: { ar: w.ar }, wrongs: sample(others, 3).map(x => ({ ar: x.ar })) }));
    else if (k === 'emoji') ex.push(choice({ q: 'Quel mot correspond à l’image ?', emoji: w.em, correct: { ar: w.ar }, wrongs: sample(others.filter(x => x.em), 3).map(x => ({ ar: x.ar })) }));
    else ex.push(choice({ q: 'Que veut dire ce mot ?', big: w.ar, bigTr: w.tr, say: w.ar, correct: { t: w.fr }, wrongs: sample(others, 3).map(x => ({ t: x.fr })) }));
  }
  return ex;
}
function sentenceEx(sents, nMeaning, nOrder) {
  const ex = [];
  for (const s of sample(sents, nMeaning)) {
    const others = sents.filter(x => x.ar !== s.ar);
    if (Math.random() < 0.5) ex.push(choice({ q: 'Que veut dire cette phrase ?', big: s.ar, bigTr: s.tr, say: s.ar, correct: { t: s.fr }, wrongs: sample(others, 2).map(x => ({ t: x.fr })), n: 2 }));
    else ex.push(choice({ q: 'Écoute. Quelle phrase entends-tu ?', say: s.ar, autoSay: true, correct: { ar: s.ar }, wrongs: sample(others, 2).map(x => ({ ar: x.ar })), n: 2 }));
  }
  for (const s of sample(sents.filter(x => x.ar.split(' ').length >= 2), nOrder)) ex.push(order(s));
  return ex;
}
const things = V1.filter(v => v.em);
/* Scènes illustrées (voir parsePics dans lessons.js) : [images, question, bonne réponse, mauvaises…] */
const SC3 = [
  ['📖 ~⭐', '', 'هَذَا كِتَابٌ وَذَلِكَ نَجْمٌ.', 'ذَلِكَ كِتَابٌ وَهَذَا نَجْمٌ.'],
  ['✏️ ~⛰️', '', 'هَذَا قَلَمٌ وَذَلِكَ جَبَلٌ.', 'ذَلِكَ قَلَمٌ وَهَذَا جَبَلٌ.'],
  ['~🐪', 'أَذَلِكَ حِصَانٌ؟', 'لَا، ذَلِكَ جَمَلٌ.', 'نَعَمْ، ذَلِكَ حِصَانٌ.'],
  ['~🌙', 'مَا ذَلِكَ؟', 'ذَلِكَ قَمَرٌ.', 'هَذَا قَمَرٌ.', 'ذَلِكَ نَجْمٌ.'],
  ['🐟 ~🐘', '', 'هَذَا سَمَكٌ وَذَلِكَ فِيلٌ.', 'هَذَا فِيلٌ وَذَلِكَ سَمَكٌ.'],
  ['🥛 ~🍬', '', 'هَذَا لَبَنٌ وَذَلِكَ سُكَّرٌ.', 'ذَلِكَ لَبَنٌ وَهَذَا سُكَّرٌ.'],
];
const SC4 = [
  ['🧊 💧', '', 'الْمَاءُ بَارِدٌ.', 'الْمَاءُ حَارٌّ.'],
  ['🍵 🔥', '', 'الشَّايُ حَارٌّ.', 'الشَّايُ بَارِدٌ.'],
  ['🐘', '', 'الْفِيلُ كَبِيرٌ.', 'الْفِيلُ صَغِيرٌ.'],
  ['✏️ 💥', '', 'الْقَلَمُ مَكْسُورٌ.', 'الْقَلَمُ جَدِيدٌ.'],
  ['👕 ✨', '', 'الْقَمِيصُ نَظِيفٌ.', 'الْقَمِيصُ وَسِخٌ.'],
  ['🧍|حَامِدٌ', '', 'حَامِدٌ وَاقِفٌ.', 'حَامِدٌ جَالِسٌ.'],
  ['🧑>🪑|خَالِدٌ', '', 'خَالِدٌ جَالِسٌ.', 'خَالِدٌ وَاقِفٌ.'],
  ['🪨', '', 'الْحَجَرُ ثَقِيلٌ.', 'الْحَجَرُ خَفِيفٌ.'],
  ['🍬 😋', '', 'السُّكَّرُ حُلْوٌ.', 'السُّكَّرُ حَارٌّ.'],
  ['👦 🤒', '', 'الْوَلَدُ مَرِيضٌ.', 'الْوَلَدُ جَدِيدٌ.'],
  ['🕌 ~⛰️', '', 'الْمَسْجِدُ قَرِيبٌ وَالْجَبَلُ بَعِيدٌ.', 'الْمَسْجِدُ بَعِيدٌ وَالْجَبَلُ قَرِيبٌ.'],
];
const SC5 = [
  ['📖>🗄️', 'أَيْنَ الْكِتَابُ؟', 'الْكِتَابُ عَلَى الْمَكْتَبِ.', 'الْكِتَابُ فِي الْمَكْتَبِ.', 'الْكِتَابُ عَلَى الْمَكْتَبُ.'],
  ['🐱>🛏️', 'أَيْنَ الْقِطُّ؟', 'الْقِطُّ عَلَى السَّرِيرِ.', 'الْقِطُّ فِي الْمَطْبَخِ.', 'الْقِطُّ عَلَى السَّرِيرُ.'],
  ['✏️@🎒', 'أَيْنَ الْقَلَمُ؟', 'الْقَلَمُ فِي الْحَقِيبَةِ.', 'الْقَلَمُ عَلَى الْحَقِيبَةِ.', 'الْقَلَمُ فِي الْحَقِيبَةُ.'],
  ['🌙@🌌', 'أَيْنَ الْقَمَرُ؟', 'الْقَمَرُ فِي السَّمَاءِ.', 'الْقَمَرُ فِي الْبَيْتِ.', 'الْقَمَرُ عَلَى الْمَكْتَبِ.'],
  ['👦@🏠', 'أَيْنَ الْوَلَدُ؟', 'الْوَلَدُ فِي الْبَيْتِ.', 'الْوَلَدُ فِي الْمَسْجِدِ.', 'الْوَلَدُ عَلَى الْبَيْتِ.'],
  ['🍞@🍳', 'أَيْنَ الْخُبْزُ؟', 'الْخُبْزُ فِي الْمَطْبَخِ.', 'الْخُبْزُ فِي الْحَمَّامِ.', 'الْخُبْزُ فِي الْمَطْبَخُ.'],
  ['🧑‍🎓>🪑', 'أَيْنَ الطَّالِبُ؟', 'الطَّالِبُ عَلَى الْكُرْسِيِّ.', 'الطَّالِبُ فِي الْكُرْسِيِّ.', 'الطَّالِبُ عَلَى الْكُرْسِيُّ.'],
  ['🧔@🕌|مُحَمَّدٌ', 'أَيْنَ مُحَمَّدٌ؟', 'مُحَمَّدٌ فِي الْمَسْجِدِ.', 'مُحَمَّدٌ فِي الْمَطْبَخِ.', 'مُحَمَّدٌ عَلَى الْمَسْجِدِ.'],
  ['🧑‍💼@🏪', 'أَيْنَ التَّاجِرُ؟', 'التَّاجِرُ فِي الدُّكَّانِ.', 'التَّاجِرُ فِي الْحَمَّامِ.', 'التَّاجِرُ فِي الدُّكَّانُ.'],
];
const SC6 = [
  ['🚶|حَامِدٌ ➡️ 🕌', '', 'ذَهَبَ حَامِدٌ إِلَى الْمَسْجِدِ.', 'خَرَجَ حَامِدٌ مِنَ الْمَسْجِدِ.'],
  ['🏫 ➡️ 👨‍🏫', '', 'خَرَجَ الْمُعَلِّمُ مِنَ الْفَصْلِ.', 'ذَهَبَ الْمُعَلِّمُ إِلَى الْفَصْلِ.'],
  ['🧑‍💼 ➡️ 🏪', '', 'ذَهَبَ التَّاجِرُ إِلَى الدُّكَّانِ.', 'خَرَجَ التَّاجِرُ مِنَ الدُّكَّانِ.'],
  ['🏠 ➡️ 👦', '', 'خَرَجَ الْوَلَدُ مِنَ الْبَيْتِ.', 'ذَهَبَ الْوَلَدُ إِلَى الْبَيْتِ.'],
  ['🧑‍⚕️ ➡️ 🛁', '', 'ذَهَبَ الطَّبِيبُ إِلَى الْحَمَّامِ.', 'خَرَجَ الطَّبِيبُ مِنَ الْحَمَّامِ.'],
];
const T_UNITS = [
  { id: 't1', title: 'Leçon 1 — هَذَا : ceci', icon: 'هَذَا', slides: [
    { kind: 'text', title: 'Ceci est…', text: 'Premier mot très utile : <b>هَذَا</b> = « ceci », « voici ». On l’utilise pour montrer une chose ou une personne <b>proche</b>.<br><br>⚠️ On écrit هَذَا mais on prononce <b>hâ-dhâ</b> : le premier « â » ne s’écrit pas, c’est une petite exception.', ar: 'هَذَا', tr: 'hâdhâ', fr: 'ceci, voici' },
    { kind: 'text', title: 'Pas de verbe « être »', text: 'En arabe, au présent, on ne dit pas « est ». Pour dire « Ceci <b>est</b> un livre », on met simplement : <b>هَذَا + le nom</b>.<br><br>Le tanwin ـٌ (« oun ») à la fin veut dire « un / une ».', ar: 'هَذَا كِتَابٌ.', tr: trOf('هَذَا كِتَابٌ.'), fr: 'Ceci est un livre.' },
    { kind: 'examples', title: 'Vocabulaire', items: V1 },
    { kind: 'examples', title: 'Phrases', items: S1 },
  ], make: () => {
    const ex = vocabEx(V1, 6);
    for (const w of sample(things, 3)) ex.push(choice({ q: 'Qu’est-ce que c’est ?', emoji: w.em, correct: { ar: 'هَذَا ' + w.ar }, wrongs: sample(things.filter(x => x.ar !== w.ar), 2).map(x => ({ ar: 'هَذَا ' + x.ar })), n: 2 }));
    ex.push(...picQuiz(V1, 2, { kinds: ['tap'] }));
    ex.push(...sentenceEx(S1, 2, 1));
    ex.push(trace('هَذَا', 'Écris « hâdhâ » (ceci).'));
    return shuffle(ex);
  } },
  { id: 't2', title: 'Leçon 2 — Poser une question : مَا ، مَنْ ، أَ', icon: 'مَا؟', slides: [
    { kind: 'text', title: 'Qu’est-ce que c’est ?', text: '<b>مَا</b> (mâ) = « qu’est-ce que ? » pour les <b>choses</b> et les animaux.', ar: 'مَا هَذَا؟', tr: trOf('مَا هَذَا؟'), fr: 'Qu’est-ce que c’est ?' },
    { kind: 'text', title: 'Qui est-ce ?', text: '<b>مَنْ</b> (man) = « qui ? » pour les <b>personnes</b>.<br><br>Attention : مَنْ (man, qui) et مِنْ (min, de) s’écrivent pareil. Seule la voyelle change !', ar: 'مَنْ هَذَا؟', tr: trOf('مَنْ هَذَا؟'), fr: 'Qui est-ce ?' },
    { kind: 'text', title: 'Est-ce que… ?', text: 'Pour une question à laquelle on répond <b>oui / non</b>, on colle <b>أَ</b> (a) au début de la phrase.<br><br><b>نَعَمْ</b> (na‘am) = oui<br><b>لَا</b> (lâ) = non', ar: 'أَهَذَا بَيْتٌ؟', tr: trOf('أَهَذَا بَيْتٌ؟'), fr: 'Est-ce une maison ?' },
    { kind: 'examples', title: 'Vocabulaire', items: V2 },
    { kind: 'examples', title: 'Phrases', items: S2 },
  ], make: () => {
    const ex = vocabEx(V2, 4);
    const ppl = V2.filter(v => v.person), animals = V2.filter(v => !v.person);
    for (const w of sample(ppl, 2)) ex.push(choice({ q: 'Complète la question pour une personne :', big: '…… هَذَا؟ هَذَا ' + w.ar, correct: { ar: 'مَنْ' }, wrongs: [{ ar: 'مَا' }], n: 1, sayAfter: 'مَنْ هَذَا؟ هَذَا ' + w.ar }));
    for (const w of sample(animals.concat(things), 2)) ex.push(choice({ q: 'Complète la question pour une chose / un animal :', big: '…… هَذَا؟ هَذَا ' + w.ar, correct: { ar: 'مَا' }, wrongs: [{ ar: 'مَنْ' }], n: 1, sayAfter: 'مَا هَذَا؟ هَذَا ' + w.ar }));
    const a = pick(things), b = pick(things.filter(x => x.ar !== a.ar));
    ex.push(choice({ q: 'أَهَذَا ' + a.ar + '؟  (regarde l’image)', emoji: b.em, say: 'أَهَذَا ' + a.ar + '؟', correct: { ar: 'لَا، هَذَا ' + b.ar + '.' }, wrongs: [{ ar: 'نَعَمْ، هَذَا ' + a.ar + '.' }], n: 1 }));
    const c = pick(things);
    ex.push(choice({ q: 'أَهَذَا ' + c.ar + '؟  (regarde l’image)', emoji: c.em, say: 'أَهَذَا ' + c.ar + '؟', correct: { ar: 'نَعَمْ، هَذَا ' + c.ar + '.' }, wrongs: [{ ar: 'لَا، هَذَا ' + pick(things.filter(x => x.ar !== c.ar)).ar + '.' }], n: 1 }));
    ex.push(choice({ q: 'Comment dit-on « oui » ?', correct: { ar: 'نَعَمْ', tr: 'na‘am' }, wrongs: [{ ar: 'لَا', tr: 'lâ' }, { ar: 'مَنْ', tr: 'man' }] }));
    ex.push(...picQuiz(V1.concat(V2), 3, { kinds: ['what', 'isit', 'what'] }));
    ex.push(...sentenceEx(S2, 2, 1));
    ex.push(trace('مَنْ', 'Écris « man » (qui ?).'));
    return shuffle(ex);
  } },
  { id: 't3', title: 'Leçon 3 — ذَلِكَ : cela (loin)', icon: 'ذَلِكَ', slides: [
    { kind: 'text', title: 'Proche ou loin ?', text: '<b>هَذَا</b> = ceci (proche, ici)<br><b>ذَلِكَ</b> = cela (loin, là-bas)<br><br>Comme pour هَذَا, il y a un « â » qu’on n’écrit pas : on prononce <b>dhâ-li-ka</b>.', ar: 'ذَلِكَ', tr: 'dhâlika', fr: 'cela, là-bas' },
    { kind: 'text', title: 'Et : وَ', text: 'Le mot <b>وَ</b> (wa) = « et ». Il s’attache toujours au mot qui le suit.', ar: 'هَذَا قَلَمٌ وَذَلِكَ كِتَابٌ.', tr: trOf('هَذَا قَلَمٌ وَذَلِكَ كِتَابٌ.'), fr: 'Ceci est un stylo et cela est un livre.' },
    { kind: 'examples', title: 'Vocabulaire', items: V3 },
    { kind: 'examples', title: 'Phrases', items: S3 },
  ], make: () => {
    const ex = vocabEx(V3, 5);
    for (const w of sample(V3, 2)) ex.push(choice({ q: 'Montre une chose LOIN (là-bas) :', big: '…… ' + w.ar, emoji: w.em, correct: { ar: 'ذَلِكَ' }, wrongs: [{ ar: 'هَذَا' }], n: 1, sayAfter: 'ذَلِكَ ' + w.ar }));
    for (const w of sample(things, 2)) ex.push(choice({ q: 'Montre une chose PROCHE (ici) :', big: '…… ' + w.ar, emoji: w.em, correct: { ar: 'هَذَا' }, wrongs: [{ ar: 'ذَلِكَ' }], n: 1, sayAfter: 'هَذَا ' + w.ar }));
    ex.push(...picQuiz(V3, 2, { far: true, kinds: ['far', 'tap'] }));
    ex.push(...scenes(SC3, 3));
    ex.push(...sentenceEx(S3, 2, 2));
    ex.push(trace('ذَلِكَ', 'Écris « dhâlika » (cela).'));
    return shuffle(ex);
  } },
  { id: 't4', title: 'Leçon 4 — « Le » : ال et les lettres solaires', icon: 'ال', slides: [
    { kind: 'text', title: 'Un livre → le livre', text: 'Pour dire « le / la », on ajoute <b>ال</b> (al) au début du mot.<br><br>⚠️ Avec ال, le tanwin disparaît : <b>une seule</b> voyelle à la fin.<br>كِتَابٌ (un livre) → <b>الْكِتَابُ</b> (le livre)', ar: 'الْكِتَابُ', tr: 'al-kitâbou', fr: 'le livre' },
    { kind: 'text', title: 'Lettres lunaires 🌙', text: 'Avec 14 lettres, on entend bien le « l » de ال. On les appelle <b>lunaires</b>, comme الْقَمَرُ (la lune).<br><br>ا ب ج ح خ ع غ ف ق ك م ه و ي', ar: 'الْقَمَرُ', tr: 'al-qamarou', fr: 'la lune' },
    { kind: 'text', title: 'Lettres solaires ☀️', text: 'Avec les 14 autres, le « l » ne se prononce pas : la lettre suivante est doublée (chadda). Ce sont les <b>solaires</b>, comme الشَّمْسُ (le soleil) : on dit <b>ach-chams</b>, pas « al-chams ».<br><br>ت ث د ذ ر ز س ش ص ض ط ظ ل ن', ar: 'الشَّمْسُ', tr: 'ach-chamsou', fr: 'le soleil' },
    { kind: 'text', title: 'Le … est …', text: 'Avec un adjectif, toujours sans verbe « être » :<br><b>ال + nom</b> puis <b>adjectif avec tanwin</b>.', ar: 'الْبَيْتُ كَبِيرٌ.', tr: trOf('الْبَيْتُ كَبِيرٌ.'), fr: 'La maison est grande.' },
    { kind: 'examples', title: 'Adjectifs', items: V4 },
    { kind: 'examples', title: 'Phrases', items: S4 },
  ], make: () => {
    const ex = [];
    const SUN = ['الشَّمْسُ', 'النَّجْمُ', 'الرَّجُلُ', 'الدِّيكُ', 'السَّرِيرُ', 'الطَّبِيبُ', 'التَّاجِرُ'];
    const MOON = ['الْقَمَرُ', 'الْكِتَابُ', 'الْبَيْتُ', 'الْجَبَلُ', 'الْفِيلُ', 'الْبَابُ', 'الْمَسْجِدُ', 'الْوَلَدُ', 'الْحِصَانُ'];
    const sunL = { t: '☀️ Solaire : le « l » est muet' }, moonL = { t: '🌙 Lunaire : on entend le « l »' };
    for (const w of sample(SUN, 3)) ex.push(choice({ q: 'Ce mot commence par une lettre…', big: w, bigTr: TR[w], say: w, correct: sunL, wrongs: [moonL], n: 1 }));
    for (const w of sample(MOON, 3)) ex.push(choice({ q: 'Ce mot commence par une lettre…', big: w, bigTr: TR[w], say: w, correct: moonL, wrongs: [sunL], n: 1 }));
    const defs = [['كِتَابٌ', 'الْكِتَابُ', 'الْكِتَابٌ', 'le livre'], ['بَيْتٌ', 'الْبَيْتُ', 'الْبَيْتٌ', 'la maison'], ['قَلَمٌ', 'الْقَلَمُ', 'الْقَلَمٌ', 'le stylo'], ['وَلَدٌ', 'الْوَلَدُ', 'الْوَلَدٌ', 'le garçon']];
    for (const [ind, def, bad, fr] of sample(defs, 2)) ex.push(choice({ q: 'Comment dit-on « ' + fr + ' » ?', correct: { ar: def }, wrongs: [{ ar: ind }, { ar: bad }] }));
    ex.push(...vocabEx(V4, 3));
    ex.push(...scenes(SC4, 4));
    ex.push(...sentenceEx(S4, 2, 1));
    return shuffle(ex);
  } },
  { id: 't5', title: 'Leçon 5 — أَيْنَ ؟ Où ? (فِي ، عَلَى)', icon: 'أَيْنَ', slides: [
    { kind: 'text', title: 'Où ?', text: '<b>أَيْنَ</b> (ayna) = « où ? »', ar: 'أَيْنَ الْكِتَابُ؟', tr: trOf('أَيْنَ الْكِتَابُ؟'), fr: 'Où est le livre ?' },
    { kind: 'text', title: 'Dans / sur', text: '<b>فِي</b> (fî) = dans<br><b>عَلَى</b> (‘alâ) = sur<br><br>⚠️ Règle importante : après فِي et عَلَى, le nom se termine par une <b>kasra</b> ـِ (« i »).<br>الْمَكْتَبُ → عَلَى الْمَكْتَبِ', ar: 'الْكِتَابُ عَلَى الْمَكْتَبِ.', tr: trOf('الْكِتَابُ عَلَى الْمَكْتَبِ.'), fr: 'Le livre est sur le bureau.' },
    { kind: 'examples', title: 'Vocabulaire', items: V5 },
    { kind: 'examples', title: 'Phrases', items: S5 },
  ], make: () => {
    const ex = vocabEx(V5.filter(v => v.em), 3);
    const endings = [['الْكِتَابُ عَلَى ……', 'الْمَكْتَبِ', 'الْمَكْتَبُ', 'مَكْتَبٌ'], ['الْوَلَدُ فِي ……', 'الْبَيْتِ', 'الْبَيْتُ', 'بَيْتٌ'], ['الْقِطُّ عَلَى ……', 'السَّرِيرِ', 'السَّرِيرُ', 'سَرِيرٌ'], ['الْخُبْزُ فِي ……', 'الْمَطْبَخِ', 'الْمَطْبَخُ', 'مَطْبَخٌ']];
    for (const [s, ok, b1, b2] of sample(endings, 3)) ex.push(choice({ q: 'Choisis la bonne fin (attention à la kasra !) :', big: s, correct: { ar: ok }, wrongs: [{ ar: b1 }, { ar: b2 }], sayAfter: s.replace('……', ok) }));
    ex.push(choice({ q: 'Le chat est SUR le lit :', emoji: '🐱🛏️', correct: { ar: 'الْقِطُّ عَلَى السَّرِيرِ.' }, wrongs: [{ ar: 'الْقِطُّ فِي السَّرِيرِ.' }, { ar: 'الْقِطُّ عَلَى السَّرِيرُ.' }] }));
    ex.push(choice({ q: 'Comment dit-on « dans » ?', correct: { ar: 'فِي', tr: 'fî' }, wrongs: [{ ar: 'عَلَى', tr: '‘alâ' }, { ar: 'أَيْنَ', tr: 'ayna' }] }));
    ex.push(...scenes(SC5, 4));
    ex.push(...picQuiz(V5, 1, { kinds: ['tap'] }));
    ex.push(...sentenceEx(S5, 2, 2));
    ex.push(trace('أَيْنَ', 'Écris « ayna » (où ?).'));
    return shuffle(ex);
  } },
  { id: 't6', title: 'Leçon 6 — Noms propres et مِنْ أَيْنَ ؟', icon: 'مِنْ', slides: [
    { kind: 'text', title: 'D’où viens-tu ?', text: '<b>مِنْ</b> (min) = « de ».<br><b>مِنْ أَيْنَ</b> = « d’où ? »<br><b>أَنَا</b> = moi, je — <b>أَنْتَ</b> = toi, tu (à un garçon / un homme)', ar: 'مِنْ أَيْنَ أَنْتَ؟', tr: trOf('مِنْ أَيْنَ أَنْتَ؟'), fr: 'D’où viens-tu ?' },
    { kind: 'text', title: 'مِنْ devient مِنَ', text: 'Devant un mot avec <b>ال</b>, مِنْ devient <b>مِنَ</b> (mina) pour faciliter la prononciation.', ar: 'أَنَا مِنَ الْمَغْرِبِ.', tr: trOf('أَنَا مِنَ الْمَغْرِبِ.'), fr: 'Je viens du Maroc.' },
    { kind: 'text', title: 'Les noms propres', text: 'Un prénom comme مُحَمَّدٌ ou حَامِدٌ est déjà précis : il ne prend <b>pas</b> ال. Il garde souvent le tanwin.<br><br>Certains noms (مِصْرُ، تُونِسُ…) ne prennent ni tanwin ni kasra : après مِنْ ils finissent par une fatha. On verra pourquoi plus tard.', ar: 'حَامِدٌ مِنْ مِصْرَ.', tr: trOf('حَامِدٌ مِنْ مِصْرَ.'), fr: 'Hamid vient d’Égypte.' },
    { kind: 'text', title: 'Aller vers… sortir de…', text: '<b>إِلَى</b> (ilâ) = « vers, à » (là où l’on va). Le nom qui suit prend la kasra, comme après مِنْ.<br><b>ذَهَبَ</b> = il est allé · <b>خَرَجَ</b> = il est sorti.<br><br>On met souvent le verbe en premier : on verra ça en détail à la leçon 13.', ar: 'ذَهَبَ حَامِدٌ إِلَى الْمَسْجِدِ.', tr: trOf('ذَهَبَ حَامِدٌ إِلَى الْمَسْجِدِ.'), fr: 'Hamid est allé à la mosquée.' },
    { kind: 'examples', title: 'Vocabulaire', items: V6 },
    { kind: 'examples', title: 'Phrases', items: S6 },
  ], make: () => {
    const ex = vocabEx(V6, 4);
    ex.push(choice({ q: 'Complète :', big: 'أَنَا …… الْمَغْرِبِ.', correct: { ar: 'مِنَ' }, wrongs: [{ ar: 'مَنْ' }, { ar: 'مَا' }], sayAfter: 'أَنَا مِنَ الْمَغْرِبِ.' }));
    ex.push(choice({ q: 'Complète :', big: 'أَنَا …… فَرَنْسَا.', correct: { ar: 'مِنْ' }, wrongs: [{ ar: 'مَنْ' }, { ar: 'هَذَا' }], sayAfter: 'أَنَا مِنْ فَرَنْسَا.' }));
    ex.push(choice({ q: 'Comment demande-t-on « D’où viens-tu ? »', correct: { ar: 'مِنْ أَيْنَ أَنْتَ؟' }, wrongs: [{ ar: 'مَنْ أَنْتَ؟' }, { ar: 'أَيْنَ الْكِتَابُ؟' }] }));
    ex.push(choice({ q: 'Quel mot NE prend PAS ال ?', correct: { ar: 'مُحَمَّدٌ', t: 'un prénom' }, wrongs: [{ ar: 'كِتَابٌ' }, { ar: 'بَيْتٌ' }] }));
    ex.push(...scenes(SC6, 3));
    ex.push(...sentenceEx(S6, 3, 2));
    ex.push(trace('أَنَا', 'Écris « anâ » (moi).'));
    return shuffle(ex);
  } },
];
const MOD_TOME = {
  id: 'tome', title: 'Tome 1 — Leçons 1 à 6', sub: 'La langue : phrases, questions, grammaire', icon: 'هَذَا', color: 'indigo',
  units: [
    ...T_UNITS,
    { id: 'tx', title: 'Examen 1 (leçons 1 à 6)', icon: '📝', slides: [
      { kind: 'text', title: 'Premier examen', text: 'Tu as fini les six premières leçons. Voici un petit examen qui mélange tout.<br><br>Prends ton temps, et écoute les phrases autant de fois que tu veux. Bon courage !', ar: 'بِالتَّوْفِيقِ', tr: 'bi-t-tawfîq', fr: 'Bonne réussite !' },
    ], make: () => {
      const all = T_UNITS.flatMap(u => u.make().filter(e => e.type !== 'trace'));
      return sample(all, 16);
    } },
  ],
};

const MODULES = [MOD_ALPHA, MOD_VOW, MOD_READ, MOD_TOME];
