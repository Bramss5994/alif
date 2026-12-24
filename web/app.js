/* Alif — moteur de l’appli (partagé Windows / Android / Android TV / navigateur) */
'use strict';

/* ================= Plateforme ================= */
const P = {
  kind: 'web', isTV: false,
  async init() {
    const q = new URLSearchParams(location.search);
    if (window.AlifAndroid) {
      this.kind = 'android';
      try { this.isTV = !!AlifAndroid.isTV(); } catch (e) {}
    } else {
      const has = () => window.pywebview && window.pywebview.api && window.pywebview.api.load;
      if (!has()) await new Promise(res => {
        const t = setTimeout(res, q.get('pc') === '1' ? 5000 : 700);
        window.addEventListener('pywebviewready', () => { clearTimeout(t); res(); }, { once: true });
      });
      if (has()) this.kind = 'pc';
    }
    if (q.get('tv') === '1') this.isTV = true;
    // Sans écran tactile ni souris (télécommande seulement) : mode TV aussi
    try { if (window.matchMedia && !matchMedia('(any-pointer: fine), (any-pointer: coarse)').matches) this.isTV = true; } catch (e) {}
    document.body.classList.toggle('tv', this.isTV);
    document.body.classList.add('k-' + this.kind);
  },
  async load() {
    if (this.kind === 'android') return AlifAndroid.load();
    if (this.kind === 'pc') return await window.pywebview.api.load();
    try { return localStorage.getItem('alif'); } catch (e) { return null; }
  },
  save(s) {
    try {
      if (this.kind === 'android') AlifAndroid.save(s);
      else if (this.kind === 'pc') window.pywebview.api.save(s);
      else localStorage.setItem('alif', s);
    } catch (e) {}
  },
};

/* ================= Voix ================= */
const Speech = {
  seq: 0, audio: null, voice: null,
  initWeb() {
    if (!('speechSynthesis' in window)) return;
    const pickV = () => {
      const vs = speechSynthesis.getVoices().filter(v => /^ar/i.test(v.lang));
      this.voice = vs.find(v => /natural|online|google/i.test(v.name)) || vs[0] || null;
    };
    pickV(); speechSynthesis.onvoiceschanged = pickV;
  },
  rate() { return Math.round((store.settings.rate || 0.85) * (profile ? lvl().rate : 1) * 100) / 100; },
  stop() {
    this.seq++;
    try { if (window.QAudio) QAudio.stop(); } catch (e) {}
    if (this.audio) { try { this.audio.pause(); } catch (e) {} this.audio = null; }
    try { if (P.kind === 'android') AlifAndroid.stop(); } catch (e) {}
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
  },
  speak(text) {
    if (!text) return;
    this.stop();
    const id = this.seq;
    if (P.kind === 'android') { try { AlifAndroid.speak(text, this.rate()); } catch (e) {} return; }
    if (P.kind === 'pc') {
      window.pywebview.api.speak(text, this.rate()).then(b64 => {
        if (id !== this.seq) return;
        if (b64) { this.audio = new Audio('data:audio/mpeg;base64,' + b64); this.audio.play().catch(() => {}); }
        else this.web(text);
      }).catch(() => this.web(text));
      return;
    }
    this.web(text);
  },
  web(text) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = (this.voice && this.voice.lang) || 'ar-SA';
    if (this.voice) u.voice = this.voice;
    u.rate = this.rate();
    speechSynthesis.speak(u);
  },
  prefetch(texts) {
    if (P.kind !== 'pc' || !window.pywebview.api.prefetch) return;
    try { window.pywebview.api.prefetch([...new Set(texts.filter(Boolean))], this.rate()); } catch (e) {}
  },
  async status() {
    if (P.kind === 'android') { try { return AlifAndroid.ttsStatus(); } catch (e) { return 'inconnu'; } }
    if (P.kind === 'pc') { try { return await window.pywebview.api.voice_info(); } catch (e) { return 'inconnu'; } }
    return this.voice ? 'Voix arabe du navigateur : ' + this.voice.name : 'Aucune voix arabe trouvée dans ce navigateur.';
  },
};

/* Petits sons « bravo / raté » */
const Sfx = {
  ctx: null,
  play(ok) {
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = ok ? [660, 880] : [300, 220];
      notes.forEach((f, i) => {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = 'sine'; o.frequency.value = f;
        const t = this.ctx.currentTime + i * 0.12;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + 0.2);
      });
    } catch (e) {}
  },
};

/* ================= Données sauvegardées ================= */
const store = { profiles: [], settings: { rate: 0.85, showTr: true }, last: null };
/* Niveaux : chaque profil choisit le sien, les leçons et exercices s’adaptent */
const LEVELS = {
  enfant: { name: 'Petit enfant', icon: '🧸', desc: 'Pas encore à l’école ou en maternelle : peu de choix, des exercices courts, la voix lit tout.', start: 0, opts: 2, max: 6, tr: false, rate: 0.85, autoSay: true, traceMax: 3, noOrder: true },
  debutant: { name: 'Grand débutant', icon: '🌱', desc: 'Je ne lis pas du tout l’arabe : on commence par les lettres.', start: 0, opts: 3, max: 10, tr: true, rate: 0.95, autoSay: true, traceMax: 3 },
  lettres: { name: 'Je connais les lettres', icon: '🔤', desc: 'Je reconnais l’alphabet mais je lis avec difficulté : on commence par les voyelles.', start: 1, opts: 3, max: 12, tr: true, rate: 1, traceMax: 2 },
  lecteur: { name: 'Je lis l’arabe', icon: '📖', desc: 'Je sais lire mais je ne comprends pas encore : on commence au Tome 1.', start: 3, opts: 4, max: 15, tr: false, rate: 1.05, traceMax: 1 },
  avance: { name: 'Avancé', icon: '🎓', desc: 'Je comprends déjà des phrases : on commence au Tome 2, exercices plus longs.', start: 4, opts: 4, max: 16, tr: false, rate: 1.1, traceMax: 0 },
};
function lvl() { return LEVELS[(profile && profile.level) || 'debutant'] || LEVELS.debutant; }
function showTr() { return profile ? (profile.showTr != null ? profile.showTr : lvl().tr) : store.settings.showTr; }
let profile = null;
async function loadStore() {
  try {
    const raw = await P.load();
    if (raw) { const d = JSON.parse(raw); if (d.profiles) store.profiles = d.profiles; if (d.settings) Object.assign(store.settings, d.settings); if (d.last) store.last = d.last; }
  } catch (e) {}
}
function saveStore() { P.save(JSON.stringify({ v: 1, profiles: store.profiles, settings: store.settings, last: store.last })); }
function prog(uid) { return (profile && profile.progress[uid]) || null; }
function totalStars(p) { return Object.values(p.progress || {}).reduce((a, x) => a + (x.stars || 0), 0); }
function allUnits() { return MODULES.flatMap(m => m.units.map(u => ({ m, u }))); }
function nextUnit() {
  const all = allUnits(), start = MODULES[lvl().start] || MODULES[0];
  const from = all.findIndex(x => x.m === start);
  return all.slice(Math.max(0, from)).find(({ u }) => !prog(u.id)) || all.find(({ u }) => !prog(u.id)) || null;
}
function findUnit(id) { return allUnits().find(x => x.u.id === id) || null; }
function setBookmark(u, i, ex) { if (!profile) return; profile.bookmark = { u: u.id, i: i || 0, ex: !!ex, at: Date.now() }; store.last = profile.id; saveStore(); }

