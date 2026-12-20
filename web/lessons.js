/* Alif — fabrique de leçons pour les Tomes de Médine (contenu maison, progression du sommaire). */
'use strict';

/* Raccourcis d’écriture du contenu
   v('كِتَابٌ', 'un livre', '📖')            → mot de vocabulaire
   s('هَذَا كِتَابٌ.', 'Ceci est un livre.')  → phrase
   f('هَذَا …… .', 'كِتَابٌ', 'كِتَابٍ', …)   → phrase à compléter (bonne réponse, puis mauvaises)
   q('Question ?', 'bonne', ['mauvaise', …]) → question en français (réponses texte)
   qa('Question ?', 'bonne arabe', ['mauvaise arabe', …]) → question à réponses en arabe
   r('Titre', 'texte HTML', 'exemple arabe', 'traduction')  → règle expliquée */
const v = (ar, fr, em) => ({ ar, fr, em });
const s = (ar, fr) => ({ ar, fr });
const f = (sent, ok, ...bad) => ({ sent, ok, bad });
const fq = (question, sent, ok, ...bad) => ({ q: question, sent, ok, bad });
const q = (question, ok, bad, big) => ({ question, ok: { t: ok }, bad: bad.map(t => ({ t })), big });
const qa = (question, ok, bad, big) => ({ question, ok: { ar: ok }, bad: bad.map(a => ({ ar: a })), big });
const r = (title, text, ar, fr) => ({ title, text, ar, fr });

/* Images (exercices illustrés, comme les dessins du livre)
   p('📖>🗄️', 'أَيْنَ الْكِتَابُ؟', 'الْكِتَابُ عَلَى الْمَكْتَبِ.', 'mauvaise', …)
   Syntaxe des images, séparées par des espaces :
   '📖'  une image · '👦|حَامِدٌ' image + étiquette (_ = espace) · '~🌳' au loin
   '📖>🗄️' le livre SUR le bureau · '🐶<🚗' le chien SOUS la voiture ·
   '🚗^🏠' la voiture DEVANT la maison · '🌳%🏠' l’arbre DERRIÈRE la maison · '🍎*5' cinq pommes · '✏️@🎒' le stylo DANS le sac · '➡️' une flèche */
const p = (pics, question, ok, ...bad) => ({ pics, question, ok, bad });
function parsePics(str) {
  const items = str.trim().split(/\s+/).map(tok => {
    const far = tok[0] === '~'; if (far) tok = tok.slice(1);
    const [img, lbl] = tok.split('|');
    if (/^[➡⬅⬆⬇↔]/.test(img)) return { em: img, arrow: true };
    let m = img.split('*'); if (m.length === 2 && +m[1] > 0) return { em: m[0], count: +m[1], lbl, far };
    m = img.split('^'); if (m.length === 2) return { front: m[0], base: m[1], lbl, far };
    m = img.split('%'); if (m.length === 2) return { behind: m[0], base: m[1], lbl, far };
    m = img.split('>'); if (m.length === 2) return { on: m[0], base: m[1], lbl, far };
    m = img.split('<'); if (m.length === 2) return { under: m[0], base: m[1], lbl, far };
    m = img.split('@'); if (m.length === 2) return { inn: m[0], base: m[1], lbl, far };
    return { em: img, lbl, far };
  });
  if (items.every(x => x.far)) items.unshift({ em: '🧍' });
  return items;
}
function picScene(x) {
  const arQ = /[\u0600-\u06FF]/.test(x.question || '');
  return choice({ q: arQ ? 'Regarde l’image et réponds :' : (x.question || 'Quelle phrase va avec l’image ?'), big: arQ ? x.question : undefined, pics: parsePics(x.pics),
    say: arQ ? x.question : undefined, correct: { ar: x.ok }, wrongs: x.bad.map(b => ({ ar: b })), n: x.bad.length, sayAfter: x.ok });
}
/* Tirage de scènes écrites comme tableaux [images, question, bonne, mauvaises…] */
function scenes(list, n) { return sample(list, n).map(a => picScene(p(...a))); }
const FEM_NOUNS = new Set(['شَمْسٌ', 'أَرْضٌ', 'عَيْنٌ', 'يَدٌ', 'رِجْلٌ', 'أُذُنٌ', 'دَارٌ', 'نَارٌ', 'أُمٌّ', 'بِنْتٌ', 'أُخْتٌ', 'سَمَاءٌ', 'قِدْرٌ', 'رِيحٌ']);
const isFem = w => !!w.f || /ةٌ$/.test(w.ar) || FEM_NOUNS.has(w.ar);
const PERSON_FR = /\b(médecin|étudiant|enseignant|homme|garçon|commerçant|directeur|imam|professeur|cheikh|ami|enfant|fille|femme|ingénieur|infirmi|muezzin|paysan|mère|père|frère|sœur|oncle|tante|mari|élève|ministre|camarade|bébé|policier|vendeur|visiteur|écrivain|voisin|invité|chauffeur|cuisinier|roi|prophète)/i;
const isPerson = w => !!w.person || PERSON_FR.test(w.fr);
const isNounPic = w => w.em && /^((un|une|du|des|le|la|les)\s|de la\s|l’)/i.test(w.fr) && /\u064C/.test(w.ar.slice(-2)) && !/\s/.test(w.ar);
/* Quiz en images à partir du vocabulaire : مَا هَذَا ؟ · أَهَذَا … ؟ · ذَلِكَ / تِلْكَ · touche l’image
   opt.fem : هَذِهِ / تِلْكَ connus (à partir de la leçon 9) · opt.far : ذَلِكَ connu (à partir de la leçon 3) */
