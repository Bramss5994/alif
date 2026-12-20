/* Tome 4 — contenu écrit pour Alif, d’après le sommaire du Tome 4 (23 cours). */
'use strict';
addTr([
  { ar: 'اعْبُدُوا', tr: '‘boudoû' }, { ar: 'وَعَصَوْا', tr: 'wa-‘aṣaw' }, { ar: 'امْرَأَةُ', tr: 'mra’atou' }, { ar: 'احْتِرَامًا', tr: 'ḥtirâman' },
  { ar: 'فَعَقَرُوا', tr: 'fa-‘aqaroû' },
]);
const T4 = {};
const story4 = (id, title, lines, vocab, qs, icon) => lessonUnit({ id, title, icon: icon || '📜', rules: [r('Une histoire de prophète', 'Lis le texte phrase par phrase et écoute-le. Essaie ensuite de le relire seul, sans regarder la traduction.')], text: { title, lines }, vocab, qs, nv: 4 });

T4.l1 = lessonUnit({ id: 'w1', title: 'Leçon 1 — Les signes secondaires des cas', icon: 'ذُو', rules: [
  r('Quand une lettre remplace la voyelle', 'Certains mots marquent le cas avec une <b>lettre</b> (الْإِعْرَابُ الْفَرْعِيُّ) :<br>• les 5 noms (أَبٌ، أَخٌ، حَمٌ، فُو، ذُو) : و / ا / ي<br>• le duel : ـَانِ / ـَيْنِ<br>• le pluriel masculin : ـُونَ / ـِينَ<br>• le pluriel féminin : ـِ au lieu de ـَ au cas direct<br>• les noms sans tanwin : ـَ au lieu de ـِ<br>• les 5 verbes : avec ن / sans ن', 'جَاءَ ذُو الْعِلْمِ.', 'L’homme de savoir est venu.'),
], vocab: [v('ذُو', 'doté de (sujet)'), v('ذَا', 'doté de (complément)'), v('ذِي', 'doté de (après préposition)'), v('أَخُوكَ', 'ton frère (sujet)')],
sents: [s('جَاءَ ذُو الْعِلْمِ.', 'L’homme de savoir est venu.'), s('سَلَّمْتُ عَلَى أَخِيكَ.', 'J’ai salué ton frère.'), s('رَأَيْتُ الْمُسْلِمَاتِ فِي الْمَسْجِدِ.', 'J’ai vu les musulmanes à la mosquée.'), s('صَلَّيْتُ فِي مَسَاجِدَ كَثِيرَةٍ.', 'J’ai prié dans beaucoup de mosquées.')],
fills: [f('رَأَيْتُ ……', 'ذَا الْعِلْمِ', 'ذُو الْعِلْمِ', 'ذِي الْعِلْمِ'), f('سَلَّمْتُ عَلَى ……', 'أَخِيكَ', 'أَخُوكَ', 'أَخَاكَ'), f('رَأَيْتُ ……', 'الْمُسْلِمَاتِ', 'الْمُسْلِمَاتَ'), f('صَلَّيْتُ فِي ……', 'مَسَاجِدَ كَثِيرَةٍ', 'مَسَاجِدٍ كَثِيرَةٍ'), f('الطُّلَّابُ لَنْ ……', 'يَتَأَخَّرُوا', 'يَتَأَخَّرُونَ'), f('جَاءَ ……', 'الطَّالِبَانِ', 'الطَّالِبَيْنِ')],
qs: [q('Dans « رَأَيْتُ الْمُسْلِمَاتِ », le cas direct est marqué par…', 'une kasra', ['une fatha', 'un ي'])] });

T4.l2 = lessonUnit({ id: 'w2', title: 'Leçon 2 — Rendre un verbe transitif, et أَمْسَى', icon: 'أَخْرَجَ', rules: [
  r('Trois façons', 'Un verbe intransitif peut devenir transitif :<br>• avec <b>أَ</b> au début : خَرَجَ → <b>أَخْرَجَ</b> (faire sortir)<br>• avec la <b>chadda</b> : فَرِحَ → <b>فَرَّحَ</b> (réjouir)<br>• avec une <b>préposition</b> : ذَهَبَ <b>بِـ</b> (emmener)', 'ذَهَبَ الْأَبُ بِابْنِهِ إِلَى الْمَدْرَسَةِ.', 'Le père a emmené son fils à l’école.'),
  r('أَمْسَى', '<b>أَمْسَى</b> = devenir (le soir). C’est une sœur de كَانَ.', 'أَمْسَى الْجَوُّ بَارِدًا.', 'Le soir, le temps est devenu froid.'),
], vocab: [v('أَخْرَجَ', 'il a fait sortir'), v('أَدْخَلَ', 'il a fait entrer'), v('أَجْلَسَ', 'il a fait asseoir', '🪑'), v('فَرَّحَ', 'il a réjoui', '😊'), v('نَجَاحٌ', 'une réussite', '🏆'), v('أَمْسَى', 'devenir (le soir)', '🌆')],
sents: [s('ذَهَبَ الْأَبُ بِابْنِهِ إِلَى الْمَدْرَسَةِ.', 'Le père a emmené son fils à l’école.'), s('أَخْرَجَ الْمُدَرِّسُ الطَّالِبَ مِنَ الْفَصْلِ.', 'L’enseignant a fait sortir l’étudiant de la classe.'), s('أَجْلَسَتِ الْأُمُّ طِفْلَهَا عَلَى الْكُرْسِيِّ.', 'La mère a assis son enfant sur la chaise.'), s('فَرَّحَنِي نَجَاحُكَ.', 'Ta réussite m’a réjoui.'), s('أَمْسَى الْجَوُّ بَارِدًا.', 'Le soir, le temps est devenu froid.')],
fills: [f('أَمْسَى الْجَوُّ ……', 'بَارِدًا', 'بَارِدٌ')],
qs: [qa('« Faire entrer » se dit…', 'أَدْخَلَ', ['دَخَلَ', 'مَدْخَلٌ']), qa('« Réjouir » se dit…', 'فَرَّحَ', ['فَرِحَ', 'فَرَحٌ'])] });

T4.l4 = story4('w4', 'Leçon 4 — Histoire : Houd et le peuple de ‘Âd', [
  s('أَرْسَلَ اللهُ هُودًا إِلَى قَوْمِ عَادٍ.', 'Allah envoya Houd au peuple de ‘Âd.'),
  s('كَانَتْ عَادٌ قَوْمًا أَقْوِيَاءَ يَبْنُونَ الْبُيُوتَ الْعَالِيَةَ.', '‘Âd était un peuple puissant qui construisait de hautes demeures.'),
  s('قَالَ لَهُمْ هُودٌ: يَا قَوْمِ اعْبُدُوا اللهَ.', 'Houd leur dit : ô mon peuple, adorez Allah.'),
  s('قَالُوا: مَنْ أَشَدُّ مِنَّا قُوَّةً؟', 'Ils dirent : qui est plus fort que nous ?'),
  s('فَأَرْسَلَ اللهُ عَلَيْهِمْ رِيحًا شَدِيدَةً سَبْعَ لَيَالٍ.', 'Allah envoya contre eux un vent violent pendant sept nuits.'),
  s('وَنَجَّى اللهُ هُودًا وَالَّذِينَ آمَنُوا مَعَهُ.', 'Et Allah sauva Houd et ceux qui avaient cru avec lui.')],
  [v('أَقْوِيَاءُ', 'puissants', '💪'), v('عَالِيَةٌ', 'haute'), v('قُوَّةٌ', 'la force'), v('أَشَدُّ', 'plus fort, plus dur'), v('لَيَالٍ', 'des nuits', '🌙')],
  [q('Comment était le peuple de ‘Âd ?', 'puissant', ['faible', 'très pauvre']), q('Qu’ont-ils répondu à Houd ?', 'qui est plus fort que nous ?', ['nous te croyons', 'laisse-nous réfléchir']), q('Combien de nuits a duré le vent ?', 'sept', ['trois', 'quarante'])], 'عَادٌ');