/* ================= DOM ================= */
const app = document.getElementById('app');
function el(tag, props, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k === 'style') e.style.cssText = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(3)) { if (c == null || c === false) continue; e.append(c.nodeType ? c : document.createTextNode(c)); }
  return e;
}
const ar = (t, cls) => el('span', { class: 'ar ' + (cls || ''), dir: 'rtl', lang: 'ar' }, t);
const spk = (text, label) => el('button', { class: 'btn spk', title: 'Écouter', onclick: e => { e.stopPropagation(); Speech.speak(text); } }, '🔊', label ? el('span', {}, ' ' + label) : null);
const trLine = t => (showTr() && t) ? el('div', { class: 'tr' }, t) : null;
function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600); }
function starsEl(n, big) { return el('span', { class: 'stars' + (big ? ' big' : '') }, [0, 1, 2].map(i => el('span', { class: i < n ? 'on' : 'off' }, '★'))); }
function topbar(title, opts = {}) {
  return el('header', { class: 'top' },
    opts.noBack ? null : el('button', { class: 'btn ghost back', onclick: () => back() }, '‹ Retour'),
    el('h1', {}, titleEl({ title })),
    el('div', { class: 'grow' }),
    opts.right || null);
}

/* ================= Navigation (écrans + télécommande) ================= */
const stack = [];
function go(screen, ...args) { Speech.stop(); stack.push({ screen, args }); render(); }
function replace(screen, ...args) { Speech.stop(); stack.pop(); stack.push({ screen, args }); render(); }
function back() { if (stack.length > 1) { Speech.stop(); stack.pop(); render(); return true; } return false; }
window.alifBack = () => back();
/* Appelé par Android quand on revient dans l’appli : retour à l’accueil, avec le marque-page */
window.alifResume = () => {
  if (!profile) return;
  Speech.stop(); stack.length = 0;
  stack.push({ screen: screenProfiles, args: [] });
  const keep = profile; stack.push({ screen: () => { profile = keep; screenHome(); }, args: [] });
  store.justBack = !!keep.bookmark; profile = keep; render();
};
function render() {
  const top = stack[stack.length - 1];
  const draw = () => { app.innerHTML = ''; window.scrollTo(0, 0); top.screen(...top.args); document.body.dataset.level = profile ? (profile.level || 'debutant') : ''; };
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Transition native entre les écrans (View Transitions API) quand le moteur la connaît
  if (document.startViewTransition && !calm && render.ready) {
    try { const vt = document.startViewTransition(draw); vt.ready.catch(() => {}); vt.finished.catch(() => {}); vt.updateCallbackDone.then(() => setTimeout(focusDefault, 30)).catch(() => {}); return; } catch (e) {}
  }
  draw(); render.ready = true; setTimeout(focusDefault, 30);
}
function focusables() {
  const up = document.querySelector('.upd');
  const root = up ? up : app;
  return [...root.querySelectorAll('button:not([disabled]), input, [data-focus]')].filter(e => {
    const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden';
  });
}
function focusDefault() {
  const a = app.querySelector('[data-autofocus]:not([disabled])');
  const list = focusables();
  const target = a || list.find(b => !b.classList.contains('back')) || list[0];
  if (target && (target.tagName !== 'INPUT' || a === target)) target.focus({ preventScroll: true });
}
function moveFocus(dir) {
  const list = focusables(); if (!list.length) return;
  const cur = document.activeElement;
  if (!cur || !list.includes(cur)) { focusDefault(); return; }
  const a = cur.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2;
  let best = null, bs = Infinity;
  for (const e of list) {
    if (e === cur) continue;
    const b = e.getBoundingClientRect(), bx = b.left + b.width / 2, by = b.top + b.height / 2;
    const dx = bx - ax, dy = by - ay;
    let main, cross;
    if (dir === 'left') { if (b.right > a.left + 4 && dx > -4) continue; main = -dx; cross = Math.abs(dy); }
    else if (dir === 'right') { if (b.left < a.right - 4 && dx < 4) continue; main = dx; cross = Math.abs(dy); }
    else if (dir === 'up') { if (b.bottom > a.top + 4 && dy > -4) continue; main = -dy; cross = Math.abs(dx); }
    else { if (b.top < a.bottom - 4 && dy < 4) continue; main = dy; cross = Math.abs(dx); }
    if (main <= 0) continue;
    const s = main + cross * 2.2;
    if (s < bs) { bs = s; best = e; }
  }
  if (best) { best.focus({ preventScroll: true }); best.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); }
}
document.addEventListener('keydown', e => {
  const k = e.key, inInput = e.target && e.target.tagName === 'INPUT';
  const dirs = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' };
  if (dirs[k]) {
    if (inInput && (k === 'ArrowLeft' || k === 'ArrowRight')) return;
    e.preventDefault(); moveFocus(dirs[k]); return;
  }
  if (k === 'F11' && P.kind === 'pc') { e.preventDefault(); try { window.pywebview.api.toggle_fullscreen(); } catch (er) {} return; }
  if (k === 'Escape' || k === 'GoBack' || k === 'BrowserBack' || (k === 'Backspace' && !inInput)) { e.preventDefault(); back(); }
  if (k === 'Enter' && inInput) { const s = app.querySelector('[data-submit]'); if (s) s.click(); }
});