function picQuiz(words, n, opt) {
  opt = opt || {};
  const seen = new Set(), dupe = new Set();
  for (const w of words) if (w.em) { if (seen.has(w.em)) dupe.add(w.em); seen.add(w.em); }
  const pool = uniqBy(words.filter(w => w.em && !dupe.has(w.em)), w => w.ar);
  let nouns = pool.filter(isNounPic);
  if (!opt.fem) nouns = nouns.filter(w => !isFem(w));
  const near = w => isFem(w) ? 'هَذِهِ' : 'هَذَا', far = w => isFem(w) ? 'تِلْكَ' : 'ذَلِكَ';
  const same = (w, list) => list.filter(x => x.ar !== w.ar && isPerson(x) === isPerson(w));
  let kinds = [];
  if (pool.length >= 4) kinds.push('tap');
  if (nouns.length >= 3) kinds.push('what', 'isit');
  if (opt.far && nouns.length >= 2) kinds.push('far');
  if (opt.kinds) kinds = kinds.filter(k => opt.kinds.includes(k));
  const ex = [];
  if (!kinds.length) return ex;
  for (let i = 0; i < n; i++) {
    const k = kinds[i % kinds.length];
    if (k === 'tap') {
      const w = pick(pool);
      ex.push(choice({ q: 'Lis (ou écoute) le mot, puis touche la bonne image :', big: w.ar, bigTr: w.tr, say: w.ar,
        correct: { em: w.em }, wrongs: sample(pool.filter(x => x.em !== w.em), 3).map(x => ({ em: x.em })), sayAfter: w.ar }));
    } else if (k === 'what') {
      const w = pick(nouns), qw = isPerson(w) ? 'مَنْ' : 'مَا', d = near(w);
      const others = same(w, nouns).length >= 2 ? same(w, nouns) : nouns.filter(x => x.ar !== w.ar);
      const wrongs = sample(others, 2).map(x => ({ ar: near(x) + ' ' + x.ar + '.' }));
      if (opt.fem) wrongs.unshift({ ar: (d === 'هَذَا' ? 'هَذِهِ' : 'هَذَا') + ' ' + w.ar + '.' });
      ex.push(choice({ q: 'Regarde l’image et réponds :', big: qw + ' ' + d + '؟', say: qw + ' ' + d + '؟', pics: [{ em: w.em }],
        correct: { ar: d + ' ' + w.ar + '.' }, wrongs, n: 3 }));
    } else if (k === 'isit') {
      const a = pick(nouns), yes = Math.random() < 0.5, b = yes ? a : pick(nouns.filter(x => x.ar !== a.ar));
      const qq = 'أَ' + near(a) + ' ' + a.ar + '؟';
      const okA = yes ? 'نَعَمْ، ' + near(a) + ' ' + a.ar + '.' : 'لَا، ' + near(b) + ' ' + b.ar + '.';
      const badA = yes ? 'لَا، ' + near(a) + ' ' + pick(nouns.filter(x => x.ar !== a.ar)).ar + '.' : 'نَعَمْ، ' + near(a) + ' ' + a.ar + '.';
      ex.push(choice({ q: 'Regarde l’image et réponds :', big: qq, say: qq, pics: [{ em: b.em }], correct: { ar: okA }, wrongs: [{ ar: badA }], n: 1 }));
    } else if (k === 'far') {
      const w = pick(nouns), d = far(w);
      const wrongs = [{ ar: near(w) + ' ' + w.ar + '.' }];
      if (opt.fem) wrongs.push({ ar: (d === 'ذَلِكَ' ? 'تِلْكَ' : 'ذَلِكَ') + ' ' + w.ar + '.' });
      ex.push(choice({ q: 'C’est loin de toi. Que dis-tu ?', pics: [{ em: '🧍' }, { em: w.em, far: true }], correct: { ar: d + ' ' + w.ar + '.' }, wrongs, n: wrongs.length }));
    }
  }
  return ex;
}