T4.l5 = lessonUnit({ id: 'w5', title: 'Leçon 5 — فَاعَلَ, قَدْ et ذَوُو', icon: 'قَدْ', rules: [
  r('فَاعَلَ : faire avec quelqu’un', 'Ce modèle indique souvent une action <b>avec</b> quelqu’un : شَارَكَ (participer), حَاوَرَ (dialoguer). Nom d’action : <b>مُفَاعَلَةٌ</b> (مُشَارَكَةٌ) ou <b>فِعَالٌ</b>.', 'شَارَكَ الطُّلَّابُ فِي الْمُسَابَقَةِ.', 'Les étudiants ont participé au concours.'),
  r('قَدْ', '<b>قَدْ</b> + passé = « certes, déjà » : قَدْ نَجَحَ.<br><b>قَدْ</b> + présent = « il se peut, parfois » : قَدْ يَنْجَحُ.', 'قَدْ أَفْلَحَ الْمُؤْمِنُونَ.', 'Les croyants ont certes réussi.'),
  r('ذَوُو / ذَوِي', 'Le pluriel de ذُو (doté de) : <b>ذَوُو</b> (sujet) / <b>ذَوِي</b> (complément, après préposition).', 'هُمْ ذَوُو عِلْمٍ.', 'Ce sont des gens de savoir.'),
], vocab: [v('شَارَكَ', 'il a participé', '🙋'), v('حَاوَرَ', 'il a dialogué', '💬'), v('مُسَابَقَةٌ', 'un concours', '🏅'), v('أَفْلَحَ', 'il a réussi'), v('ذَوُو', 'dotés de (sujet)'), v('ذَوِي', 'dotés de (complément)')],
sents: [s('شَارَكَ الطُّلَّابُ فِي الْمُسَابَقَةِ.', 'Les étudiants ont participé au concours.'), s('حَاوَرَ الْمُدَرِّسُ الطُّلَّابَ.', 'L’enseignant a dialogué avec les étudiants.'), s('قَدْ أَفْلَحَ الْمُؤْمِنُونَ.', 'Les croyants ont certes réussi.'), s('قَدْ يَتَأَخَّرُ الْقِطَارُ.', 'Il arrive que le train soit en retard.'), s('هُمْ ذَوُو عِلْمٍ.', 'Ce sont des gens de savoir.'), s('سَلَّمْتُ عَلَى ذَوِي الْعِلْمِ.', 'J’ai salué les gens de savoir.')],
fills: [f('هُمْ …… عِلْمٍ.', 'ذَوُو', 'ذَوِي'), f('سَلَّمْتُ عَلَى …… الْعِلْمِ.', 'ذَوِي', 'ذَوُو'), fq('« Il se peut que » le train soit en retard :', '…… يَتَأَخَّرُ الْقِطَارُ.', 'قَدْ', 'لَنْ', 'لَمْ')] });

T4.l6 = lessonUnit({ id: 'w6', title: 'Leçon 6 — تَفَعَّلَ et « nous, les… »', icon: 'تَوَضَّأَ', rules: [
  r('Le modèle تَفَعَّلَ', 'Souvent le <b>résultat</b> de فَعَّلَ : عَلَّمَ (enseigner) → <b>تَعَلَّمَ</b> (apprendre). Nom d’action : <b>تَفَعُّلٌ</b> (تَعَلُّمٌ).', 'تَوَضَّأْتُ لِلصَّلَاةِ.', 'J’ai fait mes ablutions pour la prière.'),
  r('Nous, les… (الِاخْتِصَاصُ)', 'Pour préciser qui est « nous » : <b>نَحْنُ الْمُسْلِمِينَ</b> (nous, les musulmans). Le nom est au <b>cas direct</b>.', 'نَحْنُ الْمُسْلِمِينَ نُحِبُّ السَّلَامَ.', 'Nous, les musulmans, aimons la paix.'),
], vocab: [v('تَوَضَّأَ', 'il a fait ses ablutions', '💧'), v('تَكَلَّمَ', 'il a parlé', '🗣️'), v('تَقَدَّمَ', 'il s’est avancé'), v('تَأَخَّرَ', 'il a été en retard', '⏰'), v('تَعَلُّمٌ', 'l’apprentissage', '📘'), v('سَلَامٌ', 'la paix', '🕊️')],
sents: [s('تَوَضَّأْتُ لِلصَّلَاةِ.', 'J’ai fait mes ablutions pour la prière.'), s('تَكَلَّمَ الْإِمَامُ عَنِ الصَّبْرِ.', 'L’imam a parlé de la patience.'), s('تَقَدَّمَ الطَّالِبُ إِلَى السَّبُّورَةِ.', 'L’étudiant s’est avancé vers le tableau.'), s('نَحْنُ الْمُسْلِمِينَ نُحِبُّ السَّلَامَ.', 'Nous, les musulmans, aimons la paix.'), s('نَحْنُ الطُّلَّابَ نَحْتَرِمُ مُعَلِّمِينَا.', 'Nous, les étudiants, respectons nos enseignants.')],
fills: [f('نَحْنُ …… نُحِبُّ السَّلَامَ.', 'الْمُسْلِمِينَ', 'الْمُسْلِمُونَ'), fq('« J’ai fait mes ablutions » :', '…… لِلصَّلَاةِ.', 'تَوَضَّأْتُ', 'وَضَّأْتُ', 'تَوَضُّؤٌ')],
qs: [qa('Nom d’action de « تَعَلَّمَ » ?', 'تَعَلُّمٌ', ['تَعْلِيمٌ', 'عِلْمٌ'])] });

T4.l7 = story4('w7', 'Leçon 7 — Histoire : Sâlih et le peuple de Thamoud', [
  s('أَرْسَلَ اللهُ صَالِحًا إِلَى قَوْمِ ثَمُودَ.', 'Allah envoya Sâlih au peuple de Thamoud.'),
  s('كَانَ قَوْمُ ثَمُودَ يَنْحِتُونَ الْبُيُوتَ فِي الْجِبَالِ.', 'Le peuple de Thamoud taillait des maisons dans les montagnes.'),
  s('دَعَاهُمْ صَالِحٌ إِلَى عِبَادَةِ اللهِ.', 'Sâlih les appela à adorer Allah.'),
  s('طَلَبُوا مِنْهُ آيَةً.', 'Ils lui demandèrent un signe.'),
  s('فَجَعَلَ اللهُ لَهُمُ النَّاقَةَ آيَةً.', 'Allah leur donna la chamelle comme signe.'),
  s('قَالَ صَالِحٌ: هَذِهِ نَاقَةُ اللهِ فَلَا تَمَسُّوهَا بِسُوءٍ.', 'Sâlih dit : voici la chamelle d’Allah, ne lui faites aucun mal.')],
  [v('يَنْحِتُ', 'il taille (la pierre)', '⛏️'), v('آيَةٌ', 'un signe, un miracle'), v('نَاقَةٌ', 'une chamelle', '🐪'), v('سُوءٌ', 'un mal'), v('جِبَالٌ', 'des montagnes', '⛰️')],
  [q('Où le peuple de Thamoud construisait-il ses maisons ?', 'dans les montagnes', ['au bord de la mer', 'dans le désert']), q('Qu’ont-ils demandé à Sâlih ?', 'un signe', ['de l’argent', 'un roi']), q('Quel était le signe ?', 'une chamelle', ['un bâton', 'une source'])], 'ثَمُودُ');

T4.l8 = lessonUnit({ id: 'w8', title: 'Leçon 8 — تَفَاعَلَ et « aucun » (لَا)', icon: 'لَا رَيْبَ', rules: [
  r('Le modèle تَفَاعَلَ', 'Action faite <b>ensemble, l’un avec l’autre</b> : تَعَاوَنَ (coopérer), تَقَابَلَ (se rencontrer), تَشَاوَرَ (se concerter). Nom d’action : <b>تَفَاعُلٌ</b>.', 'تَعَاوَنَ الْجِيرَانُ.', 'Les voisins ont coopéré.'),
  r('Aucun… : لَا', '<b>لَا</b> + nom <b>sans tanwin</b> avec fatha = « aucun, pas de ».', 'لَا رَيْبَ فِيهِ.', 'Il n’y a aucun doute là-dessus.'),
], vocab: [v('تَعَاوَنَ', 'il a coopéré', '🤝'), v('تَقَابَلَ', 'ils se sont rencontrés'), v('تَشَاوَرَ', 'ils se sont concertés', '🗣️'), v('تَسَابَقَ', 'ils ont fait la course', '🏃'), v('جِيرَانٌ', 'des voisins', '🏘️'), v('رَيْبٌ', 'un doute')],
sents: [s('تَعَاوَنَ الْجِيرَانُ.', 'Les voisins ont coopéré.'), s('تَقَابَلْنَا فِي السُّوقِ.', 'Nous nous sommes rencontrés au marché.'), s('تَسَابَقَ الْأَوْلَادُ فِي الْمَلْعَبِ.', 'Les enfants ont fait la course sur le terrain.'), s('لَا رَيْبَ فِيهِ.', 'Il n’y a aucun doute là-dessus.'), s('لَا رَجُلَ فِي الْبَيْتِ.', 'Il n’y a aucun homme dans la maison.'), s('لَا إِلَهَ إِلَّا اللهُ.', 'Il n’y a de divinité qu’Allah.')],
fills: [f('لَا …… فِي الْبَيْتِ.', 'رَجُلَ', 'رَجُلٌ', 'رَجُلًا'), f('لَا …… فِيهِ.', 'رَيْبَ', 'رَيْبٌ')],
qs: [qa('Modèle de « تَشَاوَرَ » ?', 'تَفَاعَلَ', ['تَفَعَّلَ', 'فَاعَلَ'])] });