/* ================= Écran : profils ================= */
const AVATARS = ['🧔', '👨', '👩', '🧕', '👧', '👦', '👶', '👴', '👵', '🦁', '🐱', '🐪', '🌙', '⭐'];
function screenProfiles() {
  profile = null;
  app.append(
    el('div', { class: 'hero' },
      el('div', { class: 'louh-logo', 'aria-hidden': 'true' }, el('span', { class: 'ruqaa ink-draw', lang: 'ar', dir: 'rtl' }, 'ألف')),
      el('div', { class: 'hero-txt' }, el('h1', {}, 'Alif'), el('p', {}, 'Lire et écrire l’arabe, en famille'))),
    el('h2', { class: 'center' }, store.profiles.length ? 'Qui apprend aujourd’hui ?' : 'Commence par créer ton profil'),
    el('div', { class: 'grid profiles' },
      store.profiles.map(p => el('button', { class: 'card profile', onclick: () => { profile = p; go(screenHome); } },
        el('div', { class: 'avatar' }, p.avatar), el('div', { class: 'pname' }, p.name), starsMini(totalStars(p)))),
      el('button', { class: 'card profile add', onclick: () => go(screenEditProfile, null), 'data-autofocus': store.profiles.length ? null : true },
        el('div', { class: 'avatar' }, '＋'), el('div', { class: 'pname' }, 'Ajouter'))),
    el('div', { class: 'center foot' }, el('button', { class: 'btn ghost', onclick: () => go(screenSettings) }, '⚙️ Réglages')),
    credit());
}
function credit() { return el('footer', { class: 'credit' }, el('span', { class: 'hand' }, 'Créée par Ibrahim.o')); }
function hello() {
  const n = Object.keys(profile.progress || {}).length;
  const h = new Date().getHours();
  const line = profile.bookmark ? 'Salam ' + profile.name + ', on reprend là où tu t’étais arrêté ?'
    : n === 0 ? 'Salam ' + profile.name + ', on commence ta première leçon ?'
    : h < 12 ? 'Sabah el-khir ' + profile.name + ', on continue ?'
    : h < 18 ? 'Salam ' + profile.name + ', on reprend où on s’était arrêté ?'
    : 'Masa el-khir ' + profile.name + ', une petite leçon avant de dormir ?';
  return el('div', { class: 'hello' }, el('span', { class: 'ruqaa', lang: 'ar', dir: 'rtl' }, 'السلام عليكم'), el('p', { class: 'hand' }, line));
}
function starsMini(n) { return el('div', { class: 'smini' }, '★ ' + n); }

function screenEditProfile(p) {
  let avatar = p ? p.avatar : AVATARS[0];
  let level = (p && p.level) || 'debutant';
  const levels = el('div', { class: 'levels' }, Object.entries(LEVELS).map(([k, L]) => el('button', { class: 'card lvl' + (k === level ? ' sel' : ''), 'data-k': k, onclick: e => {
    level = k; levels.querySelectorAll('.lvl').forEach(b => b.classList.toggle('sel', b === e.currentTarget)); } },
    el('span', { class: 'lvl-ico' }, L.icon), el('span', {}, el('b', {}, L.name), el('small', {}, L.desc)))));
  const input = el('input', { type: 'text', maxlength: 20, placeholder: 'Prénom', value: p ? p.name : '', class: 'field', 'data-autofocus': p ? null : true });
  const grid = el('div', { class: 'grid avatars' }, AVATARS.map(a => el('button', { class: 'card av' + (a === avatar ? ' sel' : ''), onclick: e => { avatar = a; grid.querySelectorAll('.av').forEach(b => b.classList.remove('sel')); e.currentTarget.classList.add('sel'); } }, a)));
  app.append(topbar(p ? 'Modifier le profil' : 'Nouveau profil'),
    el('div', { class: 'panel narrow' },
      el('label', { class: 'lab' }, 'Prénom'), input,
      el('label', { class: 'lab' }, 'Choisis une image'), grid,
      el('label', { class: 'lab' }, 'Ton niveau'), levels,
      el('p', { class: 'hint hand' }, 'Tu pourras changer de niveau quand tu veux dans les réglages.'),
      el('div', { class: 'row end' },
        el('button', { class: 'btn primary', 'data-submit': true, onclick: () => {
          const name = input.value.trim();
          if (!name) { toast('Écris un prénom 🙂'); input.focus(); return; }
          if (p) { if (p.level !== level) p.showTr = null; p.name = name; p.avatar = avatar; p.level = level; }
          else store.profiles.push({ id: 'p' + Date.now(), name, avatar, level, progress: {} });
          saveStore(); back();
        } }, 'Enregistrer'))));
}

/* ================= Écran : accueil ================= */
function screenHome() {
  store.last = profile.id; saveStore();
  const nx = nextUnit();
  const bm = profile.bookmark && findUnit(profile.bookmark.u);
  const head = el('header', { class: 'top' },
    el('button', { class: 'btn ghost back', onclick: () => back() }, '‹ Profils'),
    el('div', { class: 'who' }, el('span', { class: 'avatar sm' }, profile.avatar), el('b', {}, profile.name)),
    el('div', { class: 'grow' }),
    el('div', { class: 'smini big' }, '★ ' + totalStars(profile)),
    el('button', { class: 'btn ghost', onclick: () => go(screenSettings) }, '⚙️'));
  app.append(head, hello());
  if (bm) {
    const b = profile.bookmark, n = (bm.u.slides || []).length;
    app.append(el('button', { class: 'card continue louh resume' + (store.justBack ? ' drop' : ''), 'data-autofocus': true,
      onclick: () => b.ex ? go(screenExercises, bm.m, bm.u) : go(screenUnit, bm.m, bm.u, Math.min(b.i, Math.max(0, n - 1))) },
      el('span', { class: 'ribbon', 'aria-hidden': 'true' }),
      el('div', { class: 'cicon' }, iconEl(bm.u)),
      el('div', {}, el('div', { class: 'kicker hand' }, 'Tu t’étais arrêté ici'), el('div', { class: 'ctitle' }, bm.u.title),
        el('div', { class: 'csub' }, bm.m.title + ' — ' + (b.ex ? 'aux exercices' : 'page ' + (Math.min(b.i, n - 1) + 1) + ' sur ' + n))),
      el('div', { class: 'grow' }), el('div', { class: 'go' }, '▶')));
    store.justBack = false;
  } else if (nx) app.append(el('button', { class: 'card continue louh', 'data-autofocus': true, onclick: () => go(screenUnit, nx.m, nx.u) },
    el('div', { class: 'cicon' }, iconEl(nx.u)),
    el('div', {}, el('div', { class: 'kicker' }, (Object.keys(profile.progress).length ? 'Continuer' : 'Commencer') + ' — niveau « ' + lvl().name + ' »'), el('div', { class: 'ctitle' }, unitTitle(nx.u)), el('div', { class: 'csub' }, nx.m.title)),
    el('div', { class: 'grow' }), el('div', { class: 'go' }, '▶')));
  else app.append(el('div', { class: 'card continue done' }, '🏆 Tu as terminé toutes les leçons de cette version. Bravo !'));
  if (window.quranHomeCard) app.append(quranHomeCard());
  app.append(el('div', { class: 'grid modules' }, MODULES.map((m, i) => {
    const done = m.units.filter(u => prog(u.id)).length;
    const st = m.units.reduce((a, u) => a + ((prog(u.id) || {}).stars || 0), 0);
    return el('button', { class: 'card module louh c-' + m.color, style: '--tilt:' + [-1.2, 0.8, -0.5, 1.1, -0.9, 0.6, -1.3][i % 7] + 'deg', onclick: () => go(screenModule, m) },
      el('div', { class: 'mnum', title: 'Module ' + (i + 1) }, '١٢٣٤٥٦٧٨٩'[i] || String(i + 1)),
      el('div', { class: 'micon' }, el('span', { class: 'ruqaa', lang: 'ar', dir: 'rtl' }, m.icon)),
      el('div', { class: 'mtitle' }, m.title), el('div', { class: 'msub' }, m.sub),
      el('div', { class: 'bar' }, el('i', { style: 'width:' + Math.round(100 * done / m.units.length) + '%' })),
      el('div', { class: 'mfoot' }, done + ' / ' + m.units.length + ' leçons', el('span', {}, '★ ' + st + ' / ' + m.units.length * 3)));
  })), credit());
}
function iconEl(u) { return /[\u0600-\u06FF]/.test(u.icon) ? ar(u.icon) : el('span', { class: 'emo' }, u.icon); }
function unitTitle(u) { return u.title; }
function titleEl(u) {
  // Affiche correctement les titres qui mélangent français et arabe
  const parts = u.title.split(/([\u0600-\u06FF][\u0600-\u06FF\u064B-\u0652\s،؟]*[\u0600-\u06FF\u064B-\u0652؟])/);
  return parts.filter(Boolean).map(s => /[\u0600-\u06FF]/.test(s) ? ar(s, 'inl') : s);
}