function fillEx(x) {
  const full = x.sent.replace('……', x.ok);
  return choice({ q: x.q || 'Complète la phrase :', big: x.sent, correct: { ar: x.ok }, wrongs: x.bad.map(b => ({ ar: b })), n: x.bad.length, sayAfter: full });
}
function lessonUnit(o) {
  const vocab = fill(o.vocab || []), sents = fill(o.sents || []);
  const slides = (o.rules || []).map(x => ({ kind: 'text', title: x.title, text: x.text, ar: x.ar, tr: x.ar ? trOf(x.ar) : '', fr: x.fr }));
  if (o.text) slides.push({ kind: 'reading', title: o.text.title, lines: fill(o.text.lines) });
  if (vocab.length) slides.push({ kind: 'examples', title: 'Vocabulaire', items: vocab });
  if (sents.length) slides.push({ kind: 'examples', title: 'Phrases', items: sents });
  const unit = {
    id: o.id, title: o.title, icon: o.icon || '📘', slides, vocab, sents, fills: o.fills || [], qs: o.qs || [],
    make() {
      const ex = [];
      if (vocab.length >= 4) ex.push(...vocabEx(vocab, Math.min(o.nv || 5, vocab.length)));
      if (o.pic !== false) ex.push(...picQuiz(vocab.concat(o.picPool || []), (o.pic && o.pic.n) || 3, o.pic || { kinds: ['tap'] }));
      for (const x of sample(this.pics || o.pics || [], (o.pic && o.pic.scenes) || 4)) ex.push(picScene(x));
      for (const x of sample(this.fills, 5)) ex.push(fillEx(x));
      for (const x of this.qs) ex.push(choice({ q: x.question, big: x.big, correct: x.ok, wrongs: x.bad, n: x.bad.length }));
      if (sents.length >= 3) ex.push(...sentenceEx(sents, Math.min(3, sents.length), Math.min(2, sents.length)));
      if (o.text) ex.push(...sentenceEx(fill(o.text.lines), 2, 1));
      const tw = o.trace || (vocab.find(w => w.ar.replace(/[\u064B-\u0652]/g, '').length <= 6) || {}).ar;
      if (tw) ex.push(trace(tw, 'Écris le mot en suivant le modèle.'));
      return shuffle(ex).slice(0, o.max || 16);
    },
  };
  return unit;
}
/* Révision : rappel des phrases + exercices mélangés de plusieurs leçons */
function reviewUnit(id, title, from, icon) {
  return {
    id, title, icon: icon || '🔁',
    slides: [
      { kind: 'text', title: title, text: 'Une leçon de révision : relis les phrases suivantes à voix haute, écoute-les, puis fais les exercices qui mélangent les leçons précédentes.<br><br>Astuce : cache la prononciation latine dans les réglages pour t’entraîner à lire seul.' },
      { kind: 'examples', title: 'Relis et écoute', get items() { return sample(from.flatMap(u => u.sents || []), 10); } },
    ],
    make: () => sample(from.flatMap(u => u.make().filter(e => e.type !== 'trace')), 15),
  };
}
function examUnit(id, title, from) {
  return {
    id, title, icon: '📝', exam: true,
    slides: [{ kind: 'text', title, text: 'Petit examen sur les leçons précédentes. Prends ton temps, écoute autant de fois que tu veux.<br><br>Il faut au moins une étoile pour le réussir. بِالتَّوْفِيقِ ! (Bonne réussite)' }],
    make: () => sample(from.flatMap(u => u.make().filter(e => e.type !== 'trace')), 16),
  };
}
function tomeModule(id, title, sub, icon, color, units) { return { id, title, sub, icon, color, units }; }