T4.l9 = lessonUnit({ id: 'w9', title: 'Leçon 9 — اِنْفَعَلَ et لَوْلَا', icon: 'لَوْلَا', rules: [
  r('Le modèle اِنْفَعَلَ', 'Il exprime ce qui <b>subit</b> une action : فَتَحَ → <b>اِنْفَتَحَ</b> (s’ouvrir) ; كَسَرَ → اِنْكَسَرَ (se casser). Nom d’action : <b>اِنْفِعَالٌ</b>.', 'اِنْفَتَحَ الْبَابُ.', 'La porte s’est ouverte.'),
  r('S’il n’y avait pas… : لَوْلَا', '<b>لَوْلَا</b> + nom (au cas sujet) = « s’il n’y avait pas… » ; la réponse commence souvent par <b>لَـ</b>. (<b>لَوْمَا</b> a le même sens.)', 'لَوْلَا الْمَطَرُ لَخَرَجْنَا.', 'Sans la pluie, nous serions sortis.'),
], vocab: [v('اِنْفَتَحَ', 'il s’est ouvert'), v('اِنْقَطَعَ', 'il a été coupé', '✂️'), v('اِنْطَلَقَ', 'il est parti', '🚀'), v('لَوْلَا', 's’il n’y avait pas'), v('مَطَرٌ', 'la pluie', '🌧️'), v('كَهْرَبَاءُ', 'l’électricité', '⚡')],
sents: [s('اِنْفَتَحَ الْبَابُ.', 'La porte s’est ouverte.'), s('اِنْقَطَعَتِ الْكَهْرَبَاءُ.', 'L’électricité a été coupée.'), s('اِنْطَلَقَ الْقِطَارُ.', 'Le train est parti.'), s('لَوْلَا الْمَطَرُ لَخَرَجْنَا.', 'Sans la pluie, nous serions sortis.'), s('لَوْلَا الْمُدَرِّسُ مَا فَهِمْنَا الدَّرْسَ.', 'Sans l’enseignant, nous n’aurions pas compris la leçon.')],
fills: [f('لَوْلَا …… لَخَرَجْنَا.', 'الْمَطَرُ', 'الْمَطَرَ', 'الْمَطَرِ')],
qs: [qa('Modèle de « اِنْقَطَعَ » ?', 'اِنْفَعَلَ', ['اِفْتَعَلَ', 'تَفَعَّلَ'])] });

T4.l10 = story4('w10', 'Leçon 10 — Histoire : la fin de Thamoud', [
  s('كَانَتِ النَّاقَةُ تَشْرَبُ يَوْمًا وَيَشْرَبُونَ يَوْمًا.', 'La chamelle buvait un jour, et eux le jour suivant.'),
  s('فَعَقَرُوا النَّاقَةَ وَعَصَوْا أَمْرَ رَبِّهِمْ.', 'Ils tuèrent la chamelle et désobéirent à l’ordre de leur Seigneur.'),
  s('قَالَ صَالِحٌ: تَمَتَّعُوا فِي دَارِكُمْ ثَلَاثَةَ أَيَّامٍ.', 'Sâlih dit : profitez de vos demeures pendant trois jours.'),
  s('فَأَخَذَتْهُمُ الصَّيْحَةُ.', 'Alors le Cri les saisit.'),
  s('وَنَجَّى اللهُ صَالِحًا وَالْمُؤْمِنِينَ.', 'Et Allah sauva Sâlih et les croyants.')],
  [v('عَقَرَ', 'il a tué (une bête)'), v('عَصَى', 'il a désobéi'), v('أَمْرٌ', 'un ordre'), v('تَمَتَّعُوا', 'profitez !'), v('صَيْحَةٌ', 'un cri', '📢')],
  [q('Comment l’eau était-elle partagée ?', 'un jour pour la chamelle, un jour pour eux', ['tout pour la chamelle', 'tout pour eux']), q('Qu’a fait le peuple à la chamelle ?', 'ils l’ont tuée', ['ils l’ont vendue', 'ils l’ont soignée']), q('Combien de jours Sâlih leur a-t-il donnés ?', 'trois', ['sept', 'dix'])], 'نَاقَةٌ');

T4.l11 = lessonUnit({ id: 'w11', title: 'Leçon 11 — اِفْتَعَلَ, ظَنَّ et « voilà que » (فَإِذَا)', icon: 'اِجْتَمَعَ', rules: [
  r('Le modèle اِفْتَعَلَ', 'Un <b>ت</b> s’ajoute après la 1re lettre : جَمَعَ → <b>اِجْتَمَعَ</b> (se réunir) ; سَمِعَ → <b>اِسْتَمَعَ</b> (écouter attentivement). Nom d’action : <b>اِفْتِعَالٌ</b> (اِجْتِمَاعٌ).', 'اِسْتَمَعَ الطُّلَّابُ إِلَى الدَّرْسِ.', 'Les étudiants ont écouté attentivement la leçon.'),
  r('Et voilà que… : فَإِذَا', '<b>إِذَا</b> + nom, souvent après فَـ, marque la <b>surprise</b>.', 'فَتَحْتُ الْبَابَ فَإِذَا صَدِيقِي أَمَامِي.', 'J’ai ouvert la porte, et voilà mon ami devant moi !'),
  r('ظَنَّ et ses sœurs', '<b>ظَنَّ</b> (penser), <b>حَسِبَ</b> (croire), <b>عَلِمَ</b> (savoir) peuvent prendre <b>deux compléments directs</b>.', 'حَسِبْتُ الدَّرْسَ سَهْلًا.', 'Je croyais la leçon facile.'),
], vocab: [v('اِجْتَمَعَ', 'il s’est réuni', '👥'), v('اِسْتَمَعَ', 'il a écouté attentivement', '🎧'), v('اِنْتَظَرَ', 'il a attendu', '⏳'), v('اِحْتَرَمَ', 'il a respecté'), v('اِجْتِمَاعٌ', 'une réunion'), v('حَسِبَ', 'il a cru')],
sents: [s('اِسْتَمَعَ الطُّلَّابُ إِلَى الدَّرْسِ.', 'Les étudiants ont écouté attentivement la leçon.'), s('اِنْتَظَرْتُكَ سَاعَةً.', 'Je t’ai attendu une heure.'), s('فَتَحْتُ الْبَابَ فَإِذَا صَدِيقِي أَمَامِي.', 'J’ai ouvert la porte, et voilà mon ami devant moi !'), s('حَسِبْتُ الدَّرْسَ سَهْلًا.', 'Je croyais la leçon facile.'), s('نَحْتَرِمُ الْكَبِيرَ.', 'Nous respectons les aînés.')],
fills: [f('حَسِبْتُ الدَّرْسَ ……', 'سَهْلًا', 'سَهْلٌ')],
qs: [qa('Modèle de « اِنْتَظَرَ » ?', 'اِفْتَعَلَ', ['اِنْفَعَلَ', 'اِسْتَفْعَلَ']), qa('Nom d’action de « اِجْتَمَعَ » ?', 'اِجْتِمَاعٌ', ['مُجْتَمَعٌ', 'جَمْعٌ'])] });

T4.l12 = lessonUnit({ id: 'w12', title: 'Leçon 12 — اِفْعَلَّ, أَفْعَلَ, رَأَى et عَسَى', icon: 'عَسَى', rules: [
  r('Changer de couleur : اِفْعَلَّ', '<b>اِفْعَلَّ</b> exprime un changement de couleur : اِحْمَرَّ (rougir), اِصْفَرَّ (jaunir), اِخْضَرَّ (verdir), اِبْيَضَّ (blanchir).', 'اِخْضَرَّتِ الْأَرْضُ بَعْدَ الْمَطَرِ.', 'La terre a verdi après la pluie.'),
  r('Le verbe رَأَى', '<b>رَأَى</b> (voir) perd sa hamza au présent : <b>يَرَى</b>, أَرَى, تَرَى…', 'أَرَى الْقَمَرَ فِي السَّمَاءِ.', 'Je vois la lune dans le ciel.'),
  r('Peut-être : عَسَى', '<b>عَسَى</b> + أَنْ + présent = « il se peut que » (pour un espoir).', 'عَسَى أَنْ تَنْجَحَ.', 'Il se peut que tu réussisses.'),
], vocab: [v('اِحْمَرَّ', 'il a rougi', '🔴'), v('اِصْفَرَّ', 'il a jauni', '🟡'), v('اِخْضَرَّ', 'il a verdi', '🟢'), v('اِبْيَضَّ', 'il a blanchi', '⚪'), v('يَرَى', 'il voit', '👀'), v('عَسَى', 'il se peut que')],
sents: [s('اِخْضَرَّتِ الْأَرْضُ بَعْدَ الْمَطَرِ.', 'La terre a verdi après la pluie.'), s('اِصْفَرَّتْ أَوْرَاقُ الشَّجَرِ.', 'Les feuilles des arbres ont jauni.'), s('أَرَى الْقَمَرَ فِي السَّمَاءِ.', 'Je vois la lune dans le ciel.'), s('هَلْ تَرَى الْبَحْرَ؟', 'Vois-tu la mer ?'), s('عَسَى أَنْ تَنْجَحَ.', 'Il se peut que tu réussisses.')],
fills: [fq('Présent de « رَأَى » (je vois) :', '…… الْقَمَرَ.', 'أَرَى', 'أَرْأَى', 'رَأَيْتُ'), f('عَسَى أَنْ ……', 'تَنْجَحَ', 'تَنْجَحُ')],
qs: [qa('« Verdir » se dit…', 'اِخْضَرَّ', ['أَخْضَرُ', 'خُضْرَةٌ'])] });

