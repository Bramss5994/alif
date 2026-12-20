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
      for (const x of sample(this.fills, 5)) ex.push(fillEx(x));
      for (const x of this.qs) ex.push(choice({ q: x.question, big: x.big, correct: x.ok, wrongs: x.bad, n: x.bad.length }));
      if (sents.length >= 3) ex.push(...sentenceEx(sents, Math.min(3, sents.length), Math.min(2, sents.length)));
      if (o.text) ex.push(...sentenceEx(fill(o.text.lines), 2, 1));
      const tw = o.trace || (vocab.find(w => w.ar.replace(/[\u064B-\u0652]/g, '').length <= 6) || {}).ar;
      if (tw) ex.push(trace(tw, 'Écris le mot en suivant le modèle.'));
      return shuffle(ex).slice(0, o.max || 15);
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