/* ================= Écran : module ================= */
function screenModule(m) {
  app.append(topbar(m.title),
    el('p', { class: 'lead' }, m.sub),
    el('div', { class: 'list units' }, m.units.map((u, i) => {
      const p = prog(u.id);
      const isNext = nextUnit() && nextUnit().u === u;
      return el('button', { class: 'card unit' + (p ? ' done' : '') + (isNext ? ' next' : ''), 'data-autofocus': isNext || null, onclick: () => go(screenUnit, m, u) },
        el('div', { class: 'unum' }, String(i + 1)),
        el('div', { class: 'uicon' }, iconEl(u)),
        el('div', { class: 'utitle' }, titleEl(u)),
        el('div', { class: 'grow' }),
        p ? starsEl(p.stars) : (isNext ? el('span', { class: 'pill' }, 'À faire') : starsEl(0)));
    })));
}

/* ================= Écran : leçon animée ================= */
function collectSay(u) {
  const t = [];
  for (const s of u.slides || []) {
    if (s.ar) t.push(s.ar);
    if (s.items) s.items.forEach(i => t.push(i.ar));
    if (s.lines) s.lines.forEach(i => t.push(i.ar));
    if (s.kind === 'letter') { const x = L[s.letter]; t.push(x.name, x.w, ['fatha', 'kasra', 'damma'].map(v => syl(x, v)).join('، ')); }
  }
  return t;
}
function screenUnit(m, u, startAt) {
  const slides = u.slides || [];
  let i = startAt || 0;
  Speech.prefetch(collectSay(u));
  const wrap = el('div', { class: 'lesson' });
  app.append(topbar(u.title, { right: el('button', { class: 'btn ghost', onclick: () => replace(screenExercises, m, u) }, 'Exercices ⏭') }), wrap);
  function show() {
    Speech.stop();
    setBookmark(u, i, false);
    wrap.innerHTML = '';
    const s = slides[i];
    const dots = el('div', { class: 'dots' }, slides.map((_, k) => el('i', { class: k === i ? 'on' : (k < i ? 'past' : '') })));
    const body = el('div', { class: 'slide' });
    renderSlide(s, body);
    const last = i === slides.length - 1;
    const nav = el('div', { class: 'row navrow' },
      el('button', { class: 'btn', disabled: i === 0 || null, onclick: () => { i--; show(); } }, '◀ Précédent'),
      el('div', { class: 'grow' }),
      last ? el('button', { class: 'btn primary', 'data-autofocus': true, onclick: () => replace(screenExercises, m, u) }, 'Aux exercices ▶')
        : el('button', { class: 'btn primary', 'data-autofocus': true, onclick: () => { i++; show(); } }, 'Suivant ▶'));
    wrap.append(dots, body, nav);
    setTimeout(focusDefault, 30);
  }
  if (!slides.length) { replace(screenExercises, m, u); return; }
  show();
}
function revealAr(text, cls) {
  const s = ar(text, 'reveal ' + (cls || ''));
  return s;
}
function replay(node) { node.classList.remove('reveal'); void node.offsetWidth; node.classList.add('reveal'); }

function renderSlide(s, body) {
  if (s.kind && s.kind.startsWith('q-') && window.renderQSlide) { renderQSlide(s, body); return; }
  if (s.kind === 'text') {
    body.append(el('h2', {}, s.title));
    if (s.ar) {
      const big = revealAr(s.ar, 'xl');
      body.append(el('div', { class: 'showcase' },
        big, trLine(s.tr), s.fr ? el('div', { class: 'fr' }, '« ' + s.fr + ' »') : null,
        el('div', { class: 'row center' }, spk(s.ar, 'Écouter'), el('button', { class: 'btn ghost', onclick: () => { replay(big); Speech.speak(s.ar); } }, '↻ Revoir'))));
      setTimeout(() => Speech.speak(s.ar), 900);
    }
    body.append(el('div', { class: 'explain', html: s.text }));
  } else if (s.kind === 'letter') {
    const x = L[s.letter];
    const big = revealAr(x.c, 'giant');
    const sy = ['fatha', 'kasra', 'damma'].map(v => syl(x, v));
    const forms = letterForms(x);
    body.append(
      el('div', { class: 'lettergrid' },
        el('div', { class: 'showcase' },
          big,
          el('div', { class: 'lname' }, ar(x.name), el('span', { class: 'tr inline' }, ' — ' + x.tr)),
          el('div', { class: 'row center wrap' },
            spk(x.name, 'Son nom'),
            el('button', { class: 'btn spk', onclick: () => Speech.speak(sy.join('، ')) }, '🔊 ', ar(sy.join(' '), 'inl')),
            el('button', { class: 'btn ghost', onclick: () => { replay(big); body.querySelectorAll('.form .ar').forEach(replay); Speech.speak(x.name); } }, '↻ Revoir'))),
        el('div', { class: 'side' },
          el('div', { class: 'explain' }, el('b', {}, 'Le son : '), x.snd),
          el('div', { class: 'forms' }, forms.map((f, k) => el('div', { class: 'form' }, ar(f.f, 'reveal f' + k), el('small', {}, f.lab)))),
          x.join ? null : el('div', { class: 'note' }, '⚠️ Cette lettre ne s’attache jamais à la lettre qui la suit (à sa gauche).'),
          el('button', { class: 'card word', onclick: () => Speech.speak(x.w) },
            el('span', { class: 'emo' }, x.em), el('span', {}, ar(x.w, 'lg'), trLine(x.wtr), el('div', { class: 'fr' }, x.wfr)), el('span', { class: 'grow' }), '🔊'))));
    setTimeout(() => Speech.speak(x.name), 700);
  } else if (s.kind === 'examples') {
    body.append(el('h2', {}, s.title), el('p', { class: 'hint hand' }, 'Appuie sur une carte pour l’écouter.'),
      el('div', { class: 'grid ex' + (s.items.filter(i => i.ar.includes(' ')).length > s.items.length / 2 ? ' sent' : '') }, s.items.map(it => el('button', { class: 'card exi', onclick: () => Speech.speak(it.ar) },
        it.em ? el('div', { class: 'emo' }, it.em) : null, ar(it.ar, 'lg'), trLine(it.tr), it.fr ? el('div', { class: 'fr' }, it.fr) : null))));
  } else if (s.kind === 'reading') {
    body.append(el('h2', {}, s.title),
      el('div', { class: 'row' }, el('button', { class: 'btn spk', onclick: () => Speech.speak(s.lines.map(l => l.ar).join(' ')) }, '🔊 Écouter tout le texte')),
      el('div', { class: 'reading' }, s.lines.map(l => el('button', { class: 'card rline', onclick: () => Speech.speak(l.ar) },
        ar(l.ar, 'lg'), trLine(l.tr), el('div', { class: 'fr' }, l.fr)))));
  } else if (s.kind === 'alphabet') {
    body.append(el('div', { class: 'grid abc', dir: 'rtl' }, LETTERS.map(x => el('button', { class: 'card abci', onclick: () => Speech.speak(x.name) }, ar(x.c, 'lg'), el('small', {}, x.tr)))));
  }
}