T4.l13 = story4('w13', 'Leçon 13 — Histoire : les enfants d’Israël en Égypte', [
  s('سَكَنَ بَنُو إِسْرَائِيلَ فِي مِصْرَ بَعْدَ يُوسُفَ.', 'Les enfants d’Israël habitèrent l’Égypte après Youssouf.'),
  s('كَثُرَ عَدَدُهُمْ.', 'Leur nombre augmenta.'),
  s('كَانَ فِرْعَوْنُ مَلِكًا ظَالِمًا.', 'Pharaon était un roi injuste.'),
  s('جَعَلَ فِرْعَوْنُ بَنِي إِسْرَائِيلَ عَبِيدًا.', 'Pharaon fit des enfants d’Israël des esclaves.'),
  s('وَكَانَ يَقْتُلُ أَبْنَاءَهُمْ.', 'Et il tuait leurs fils.'),
  s('وَأَرَادَ اللهُ أَنْ يُنْقِذَهُمْ.', 'Mais Allah voulut les sauver.')],
  [v('فِرْعَوْنُ', 'Pharaon', '👑'), v('عَدَدٌ', 'un nombre'), v('كَثُرَ', 'il a augmenté'), v('عَبِيدٌ', 'des esclaves'), v('أَنْقَذَ', 'il a sauvé')],
  [q('Où vivaient les enfants d’Israël ?', 'en Égypte', ['à La Mecque', 'en Syrie']), q('Comment était Pharaon ?', 'injuste', ['juste', 'pauvre']), q('Que voulait Allah ?', 'les sauver', ['les punir', 'les disperser'])], 'فِرْعَوْنُ');

T4.l14 = lessonUnit({ id: 'w14', title: 'Leçon 14 — اِسْتَفْعَلَ, جَعَلَ, إِذَنْ et كَيْ', icon: 'كَيْ', rules: [
  r('اِسْتَفْعَلَ (approfondi)', 'Il exprime la <b>demande</b> (اِسْتَغْفَرَ) ou le fait de <b>trouver</b> une qualité : اِسْتَحْسَنَ (trouver bon). Nom d’action : <b>اِسْتِفْعَالٌ</b> (اِسْتِقْبَالٌ).', 'اِسْتَحْسَنَ الْمُدَرِّسُ جَوَابِي.', 'L’enseignant a trouvé ma réponse bonne.'),
  r('جَعَلَ, إِذَنْ, كَيْ', '<b>جَعَلَ</b> = rendre, faire de… (deux compléments).<br><b>إِذَنْ</b> = alors, dans ce cas (en réponse).<br><b>كَيْ / لِكَيْ</b> + présent avec fatha = « pour que ».', 'أَدْرُسُ كَيْ أَنْجَحَ.', 'J’étudie pour réussir.'),
], vocab: [v('اِسْتَحْسَنَ', 'il a trouvé bon', '👍'), v('اِسْتِقْبَالٌ', 'un accueil', '🙌'), v('جَعَلَ', 'il a rendu, fait de'), v('إِذَنْ', 'alors, dans ce cas'), v('كَيْ', 'pour que'), v('سَكَنٌ', 'un repos, un apaisement')],
sents: [s('اِسْتَحْسَنَ الْمُدَرِّسُ جَوَابِي.', 'L’enseignant a trouvé ma réponse bonne.'), s('جَعَلَ اللهُ اللَّيْلَ سَكَنًا.', 'Allah a fait de la nuit un repos.'), s('أَدْرُسُ كَيْ أَنْجَحَ.', 'J’étudie pour réussir.'), s('سَأَزُورُكَ غَدًا. إِذَنْ أَنْتَظِرُكَ.', 'Je te rendrai visite demain. — Alors je t’attendrai.')],
fills: [f('أَدْرُسُ كَيْ ……', 'أَنْجَحَ', 'أَنْجَحُ'), f('جَعَلَ اللهُ اللَّيْلَ ……', 'سَكَنًا', 'سَكَنٌ')] });

T4.l15 = lessonUnit({ id: 'w15', title: 'Leçon 15 — Le quadrilitère et le pronom de séparation', icon: 'هُمُ', rules: [
  r('Le nom d’action du verbe de 4 lettres', 'فَعْلَلَ → <b>فَعْلَلَةٌ</b> : تَرْجَمَ → تَرْجَمَةٌ • دَحْرَجَ → دَحْرَجَةٌ<br>ou <b>فِعْلَالٌ</b> : زَلْزَلَ → زِلْزَالٌ', 'التَّرْجَمَةُ عَمَلٌ صَعْبٌ.', 'La traduction est un travail difficile.'),
  r('Le pronom de séparation (ضَمِيرُ الْفَصْلِ)', 'Entre le sujet et un khabar <b>défini</b>, on met un pronom pour bien séparer et insister.', 'أُولَئِكَ هُمُ الْمُفْلِحُونَ.', 'Ce sont eux, ceux qui réussissent.'),
], vocab: [v('تَرْجَمَةٌ', 'une traduction', '🌐'), v('مُفْلِحُونَ', 'ceux qui réussissent', '🏆'), v('نَاجِحٌ', 'qui réussit'), v('ضَمِيرٌ', 'un pronom')],
sents: [s('التَّرْجَمَةُ عَمَلٌ صَعْبٌ.', 'La traduction est un travail difficile.'), s('اللهُ هُوَ الْغَفُورُ الرَّحِيمُ.', 'Allah, c’est Lui le Pardonneur, le Miséricordieux.'), s('أُولَئِكَ هُمُ الْمُفْلِحُونَ.', 'Ce sont eux, ceux qui réussissent.'), s('الْمُجْتَهِدُ هُوَ النَّاجِحُ.', 'Celui qui fait des efforts, c’est lui qui réussit.')],
fills: [f('أُولَئِكَ …… الْمُفْلِحُونَ.', 'هُمُ', 'هُوَ', 'هِيَ'), f('اللهُ …… الْغَفُورُ الرَّحِيمُ.', 'هُوَ', 'هُمْ', 'هِيَ')],
qs: [qa('Nom d’action de « تَرْجَمَ » ?', 'تَرْجَمَةٌ', ['مُتَرْجِمٌ', 'تَرْجِيمٌ'])] });

T4.l16 = story4('w16', 'Leçon 16 — Histoire : la naissance de Moussa', [
  s('وُلِدَ مُوسَى فِي زَمَنِ فِرْعَوْنَ.', 'Moussa naquit à l’époque de Pharaon.'),
  s('خَافَتْ أُمُّهُ عَلَيْهِ.', 'Sa mère eut peur pour lui.'),
  s('أَوْحَى اللهُ إِلَيْهَا أَنْ تَضَعَهُ فِي صُنْدُوقٍ وَتُلْقِيَهُ فِي النَّهْرِ.', 'Allah lui inspira de le mettre dans un coffre et de le jeter dans le fleuve.'),
  s('حَمَلَ النَّهْرُ الصُّنْدُوقَ إِلَى قَصْرِ فِرْعَوْنَ.', 'Le fleuve porta le coffre jusqu’au palais de Pharaon.'),
  s('قَالَتِ امْرَأَةُ فِرْعَوْنَ: لَا تَقْتُلُوهُ.', 'La femme de Pharaon dit : ne le tuez pas.'),
  s('رَدَّهُ اللهُ إِلَى أُمِّهِ كَيْ تَقَرَّ عَيْنُهَا.', 'Allah le rendit à sa mère pour qu’elle se réjouisse.')],
  [v('وُلِدَ', 'il est né', '👶'), v('خَافَ', 'il a eu peur', '😨'), v('صُنْدُوقٌ', 'un coffre', '📦'), v('نَهْرٌ', 'un fleuve', '🏞️'), v('قَصْرٌ', 'un palais', '🏰'), v('أَوْحَى', 'il a inspiré, révélé')],
  [q('Où la mère de Moussa l’a-t-elle mis ?', 'dans un coffre, sur le fleuve', ['dans une grotte', 'chez sa sœur']), q('Où le coffre est-il arrivé ?', 'au palais de Pharaon', ['à la mer', 'à Madyan']), q('Qui a dit « ne le tuez pas » ?', 'la femme de Pharaon', ['un soldat', 'la sœur de Moussa'])], 'مُوسَى');

T4.l17 = lessonUnit({ id: 'w17', title: 'Leçon 17 — Les pronoms (fin) : إِيَّاكَ…', icon: 'إِيَّاكَ', rules: [
  r('إِيَّا + pronom', 'Pour mettre l’accent sur le complément, on utilise <b>إِيَّا</b> + pronom :<br>إِيَّايَ (moi) • إِيَّاكَ (toi) • إِيَّاهُ (lui) • إِيَّاهَا (elle) • إِيَّانَا (nous) • إِيَّاهُمْ (eux)', 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ.', 'C’est Toi que nous adorons, et c’est Toi dont nous implorons l’aide.'),
  r('Tous les pronoms', '• isolés sujets : أَنَا، أَنْتَ، هُوَ…<br>• isolés compléments : إِيَّايَ، إِيَّاكَ…<br>• attachés : كِتَابِي، رَأَيْتُهُ، كَتَبْتُ…', 'أَعْطَيْتُكَ إِيَّاهُ.', 'Je te l’ai donné.'),
], vocab: [v('إِيَّايَ', 'moi (complément)'), v('إِيَّاكَ', 'toi (complément)'), v('إِيَّاهُ', 'lui (complément)'), v('إِيَّاهَا', 'elle (complément)'), v('إِيَّانَا', 'nous (complément)'), v('إِيَّاهُمْ', 'eux (complément)')],
sents: [s('إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ.', 'C’est Toi que nous adorons, et c’est Toi dont nous implorons l’aide.'), s('إِيَّاهُ أَعْنِي.', 'C’est lui que je veux dire.'), s('أَعْطَيْتُكَ إِيَّاهُ.', 'Je te l’ai donné.')],
fills: [fq('« C’est Toi que » nous adorons :', '…… نَعْبُدُ.', 'إِيَّاكَ', 'أَنْتَ', 'لَكَ')],
qs: [q('« إِيَّاكَ نَعْبُدُ » veut dire…', 'C’est Toi que nous adorons', ['Nous T’adorons parfois', 'Tu nous adores'])] });

T4.l18 = lessonUnit({ id: 'w18', title: 'Leçon 18 — Le complément absolu, « une fois », « la manière »', icon: 'فَرَحًا', rules: [
  r('Le complément absolu (الْمَفْعُولُ الْمُطْلَقُ)', 'On répète le <b>nom d’action</b> du verbe, au cas direct, pour insister : فَرِحْتُ <b>فَرَحًا</b> كَبِيرًا.', 'فَرِحْتُ فَرَحًا كَبِيرًا.', 'Je me suis énormément réjoui.'),
  r('Une fois, une manière', '• <b>اسْمُ الْمَرَّةِ</b> (une fois) — modèle <b>فَعْلَةٌ</b> : نَظَرَ نَظْرَةً (il a jeté un regard)<br>• <b>اسْمُ الْهَيْئَةِ</b> (la manière) — modèle <b>فِعْلَةٌ</b> : جَلَسَ جِلْسَةَ الْعَالِمِ (il s’est assis à la manière du savant)', 'قَرَأْتُ الْكِتَابَ قِرَاءَةً جَيِّدَةً.', 'J’ai bien lu le livre.'),
], vocab: [v('فَرَحٌ', 'la joie', '😄'), v('قِرَاءَةٌ', 'une lecture', '📖'), v('نَظْرَةٌ', 'un regard', '👀'), v('جَلْسَةٌ', 'une séance'), v('جِلْسَةٌ', 'une manière de s’asseoir'), v('ضَرْبٌ', 'un coup')],
sents: [s('فَرِحْتُ فَرَحًا كَبِيرًا.', 'Je me suis énormément réjoui.'), s('قَرَأْتُ الْكِتَابَ قِرَاءَةً جَيِّدَةً.', 'J’ai bien lu le livre.'), s('نَظَرَ إِلَيَّ نَظْرَةً.', 'Il m’a jeté un regard.'), s('جَلَسَ جِلْسَةَ الْعَالِمِ.', 'Il s’est assis à la manière du savant.')],
fills: [f('فَرِحْتُ …… كَبِيرًا.', 'فَرَحًا', 'فَرَحٌ', 'فَرِحًا'), f('قَرَأْتُ الْكِتَابَ …… جَيِّدَةً.', 'قِرَاءَةً', 'قِرَاءَةٌ')],
qs: [qa('« Un regard » (une fois) :', 'نَظْرَةٌ', ['نِظْرَةٌ', 'نَاظِرٌ'])] });

T4.l19 = story4('w19', 'Leçon 19 — Histoire : Moussa à Madyan', [
  s('كَبِرَ مُوسَى فِي قَصْرِ فِرْعَوْنَ.', 'Moussa grandit dans le palais de Pharaon.'),
  s('خَرَجَ مُوسَى مِنْ مِصْرَ خَائِفًا إِلَى مَدْيَنَ.', 'Moussa quitta l’Égypte, inquiet, pour Madyan.'),
  s('سَقَى لِلْمَرْأَتَيْنِ غَنَمَهُمَا.', 'Il abreuva le troupeau de deux femmes.'),
  s('تَزَوَّجَ مُوسَى إِحْدَاهُمَا.', 'Moussa épousa l’une d’elles.'),
  s('فِي الطَّرِيقِ رَأَى نَارًا عِنْدَ الْجَبَلِ.', 'En chemin, il vit un feu près de la montagne.'),
  s('كَلَّمَهُ اللهُ وَأَرْسَلَهُ إِلَى فِرْعَوْنَ.', 'Allah lui parla et l’envoya vers Pharaon.')],
  [v('سَقَى', 'il a abreuvé', '💧'), v('غَنَمٌ', 'un troupeau (moutons)', '🐑'), v('تَزَوَّجَ', 'il s’est marié', '💍'), v('طَرِيقٌ', 'un chemin', '🛤️'), v('كَلَّمَ', 'il a parlé à')],
  [q('Où Moussa est-il allé en quittant l’Égypte ?', 'à Madyan', ['à La Mecque', 'en Syrie']), q('Qu’a-t-il fait pour les deux femmes ?', 'il a abreuvé leur troupeau', ['il a construit leur maison', 'il les a ramenées en Égypte']), q('Qu’a-t-il vu près de la montagne ?', 'un feu', ['une chamelle', 'un puits'])], 'مَدْيَنُ');

T4.l20 = lessonUnit({ id: 'w20', title: 'Leçon 20 — Le complément de cause', icon: 'لِأَجْلِ', rules: [
  r('Pourquoi ? (الْمَفْعُولُ لِأَجْلِهِ)', 'Il explique <b>pourquoi</b> on fait l’action. C’est un nom d’action au <b>cas direct</b>.', 'قُمْتُ احْتِرَامًا لِلْمُدَرِّسِ.', 'Je me suis levé par respect pour l’enseignant.'),
], vocab: [v('احْتِرَامًا', 'par respect'), v('خَوْفًا', 'par peur', '😨'), v('حُبًّا', 'par amour', '❤️'), v('طَلَبًا', 'pour chercher'), v('رَغْبَةً', 'par désir'), v('أَجْرٌ', 'une récompense')],
sents: [s('قُمْتُ احْتِرَامًا لِلْمُدَرِّسِ.', 'Je me suis levé par respect pour l’enseignant.'), s('سَافَرْتُ طَلَبًا لِلْعِلْمِ.', 'J’ai voyagé pour chercher le savoir.'), s('صُمْتُ رَغْبَةً فِي الْأَجْرِ.', 'J’ai jeûné par désir de la récompense.'), s('هَرَبَ الْقِطُّ خَوْفًا مِنَ الْكَلْبِ.', 'Le chat s’est enfui par peur du chien.'), s('أَدْرُسُ الْعَرَبِيَّةَ حُبًّا لِلْقُرْآنِ.', 'J’étudie l’arabe par amour du Coran.')],
fills: [f('هَرَبَ الْقِطُّ …… مِنَ الْكَلْبِ.', 'خَوْفًا', 'خَوْفٌ', 'خَائِفٌ'), f('سَافَرْتُ …… لِلْعِلْمِ.', 'طَلَبًا', 'طَلَبٌ')] });

T4.l21 = lessonUnit({ id: 'w21', title: 'Leçon 21 — La précision (التَّمْيِيزُ)', icon: 'تَمْيِيزٌ', rules: [
  r('Préciser de quoi on parle', 'Un nom <b>indéfini</b> au <b>cas direct</b> qui précise :<br>• après un nombre : عِشْرُونَ <b>طَالِبًا</b><br>• après une mesure : كِيلُو <b>لَحْمًا</b><br>• après « plus » : هُوَ أَكْثَرُ مِنِّي <b>عِلْمًا</b> (il a plus de savoir que moi)', 'اِمْتَلَأَ الْكُوبُ مَاءً.', 'Le verre s’est rempli d’eau.'),
], vocab: [v('كِيلُو', 'un kilo', '⚖️'), v('لَحْمٌ', 'de la viande', '🥩'), v('أَكْثَرُ', 'plus'), v('اِمْتَلَأَ', 'il s’est rempli'), v('كُوبٌ', 'un verre', '🥛')],
sents: [s('اِمْتَلَأَ الْكُوبُ مَاءً.', 'Le verre s’est rempli d’eau.'), s('هُوَ أَكْثَرُ مِنِّي عِلْمًا.', 'Il a plus de savoir que moi.'), s('اِشْتَرَيْتُ كِيلُو لَحْمًا.', 'J’ai acheté un kilo de viande.'), s('فِي الْفَصْلِ عِشْرُونَ طَالِبًا.', 'Il y a vingt étudiants dans la classe.')],
fills: [f('اِمْتَلَأَ الْكُوبُ ……', 'مَاءً', 'مَاءٌ', 'الْمَاءُ'), f('هُوَ أَكْثَرُ مِنِّي ……', 'عِلْمًا', 'عِلْمٌ'), f('فِي الْفَصْلِ عِشْرُونَ ……', 'طَالِبًا', 'طُلَّابٍ')] });

T4.l22 = story4('w22', 'Leçon 22 — Histoire : Moussa, Pharaon et la mer', [
  s('ذَهَبَ مُوسَى وَأَخُوهُ هَارُونُ إِلَى فِرْعَوْنَ.', 'Moussa et son frère Haroun allèrent voir Pharaon.'),
  s('قَالَا لَهُ: أَرْسِلْ مَعَنَا بَنِي إِسْرَائِيلَ.', 'Ils lui dirent : laisse partir avec nous les enfants d’Israël.'),
  s('أَلْقَى مُوسَى عَصَاهُ فَإِذَا هِيَ حَيَّةٌ.', 'Moussa jeta son bâton, et voilà qu’il devint un serpent.'),
  s('رَفَضَ فِرْعَوْنُ وَتَكَبَّرَ.', 'Pharaon refusa et se montra orgueilleux.'),
  s('خَرَجَ مُوسَى بِقَوْمِهِ لَيْلًا فَتَبِعَهُمْ فِرْعَوْنُ.', 'Moussa partit de nuit avec son peuple, et Pharaon les poursuivit.'),
  s('ضَرَبَ مُوسَى الْبَحْرَ بِعَصَاهُ فَانْفَلَقَ.', 'Moussa frappa la mer de son bâton et elle se fendit.'),
  s('نَجَّى اللهُ مُوسَى وَمَنْ مَعَهُ وَأَغْرَقَ فِرْعَوْنَ.', 'Allah sauva Moussa et ceux qui étaient avec lui, et noya Pharaon.')],
  [v('عَصًا', 'un bâton', '🪵'), v('حَيَّةٌ', 'un serpent', '🐍'), v('رَفَضَ', 'il a refusé'), v('تَبِعَ', 'il a suivi'), v('اِنْفَلَقَ', 'il s’est fendu'), v('أَغْرَقَ', 'il a noyé', '🌊')],
  [q('Qui accompagnait Moussa chez Pharaon ?', 'son frère Haroun', ['sa mère', 'Youssouf']), q('Qu’est devenu le bâton de Moussa ?', 'un serpent', ['un arbre', 'une épée']), q('Qu’est-il arrivé à la mer ?', 'elle s’est fendue', ['elle s’est asséchée', 'elle a gelé'])], 'عَصًا');

T4.l23 = lessonUnit({ id: 'w23', title: 'Leçon 23 — L’état (الْحَالُ) approfondi', icon: 'حَالٌ', rules: [
  r('Le ḥâl peut être une phrase', '• un mot : جَاءَ الطِّفْلُ <b>ضَاحِكًا</b><br>• une phrase avec وَ : جَاءَ الطِّفْلُ <b>وَهُوَ يَضْحَكُ</b><br>• une phrase verbale : جَاءَ الطِّفْلُ <b>يَضْحَكُ</b>', 'دَخَلَ الْمُدَرِّسُ وَهُوَ يَبْتَسِمُ.', 'L’enseignant est entré en souriant.'),
  r('Le « maître » du ḥâl', 'Le ḥâl décrit un nom <b>défini</b> (صَاحِبُ الْحَالِ). Le ḥâl lui-même est <b>indéfini</b>.', 'رَجَعَ الْجُنُودُ مُنْتَصِرِينَ.', 'Les soldats sont revenus victorieux.'),
], vocab: [v('يَبْتَسِمُ', 'il sourit', '😊'), v('مُنْتَصِرٌ', 'victorieux', '🏆'), v('جُنُودٌ', 'des soldats', '💂'), v('وَحِيدًا', 'seul'), v('صَامِتًا', 'en silence', '🤫')],
sents: [s('دَخَلَ الْمُدَرِّسُ وَهُوَ يَبْتَسِمُ.', 'L’enseignant est entré en souriant.'), s('رَجَعَ الْجُنُودُ مُنْتَصِرِينَ.', 'Les soldats sont revenus victorieux.'), s('جَلَسَ الطَّالِبُ صَامِتًا.', 'L’étudiant s’est assis en silence.'), s('سَافَرَ أَخِي وَحِيدًا.', 'Mon frère a voyagé seul.'), s('جَاءَتِ الْبِنْتُ تَجْرِي.', 'La fille est arrivée en courant.')],
fills: [f('جَلَسَ الطَّالِبُ ……', 'صَامِتًا', 'صَامِتٌ', 'الصَّامِتُ'), f('رَجَعَ الْجُنُودُ ……', 'مُنْتَصِرِينَ', 'مُنْتَصِرُونَ'), fq('« en souriant » (phrase) :', 'دَخَلَ الْمُدَرِّسُ …… يَبْتَسِمُ.', 'وَهُوَ', 'لِأَنَّهُ', 'ثُمَّ')] });

/* Exercices en images (scènes écrites pour Alif) */
T4.l1.pics = [
  p('🧔 🧠', '', 'جَاءَ ذُو الْعِلْمِ.', 'جَاءَ ذَا الْعِلْمِ.', 'جَاءَ ذِي الْعِلْمِ.'),
  p('🧕 🧕 🧕@🕌', '', 'رَأَيْتُ الْمُسْلِمَاتِ فِي الْمَسْجِدِ.', 'رَأَيْتُ الْمُسْلِمَاتَ فِي الْمَسْجِدِ.', 'رَأَيْتُ الْمُسْلِمَاتُ فِي الْمَسْجِدِ.'),
  p('🕌 🕌 🕌', '', 'صَلَّيْتُ فِي مَسَاجِدَ كَثِيرَةٍ.', 'صَلَّيْتُ فِي مَسَاجِدٍ كَثِيرَةٍ.', 'صَلَّيْتُ فِي مَسَاجِدِ كَثِيرَةٍ.'),
];
T4.l2.pics = [
  p('👩 🧒>🪑', '', 'أَجْلَسَتِ الْأُمُّ طِفْلَهَا عَلَى الْكُرْسِيِّ.', 'جَلَسَتِ الْأُمُّ طِفْلَهَا عَلَى الْكُرْسِيِّ.', 'أَجْلَسَتِ الْأُمُّ طِفْلُهَا عَلَى الْكُرْسِيِّ.'),
  p('🧑‍🏫 🏫 ➡️ 🧑‍🎓', '', 'أَخْرَجَ الْمُدَرِّسُ الطَّالِبَ مِنَ الْفَصْلِ.', 'خَرَجَ الْمُدَرِّسُ الطَّالِبَ مِنَ الْفَصْلِ.', 'أَخْرَجَ الْمُدَرِّسُ الطَّالِبُ مِنَ الْفَصْلِ.'),
  p('🏆 😊', 'Ton succès m’a réjoui :', 'فَرَّحَنِي نَجَاحُكَ.', 'فَرِحَنِي نَجَاحُكَ.', 'فَرَّحَنِي نَجَاحَكَ.'),
];
T4.l5.pics = [
  p('🧑‍🎓 🧑‍🎓 🏅', '', 'شَارَكَ الطُّلَّابُ فِي الْمُسَابَقَةِ.', 'شَرَكَ الطُّلَّابُ فِي الْمُسَابَقَةِ.', 'شَارَكَ الطُّلَّابَ فِي الْمُسَابَقَةِ.'),
  p('🧑‍🏫 💬 🧑‍🎓 🧑‍🎓', '', 'حَاوَرَ الْمُدَرِّسُ الطُّلَّابَ.', 'حَاوَرَ الْمُدَرِّسَ الطُّلَّابُ.', 'حَوَرَ الْمُدَرِّسُ الطُّلَّابَ.'),
  p('🚆 ⏰ ❓', 'Le train sera peut-être en retard :', 'قَدْ يَتَأَخَّرُ الْقِطَارُ.', 'قَدْ تَأَخَّرَ الْقِطَارُ.', 'قَدْ يَتَأَخَّرَ الْقِطَارُ.'),
];
T4.l6.pics = [
  p('💧 🤲', 'Tu as fait tes ablutions pour la prière :', 'تَوَضَّأْتُ لِلصَّلَاةِ.', 'وَضَّأْتُ لِلصَّلَاةِ.', 'تَوَضَّأَ لِلصَّلَاةِ.'),
  p('🧑‍🎓 ➡️ 🟩', '', 'تَقَدَّمَ الطَّالِبُ إِلَى السَّبُّورَةِ.', 'تَأَخَّرَ الطَّالِبُ إِلَى السَّبُّورَةِ.', 'تَقَدَّمَ الطَّالِبَ إِلَى السَّبُّورَةِ.'),
  p('⏰ 🧑‍🎓', '', 'تَأَخَّرَ الطَّالِبُ.', 'تَقَدَّمَ الطَّالِبُ.', 'أَخَّرَ الطَّالِبُ.'),
  p('🕊️', '', 'نَحْنُ الْمُسْلِمِينَ نُحِبُّ السَّلَامَ.', 'نَحْنُ الْمُسْلِمُونَ نُحِبُّ السَّلَامُ.', 'نَحْنُ الْمُسْلِمِينَ يُحِبُّ السَّلَامَ.'),
];
T4.l8.pics = [
  p('🏘️ 🤝', '', 'تَعَاوَنَ الْجِيرَانُ.', 'عَاوَنَ الْجِيرَانُ.', 'تَعَاوَنَ الْجِيرَانَ.'),
  p('🏃 🏃 🏟️', '', 'تَسَابَقَ الْأَوْلَادُ فِي الْمَلْعَبِ.', 'سَبَقَ الْأَوْلَادُ فِي الْمَلْعَبِ.', 'تَسَابَقَ الْأَوْلَادَ فِي الْمَلْعَبِ.'),
  p('🙋 🤝 🛒', 'Vous vous êtes rencontrés au marché :', 'تَقَابَلْنَا فِي السُّوقِ.', 'قَابَلْنَا فِي السُّوقِ.', 'تَقَابَلْنَا فِي السُّوقُ.'),
];
T4.l9.pics = [
  p('🚪 🔓', '', 'اِنْفَتَحَ الْبَابُ.', 'اِنْفَتَحَ الْبَابَ.', 'فَتَحَ الْبَابُ.'),
  p('💡 ⚡ ❌', '', 'اِنْقَطَعَتِ الْكَهْرَبَاءُ.', 'اِنْقَطَعَ الْكَهْرَبَاءُ.', 'قَطَعَتِ الْكَهْرَبَاءُ.'),
  p('🚆 💨', '', 'اِنْطَلَقَ الْقِطَارُ.', 'اِنْطَلَقَ الْقِطَارَ.', 'طَلَقَ الْقِطَارُ.'),
  p('🌧️ 🏠', 'S’il n’y avait pas eu la pluie, nous serions sortis :', 'لَوْلَا الْمَطَرُ لَخَرَجْنَا.', 'لَوْلَا الْمَطَرَ لَخَرَجْنَا.', 'لَوْ الْمَطَرُ لَخَرَجْنَا.'),
];
T4.l11.pics = [
  p('🧑‍🎓 🧑‍🎓 🎧', '', 'اِسْتَمَعَ الطُّلَّابُ إِلَى الدَّرْسِ.', 'سَمِعَ الطُّلَّابُ إِلَى الدَّرْسِ.', 'اِسْتَمَعَ الطُّلَّابَ إِلَى الدَّرْسِ.'),
  p('⏳ 🙋', 'Tu l’as attendu une heure :', 'اِنْتَظَرْتُكَ سَاعَةً.', 'نَظَرْتُكَ سَاعَةً.', 'اِنْتَظَرْتُكَ سَاعَةٌ.'),
  p('🚪 🔓 🧑', 'Tu ouvres la porte… surprise !', 'فَتَحْتُ الْبَابَ فَإِذَا صَدِيقِي أَمَامِي.', 'فَتَحْتُ الْبَابَ فَإِذَا صَدِيقَيْ أَمَامِي.', 'فَتَحْتُ الْبَابُ فَإِذَا صَدِيقِي أَمَامِي.'),
];
T4.l12.pics = [
  p('🌧️ ➡️ 🌱', '', 'اِخْضَرَّتِ الْأَرْضُ بَعْدَ الْمَطَرِ.', 'اِصْفَرَّتِ الْأَرْضُ بَعْدَ الْمَطَرِ.', 'اِخْضَرَّ الْأَرْضُ بَعْدَ الْمَطَرِ.'),
  p('🍂', '', 'اِصْفَرَّتْ أَوْرَاقُ الشَّجَرِ.', 'اِخْضَرَّتْ أَوْرَاقُ الشَّجَرِ.', 'اِصْفَرَّ أَوْرَاقُ الشَّجَرِ.'),
  p('👀 🌙', 'Tu vois la lune :', 'أَرَى الْقَمَرَ فِي السَّمَاءِ.', 'أَرْأَى الْقَمَرَ فِي السَّمَاءِ.', 'أَرَى الْقَمَرُ فِي السَّمَاءِ.'),
  p('🙋 💬 👦 🌊', 'Tu lui demandes s’il voit la mer :', 'هَلْ تَرَى الْبَحْرَ؟', 'هَلْ تَرْأَى الْبَحْرَ؟', 'هَلْ يَرَى الْبَحْرَ؟'),
];
T4.l14.pics = [
  p('📚 ➡️ 🏆', 'Tu étudies pour réussir :', 'أَدْرُسُ كَيْ أَنْجَحَ.', 'أَدْرُسُ كَيْ أَنْجَحُ.', 'أَدْرُسُ كَيْ نَجَحْتُ.'),
  p('🧑‍🏫 👍 📝', '', 'اِسْتَحْسَنَ الْمُدَرِّسُ جَوَابِي.', 'حَسُنَ الْمُدَرِّسُ جَوَابِي.', 'اِسْتَحْسَنَ الْمُدَرِّسَ جَوَابِي.'),
  p('🌙 😴', '', 'جَعَلَ اللهُ اللَّيْلَ سَكَنًا.', 'جَعَلَ اللهُ اللَّيْلُ سَكَنًا.', 'جَعَلَ اللهُ اللَّيْلَ سَكَنٌ.'),
];
T4.l15.pics = [
  p('🌐 📄 😓', '', 'التَّرْجَمَةُ عَمَلٌ صَعْبٌ.', 'التَّرْجَمَةُ عَمَلًا صَعْبًا.', 'التَّرْجَمَةَ عَمَلٌ صَعْبٌ.'),
  p('💪 🏆', '', 'الْمُجْتَهِدُ هُوَ النَّاجِحُ.', 'الْمُجْتَهِدُ هِيَ النَّاجِحُ.', 'الْمُجْتَهِدَ هُوَ النَّاجِحُ.'),
];
T4.l17.pics = [
  p('🙋 🎁 📖', 'Tu lui as donné le livre :', 'أَعْطَيْتُكَ إِيَّاهُ.', 'أَعْطَيْتُكَ إِيَّاهَا.', 'أَعْطَيْتُكَ إِيَّايَ.'),
];
T4.l18.pics = [
  p('🙋 😄', 'Tu t’es beaucoup réjoui :', 'فَرِحْتُ فَرَحًا كَبِيرًا.', 'فَرِحْتُ فَرَحٌ كَبِيرٌ.', 'فَرِحْتُ فَرَحًا كَبِيرٌ.'),
  p('📖 👍', 'Tu as bien lu le livre :', 'قَرَأْتُ الْكِتَابَ قِرَاءَةً جَيِّدَةً.', 'قَرَأْتُ الْكِتَابَ قِرَاءَةٌ جَيِّدَةٌ.', 'قَرَأْتُ الْكِتَابُ قِرَاءَةً جَيِّدَةً.'),
  p('👀', 'Il t’a jeté un regard :', 'نَظَرَ إِلَيَّ نَظْرَةً.', 'نَظَرَ إِلَيَّ نَظْرَةٌ.', 'نَظَرَ إِلَيَّ نَظَرًا نَظْرَةً.'),
];
T4.l20.pics = [
  p('🐱 🏃 🐶', '', 'هَرَبَ الْقِطُّ خَوْفًا مِنَ الْكَلْبِ.', 'هَرَبَ الْقِطُّ خَوْفٌ مِنَ الْكَلْبِ.', 'هَرَبَ الْكَلْبُ خَوْفًا مِنَ الْقِطِّ.'),
  p('🧑‍🏫 🧍', 'Tu t’es levé par respect pour le professeur :', 'قُمْتُ احْتِرَامًا لِلْمُدَرِّسِ.', 'قُمْتُ احْتِرَامٌ لِلْمُدَرِّسِ.', 'قُمْتُ احْتِرَامًا لِلْمُدَرِّسُ.'),
  p('✈️ 📚', 'Tu as voyagé pour chercher la science :', 'سَافَرْتُ طَلَبًا لِلْعِلْمِ.', 'سَافَرْتُ طَلَبٌ لِلْعِلْمِ.', 'سَافَرْتُ طَلَبًا لِلْعِلْمُ.'),
];
T4.l21.pics = [
  p('🥛 💧', '', 'اِمْتَلَأَ الْكُوبُ مَاءً.', 'اِمْتَلَأَ الْكُوبُ مَاءٌ.', 'اِمْتَلَأَ الْكُوبَ مَاءً.'),
  p('⚖️ 🥩', 'Tu as acheté un kilo de viande :', 'اِشْتَرَيْتُ كِيلُو لَحْمًا.', 'اِشْتَرَيْتُ كِيلُو لَحْمٌ.', 'اِشْتَرَيْتُ كِيلُو لَحْمٍ.'),
  p('🧑‍🎓*10 🧑‍🎓*10', 'كَمْ طَالِبًا فِي الْفَصْلِ؟', 'فِي الْفَصْلِ عِشْرُونَ طَالِبًا.', 'فِي الْفَصْلِ عِشْرُونَ طُلَّابًا.', 'فِي الْفَصْلِ عِشْرِينَ طَالِبًا.'),
];
T4.l23.pics = [
  p('🧑‍🏫 😊 🚪', '', 'دَخَلَ الْمُدَرِّسُ وَهُوَ يَبْتَسِمُ.', 'دَخَلَ الْمُدَرِّسُ وَهِيَ تَبْتَسِمُ.', 'دَخَلَ الْمُدَرِّسُ وَهُوَ يَبْتَسِمَ.'),
  p('💂 💂 🏆', '', 'رَجَعَ الْجُنُودُ مُنْتَصِرِينَ.', 'رَجَعَ الْجُنُودُ مُنْتَصِرُونَ.', 'رَجَعَ الْجُنُودَ مُنْتَصِرِينَ.'),
  p('🧑‍🎓 🤫', '', 'جَلَسَ الطَّالِبُ صَامِتًا.', 'جَلَسَ الطَّالِبُ صَامِتٌ.', 'جَلَسَ الطَّالِبَ صَامِتًا.'),
  p('🧳 ✈️ 👦', 'Ton frère a voyagé seul :', 'سَافَرَ أَخِي وَحِيدًا.', 'سَافَرَ أَخِي وَحِيدٌ.', 'سَافَرَ أَخِي وَحِيدِ.'),
];
T4.l4.pics = [
  p('🏙️ 🏢 🏢', 'Quelle phrase de l’histoire va avec l’image ?', 'كَانَتْ عَادٌ قَوْمًا أَقْوِيَاءَ يَبْنُونَ الْبُيُوتَ الْعَالِيَةَ.', 'وَنَجَّى اللهُ هُودًا وَالَّذِينَ آمَنُوا مَعَهُ.', 'أَرْسَلَ اللهُ هُودًا إِلَى قَوْمِ عَادٍ.'),
  p('🌬️ 🌙*7', 'Quelle phrase de l’histoire va avec l’image ?', 'فَأَرْسَلَ اللهُ عَلَيْهِمْ رِيحًا شَدِيدَةً سَبْعَ لَيَالٍ.', 'قَالُوا: مَنْ أَشَدُّ مِنَّا قُوَّةً؟', 'كَانَتْ عَادٌ قَوْمًا أَقْوِيَاءَ يَبْنُونَ الْبُيُوتَ الْعَالِيَةَ.'),
];
T4.l7.pics = [
  p('⛰️ ⛏️ 🏠', 'Quelle phrase de l’histoire va avec l’image ?', 'كَانَ قَوْمُ ثَمُودَ يَنْحِتُونَ الْبُيُوتَ فِي الْجِبَالِ.', 'طَلَبُوا مِنْهُ آيَةً.', 'أَرْسَلَ اللهُ صَالِحًا إِلَى قَوْمِ ثَمُودَ.'),
  p('🐪', 'Quelle phrase de l’histoire va avec l’image ?', 'فَجَعَلَ اللهُ لَهُمُ النَّاقَةَ آيَةً.', 'أَرْسَلَ اللهُ صَالِحًا إِلَى قَوْمِ ثَمُودَ.', 'طَلَبُوا مِنْهُ آيَةً.'),
  p('🐪', 'مَا هَذِهِ؟', 'هَذِهِ نَاقَةٌ.', 'هَذَا نَاقَةٌ.', 'هَذِهِ جَمَلٌ.'),
];
T4.l10.pics = [
  p('🐪 💧', 'Quelle phrase de l’histoire va avec l’image ?', 'كَانَتِ النَّاقَةُ تَشْرَبُ يَوْمًا وَيَشْرَبُونَ يَوْمًا.', 'وَنَجَّى اللهُ صَالِحًا وَالْمُؤْمِنِينَ.', 'فَأَخَذَتْهُمُ الصَّيْحَةُ.'),
  p('📢', 'Quelle phrase de l’histoire va avec l’image ?', 'فَأَخَذَتْهُمُ الصَّيْحَةُ.', 'كَانَتِ النَّاقَةُ تَشْرَبُ يَوْمًا وَيَشْرَبُونَ يَوْمًا.', 'قَالَ صَالِحٌ: تَمَتَّعُوا فِي دَارِكُمْ ثَلَاثَةَ أَيَّامٍ.'),
  p('📅*3', 'Quelle phrase de l’histoire va avec l’image ?', 'قَالَ صَالِحٌ: تَمَتَّعُوا فِي دَارِكُمْ ثَلَاثَةَ أَيَّامٍ.', 'كَانَتِ النَّاقَةُ تَشْرَبُ يَوْمًا وَيَشْرَبُونَ يَوْمًا.', 'وَنَجَّى اللهُ صَالِحًا وَالْمُؤْمِنِينَ.'),
];
T4.l13.pics = [
  p('👥 👥 👥 ➕', 'Quelle phrase de l’histoire va avec l’image ?', 'كَثُرَ عَدَدُهُمْ.', 'وَأَرَادَ اللهُ أَنْ يُنْقِذَهُمْ.', 'جَعَلَ فِرْعَوْنُ بَنِي إِسْرَائِيلَ عَبِيدًا.'),
  p('👑', 'Quelle phrase de l’histoire va avec l’image ?', 'كَانَ فِرْعَوْنُ مَلِكًا ظَالِمًا.', 'سَكَنَ بَنُو إِسْرَائِيلَ فِي مِصْرَ بَعْدَ يُوسُفَ.', 'كَثُرَ عَدَدُهُمْ.'),
];
T4.l16.pics = [
  p('📦@🏞️', 'Quelle phrase de l’histoire va avec l’image ?', 'أَوْحَى اللهُ إِلَيْهَا أَنْ تَضَعَهُ فِي صُنْدُوقٍ وَتُلْقِيَهُ فِي النَّهْرِ.', 'وُلِدَ مُوسَى فِي زَمَنِ فِرْعَوْنَ.', 'خَافَتْ أُمُّهُ عَلَيْهِ.'),
  p('🏞️ ➡️ 🏰', 'Quelle phrase de l’histoire va avec l’image ?', 'حَمَلَ النَّهْرُ الصُّنْدُوقَ إِلَى قَصْرِ فِرْعَوْنَ.', 'قَالَتِ امْرَأَةُ فِرْعَوْنَ: لَا تَقْتُلُوهُ.', 'رَدَّهُ اللهُ إِلَى أُمِّهِ كَيْ تَقَرَّ عَيْنُهَا.'),
  p('📦', 'مَا هَذَا؟', 'هَذَا صُنْدُوقٌ.', 'هَذِهِ صُنْدُوقٌ.', 'هَذَا نَهْرٌ.'),
];
T4.l19.pics = [
  p('🐑 💧', 'Quelle phrase de l’histoire va avec l’image ?', 'سَقَى لِلْمَرْأَتَيْنِ غَنَمَهُمَا.', 'خَرَجَ مُوسَى مِنْ مِصْرَ خَائِفًا إِلَى مَدْيَنَ.', 'فِي الطَّرِيقِ رَأَى نَارًا عِنْدَ الْجَبَلِ.'),
  p('🔥 ⛰️', 'Quelle phrase de l’histoire va avec l’image ?', 'فِي الطَّرِيقِ رَأَى نَارًا عِنْدَ الْجَبَلِ.', 'سَقَى لِلْمَرْأَتَيْنِ غَنَمَهُمَا.', 'تَزَوَّجَ مُوسَى إِحْدَاهُمَا.'),
  p('💍', 'Quelle phrase de l’histoire va avec l’image ?', 'تَزَوَّجَ مُوسَى إِحْدَاهُمَا.', 'خَرَجَ مُوسَى مِنْ مِصْرَ خَائِفًا إِلَى مَدْيَنَ.', 'كَلَّمَهُ اللهُ وَأَرْسَلَهُ إِلَى فِرْعَوْنَ.'),
];
T4.l22.pics = [
  p('🪵 ➡️ 🐍', 'Quelle phrase de l’histoire va avec l’image ?', 'أَلْقَى مُوسَى عَصَاهُ فَإِذَا هِيَ حَيَّةٌ.', 'قَالَا لَهُ: أَرْسِلْ مَعَنَا بَنِي إِسْرَائِيلَ.', 'خَرَجَ مُوسَى بِقَوْمِهِ لَيْلًا فَتَبِعَهُمْ فِرْعَوْنُ.'),
  p('🌊 🪵', 'Quelle phrase de l’histoire va avec l’image ?', 'ضَرَبَ مُوسَى الْبَحْرَ بِعَصَاهُ فَانْفَلَقَ.', 'أَلْقَى مُوسَى عَصَاهُ فَإِذَا هِيَ حَيَّةٌ.', 'ذَهَبَ مُوسَى وَأَخُوهُ هَارُونُ إِلَى فِرْعَوْنَ.'),
  p('🐍', 'مَا هَذِهِ؟', 'هَذِهِ حَيَّةٌ.', 'هَذَا حَيَّةٌ.', 'هَذِهِ عَصًا.'),
];

(function () {
  const L = T4, E = examUnit;
  const storiesT3 = [T3.l2, T3.l5, T3.l8, T3.l11, T3.l14, T3.l17, T3.l20, T3.l23, T3.l26, T3.l29, T3.l32, T3.l35, T3.l39];
  const l3 = reviewUnit('w3', 'Leçon 3 — Révision : le vocabulaire des histoires', storiesT3, '📚');
  l3.slides[1] = { kind: 'examples', title: 'Vocabulaire des histoires', get items() { return sample(storiesT3.flatMap(u => u.vocab || []), 12); } };
  MODULES.push(tomeModule('tome4', 'Tome 4 de Médine', '23 leçons : syntaxe avancée et histoires de Houd, Sâlih et Moussa', 'مُوسَى', 'teal', [
    L.l1, L.l2, l3, L.l4, L.l5, E('wx1', 'Examen 1 (leçons 1 à 5)', [L.l1, L.l2, L.l4, L.l5]),
    L.l6, L.l7, L.l8, E('wx2', 'Examen 2 (leçons 6 à 8)', [L.l6, L.l7, L.l8]),
    L.l9, L.l10, L.l11, E('wx3', 'Examen 3 (leçons 9 à 11)', [L.l9, L.l10, L.l11]),
    L.l12, L.l13, L.l14, E('wx4', 'Examen 4 (leçons 12 à 14)', [L.l12, L.l13, L.l14]),
    L.l15, L.l16, L.l17, E('wx5', 'Examen 5 (leçons 15 à 17)', [L.l15, L.l16, L.l17]),
    L.l18, L.l19, L.l20, E('wx6', 'Examen 6 (leçons 18 à 20)', [L.l18, L.l19, L.l20]),
    L.l21, L.l22, L.l23, E('wx7', 'Examen 7 (leçons 21 à 23)', [L.l21, L.l22, L.l23]),
    E('wxf', 'Examen final du Tome 4', Object.values(L)),
  ]));
})();