/* ================= Écran : exercices ================= */
function trimOpts(e, n) {
  if (e.type !== 'choice' || e.opts.length <= n) return e;
  const right = e.opts[e.ok];
  const opts = shuffle([right, ...e.opts.filter((_, k) => k !== e.ok).slice(0, n - 1)]);
  return Object.assign({}, e, { opts, ok: opts.indexOf(right) });
}
function adaptExercises(list) {
  const c = lvl();
  let l = list.map(e => trimOpts(e, Math.max(2, c.opts)));
  if (c.noOrder) l = l.filter(e => e.type !== 'order');
  if (c.autoSay) l.forEach(e => { if (e.say) e.autoSay = true; });
  let t = 0; l = l.filter(e => e.type !== 'trace' || t++ < c.traceMax);
  return l.slice(0, c.max);
}
function screenExercises(m, u) {
  let list = adaptExercises(u.make());
  if (P.isTV) list = list.filter(e => e.type !== 'trace');
  setBookmark(u, 0, true);
  if (!list.length) { finishUnit(m, u, 1, 1); return; }
  Speech.prefetch(list.flatMap(e => [e.say, e.sayAfter, ...(e.opts || []).filter(o => !o.qf).map(o => o.ar)]));
  let idx = 0, good = 0;
  const wrap = el('div', { class: 'exwrap' });
  const bar = el('div', { class: 'bar thin' }, el('i'));
  const count = el('span', { class: 'count' });
  app.append(el('header', { class: 'top' }, el('button', { class: 'btn ghost back', onclick: () => back() }, '✕ Quitter'), bar, count), wrap);
  function next(ok) {
    if (ok) good++;
    idx++;
    if (idx >= list.length) finishUnit(m, u, good, list.length);
    else show();
  }
  function show() {
    Speech.stop();
    bar.firstChild.style.width = Math.round(100 * idx / list.length) + '%';
    count.textContent = (idx + 1) + ' / ' + list.length;
    wrap.innerHTML = '';
    const ex = list[idx];
    const box = el('div', { class: 'ex' });
    wrap.append(box);
    if (ex.type === 'choice') exChoice(ex, box, next);
    else if (ex.type === 'order') exOrder(ex, box, next);
    else if (ex.type === 'trace') exTrace(ex, box, next);
    setTimeout(focusDefault, 30);
  }
  show();
}
/* Vignette illustrée, collée sur la tablette comme une image de manuel */
function picEl(x) {
  if (x.arrow) return el('div', { class: 'parrow' }, x.em);
  let inner;
  if (x.on) inner = el('div', { class: 'pstack' }, el('span', { class: 'pe sm' }, x.on), el('span', { class: 'pe' }, x.base));
  else if (x.count) inner = el('div', { class: 'pcount' + (x.count > 6 ? ' many' : '') }, Array.from({ length: x.count }, () => el('span', {}, x.em)));
  else if (x.front) inner = el('div', { class: 'player' }, el('span', { class: 'pe' }, x.base), el('span', { class: 'pe sm front' }, x.front));
  else if (x.behind) inner = el('div', { class: 'player' }, el('span', { class: 'pe sm behind' }, x.behind), el('span', { class: 'pe' }, x.base));
  else if (x.under) inner = el('div', { class: 'pstack' }, el('span', { class: 'pe' }, x.base), el('span', { class: 'pe sm under' }, x.under));
  else if (x.inn) inner = el('div', { class: 'pin' }, el('span', { class: 'pe' }, x.base), el('span', { class: 'pe sm' }, x.inn));
  else inner = el('span', { class: 'pe' }, x.em);
  return el('figure', { class: 'pic' + (x.far ? ' far' : '') }, inner,
    x.lbl ? ar(x.lbl.replace(/_/g, ' '), 'plbl') : null,
    x.far ? el('figcaption', { class: 'hand' }, 'là-bas…') : null);
}
function promptEl(ex) {
  const parts = [];
  if (ex.pics) parts.push(el('div', { class: 'scene', dir: 'ltr' }, ex.pics.map(picEl)));
  else if (ex.emoji) parts.push(el('div', { class: 'scene', dir: 'ltr' }, picEl({ em: ex.emoji })));
  if (ex.bigHtml) parts.push(el('div', { class: 'ar quran pbigq reveal', dir: 'rtl', lang: 'ar', html: ex.bigHtml }));
  if (ex.big) parts.push(ar(ex.big, 'pbig reveal' + (ex.bigQ ? ' quran' : '')), trLine(ex.bigTr));
  if (ex.bigPh) parts.push(el('div', { class: 'qph center' }, ex.bigPh));
  if (ex.audio) parts.push(el('div', { class: 'row center' }, qPlayBtn(ex.audio, ex.audioLabel || 'Écouter le récitateur')));
  if (ex.say) parts.push(el('div', { class: 'row center' }, spk(ex.say, ex.big ? 'Écouter' : 'Réécouter')));
  return el('div', { class: 'prompt' }, parts);
}
function feedback(box, ok, detail, onNext) {
  Sfx.play(ok);
  const fb = el('div', { class: 'feedback ' + (ok ? 'good' : 'bad') },
    el('div', { class: 'fbt hand stamp' }, ok ? pick(['Bravo ! 🎉', 'Excellent ! ⭐', 'Très bien ! 👏', 'Super ! 💪', 'مَا شَاءَ اللهُ ! 🌟']) : 'Pas tout à fait… 💡'),
    detail ? el('div', { class: 'fbd' }, detail) : null,
    el('button', { class: 'btn primary', 'data-autofocus': true, onclick: onNext }, 'Continuer ▶'));
  box.append(fb);
  setTimeout(() => { const b = fb.querySelector('button'); b.focus({ preventScroll: true }); fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 60);
}
function optContent(o) {
  return [o.em ? el('span', { class: 'emo' }, o.em) : null, o.ar ? ar(o.ar, 'opt-ar' + (o.qf ? ' quran' : '')) : null,
    o.ph ? el('div', { class: 'opt-ph' }, o.ph) : null,
    o.tr && showTr() ? el('div', { class: 'tr' }, o.tr) : null, o.t ? el('div', { class: 'opt-t' }, o.t) : null];
}
function exChoice(ex, box, next) {
  box.append(el('div', { class: 'q' }, titleEl({ title: ex.q })), promptEl(ex));
  const arabicOnly = ex.opts.every(o => o.ar && !o.t);
  const picOnly = ex.opts.every(o => o.em && !o.ar && !o.t);
  const grid = el('div', { class: 'grid opts n' + ex.opts.length + (arabicOnly ? ' aropts' : '') + (picOnly ? ' picopts' : '') + (ex.opts.some(o => o.ar && o.ar.length > 14) ? ' long' : '') });
  let done = false;
  ex.opts.forEach((o, k) => grid.append(el('button', { class: 'card opt', onclick: e => {
    if (done) return; done = true;
    const ok = k === ex.ok;
    e.currentTarget.classList.add(ok ? 'right' : 'wrong');
    if (!ok) grid.classList.add('shake');
    grid.children[ex.ok].classList.add('right');
    [...grid.children].forEach(b => b.disabled = true);
    if (ex.sayAfter) setTimeout(() => Speech.speak(ex.sayAfter), 250);
    const c = ex.opts[ex.ok];
    if (ex.audioAfter && window.QAudio) QAudio.play(ex.audioAfter);
    feedback(box, ok, ok ? (ex.note ? el('span', {}, ex.note) : null) : el('span', {}, 'La bonne réponse : ', c.ar ? ar(c.ar, 'inl' + (c.qf ? ' quran' : '')) : null, c.ph ? ' ' + c.ph : '', c.t ? ' ' + c.t : '', ex.note ? el('div', {}, ex.note) : null), () => next(ok));
  } }, optContent(o))));
  box.append(grid);
  if (ex.autoSay && ex.say) setTimeout(() => Speech.speak(ex.say), 400);
}
function exOrder(ex, box, next) {
  const words = shuffle(ex.words.map((w, k) => ({ w, k })));
  if (words.every((x, k) => x.k === k) && words.length > 1) words.reverse();
  const picked = [];
  const answer = el('div', { class: 'answer', dir: 'rtl' });
  const pool = el('div', { class: 'pool', dir: 'rtl' });
  box.append(el('div', { class: 'q' }, ex.q), el('div', { class: 'fr center big' }, '« ' + ex.fr + ' »'),
    ex.ph ? el('div', { class: 'qph center' }, ex.ph) : null,
    el('div', { class: 'row center' }, ex.audio ? qPlayBtn(ex.audio, 'Écouter le verset') : spk(ex.say, 'Écouter la phrase')), answer, pool);
  const wcls = ex.qf ? 'quran' : '';
  function draw() {
    answer.innerHTML = ''; pool.innerHTML = '';
    if (!picked.length) answer.append(el('span', { class: 'placeholder' }, '… choisis les mots ci-dessous …'));
    picked.forEach((x, k) => answer.append(el('button', { class: 'chip on', onclick: () => { picked.splice(k, 1); draw(); } }, ar(x.w, wcls))));
    words.forEach(x => { if (!picked.includes(x)) pool.append(el('button', { class: 'chip', onclick: () => { picked.push(x); draw(); const f = pool.querySelector('button') || check; f.focus({ preventScroll: true }); } }, ar(x.w, wcls))); });
    check.disabled = picked.length !== words.length;
  }
  const check = el('button', { class: 'btn primary', onclick: () => {
    const ok = picked.map(x => x.w).join(' ') === ex.words.join(' ');
    [...answer.children, ...pool.children].forEach(b => b.disabled = true); check.disabled = true; clear.disabled = true;
    if (ex.audio && window.QAudio) QAudio.play(ex.audio); else Speech.speak(ex.say);
    feedback(box, ok, el('span', {}, ar(ex.words.join(' '), 'inl ' + wcls), ex.ph ? el('div', { class: 'qph' }, ex.ph) : trLine(ex.tr)), () => next(ok));
  } }, 'Vérifier ✔');
  const clear = el('button', { class: 'btn', onclick: () => { picked.length = 0; draw(); } }, 'Effacer');
  box.append(el('div', { class: 'row center' }, clear, check));
  draw();
}

/* ---- Tracé ---- */
function exTrace(ex, box, next) {
  box.append(el('div', { class: 'q' }, ex.q));
  const t = makeTracer(ex.ar);
  box.append(t.node);
  const actions = el('div', { class: 'row center wrap' },
    spk(ex.say, 'Écouter'),
    el('button', { class: 'btn', onclick: () => t.clear() }, '🧽 Effacer'),
    el('button', { class: 'btn ghost', onclick: () => next(false) }, 'Passer'),
    el('button', { class: 'btn primary', 'data-autofocus': true, onclick: () => {
      const sc = t.score();
      if (sc.cov < 0.08) { toast('Écris d’abord sur le modèle avec ton doigt ✍️'); return; }
      const stars = sc.cov > 0.55 && sc.out < 0.45 ? 3 : sc.cov > 0.35 && sc.out < 0.6 ? 2 : 1;
      t.lock();
      [...actions.querySelectorAll('button')].forEach(b => b.disabled = true);
      feedback(box, stars >= 2, el('span', {}, starsEl(stars), ' ', stars === 3 ? 'Magnifique tracé !' : stars === 2 ? 'Bien ! Essaie de bien suivre tout le modèle.' : 'Essaie de suivre le modèle gris de plus près.'), () => next(stars >= 2));
    } }, 'Valider ✔'));
  box.append(actions);
}
function makeTracer(text) {
  const W = 1000, H = 440;
  const node = el('div', { class: 'tracer' });
  const guide = el('canvas', { width: W, height: H }), draw = el('canvas', { width: W, height: H, class: 'draw' });
  node.append(guide, draw);
  const gx = guide.getContext('2d'), dx = draw.getContext('2d');
  const mask = document.createElement('canvas'); mask.width = W; mask.height = H; const mx = mask.getContext('2d');
  let size = 300, locked = false;
  function setup() {
    for (const c of [gx, mx]) { c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle'; }
    size = 320;
    gx.font = size + 'px Naskh';
    let w = gx.measureText(text).width;
    while ((w > W * 0.86) && size > 60) { size -= 10; gx.font = size + 'px Naskh'; w = gx.measureText(text).width; }
    gx.clearRect(0, 0, W, H);
    // lignes d’écriture
    gx.strokeStyle = 'rgba(0,0,0,.08)'; gx.lineWidth = 2; gx.setLineDash([12, 12]);
    gx.beginPath(); gx.moveTo(30, H * 0.62); gx.lineTo(W - 30, H * 0.62); gx.stroke(); gx.setLineDash([]);
    gx.fillStyle = 'rgba(43,29,20,.12)'; gx.font = size + 'px Naskh';
    gx.fillText(text, W / 2, H * 0.5);
    gx.strokeStyle = 'rgba(35,80,166,.55)'; gx.lineWidth = 2; gx.setLineDash([6, 6]); gx.strokeText(text, W / 2, H * 0.5); gx.setLineDash([]);
    mx.clearRect(0, 0, W, H); mx.fillStyle = '#000'; mx.font = size + 'px Naskh'; mx.fillText(text, W / 2, H * 0.5);
  }
  (document.fonts && document.fonts.load ? document.fonts.load('100px Naskh', text) : Promise.resolve()).then(setup, setup);
  setup();
  let drawing = false, last = null;
  const pos = e => { const r = draw.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
  draw.addEventListener('pointerdown', e => { if (locked) return; drawing = true; last = pos(e); draw.setPointerCapture(e.pointerId); dot(last); e.preventDefault(); });
  draw.addEventListener('pointermove', e => { if (!drawing) return; const p = pos(e); line(last, p); last = p; e.preventDefault(); });
  const end = () => { drawing = false; };
  draw.addEventListener('pointerup', end); draw.addEventListener('pointercancel', end);
  function style() { dx.strokeStyle = '#2350A6'; dx.fillStyle = '#2350A6'; dx.lineWidth = Math.max(14, Math.min(34, size * 0.085)); dx.lineCap = 'round'; dx.lineJoin = 'round'; }
  function dot(p) { style(); dx.beginPath(); dx.arc(p.x, p.y, dx.lineWidth / 2, 0, Math.PI * 2); dx.fill(); }
  function line(a, b) { style(); dx.beginPath(); dx.moveTo(a.x, a.y); dx.lineTo(b.x, b.y); dx.stroke(); }
  return {
    node,
    clear() { if (!locked) dx.clearRect(0, 0, W, H); },
    lock() { locked = true; node.classList.add('locked'); },
    score() {
      const m = mx.getImageData(0, 0, W, H).data, d = dx.getImageData(0, 0, W, H).data;
      let mt = 0, cov = 0, dt = 0, out = 0;
      for (let i = 3; i < m.length; i += 16) { // échantillonnage 1 pixel sur 4
        const inM = m[i] > 60, inD = d[i] > 60;
        if (inM) { mt++; if (inD) cov++; }
        if (inD) { dt++; if (!inM) out++; }
      }
      // tolérance : un trait un peu à côté compte à moitié
      return { cov: mt ? cov / mt : 0, out: dt ? Math.max(0, out / dt - 0.25) : 1 };
    },
  };
}

/* ================= Fin de leçon ================= */
function finishUnit(m, u, good, total) {
  const ratio = good / total;
  const stars = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.4 ? 1 : 0;
  const prev = prog(u.id);
  profile.bookmark = null;
  saveStore();
  if (stars > 0 || !prev) {
    profile.progress[u.id] = { stars: Math.max(stars, prev ? prev.stars : 0), at: Date.now() };
    if (stars === 0 && !prev) delete profile.progress[u.id];
    saveStore();
  }
  const units = allUnits(); const k = units.findIndex(x => x.u === u); const nx = units[k + 1];
  replace(function screenDone() {
    app.append(el('div', { class: 'done-screen' },
      el('div', { class: 'burst' }, stars >= 2 ? '🎉' : stars === 1 ? '👍' : '💪'),
      el('h1', {}, stars === 3 ? 'Parfait !' : stars === 2 ? 'Très bien !' : stars === 1 ? 'Pas mal !' : 'On recommence ?'),
      starsEl(stars, true),
      el('p', { class: 'lead' }, good + ' bonne' + (good > 1 ? 's' : '') + ' réponse' + (good > 1 ? 's' : '') + ' sur ' + total + (stars === 0 ? ' — refais les exercices pour débloquer une étoile.' : '')),
      el('div', { class: 'row center wrap' },
        el('button', { class: 'btn', onclick: () => replace(screenExercises, m, u) }, '↻ Refaire les exercices'),
        el('button', { class: 'btn', onclick: () => replace(screenUnit, m, u) }, '📖 Revoir la leçon'),
        nx && stars > 0 ? el('button', { class: 'btn primary', 'data-autofocus': true, onclick: () => replace(screenUnit, nx.m, nx.u) }, 'Leçon suivante ▶') : null,
        el('button', { class: 'btn ghost', 'data-autofocus': (!nx || stars === 0) || null, onclick: () => back() }, 'Retour'))));
    if (stars >= 2) confetti();
  });
}
function confetti() {
  const c = el('div', { class: 'confetti' });
  const cols = ['#E8A93A', '#2350A6', '#2F7D4A', '#EFE8D6', '#B23A2B'];
  for (let i = 0; i < 36; i++) c.append(el('i', { style: `left:${Math.random() * 100}%;animation-delay:${Math.random() * 0.6}s;background:${cols[i % cols.length]};--r:${Math.random() * 720 - 360}deg` }));
  document.body.append(c); setTimeout(() => c.remove(), 2600);
}

/* ================= Réglages ================= */
function screenSettings() {
  const rateVal = el('b', {}, '');
  const showRate = () => { rateVal.textContent = Math.round(store.settings.rate * 100) + ' %'; };
  const setRate = d => { store.settings.rate = Math.min(1.3, Math.max(0.5, Math.round((store.settings.rate + d) * 100) / 100)); showRate(); saveStore(); };
  showRate();
  const trBtn = el('button', { class: 'btn', onclick: () => { if (profile) profile.showTr = !showTr(); else store.settings.showTr = !store.settings.showTr; trBtn.textContent = label(); saveStore(); } });
  const label = () => 'Prononciation en lettres latines : ' + (showTr() ? 'OUI' : 'NON');
  trBtn.textContent = label();
  const status = el('p', { class: 'hint' }, 'Vérification de la voix…');
  Speech.status().then(s => status.textContent = s);
  const items = [
    el('h2', {}, '🔊 Voix'),
    el('div', { class: 'row wrap' }, el('button', { class: 'btn', onclick: () => setRate(-0.05) }, '− Plus lent'), el('span', { class: 'rate' }, 'Vitesse ', rateVal), el('button', { class: 'btn', onclick: () => setRate(0.05) }, 'Plus vite +'),
      el('button', { class: 'btn primary', onclick: () => Speech.speak('بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ') }, '🔊 Tester')),
    status,
    P.kind === 'android' ? el('div', { class: 'row wrap' }, el('button', { class: 'btn', onclick: () => { try { AlifAndroid.openTtsSettings(); } catch (e) {} } }, '⚙️ Réglages de la voix Android')) : null,
    el('h2', {}, '🔤 Affichage'),
    el('div', { class: 'row wrap' }, trBtn),
    el('p', { class: 'hint' }, 'Conseil : laisse la prononciation latine au début, puis enlève-la quand tu sais lire, pour t’obliger à lire l’arabe.'),
  ];
  const updInfo = el('p', { class: 'hint' }, P.kind === 'web' ? 'Version navigateur : les mises à jour automatiques sont dans les applis Android et Windows.' : 'Recherche de la version…');
  Upd.info().then(i => { if (i) updInfo.textContent = ALIF_VERSION + ' (contenu n° ' + (i.web || '?') + '). Alif vérifie tout seul s’il y a du nouveau et l’installe.'; });
  items.push(el('h2', {}, '🔄 Mises à jour'), updInfo,
    el('div', { class: 'row wrap' }, el('button', { class: 'btn', onclick: () => { toast('Recherche de mises à jour…'); Upd.check(); } }, 'Vérifier maintenant')));
  if (profile) {
    let armed = false;
    const del = el('button', { class: 'btn danger', onclick: () => {
      if (!armed) { armed = true; del.textContent = 'Appuie encore pour confirmer la suppression'; return; }
      store.profiles = store.profiles.filter(p => p !== profile); profile = null; saveStore(); stack.length = 1; render();
    } }, '🗑️ Supprimer le profil « ' + profile.name + ' »');
    let armedR = false;
    const reset = el('button', { class: 'btn', onclick: () => {
      if (!armedR) { armedR = true; reset.textContent = 'Appuie encore pour tout remettre à zéro'; return; }
      profile.progress = {}; saveStore(); reset.textContent = 'Progression remise à zéro ✔'; reset.disabled = true;
    } }, '↺ Remettre à zéro la progression');
    items.push(el('h2', {}, '👤 Profil'), el('p', {}, 'Niveau actuel : ', el('b', {}, lvl().icon + ' ' + lvl().name)),
      el('div', { class: 'row wrap' }, el('button', { class: 'btn', onclick: () => go(screenEditProfile, profile) }, '✏️ Modifier nom, image ou niveau'), reset, del));
  }
  items.push(el('h2', {}, 'ℹ️ À propos'),
    el('p', { class: 'hint', html: 'Alif — version 2.5<br>La progression suit le sommaire des <b>Tomes de Médine</b>. Les explications, phrases et exercices ont été écrits pour cette appli. La voix est une voix de synthèse : pour une récitation parfaite, rien ne remplace un enseignant.<br><br><b>Coran</b> : texte du Mushaf de Médine (lecture Hafs, Complexe du Roi Fahd, licence CC BY-SA), traduction de Muhammad Hamidullah, récitation de Mahmoud Khalil Al-Husary (EveryAyah). La phonétique et les couleurs du tajwid sont une aide : vérifie toujours avec l’écoute du récitateur.' }));
  items.push(el('p', { class: 'credit-in' }, el('span', { class: 'hand' }, 'Créée par Ibrahim.o')));
  app.append(topbar('Réglages'), el('div', { class: 'panel' }, items));
}

/* ================= Mises à jour à distance ================= */
/* Numéro affiché (mis à jour à chaque publication par build.sh) */
const ALIF_VERSION = 'Alif — version 2.5'.replace(' — version ', ' ');

const Upd = {
  async info() {
    try {
      if (P.kind === 'android') return JSON.parse(AlifAndroid.appInfo());
      if (P.kind === 'pc') return await window.pywebview.api.app_info();
    } catch (e) {}
    return null;
  },
  check() {
    if (P.kind === 'android') AlifAndroid.checkUpdate();
    else if (P.kind === 'pc') window.pywebview.api.check_update(true);
    else toast('Les mises à jour se font dans l’appli Android ou Windows.');
  },
  install() { if (P.kind === 'android') AlifAndroid.installUpdate(); },
  reload() { if (P.kind === 'android') AlifAndroid.reloadApp(); else if (P.kind === 'pc') window.pywebview.api.restart(); else location.reload(); },
};
function updBanner(title, text, label, action) {
  document.querySelectorAll('.upd').forEach(x => x.remove());
  const b = el('div', { class: 'upd', role: 'dialog', 'aria-label': title },
    el('span', { class: 'ribbon', 'aria-hidden': 'true' }),
    el('div', { class: 'upd-t' }, el('b', {}, title), text ? el('p', {}, text) : null),
    el('div', { class: 'row end' },
      el('button', { class: 'btn ghost', onclick: () => { b.remove(); focusDefault(); } }, 'Plus tard'),
      el('button', { class: 'btn primary', onclick: () => { b.remove(); action(); } }, label)));
  document.body.append(b);
  setTimeout(() => { const x = b.querySelector('.btn.primary'); if (x) x.focus(); }, 60);
}
window.alifUpdate = ev => {
  if (typeof ev === 'string') { try { ev = JSON.parse(ev); } catch (e) { return; } }
  if (!ev) return;
  if (ev.type === 'none') return toast('Alif est à jour ✔');
  if (ev.type === 'error') return toast('Mise à jour impossible : ' + (ev.message || 'vérifie la connexion Internet.'));
  if (ev.type === 'apk' && ev.status === 'permission') return toast('Autorise Alif à installer des applis, puis reviens et appuie sur « Installer ».');
  if (ev.type === 'apk' && ev.status === 'installing') return toast('Installation de la mise à jour…');
  if (ev.type === 'web') return updBanner('Alif a été mis à jour ✨', ev.notes || 'Nouvelles leçons et améliorations.', 'Voir les nouveautés', Upd.reload);
  if (ev.type === 'apk') return updBanner('Nouvelle version de l’appli disponible', (ev.version ? 'Version ' + ev.version + '. ' : '') + (ev.notes || ''), 'Télécharger', Upd.install);
  if (ev.type === 'pc') return updBanner('Nouvelle version d’Alif prête', ev.notes || '', 'Redémarrer Alif', Upd.reload);
};

/* ================= Démarrage ================= */
(async function start() {
  await P.init();
  Speech.initWeb();
  await loadStore();
  stack.push({ screen: screenProfiles, args: [] });
  const lastP = store.profiles.find(p => p.id === store.last) || (store.profiles.length === 1 ? store.profiles[0] : null);
  if (lastP) { profile = lastP; store.justBack = !!lastP.bookmark; stack.push({ screen: screenHome, args: [] }); }
  render();
  const sp = document.getElementById('splash');
  if (sp) { const wait = Math.max(0, 1100 - performance.now()); setTimeout(() => { sp.classList.add('gone'); setTimeout(() => sp.remove(), 600); }, wait); }
})();
