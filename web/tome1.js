/* Tome 1 — leçons 7 à 39 (contenu écrit pour Alif, d’après le sommaire du Tome 1) */
'use strict';
addTr([
  { ar: 'اسْمُكَ', tr: 'smouka' }, { ar: 'اسْمُكِ', tr: 'smouki' }, { ar: 'اسْمُهُ', tr: 'smouhou' }, { ar: 'اِسْمِي', tr: 'ismî' },
  { ar: 'لِلَّهِ', tr: 'lillâhi' }, { ar: 'ذَانِكَ', tr: 'dhânika' }, { ar: 'تَانِكَ', tr: 'tânika' }, { ar: 'اِثْنَانِ', tr: 'ithnâni' },
  { ar: 'اثْنَانِ', tr: 'thnâni' }, { ar: 'اِمْرَأَةٌ', tr: 'imra’atoun' }, { ar: 'الْمَرْأَةُ', tr: 'al-mar’atou' }, { ar: 'اِبْنٌ', tr: 'ibnoun' },
]);

const T1 = {};
T1.l7 = lessonUnit({ id: 't7', title: 'Leçon 7 — L’annexion (الإِضَافَةُ)', icon: 'كِتَابُ', rules: [
  r('« Le livre de… »', 'Pour dire « le livre de Mohammed », on met les deux noms côte à côte : <b>كِتَابُ مُحَمَّدٍ</b>.<br>• Le 1er nom perd <b>ال</b> et le <b>tanwin</b>.<br>• Le 2e nom prend la <b>kasra</b> ـِ / ـٍ (cas indirect).', 'كِتَابُ مُحَمَّدٍ', 'le livre de Mohammed'),
  r('Les trois cas (الإِعْرَابُ)', 'La dernière voyelle d’un nom change selon son rôle :<br>• <b>ـُ</b> sujet : مَرْفُوعٌ<br>• <b>ـَ</b> complément direct : مَنْصُوبٌ<br>• <b>ـِ</b> après une préposition ou un nom annexé : مَجْرُورٌ', 'فِي بَيْتِ الْمُدَرِّسِ', 'dans la maison de l’enseignant'),
], vocab: [v('اِسْمٌ', 'un nom', '🏷️'), v('اِبْنٌ', 'un fils'), v('عَمٌّ', 'un oncle (paternel)'), v('خَالٌ', 'un oncle (maternel)'), v('مُهَنْدِسٌ', 'un ingénieur', '👷'), v('شَارِعٌ', 'une rue', '🛣️'), v('تَحْتَ', 'sous', '⤵️'), v('هُنَاكَ', 'là-bas'), v('مُدَرِّسٌ', 'un enseignant', '👨‍🏫'), v('مُدِيرٌ', 'un directeur', '🤵'), v('إِمَامٌ', 'un imam', '👳'), v('سَيَّارَةٌ', 'une voiture', '🚗'), v('غُرْفَةٌ', 'une chambre', '🛏️'), v('دَرْسٌ', 'une leçon', '📝'), v('أُسْتَاذٌ', 'un professeur'), v('مِفْتَاحٌ', 'une clé', '🔑')],
sents: [s('اِسْمُ الْمُدَرِّسِ حَامِدٌ.', 'Le nom de l’enseignant est Hamid.'), s('سَيَّارَةُ الْمُهَنْدِسِ فِي الشَّارِعِ.', 'La voiture de l’ingénieur est dans la rue.'), s('الْكَلْبُ تَحْتَ السَّيَّارَةِ.', 'Le chien est sous la voiture.'), s('اِبْنُ خَالِدٍ فِي الْمَدْرَسَةِ.', 'Le fils de Khaled est à l’école.'), s('مَا اسْمُ الطَّالِبِ؟', 'Quel est le nom de l’étudiant ?'), s('كِتَابُ مُحَمَّدٍ جَدِيدٌ.', 'Le livre de Mohammed est neuf.'), s('بَيْتُ الْمُدَرِّسِ كَبِيرٌ.', 'La maison de l’enseignant est grande.'), s('أَيْنَ مِفْتَاحُ الْبَيْتِ؟', 'Où est la clé de la maison ?'), s('مِفْتَاحُ الْبَيْتِ فِي الْحَقِيبَةِ.', 'La clé de la maison est dans le sac.'), s('هَذَا بَابُ الْمَسْجِدِ.', 'Ceci est la porte de la mosquée.'), s('مَنْ إِمَامُ الْمَسْجِدِ؟', 'Qui est l’imam de la mosquée ?'), s('قَلَمُ الطَّالِبِ عَلَى الْمَكْتَبِ.', 'Le stylo de l’étudiant est sur le bureau.')],
fills: [f('…… الْمُدَرِّسِ حَامِدٌ.', 'اِسْمُ', 'الِاسْمُ', 'اِسْمٌ'), f('الْكَلْبُ …… السَّيَّارَةِ.', 'تَحْتَ', 'مَنْ', 'هَذَا'), f('سَيَّارَةُ …… فِي الشَّارِعِ.', 'الْمُهَنْدِسِ', 'الْمُهَنْدِسُ', 'مُهَنْدِسٌ'), f('هَذَا كِتَابُ ……', 'مُحَمَّدٍ', 'مُحَمَّدٌ', 'مُحَمَّدًا'), f('…… الطَّالِبِ عَلَى الْمَكْتَبِ.', 'قَلَمُ', 'الْقَلَمُ', 'قَلَمٌ'), f('أَيْنَ مِفْتَاحُ ……؟', 'الْبَيْتِ', 'الْبَيْتُ', 'بَيْتٌ'), f('هَذَا بَابُ ……', 'الْمَسْجِدِ', 'الْمَسْجِدُ', 'الْمَسْجِدَ'), f('…… الْمُدَرِّسِ كَبِيرٌ.', 'بَيْتُ', 'الْبَيْتُ', 'بَيْتٌ')],
qs: [q('Dans « كِتَابُ مُحَمَّدٍ », pourquoi كِتَابُ n’a-t-il ni ال ni tanwin ?', 'C’est le 1er nom d’une annexion', ['C’est un nom propre', 'C’est un verbe'])],
pic: { kinds: ['tap'], n: 2, scenes: 5 }, pics: [
  p('📖 👦|حَامِدٌ', 'كِتَابُ مَنْ هَذَا؟', 'هَذَا كِتَابُ حَامِدٍ.', 'هَذَا كِتَابٌ حَامِدٌ.', 'هَذَا الْكِتَابُ حَامِدٍ.'),
  p('✏️ 🧑‍🎓|الطَّالِبُ', 'قَلَمُ مَنْ هَذَا؟', 'هَذَا قَلَمُ الطَّالِبِ.', 'هَذَا قَلَمُ الطَّالِبُ.', 'هَذَا الْقَلَمُ الطَّالِبِ.'),
  p('🔑 🏠', '', 'هَذَا مِفْتَاحُ الْبَيْتِ.', 'هَذَا مِفْتَاحٌ الْبَيْتُ.', 'هَذَا الْمِفْتَاحُ بَيْتٌ.'),
  p('🚪 🕌', '', 'هَذَا بَابُ الْمَسْجِدِ.', 'هَذَا بَابٌ الْمَسْجِدِ.', 'هَذَا الْبَابُ الْمَسْجِدُ.'),
  p('🐶<🚗', 'أَيْنَ الْكَلْبُ؟', 'الْكَلْبُ تَحْتَ السَّيَّارَةِ.', 'الْكَلْبُ عَلَى السَّيَّارَةِ.', 'الْكَلْبُ تَحْتَ السَّيَّارَةُ.'),
  p('🚗>🛣️ 👷|الْمُهَنْدِسُ', 'أَيْنَ سَيَّارَةُ الْمُهَنْدِسِ؟', 'سَيَّارَةُ الْمُهَنْدِسِ فِي الشَّارِعِ.', 'سَيَّارَةُ الْمُهَنْدِسُ فِي الشَّارِعِ.', 'السَّيَّارَةُ الْمُهَنْدِسِ فِي الشَّارِعِ.'),
  p('🎒<🗄️ 👨‍🏫|الْمُدَرِّسُ', 'أَيْنَ حَقِيبَةُ الْمُدَرِّسِ؟', 'حَقِيبَةُ الْمُدَرِّسِ تَحْتَ الْمَكْتَبِ.', 'حَقِيبَةُ الْمُدَرِّسِ عَلَى الْمَكْتَبِ.', 'الْحَقِيبَةُ الْمُدَرِّسُ تَحْتَ الْمَكْتَبِ.'),
] });

T1.l8 = lessonUnit({ id: 't8', title: 'Leçon 8 — Appeler quelqu’un : يَا', icon: 'يَا', rules: [
  r('Ô … ! : يَا', 'Pour appeler quelqu’un, on dit <b>يَا</b> + le nom. Le nom appelé perd le tanwin et garde <b>une seule damma</b> :<br>مُحَمَّدٌ → <b>يَا مُحَمَّدُ</b>', 'يَا مُحَمَّدُ، تَعَالَ.', 'Mohammed, viens !'),
  r('Avec un nom commun', 'On n’utilise pas ال après يَا : <b>يَا أُسْتَاذُ</b> (Monsieur le professeur), <b>يَا شَيْخُ</b>.', 'يَا أُسْتَاذُ، أَيْنَ الْكِتَابُ؟', 'Professeur, où est le livre ?'),
], vocab: [v('دُكْتُورٌ', 'un docteur', '🧑‍⚕️'), v('رَجُلٌ', 'un homme', '👨'), v('يَا', 'ô (pour appeler)', '📣'), v('تَعَالَ', 'viens !', '👋'), v('اِجْلِسْ', 'assieds-toi !', '🪑'), v('اُدْخُلْ', 'entre !', '🚪'), v('شُكْرًا', 'merci', '🙏'), v('عَفْوًا', 'de rien', '🙂'), v('شَيْخٌ', 'un cheikh, un vieil homme', '👴'), v('صَدِيقٌ', 'un ami', '🤝')],
sents: [s('يَا دُكْتُورُ، أَنَا مَرِيضٌ.', 'Docteur, je suis malade.'), s('يَا رَجُلُ، اُدْخُلْ.', 'Monsieur, entrez.'), s('يَا مُحَمَّدُ، تَعَالَ.', 'Mohammed, viens !'), s('يَا حَامِدُ، اِجْلِسْ.', 'Hamid, assieds-toi.'), s('يَا يَاسِرُ، اُدْخُلْ.', 'Yasser, entre.'), s('السَّلَامُ عَلَيْكُمْ يَا شَيْخُ.', 'Que la paix soit sur vous, cheikh.'), s('شُكْرًا يَا خَالِدُ.', 'Merci Khaled.'), s('يَا أُسْتَاذُ، أَيْنَ الْكِتَابُ؟', 'Professeur, où est le livre ?')],
fills: [f('يَا …… ، اُدْخُلْ.', 'رَجُلُ', 'الرَّجُلُ', 'رَجُلٌ'), f('يَا …… ، أَنَا مَرِيضٌ.', 'دُكْتُورُ', 'دُكْتُورٌ', 'الدُّكْتُورُ'), f('يَا …… ، تَعَالَ.', 'مُحَمَّدُ', 'مُحَمَّدٌ', 'مُحَمَّدٍ'), f('…… حَامِدُ، اِجْلِسْ.', 'يَا', 'مَا', 'مَنْ'), f('يَا …… ، أَيْنَ الْكِتَابُ؟', 'أُسْتَاذُ', 'الْأُسْتَاذُ', 'أُسْتَاذٌ'), f('شُكْرًا يَا ……', 'خَالِدُ', 'خَالِدٌ', 'خَالِدٍ')],
qs: [qa('Quel mot sert à appeler quelqu’un ?', 'يَا', ['مَا', 'مَنْ', 'فِي'])],
pic: { fem: false, far: true, kinds: ['tap', 'what'] }, pics: [
  p('👴|شَيْخٌ', 'Appelle ce monsieur :', 'يَا شَيْخُ', 'يَا شَيْخٌ', 'يَا الشَّيْخُ'),
  p('👦|خَالِدٌ', 'Appelle ce garçon :', 'يَا خَالِدُ', 'يَا خَالِدٌ', 'يَا خَالِدٍ'),
  p('🧑‍🏫|أُسْتَاذٌ', 'Appelle le professeur :', 'يَا أُسْتَاذُ', 'يَا الْأُسْتَاذُ', 'يَا أُسْتَاذٌ'),
  p('🧑‍⚕️|دُكْتُورٌ', 'Appelle le docteur :', 'يَا دُكْتُورُ', 'يَا دُكْتُورٌ', 'يَا الدُّكْتُورُ'),
  p('👦|يَاسِرٌ ➡️ 🪑', 'Dis à Yasser de s’asseoir :', 'يَا يَاسِرُ، اِجْلِسْ.', 'يَا يَاسِرُ، اُدْخُلْ.', 'يَا يَاسِرٌ، اِجْلِسْ.'),
  p('👦|عَلِيٌّ ➡️ 🚪', 'Dis à Ali d’entrer :', 'يَا عَلِيُّ، اُدْخُلْ.', 'يَا عَلِيُّ، اِجْلِسْ.', 'يَا عَلِيٌّ، اُدْخُلْ.'),
  p('🎁 🙂', 'On te dit merci. Tu réponds :', 'عَفْوًا', 'شُكْرًا', 'تَعَالَ'),
] });

T1.l9 = lessonUnit({ id: 't9', title: 'Leçon 9 — هَذِهِ : le féminin', icon: 'هَذِهِ', rules: [
  r('Ceci (féminin) : هَذِهِ', 'Les noms sont <b>masculins</b> ou <b>féminins</b>. Devant un nom féminin, on dit <b>هَذِهِ</b> (hâdhihi) au lieu de هَذَا.', 'هَذِهِ سَيَّارَةٌ.', 'Ceci est une voiture.'),
  r('Reconnaître le féminin', 'Le signe le plus fréquent est <b>ة</b> à la fin : طَالِبٌ → طَالِبَةٌ.<br>Certains noms sont féminins sans ة : les prénoms de femmes (مَرْيَمُ), les parties doubles du corps (عَيْنٌ، يَدٌ, رِجْلٌ) et quelques mots comme شَمْسٌ، أَرْضٌ، دَارٌ.', 'هَذِهِ طَالِبَةٌ.', 'Voici une étudiante.'),
], vocab: [v('دَرَّاجَةٌ', 'une bicyclette', '🚲'), v('قِدْرٌ', 'une marmite (féminin sans ة)', '🍲'), v('أَنْفٌ', 'un nez', '👃'), v('فَمٌ', 'une bouche', '👄'), v('أُذُنٌ', 'une oreille', '👂'), v('رِجْلٌ', 'un pied, une jambe', '🦶'), v('أُمٌّ', 'une mère', '👩'), v('بِنْتٌ', 'une fille', '👧'), v('طَبِيبَةٌ', 'une femme médecin', '👩‍⚕️'), v('قَهْوَةٌ', 'un café', '☕'), v('شَايٌ', 'du thé', '🍵'), v('طَالِبَةٌ', 'une étudiante', '👩‍🎓'), v('مُدَرِّسَةٌ', 'une enseignante', '👩‍🏫'), v('سَاعَةٌ', 'une montre', '⌚'), v('نَافِذَةٌ', 'une fenêtre', '🪟'), v('مِلْعَقَةٌ', 'une cuillère', '🥄'), v('دَجَاجَةٌ', 'une poule', '🐔'), v('شَمْسٌ', 'un soleil', '☀️'), v('أَرْضٌ', 'une terre', '🌍'), v('عَيْنٌ', 'un œil', '👁️'), v('يَدٌ', 'une main', '✋')],
sents: [s('هَذِهِ دَرَّاجَةُ عَمَّارٍ.', 'Voici la bicyclette d’Ammar.'), s('الْمِلْعَقَةُ فِي الْقِدْرِ.', 'La cuillère est dans la marmite.'), s('هَذَا أَنْفٌ وَهَذِهِ أُذُنٌ.', 'Ceci est un nez et ceci une oreille.'), s('هَذِهِ أُمُّ يَاسِرٍ.', 'Voici la mère de Yasser.'), s('هَذَا شَايٌ وَهَذِهِ قَهْوَةٌ.', 'Ceci est du thé et ceci du café.'), s('هَذِهِ سَاعَةٌ.', 'Ceci est une montre.'), s('هَذِهِ نَافِذَةٌ وَهَذَا بَابٌ.', 'Ceci est une fenêtre et ceci une porte.'), s('هَذِهِ مُدَرِّسَةٌ.', 'Voici une enseignante.'), s('مَنْ هَذِهِ؟ هَذِهِ آمِنَةُ.', 'Qui est-ce ? C’est Amina.'), s('هَذِهِ دَجَاجَةٌ وَهَذَا دِيكٌ.', 'Voici une poule et voici un coq.'), s('هَذِهِ يَدٌ.', 'Ceci est une main.')],
fills: [f('…… قِدْرٌ.', 'هَذِهِ', 'هَذَا'), f('…… أَنْفٌ.', 'هَذَا', 'هَذِهِ'), f('…… أُذُنٌ.', 'هَذِهِ', 'هَذَا'), f('…… أُمُّ حَامِدٍ.', 'هَذِهِ', 'هَذَا'), f('…… فَمٌ.', 'هَذَا', 'هَذِهِ'), f('…… سَاعَةٌ.', 'هَذِهِ', 'هَذَا'), f('…… قَلَمٌ.', 'هَذَا', 'هَذِهِ'), f('…… شَمْسٌ.', 'هَذِهِ', 'هَذَا'), f('…… عَيْنٌ.', 'هَذِهِ', 'هَذَا'), f('…… كِتَابٌ.', 'هَذَا', 'هَذِهِ'), f('هَذِهِ ……', 'طَالِبَةٌ', 'طَالِبٌ')],
qs: [q('Quel est le signe le plus fréquent du féminin ?', 'ة à la fin du mot', ['ال au début', 'le tanwin']), qa('Quel mot est féminin sans ة ?', 'شَمْسٌ', ['قَمَرٌ', 'بَابٌ', 'كِتَابٌ'])],
nv: 6, pic: { fem: true, far: false, n: 4 }, pics: [
  p('👃 👄', '', 'هَذَا أَنْفٌ وَهَذَا فَمٌ.', 'هَذِهِ أَنْفٌ وَهَذِهِ فَمٌ.'),
  p('👂 👁️', '', 'هَذِهِ أُذُنٌ وَهَذِهِ عَيْنٌ.', 'هَذَا أُذُنٌ وَهَذَا عَيْنٌ.'),
  p('✋ 🦶', '', 'هَذِهِ يَدٌ وَهَذِهِ رِجْلٌ.', 'هَذَا يَدٌ وَهَذَا رِجْلٌ.'),
  p('🐓 🐔', '', 'هَذَا دِيكٌ وَهَذِهِ دَجَاجَةٌ.', 'هَذِهِ دِيكٌ وَهَذَا دَجَاجَةٌ.'),
  p('🚲 👦|عَمَّارٌ', 'دَرَّاجَةُ مَنْ هَذِهِ؟', 'هَذِهِ دَرَّاجَةُ عَمَّارٍ.', 'هَذَا دَرَّاجَةُ عَمَّارٍ.', 'هَذِهِ دَرَّاجَةٌ عَمَّارٌ.'),
  p('🥄@🍲', '', 'الْمِلْعَقَةُ فِي الْقِدْرِ.', 'الْمِلْعَقَةُ عَلَى الْقِدْرِ.', 'الْقِدْرُ فِي الْمِلْعَقَةِ.'),
  p('👩‍⚕️', 'مَنْ هَذِهِ؟', 'هَذِهِ طَبِيبَةٌ.', 'هَذَا طَبِيبَةٌ.', 'هَذِهِ طَبِيبٌ.'),
  p('🍵 ☕', '', 'هَذَا شَايٌ وَهَذِهِ قَهْوَةٌ.', 'هَذِهِ شَايٌ وَهَذَا قَهْوَةٌ.'),
] });

T1.l10 = lessonUnit({ id: 't10', title: 'Leçon 10 — Accord au féminin et لِ (« à »)', icon: 'لِ', rules: [
  r('L’adjectif s’accorde', 'Si le nom est féminin, l’adjectif prend aussi <b>ة</b> :<br>الْبَيْتُ كَبِيرٌ → السَّيَّارَةُ <b>كَبِيرَةٌ</b>', 'السَّيَّارَةُ جَدِيدَةٌ.', 'La voiture est neuve.'),
  r('À qui ? : لِ et لِمَنْ', '<b>لِ</b> (li), collé au nom = « à, appartient à ». Le nom qui suit prend la kasra.<br><b>لِمَنْ</b> = « à qui ? ».<br>لِ + الْ s’écrit <b>لِلْ</b> : لِلطَّالِبِ.', 'لِمَنْ هَذَا؟ هَذَا لِحَامِدٍ.', 'À qui est-ce ? C’est à Hamid.'),
], vocab: [v('مَكْسُورٌ', 'cassé'), v('سِكِّينٌ', 'un couteau', '🔪'), v('فَلَّاحٌ', 'un paysan', '👨‍🌾'), v('جَدِيدَةٌ', 'neuve'), v('قَدِيمَةٌ', 'vieille, ancienne'), v('كَبِيرَةٌ', 'grande'), v('صَغِيرَةٌ', 'petite'), v('جَمِيلَةٌ', 'belle'), v('مَفْتُوحٌ', 'ouvert', '🔓'), v('مُغْلَقٌ', 'fermé', '🔒'), v('لِمَنْ', 'à qui ?', '❓')],
sents: [s('هَذِهِ السَّيَّارَةُ لِلْمُدِيرِ.', 'Cette voiture est au directeur.'), s('هَذِهِ الْبَقَرَةُ لِلْفَلَّاحِ.', 'Cette vache est au paysan.'), s('السَّاعَةُ مَكْسُورَةٌ.', 'La montre est cassée.'), s('السَّيَّارَةُ جَدِيدَةٌ.', 'La voiture est neuve.'), s('الْغُرْفَةُ نَظِيفَةٌ.', 'La chambre est propre.'), s('الْبَابُ مَفْتُوحٌ وَالنَّافِذَةُ مُغْلَقَةٌ.', 'La porte est ouverte et la fenêtre est fermée.'), s('لِمَنْ هَذَا؟ هَذَا لِيَاسِرٍ.', 'À qui est-ce ? C’est à Yasser.'), s('الْكِتَابُ لِلطَّالِبِ.', 'Le livre est à l’étudiant.'), s('السَّاعَةُ لِلْمُدَرِّسَةِ.', 'La montre est à l’enseignante.')],
fills: [f('السَّاعَةُ ……', 'مَكْسُورَةٌ', 'مَكْسُورٌ'), f('هَذِهِ الْبَقَرَةُ ……', 'لِلْفَلَّاحِ', 'الْفَلَّاحِ', 'لِلْفَلَّاحُ'), f('السَّيَّارَةُ ……', 'جَدِيدَةٌ', 'جَدِيدٌ'), f('الْبَيْتُ ……', 'كَبِيرٌ', 'كَبِيرَةٌ'), f('النَّافِذَةُ ……', 'مُغْلَقَةٌ', 'مُغْلَقٌ'), f('الْكِتَابُ ……', 'لِلطَّالِبِ', 'الطَّالِبُ', 'لِلطَّالِبُ'), f('لِمَنْ هَذَا؟ هَذَا ……', 'لِحَامِدٍ', 'لِحَامِدٌ', 'حَامِدٍ')],
picPool: T1.l9.vocab, pic: { fem: true, far: false, n: 2 }, pics: [
  p('🚗 🤵|الْمُدِيرُ', 'لِمَنْ هَذِهِ السَّيَّارَةُ؟', 'هَذِهِ السَّيَّارَةُ لِلْمُدِيرِ.', 'هَذِهِ السَّيَّارَةُ الْمُدِيرِ.', 'هَذِهِ السَّيَّارَةُ لِلْمُدِيرُ.'),
  p('🔑 👦|عَلِيٌّ', 'لِمَنْ هَذَا الْمِفْتَاحُ؟', 'هَذَا الْمِفْتَاحُ لِعَلِيٍّ.', 'هَذَا الْمِفْتَاحُ عَلِيٌّ.', 'هَذَا الْمِفْتَاحُ لِعَلِيٌّ.'),
  p('🐄 👨‍🌾|الْفَلَّاحُ', 'لِمَنْ هَذِهِ الْبَقَرَةُ؟', 'هَذِهِ الْبَقَرَةُ لِلْفَلَّاحِ.', 'هَذَا الْبَقَرَةُ لِلْفَلَّاحِ.', 'هَذِهِ الْبَقَرَةُ الْفَلَّاحِ.'),
  p('⌚ 👩‍🏫|الْمُدَرِّسَةُ', 'لِمَنْ هَذِهِ السَّاعَةُ؟', 'هَذِهِ السَّاعَةُ لِلْمُدَرِّسَةِ.', 'هَذِهِ السَّاعَةُ لِلْمُدَرِّسَةُ.', 'هَذَا السَّاعَةُ لِلْمُدَرِّسَةِ.'),
  p('🚪 🔓', '', 'الْبَابُ مَفْتُوحٌ.', 'الْبَابُ مُغْلَقٌ.', 'الْبَابُ مَفْتُوحَةٌ.'),
  p('🪟 🔒', '', 'النَّافِذَةُ مُغْلَقَةٌ.', 'النَّافِذَةُ مُغْلَقٌ.', 'النَّافِذَةُ مَفْتُوحَةٌ.'),
  p('🚗 ✨', '', 'السَّيَّارَةُ جَدِيدَةٌ.', 'السَّيَّارَةُ جَدِيدٌ.', 'السَّيَّارَةُ قَدِيمَةٌ.'),
  p('⌚ 💥', '', 'السَّاعَةُ مَكْسُورَةٌ.', 'السَّاعَةُ مَكْسُورٌ.', 'السَّاعَةُ جَمِيلَةٌ.'),
] });

T1.l11 = lessonUnit({ id: 't11', title: 'Leçon 11 — تِلْكَ : celle-là', icon: 'تِلْكَ', rules: [
  r('Proche et loin, au féminin', 'Masculin : هَذَا (proche) / ذَلِكَ (loin)<br>Féminin : <b>هَذِهِ</b> (proche) / <b>تِلْكَ</b> (loin)', 'تِلْكَ نَجْمَةٌ.', 'Là-bas, c’est une étoile.'),
  r('Ce… / cette…', 'Avec un nom qui a ال, le démonstratif veut dire « ce / cette » :<br>هَذَا الْكِتَابُ = ce livre<br>تِلْكَ السَّيَّارَةُ = cette voiture-là', 'هَذَا الْكِتَابُ جَدِيدٌ.', 'Ce livre est neuf.'),
], vocab: [v('بَطَّةٌ', 'un canard', '🦆'), v('بَيْضَةٌ', 'un œuf', '🥚'), v('مُمَرِّضَةٌ', 'une infirmière', '👩‍⚕️'), v('مُؤَذِّنٌ', 'un muezzin'), v('تِلْكَ', 'celle-là'), v('شَجَرَةٌ', 'un arbre', '🌳'), v('حَدِيقَةٌ', 'un jardin', '🏡'), v('مَدْرَسَةٌ', 'une école', '🏫'), v('بَقَرَةٌ', 'une vache', '🐄'), v('نَاقَةٌ', 'une chamelle', '🐪'), v('سَمَاءٌ', 'un ciel', '☁️'), v('طَائِرَةٌ', 'un avion', '✈️'), v('مَدِينَةٌ', 'une ville', '🏙️')],
sents: [s('تِلْكَ بَيْضَةٌ كَبِيرَةٌ.', 'Là-bas, c’est un gros œuf.'), s('تِلْكَ الْمُمَرِّضَةُ مِنَ الْمَغْرِبِ.', 'Cette infirmière-là vient du Maroc.'), s('هَذَا بَيْتُ الْمُؤَذِّنِ.', 'Voici la maison du muezzin.'), s('تِلْكَ شَجَرَةٌ.', 'Là-bas, c’est un arbre.'), s('هَذِهِ بَقَرَةٌ وَتِلْكَ نَاقَةٌ.', 'Ceci est une vache et là-bas une chamelle.'), s('هَذَا الْكِتَابُ جَدِيدٌ.', 'Ce livre est neuf.'), s('تِلْكَ الْمَدْرَسَةُ كَبِيرَةٌ.', 'Cette école-là est grande.'), s('تِلْكَ الطَّائِرَةُ فِي السَّمَاءِ.', 'Cet avion-là est dans le ciel.'), s('ذَلِكَ الْبَيْتُ صَغِيرٌ.', 'Cette maison-là est petite.')],
fills: [fq('Une chose féminine LOIN :', '…… بَطَّةٌ.', 'تِلْكَ', 'ذَلِكَ', 'هَذَا'), fq('Une chose masculine LOIN :', '…… بَيْتُ الْمُؤَذِّنِ.', 'ذَلِكَ', 'تِلْكَ', 'هَذِهِ'), fq('Une chose féminine LOIN :', '…… شَجَرَةٌ.', 'تِلْكَ', 'ذَلِكَ', 'هَذِهِ'), fq('Une chose masculine LOIN :', '…… جَبَلٌ.', 'ذَلِكَ', 'تِلْكَ', 'هَذِهِ'), fq('Une chose féminine PROCHE :', '…… مَدْرَسَةٌ.', 'هَذِهِ', 'تِلْكَ', 'ذَلِكَ'), f('تِلْكَ الْمَدْرَسَةُ ……', 'كَبِيرَةٌ', 'كَبِيرٌ', 'الْكَبِيرَةُ')],
pic: { fem: true, far: true, n: 4, kinds: ['far', 'what', 'far', 'tap'] }, pics: [
  p('🐄 ~🐪', '', 'هَذِهِ بَقَرَةٌ وَتِلْكَ نَاقَةٌ.', 'تِلْكَ بَقَرَةٌ وَهَذِهِ نَاقَةٌ.', 'هَذَا بَقَرَةٌ وَذَلِكَ نَاقَةٌ.'),
  p('~🦆', 'أَتِلْكَ بَقَرَةٌ؟', 'لَا، تِلْكَ بَطَّةٌ.', 'نَعَمْ، تِلْكَ بَقَرَةٌ.', 'لَا، ذَلِكَ بَطَّةٌ.'),
  p('~🥚', 'مَا تِلْكَ؟', 'تِلْكَ بَيْضَةٌ.', 'ذَلِكَ بَيْضَةٌ.', 'هَذِهِ بَيْضَةٌ.'),
  p('🐓 ~🐔', '', 'هَذَا دِيكٌ وَتِلْكَ دَجَاجَةٌ.', 'هَذَا دِيكٌ وَذَلِكَ دَجَاجَةٌ.', 'هَذِهِ دِيكٌ وَتِلْكَ دَجَاجَةٌ.'),
  p('🏫 ~🌳', '', 'هَذِهِ مَدْرَسَةٌ وَتِلْكَ شَجَرَةٌ.', 'هَذِهِ مَدْرَسَةٌ وَذَلِكَ شَجَرَةٌ.'),
  p('~✈️@☁️', '', 'تِلْكَ الطَّائِرَةُ فِي السَّمَاءِ.', 'هَذِهِ الطَّائِرَةُ فِي السَّمَاءِ.', 'تِلْكَ الطَّائِرَةُ فِي السَّمَاءُ.'),
  p('👩‍⚕️|طَبِيبَةٌ ~💉|مُمَرِّضَةٌ', '', 'هَذِهِ طَبِيبَةٌ وَتِلْكَ مُمَرِّضَةٌ.', 'تِلْكَ طَبِيبَةٌ وَهَذِهِ مُمَرِّضَةٌ.', 'هَذَا طَبِيبَةٌ وَذَلِكَ مُمَرِّضَةٌ.'),
  p('📖 ~⛰️', '', 'هَذَا كِتَابٌ وَذَلِكَ جَبَلٌ.', 'هَذَا كِتَابٌ وَتِلْكَ جَبَلٌ.'),
] });

T1.l12 = lessonUnit({ id: 't12', title: 'Leçon 12 — La phrase nominale', icon: 'مُبْتَدَأٌ', rules: [
  r('Deux parties', 'Une phrase qui commence par un <b>nom</b> est une <b>phrase nominale</b> (جُمْلَةٌ اسْمِيَّةٌ) :<br>• <b>الْمُبْتَدَأُ</b> : ce dont on parle<br>• <b>الْخَبَرُ</b> : ce qu’on en dit<br>Les deux sont au cas sujet (ـُ / ـٌ).', 'الْمَسْجِدُ كَبِيرٌ.', 'La mosquée est grande.'),
  r('Le khabar peut être…', '• un adjectif : الْبَيْتُ جَمِيلٌ<br>• un groupe avec préposition : الطَّالِبُ فِي الْفَصْلِ', 'الطَّالِبُ فِي الْفَصْلِ.', 'L’étudiant est dans la classe.'),
], vocab: [v('كَسْلَانُ', 'paresseux', '😴'), v('مُجْتَهِدٌ', 'travailleur, appliqué', '📚'), v('عَطْشَانُ', 'qui a soif', '🥤'), v('غَضْبَانُ', 'en colère', '😠'), v('لَذِيذٌ', 'délicieux', '🤤'), v('سَهْلٌ', 'facile'), v('صَعْبٌ', 'difficile'), v('عُصْفُورٌ', 'un moineau', '🐦'), v('تُفَّاحٌ', 'des pommes', '🍎'), v('فَاكِهَةٌ', 'un fruit', '🍇'), v('مَرِيضٌ', 'malade', '🤒'), v('جَائِعٌ', 'qui a faim', '🍽️'), v('مَشْغُولٌ', 'occupé', '⏳'), v('سَعِيدٌ', 'heureux', '😊'), v('حَزِينٌ', 'triste', '😢'), v('طَوِيلٌ', 'long, grand de taille', '📏'), v('قَصِيرٌ', 'court, petit de taille'), v('طِفْلٌ', 'un enfant', '🧒')],
sents: [s('خَالِدٌ كَسْلَانُ وَيَاسِرٌ مُجْتَهِدٌ.', 'Khaled est paresseux et Yasser est appliqué.'), s('الرَّجُلُ عَطْشَانُ.', 'L’homme a soif.'), s('التُّفَّاحُ لَذِيذٌ.', 'Les pommes sont délicieuses.'), s('الدَّرْسُ سَهْلٌ.', 'La leçon est facile.'), s('الْعُصْفُورُ صَغِيرٌ.', 'Le moineau est petit.'), s('الْوَلَدُ مَرِيضٌ.', 'Le garçon est malade.'), s('الْمُدَرِّسُ مَشْغُولٌ.', 'L’enseignant est occupé.'), s('الطِّفْلُ جَائِعٌ.', 'L’enfant a faim.'), s('الْبِنْتُ سَعِيدَةٌ.', 'La fille est heureuse.'), s('الرَّجُلُ طَوِيلٌ.', 'L’homme est grand.'), s('الطَّالِبُ فِي الْفَصْلِ.', 'L’étudiant est dans la classe.')],
fills: [f('الرَّجُلُ ……', 'عَطْشَانُ', 'عَطْشَانٌ', 'عَطْشَانِ'), f('التُّفَّاحُ ……', 'لَذِيذٌ', 'لَذِيذٍ', 'لَذِيذًا'), f('…… سَهْلٌ.', 'الدَّرْسُ', 'الدَّرْسِ', 'الدَّرْسَ'), f('الْوَلَدُ ……', 'مَرِيضٌ', 'مَرِيضٍ', 'مَرِيضًا'), f('…… سَعِيدٌ.', 'الْوَلَدُ', 'الْوَلَدِ', 'الْوَلَدَ'), f('الْبِنْتُ ……', 'حَزِينَةٌ', 'حَزِينٌ'), f('الْمُدَرِّسُ ……', 'مَشْغُولٌ', 'مَشْغُولًا', 'مَشْغُولٍ')],
qs: [q('Pourquoi كَسْلَانُ n’a-t-il qu’une seule damma ?', 'Les adjectifs en ـَانُ ne prennent pas le tanwin', ['C’est une faute de frappe', 'C’est un verbe']), qa('Dans « الْمَسْجِدُ كَبِيرٌ », quel mot est le khabar (ce qu’on en dit) ?', 'كَبِيرٌ', ['الْمَسْجِدُ']), q('Une phrase qui commence par un nom s’appelle…', 'une phrase nominale', ['une phrase verbale', 'une annexion'])],
nv: 6, pic: { kinds: ['tap'], n: 2 }, pics: [
  p('👦|يَاسِرٌ 📚', '', 'يَاسِرٌ مُجْتَهِدٌ.', 'يَاسِرٌ كَسْلَانُ.'),
  p('👦|خَالِدٌ 😴', '', 'خَالِدٌ كَسْلَانُ.', 'خَالِدٌ مُجْتَهِدٌ.', 'خَالِدٍ كَسْلَانُ.'),
  p('🧒 🍽️', '', 'الطِّفْلُ جَائِعٌ.', 'الطِّفْلُ عَطْشَانُ.', 'الطِّفْلِ جَائِعٌ.'),
  p('👨 🥤', '', 'الرَّجُلُ عَطْشَانُ.', 'الرَّجُلُ جَائِعٌ.', 'الرَّجُلَ عَطْشَانُ.'),
  p('👨‍🏫 😠', '', 'الْمُدَرِّسُ غَضْبَانُ.', 'الْمُدَرِّسُ سَعِيدٌ.'),
  p('🐦', '', 'الْعُصْفُورُ صَغِيرٌ.', 'الْعُصْفُورُ كَبِيرٌ.', 'الْعُصْفُورِ صَغِيرٌ.'),
  p('🍎 🤤', '', 'التُّفَّاحُ لَذِيذٌ.', 'التُّفَّاحُ مَرِيضٌ.', 'التُّفَّاحَ لَذِيذٌ.'),
  p('👧 😊', '', 'الْبِنْتُ سَعِيدَةٌ.', 'الْبِنْتُ سَعِيدٌ.', 'الْبِنْتُ حَزِينَةٌ.'),
  p('👦 🤒', '', 'الْوَلَدُ مَرِيضٌ.', 'الْوَلَدِ مَرِيضٌ.', 'الْوَلَدُ مَرِيضٍ.'),
] });

T1.l13 = lessonUnit({ id: 't13', title: 'Leçon 13 — La phrase verbale', icon: 'ذَهَبَ', rules: [
  r('Verbe + sujet', 'Une phrase qui commence par un <b>verbe</b> est une <b>phrase verbale</b> (جُمْلَةٌ فِعْلِيَّةٌ) :<br>• <b>الْفِعْلُ</b> : le verbe<br>• <b>الْفَاعِلُ</b> : celui qui fait l’action, au cas sujet (ـُ)', 'ذَهَبَ مُحَمَّدٌ إِلَى الْمَسْجِدِ.', 'Mohammed est allé à la mosquée.'),
  r('Le complément direct', 'Ce qui subit l’action (الْمَفْعُولُ بِهِ) prend la <b>fatha</b> ـَ / ـًا.', 'قَرَأَ يَاسِرٌ الْكِتَابَ.', 'Yasser a lu le livre.'),
], vocab: [v('ذَهَبَ', 'il est allé', '🚶'), v('خَرَجَ', 'il est sorti', '⬅️'), v('دَخَلَ', 'il est entré', '➡️'), v('جَلَسَ', 'il s’est assis', '🪑'), v('كَتَبَ', 'il a écrit', '✍️'), v('قَرَأَ', 'il a lu', '📖'), v('شَرِبَ', 'il a bu', '🥤'), v('رَجَعَ', 'il est revenu', '🔙'), v('إِلَى', 'vers, à')],
sents: [s('ذَهَبَ مُحَمَّدٌ إِلَى الْمَسْجِدِ.', 'Mohammed est allé à la mosquée.'), s('خَرَجَ الْمُدَرِّسُ مِنَ الْفَصْلِ.', 'L’enseignant est sorti de la classe.'), s('دَخَلَ الطَّالِبُ الْفَصْلَ.', 'L’étudiant est entré dans la classe.'), s('جَلَسَ الْوَلَدُ عَلَى الْكُرْسِيِّ.', 'Le garçon s’est assis sur la chaise.'), s('رَجَعَ حَامِدٌ مِنَ السُّوقِ.', 'Hamid est revenu du marché.'), s('شَرِبَ الطِّفْلُ الْحَلِيبَ.', 'L’enfant a bu le lait.'), s('قَرَأَ يَاسِرٌ الْكِتَابَ.', 'Yasser a lu le livre.')],
fills: [f('ذَهَبَ …… إِلَى الْمَسْجِدِ.', 'مُحَمَّدٌ', 'مُحَمَّدٍ', 'مُحَمَّدًا'), f('قَرَأَ يَاسِرٌ ……', 'الْكِتَابَ', 'الْكِتَابُ', 'الْكِتَابِ'), f('جَلَسَ الْوَلَدُ …… الْكُرْسِيِّ.', 'عَلَى', 'مَنْ', 'هَذَا'), f('ذَهَبَ الطَّالِبُ …… الْمَدْرَسَةِ.', 'إِلَى', 'عَلَى', 'مَنْ')],
qs: [qa('Quelle phrase est une phrase VERBALE ?', 'ذَهَبَ حَامِدٌ.', ['حَامِدٌ مَرِيضٌ.', 'الْبَيْتُ كَبِيرٌ.'])] });

T1.l14 = lessonUnit({ id: 't14', title: 'Leçon 14 — Devant, derrière… et le nom maqsour', icon: 'فَوْقَ', rules: [
  r('Où exactement ?', '<b>فَوْقَ</b> au-dessus de • <b>تَحْتَ</b> sous<br><b>أَمَامَ</b> devant • <b>خَلْفَ</b> derrière<br>Comme après فِي, le nom qui suit prend la <b>kasra</b>.', 'الْقِطُّ تَحْتَ الْمَكْتَبِ.', 'Le chat est sous le bureau.'),
  r('Le nom maqsour', 'Certains noms finissent par un alif (<b>ـَى</b>) : مُوسَى، عِيسَى، مُصْطَفَى. Leur dernière voyelle ne s’entend jamais : ils ne changent pas selon le cas.', 'جَاءَ مُوسَى مِنَ الْمَدْرَسَةِ.', 'Moussa est venu de l’école.'),
], vocab: [v('فَوْقَ', 'au-dessus de', '⬆️'), v('تَحْتَ', 'sous', '⬇️'), v('أَمَامَ', 'devant', '▶️'), v('خَلْفَ', 'derrière', '◀️'), v('جَاءَ', 'il est venu'), v('سَبُّورَةٌ', 'un tableau', '🧑‍🏫'), v('مِصْبَاحٌ', 'une lampe', '💡'), v('مُوسَى', 'Moussa (Moïse)')],
sents: [s('الْقِطُّ تَحْتَ الْمَكْتَبِ.', 'Le chat est sous le bureau.'), s('الْمِصْبَاحُ فَوْقَ الْمَكْتَبِ.', 'La lampe est au-dessus du bureau.'), s('الْمُدَرِّسُ أَمَامَ السَّبُّورَةِ.', 'L’enseignant est devant le tableau.'), s('الْحَدِيقَةُ خَلْفَ الْبَيْتِ.', 'Le jardin est derrière la maison.'), s('جَاءَ مُوسَى مِنَ الْمَدْرَسَةِ.', 'Moussa est venu de l’école.'), s('مُصْطَفَى فِي الْمَسْجِدِ.', 'Moustafa est à la mosquée.')],
fills: [fq('Le chat est SOUS le bureau :', 'الْقِطُّ …… الْمَكْتَبِ.', 'تَحْتَ', 'فَوْقَ', 'خَلْفَ'), fq('La lampe est AU-DESSUS du bureau :', 'الْمِصْبَاحُ …… الْمَكْتَبِ.', 'فَوْقَ', 'تَحْتَ', 'أَمَامَ'), fq('Le jardin est DERRIÈRE la maison :', 'الْحَدِيقَةُ …… الْبَيْتِ.', 'خَلْفَ', 'أَمَامَ', 'فَوْقَ'), f('الْمُدَرِّسُ أَمَامَ ……', 'السَّبُّورَةِ', 'السَّبُّورَةُ', 'سَبُّورَةٌ')],
qs: [qa('Quel nom est maqsour (il finit par ـَى) ?', 'مُوسَى', ['مُحَمَّدٌ', 'حَامِدٌ'])] });

T1.l15 = lessonUnit({ id: 't15', title: 'Leçon 15 — L’adjectif (النَّعْتُ)', icon: 'نَعْتٌ', rules: [
  r('L’adjectif suit le nom', 'L’adjectif vient <b>après</b> le nom et lui ressemble en tout :<br>• indéfini → indéfini : بَيْتٌ كَبِيرٌ (une grande maison)<br>• défini → défini : الْبَيْتُ الْكَبِيرُ (la grande maison)<br>• même genre, même cas.', 'الْبَيْتُ الْكَبِيرُ', 'la grande maison'),
  r('Attention à la différence', 'الْبَيْتُ <b>كَبِيرٌ</b> = La maison <b>est</b> grande (une phrase).<br>الْبَيْتُ <b>الْكَبِيرُ</b> = la grande maison (un groupe de mots).', 'الْبَيْتُ كَبِيرٌ.', 'La maison est grande.'),
  r('Des noms sans tanwin', 'Certains noms ne prennent <b>jamais de tanwin</b> quand ils sont indéfinis (مَمْنُوعٌ مِنَ الصَّرْفِ), par exemple beaucoup de prénoms : فَاطِمَةُ، إِبْرَاهِيمُ.', 'فَاطِمَةُ طَالِبَةٌ جَدِيدَةٌ.', 'Fatima est une nouvelle étudiante.'),
], vocab: [v('حَارٌّ', 'chaud', '🔥'), v('بَارِدٌ', 'froid', '❄️'), v('ثَقِيلٌ', 'lourd', '🏋️'), v('خَفِيفٌ', 'léger', '🪶'), v('قَرِيبٌ', 'proche'), v('بَعِيدٌ', 'loin'), v('لَذِيذٌ', 'délicieux', '😋'), v('شَايٌ', 'du thé', '🍵')],
sents: [s('هَذَا بَيْتٌ كَبِيرٌ.', 'C’est une grande maison.'), s('الشَّايُ الْحَارُّ لَذِيذٌ.', 'Le thé chaud est délicieux.'), s('الْمَسْجِدُ الْكَبِيرُ قَرِيبٌ.', 'La grande mosquée est proche.'), s('هَذِهِ سَيَّارَةٌ جَدِيدَةٌ.', 'C’est une voiture neuve.'), s('الْحَقِيبَةُ الثَّقِيلَةُ لِلْمُدَرِّسِ.', 'Le sac lourd est à l’enseignant.'), s('فَاطِمَةُ طَالِبَةٌ جَدِيدَةٌ.', 'Fatima est une nouvelle étudiante.')],
fills: [f('هَذَا بَيْتٌ ……', 'كَبِيرٌ', 'الْكَبِيرُ', 'كَبِيرَةٌ'), f('الْمَسْجِدُ …… قَرِيبٌ.', 'الْكَبِيرُ', 'كَبِيرٌ', 'الْكَبِيرَةُ'), f('هَذِهِ سَيَّارَةٌ ……', 'جَدِيدَةٌ', 'جَدِيدٌ', 'الْجَدِيدَةُ'), f('…… طَالِبَةٌ.', 'فَاطِمَةُ', 'فَاطِمَةٌ')],
qs: [qa('Comment dit-on « la grande maison » ?', 'الْبَيْتُ الْكَبِيرُ', ['الْبَيْتُ كَبِيرٌ', 'بَيْتٌ الْكَبِيرُ'])] });

T1.l19 = lessonUnit({ id: 't19', title: 'Leçon 19 — Les pronoms (الضَّمَائِرُ)', icon: 'هُوَ', rules: [
  r('Je, tu, il…', '<b>أَنَا</b> je • <b>نَحْنُ</b> nous<br><b>أَنْتَ</b> tu (homme) • <b>أَنْتِ</b> tu (femme) • <b>أَنْتُمْ</b> vous<br><b>هُوَ</b> il • <b>هِيَ</b> elle • <b>هُمْ</b> ils', 'هُوَ طَبِيبٌ وَهِيَ مُدَرِّسَةٌ.', 'Il est médecin et elle est enseignante.'),
], vocab: [v('أَنَا', 'je, moi'), v('نَحْنُ', 'nous'), v('أَنْتَ', 'tu (homme)'), v('أَنْتِ', 'tu (femme)'), v('أَنْتُمْ', 'vous'), v('هُوَ', 'il, lui'), v('هِيَ', 'elle'), v('هُمْ', 'ils, eux')], nv: 6,
sents: [s('أَنَا طَالِبٌ.', 'Je suis étudiant.'), s('هِيَ مُدَرِّسَةٌ.', 'Elle est enseignante.'), s('أَيْنَ أَنْتَ؟ أَنَا فِي الْبَيْتِ.', 'Où es-tu ? Je suis à la maison.'), s('هُوَ مِنَ الْمَغْرِبِ.', 'Il vient du Maroc.'), s('مَنْ أَنْتِ يَا بِنْتُ؟', 'Qui es-tu, ma fille ?'), s('نَحْنُ مُسْلِمُونَ.', 'Nous sommes musulmans.'), s('هُمْ فِي الْمَسْجِدِ.', 'Ils sont à la mosquée.')],
fills: [fq('« Il » est médecin :', '…… طَبِيبٌ.', 'هُوَ', 'هِيَ', 'أَنَا'), fq('« Elle » est enseignante :', '…… مُدَرِّسَةٌ.', 'هِيَ', 'هُوَ', 'أَنْتَ'), fq('« Nous » sommes à la mosquée :', '…… فِي الْمَسْجِدِ.', 'نَحْنُ', 'هُمْ', 'أَنَا'), fq('À une femme : « D’où viens-tu ? »', 'مِنْ أَيْنَ ……؟', 'أَنْتِ', 'أَنْتَ', 'هُوَ')] });

T1.l20 = lessonUnit({ id: 't20', title: 'Leçon 20 — Mon, ton, son… (pronoms attachés)', icon: 'كِتَابِي', rules: [
  r('On colle le pronom au nom', 'Le nom perd ال et on ajoute :<br><b>ـِي</b> mon • <b>ـُكَ</b> ton (h) • <b>ـُكِ</b> ton (f) • <b>ـُهُ</b> son (à lui) • <b>ـُهَا</b> son (à elle)<br><b>ـُنَا</b> notre • <b>ـُكُمْ</b> votre • <b>ـُهُمْ</b> leur', 'كِتَابِي وَكِتَابُكَ', 'mon livre et ton livre'),
  r('Avec les prépositions', 'Ces terminaisons se collent aussi aux prépositions : <b>لِي</b> à moi • <b>لَكَ</b> à toi • <b>مَعَهُ</b> avec lui • <b>عَلَيْهِ</b> sur lui.', 'هَذَا الْقَلَمُ لِي.', 'Ce stylo est à moi.'),
], vocab: [v('كِتَابِي', 'mon livre'), v('كِتَابُكَ', 'ton livre (h)'), v('كِتَابُكِ', 'ton livre (f)'), v('كِتَابُهُ', 'son livre (à lui)'), v('كِتَابُهَا', 'son livre (à elle)'), v('كِتَابُنَا', 'notre livre'), v('بَيْتُهُمْ', 'leur maison'), v('اِسْمٌ', 'un nom', '🏷️')],
sents: [s('مَا اسْمُكَ؟', 'Comment t’appelles-tu ?'), s('اِسْمِي حَامِدٌ.', 'Je m’appelle Hamid.'), s('أَيْنَ بَيْتُكَ؟ بَيْتِي قَرِيبٌ.', 'Où est ta maison ? Ma maison est proche.'), s('هَذَا أَبِي وَهَذِهِ أُمِّي.', 'Voici mon père et voici ma mère.'), s('سَيَّارَتُهُ جَدِيدَةٌ.', 'Sa voiture (à lui) est neuve.'), s('بَيْتُهُمْ كَبِيرٌ.', 'Leur maison est grande.'), s('هَذَا الْقَلَمُ لِي.', 'Ce stylo est à moi.')],
fills: [fq('« Mon » livre est neuf :', '…… جَدِيدٌ.', 'كِتَابِي', 'كِتَابُكَ', 'كِتَابُهُ'), fq('Où est « ta » maison ? (à un homme)', 'أَيْنَ ……؟', 'بَيْتُكَ', 'بَيْتُكِ', 'بَيْتِي'), fq('« Sa » voiture (à lui) est neuve :', '…… جَدِيدَةٌ.', 'سَيَّارَتُهُ', 'سَيَّارَتُهَا', 'سَيَّارَتِي'), fq('« Leur » maison est grande :', '…… كَبِيرٌ.', 'بَيْتُهُمْ', 'بَيْتُنَا', 'بَيْتُهُ')] });

T1.l21 = lessonUnit({ id: 't21', title: 'Leçon 21 — Variable / invariable, et « mon »', icon: 'أُمِّي', rules: [
  r('مُعْرَبٌ et مَبْنِيٌّ', 'Un mot <b>مُعْرَبٌ</b> (variable) change sa dernière voyelle selon le cas : الْكِتَابُ / الْكِتَابَ / الْكِتَابِ.<br>Un mot <b>مَبْنِيٌّ</b> (invariable) ne change jamais : هَذَا، مَنْ، هُوَ، أَيْنَ…', 'مِنْ هَذَا الْبَيْتِ', 'de cette maison'),
  r('Le nom + ـِي (mon)', 'Devant <b>ـِي</b>, la voyelle du cas ne s’entend plus : أُمِّي reste أُمِّي, quel que soit son rôle dans la phrase.', 'ذَهَبَ أَبِي مَعَ أُمِّي.', 'Mon père est parti avec ma mère.'),
], vocab: [v('أَبٌ', 'un père', '👨'), v('أُمٌّ', 'une mère', '👩'), v('أَخٌ', 'un frère', '👦'), v('أُخْتٌ', 'une sœur', '👧'), v('اِبْنٌ', 'un fils', '👶'), v('جَدٌّ', 'un grand-père', '👴'), v('جَدَّةٌ', 'une grand-mère', '👵'), v('عَمٌّ', 'un oncle (paternel)', '🧔'), v('خَالٌ', 'un oncle (maternel)', '🧔')],
sents: [s('هَذَا أَخِي.', 'Voici mon frère.'), s('أُخْتِي فِي الْمَدْرَسَةِ.', 'Ma sœur est à l’école.'), s('جَدِّي فِي الْمَسْجِدِ.', 'Mon grand-père est à la mosquée.'), s('أُمِّي فِي الْمَطْبَخِ.', 'Ma mère est dans la cuisine.'), s('خَالِي طَبِيبٌ.', 'Mon oncle est médecin.'), s('ذَهَبَ أَبِي مَعَ أُمِّي.', 'Mon père est parti avec ma mère.')],
fills: [fq('Ma mère est dans la cuisine :', '…… فِي الْمَطْبَخِ.', 'أُمِّي', 'أُمُّكَ', 'أُمُّهُ'), fq('Mon grand-père est à la mosquée :', '…… فِي الْمَسْجِدِ.', 'جَدِّي', 'جَدَّتِي', 'جَدُّكَ')],
qs: [qa('Quel mot est invariable (مَبْنِيٌّ) ?', 'هَذَا', ['الْكِتَابُ', 'قَلَمٌ']), qa('Quel mot est variable (مُعْرَبٌ) ?', 'بَيْتٌ', ['مَنْ', 'هُوَ']), q('« أُخْتِي » veut dire…', 'ma sœur', ['ta sœur', 'sa sœur'])] });

T1.l22 = lessonUnit({ id: 't22', title: 'Leçon 22 — كَيْفَ ? et le verbe au féminin', icon: 'كَيْفَ', rules: [
  r('Comment ? : كَيْفَ', '<b>كَيْفَ</b> = comment ?<br>Réponse habituelle : بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ (bien, louange à Allah).', 'كَيْفَ حَالُكَ؟', 'Comment vas-tu ?'),
  r('Elle est allée : ـَتْ', 'Au passé, si le sujet est féminin, on ajoute <b>ـَتْ</b> au verbe :<br>ذَهَبَ حَامِدٌ → <b>ذَهَبَتْ</b> فَاطِمَةُ<br>Devant ال, le ت prend une kasra pour la liaison : خَرَجَتِ الْبِنْتُ.', 'ذَهَبَتْ آمِنَةُ إِلَى الْمَدْرَسَةِ.', 'Amina est allée à l’école.'),
], vocab: [v('كَيْفَ', 'comment ?'), v('حَالٌ', 'un état, la forme'), v('بِخَيْرٍ', 'bien, en forme', '👍'), v('ذَهَبَتْ', 'elle est allée', '🚶‍♀️'), v('خَرَجَتْ', 'elle est sortie'), v('جَلَسَتْ', 'elle s’est assise'), v('رَجَعَتْ', 'elle est revenue'), v('كَتَبَتْ', 'elle a écrit', '✍️')],
sents: [s('كَيْفَ حَالُكَ؟', 'Comment vas-tu ?'), s('بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ.', 'Bien, louange à Allah.'), s('ذَهَبَتْ آمِنَةُ إِلَى الْمَدْرَسَةِ.', 'Amina est allée à l’école.'), s('خَرَجَتِ الْمُدَرِّسَةُ مِنَ الْفَصْلِ.', 'L’enseignante est sortie de la classe.'), s('جَلَسَتِ الْبِنْتُ عَلَى الْكُرْسِيِّ.', 'La fille s’est assise sur la chaise.'), s('رَجَعَ أَبِي وَرَجَعَتْ أُمِّي.', 'Mon père est revenu et ma mère est revenue.')],
fills: [f('ذَهَبَتْ …… إِلَى الْمَدْرَسَةِ.', 'فَاطِمَةُ', 'حَامِدٌ'), f('…… حَامِدٌ إِلَى الْمَسْجِدِ.', 'ذَهَبَ', 'ذَهَبَتْ'), f('…… أُمِّي مِنَ السُّوقِ.', 'رَجَعَتْ', 'رَجَعَ'), f('…… حَالُكَ؟', 'كَيْفَ', 'مَنْ', 'هَذَا')] });

T1.l23 = lessonUnit({ id: 't23', title: 'Leçon 23 — هَؤُلَاءِ et أُولَئِكَ', icon: 'هَؤُلَاءِ', rules: [
  r('Ceux-ci, ceux-là', 'Pour plusieurs <b>personnes</b> :<br>• <b>هَؤُلَاءِ</b> (hâ’oulâ’i) = ceux-ci, celles-ci<br>• <b>أُولَئِكَ</b> (oulâ’ika) = ceux-là, celles-là<br>⚠️ Le و de أُولَئِكَ ne se prononce pas.', 'هَؤُلَاءِ طُلَّابٌ.', 'Ce sont des étudiants.'),
], vocab: [v('طُلَّابٌ', 'des étudiants', '🎓'), v('رِجَالٌ', 'des hommes', '👨‍👨‍👦'), v('أَوْلَادٌ', 'des garçons, des enfants', '👦'), v('بَنَاتٌ', 'des filles', '👧'), v('إِخْوَةٌ', 'des frères', '👬'), v('أَطِبَّاءُ', 'des médecins', '🩺'), v('مُدَرِّسُونَ', 'des enseignants', '👨‍🏫')],
sents: [s('هَؤُلَاءِ طُلَّابٌ.', 'Ce sont des étudiants.'), s('أُولَئِكَ رِجَالٌ.', 'Ceux-là sont des hommes.'), s('هَؤُلَاءِ بَنَاتٌ.', 'Ce sont des filles.'), s('مَنْ هَؤُلَاءِ؟ هَؤُلَاءِ إِخْوَتِي.', 'Qui sont-ils ? Ce sont mes frères.'), s('أُولَئِكَ أَطِبَّاءُ.', 'Ceux-là sont des médecins.')],
fills: [fq('Plusieurs personnes PROCHES :', '…… طُلَّابٌ.', 'هَؤُلَاءِ', 'هَذَا', 'تِلْكَ'), fq('Plusieurs personnes LOIN :', '…… رِجَالٌ.', 'أُولَئِكَ', 'ذَلِكَ', 'هَؤُلَاءِ'), fq('UN homme proche :', '…… رَجُلٌ.', 'هَذَا', 'هَؤُلَاءِ', 'أُولَئِكَ')] });

T1.l24 = lessonUnit({ id: 't24', title: 'Leçon 24 — أَيُّ ? et les noms sans tanwin', icon: 'أَيُّ', rules: [
  r('Quel ? : أَيُّ', '<b>أَيُّ</b> + nom (au génitif) = « quel… ? »', 'أَيُّ كِتَابٍ هَذَا؟', 'Quel livre est-ce ?'),
  r('Pas de tanwin', 'Certains noms indéfinis n’ont <b>pas de tanwin</b>, et prennent une <b>fatha</b> au lieu de la kasra :<br>• prénoms féminins : فَاطِمَةُ، زَيْنَبُ<br>• prénoms non arabes : إِبْرَاهِيمُ، يُوسُفُ<br>• le modèle أَفْعَلُ : أَحْمَدُ<br>• des pluriels comme مَسَاجِدُ', 'هَذَا بَيْتُ إِبْرَاهِيمَ.', 'C’est la maison d’Ibrahim.'),
], vocab: [v('أَيُّ', 'quel ?'), v('يَوْمٌ', 'un jour', '📅'), v('شَهْرٌ', 'un mois', '🗓️'), v('لُغَةٌ', 'une langue', '🗣️'), v('بَلَدٌ', 'un pays', '🌍'), v('إِبْرَاهِيمُ', 'Ibrahim'), v('يُوسُفُ', 'Youssouf'), v('أَحْمَدُ', 'Ahmed')],
sents: [s('أَيُّ كِتَابٍ هَذَا؟', 'Quel livre est-ce ?'), s('مِنْ أَيِّ بَلَدٍ أَنْتَ؟', 'De quel pays es-tu ?'), s('هَذَا بَيْتُ إِبْرَاهِيمَ.', 'C’est la maison d’Ibrahim.'), s('الْقَلَمُ لِأَحْمَدَ.', 'Le stylo est à Ahmed.'), s('ذَهَبَ يُوسُفُ إِلَى الْمَسْجِدِ.', 'Youssouf est allé à la mosquée.'), s('فِي الْمَدِينَةِ مَسَاجِدُ كَثِيرَةٌ.', 'Il y a beaucoup de mosquées dans la ville.')],
fills: [f('هَذَا بَيْتُ ……', 'إِبْرَاهِيمَ', 'إِبْرَاهِيمٍ', 'إِبْرَاهِيمِ'), f('الْقَلَمُ ……', 'لِأَحْمَدَ', 'لِأَحْمَدٍ'), f('ذَهَبَ …… إِلَى الْمَسْجِدِ.', 'يُوسُفُ', 'يُوسُفٌ'), f('أَيُّ …… هَذَا؟', 'كِتَابٍ', 'كِتَابٌ', 'الْكِتَابُ')] });

T1.l25 = lessonUnit({ id: 't25', title: 'Leçon 25 — مَتَى ? Avant, après', icon: 'مَتَى', rules: [
  r('Quand ? : مَتَى', '<b>مَتَى</b> = quand ?', 'مَتَى رَجَعَ الْمُدَرِّسُ؟', 'Quand l’enseignant est-il revenu ?'),
  r('Avant / après', '<b>قَبْلَ</b> = avant • <b>بَعْدَ</b> = après. Le nom qui suit est au génitif (kasra).', 'ذَهَبَ بَعْدَ الصَّلَاةِ.', 'Il est parti après la prière.'),
], vocab: [v('مَتَى', 'quand ?', '⏰'), v('قَبْلَ', 'avant'), v('بَعْدَ', 'après'), v('صَلَاةٌ', 'une prière', '🕌'), v('الْفَجْرُ', 'l’aube (Fajr)', '🌅'), v('الظُّهْرُ', 'midi (Dhohr)', '☀️'), v('الْعَصْرُ', 'l’après-midi (Asr)', '🌤️'), v('الْمَغْرِبُ', 'le coucher du soleil (Maghrib)', '🌇'), v('الْعِشَاءُ', 'la nuit (Icha)', '🌙'), v('أَمْسِ', 'hier'), v('غَدًا', 'demain')],
sents: [s('مَتَى ذَهَبَ حَامِدٌ إِلَى الْمَدِينَةِ؟', 'Quand Hamid est-il allé en ville ?'), s('ذَهَبَ بَعْدَ صَلَاةِ الظُّهْرِ.', 'Il est parti après la prière de midi.'), s('رَجَعَ أَبِي قَبْلَ الْمَغْرِبِ.', 'Mon père est revenu avant le Maghrib.'), s('خَرَجَتْ أُمِّي بَعْدَ الْعَصْرِ.', 'Ma mère est sortie après le Asr.'), s('مَتَى رَجَعَ الْمُدَرِّسُ؟ رَجَعَ أَمْسِ.', 'Quand l’enseignant est-il revenu ? Hier.')],
fills: [fq('Il est parti APRÈS la prière :', 'ذَهَبَ …… الصَّلَاةِ.', 'بَعْدَ', 'قَبْلَ', 'مَتَى'), fq('Mon père est revenu AVANT le Maghrib :', 'رَجَعَ أَبِي …… الْمَغْرِبِ.', 'قَبْلَ', 'بَعْدَ', 'فَوْقَ'), f('…… رَجَعَ الْمُدَرِّسُ؟ رَجَعَ أَمْسِ.', 'مَتَى', 'مَنْ', 'هَذَا'), f('بَعْدَ ……', 'الصَّلَاةِ', 'الصَّلَاةُ', 'الصَّلَاةَ')] });

T1.l26 = lessonUnit({ id: 't26', title: 'Leçon 26 — Tous les démonstratifs', icon: 'هَذَا', rules: [
  r('Le tableau complet', 'Proche : <b>هَذَا</b> (m) • <b>هَذِهِ</b> (f) • <b>هَؤُلَاءِ</b> (plusieurs personnes)<br>Loin : <b>ذَلِكَ</b> (m) • <b>تِلْكَ</b> (f) • <b>أُولَئِكَ</b> (plusieurs personnes)', 'هَذَا وَلَدٌ وَتِلْكَ بِنْتٌ.', 'Voici un garçon et là-bas une fille.'),
  r('Cet homme, cette femme…', 'Démonstratif + nom avec ال = « ce / cette / ces » :<br>هَذَا الرَّجُلُ = cet homme • تِلْكَ الْمَرْأَةُ = cette femme-là', 'هَذَا الرَّجُلُ طَبِيبٌ.', 'Cet homme est médecin.'),
], vocab: [v('اِمْرَأَةٌ', 'une femme', '👩'), v('رَجُلٌ', 'un homme', '👨'), v('طِفْلٌ', 'un enfant', '🧒'), v('شَابٌّ', 'un jeune homme', '🧑'), v('فَتَاةٌ', 'une jeune fille', '👧'), v('شَيْخٌ', 'un vieil homme', '👴')],
sents: [s('هَذَا الرَّجُلُ طَبِيبٌ.', 'Cet homme est médecin.'), s('تِلْكَ الْمَرْأَةُ مُدَرِّسَةٌ.', 'Cette femme-là est enseignante.'), s('هَؤُلَاءِ الطُّلَّابُ مِنَ الْهِنْدِ.', 'Ces étudiants viennent d’Inde.'), s('أُولَئِكَ الرِّجَالُ فِي الْمَسْجِدِ.', 'Ces hommes-là sont à la mosquée.'), s('ذَلِكَ الطِّفْلُ صَغِيرٌ.', 'Cet enfant-là est petit.'), s('هَذِهِ الْفَتَاةُ أُخْتِي.', 'Cette jeune fille est ma sœur.')],
fills: [f('…… الْمَرْأَةُ مُدَرِّسَةٌ.', 'هَذِهِ', 'هَذَا', 'هَؤُلَاءِ'), f('…… الرِّجَالُ فِي الْمَسْجِدِ.', 'هَؤُلَاءِ', 'هَذَا', 'هَذِهِ'), f('…… الطِّفْلُ صَغِيرٌ.', 'ذَلِكَ', 'تِلْكَ', 'أُولَئِكَ'), f('…… السَّيَّارَةُ جَدِيدَةٌ.', 'تِلْكَ', 'ذَلِكَ', 'أُولَئِكَ')] });

T1.l27 = lessonUnit({ id: 't27', title: 'Leçon 27 — Le pluriel masculin régulier', icon: 'ـُونَ', rules: [
  r('ـُونَ / ـِينَ', 'Pour des hommes, beaucoup de noms font leur pluriel en ajoutant <b>ـُونَ</b> (sujet) ou <b>ـِينَ</b> (complément ou après une préposition).', 'مُسْلِمٌ ← مُسْلِمُونَ', 'un musulman → des musulmans'),
  r('En phrase', 'Sujet : الْمُدَرِّسُونَ فِي الْفَصْلِ.<br>Après une préposition : مَعَ الْمُدَرِّسِينَ.', 'ذَهَبَ الْمُدِيرُ مَعَ الْمُدَرِّسِينَ.', 'Le directeur est parti avec les enseignants.'),
], vocab: [v('مُسْلِمُونَ', 'des musulmans'), v('مُدَرِّسُونَ', 'des enseignants', '👨‍🏫'), v('مُهَنْدِسُونَ', 'des ingénieurs', '👷'), v('فَلَّاحُونَ', 'des paysans', '🧑‍🌾'), v('نَجَّارُونَ', 'des menuisiers', '🪚'), v('مُسَافِرُونَ', 'des voyageurs', '🧳'), v('حَقْلٌ', 'un champ', '🌾'), v('مَعَ', 'avec')],
sents: [s('الْمُسْلِمُونَ فِي الْمَسْجِدِ.', 'Les musulmans sont à la mosquée.'), s('الْمُدَرِّسُونَ فِي الْفَصْلِ.', 'Les enseignants sont dans la classe.'), s('هَؤُلَاءِ مُهَنْدِسُونَ.', 'Ce sont des ingénieurs.'), s('الْفَلَّاحُونَ فِي الْحَقْلِ.', 'Les paysans sont dans le champ.'), s('ذَهَبَ الْمُدِيرُ مَعَ الْمُدَرِّسِينَ.', 'Le directeur est parti avec les enseignants.'), s('هَذَا الطَّعَامُ لِلْمُسَافِرِينَ.', 'Cette nourriture est pour les voyageurs.')],
fills: [f('ذَهَبَ الْمُدِيرُ مَعَ ……', 'الْمُدَرِّسِينَ', 'الْمُدَرِّسُونَ'), f('…… فِي الْحَقْلِ.', 'الْفَلَّاحُونَ', 'الْفَلَّاحِينَ'), f('هَذَا الطَّعَامُ ……', 'لِلْمُسَافِرِينَ', 'لِلْمُسَافِرُونَ'), f('هَؤُلَاءِ ……', 'مُهَنْدِسُونَ', 'مُهَنْدِسِينَ')] });

T1.l28 = lessonUnit({ id: 't28', title: 'Leçon 28 — Le pluriel féminin régulier', icon: 'ـَاتٌ', rules: [
  r('ـَاتٌ', 'On remplace <b>ة</b> par <b>ـَاتٌ</b> (sujet) ou <b>ـَاتٍ</b> (complément, après préposition). Ce pluriel ne prend jamais de fatha à la fin.', 'مُدَرِّسَةٌ ← مُدَرِّسَاتٌ', 'une enseignante → des enseignantes'),
], vocab: [v('مُسْلِمَاتٌ', 'des musulmanes'), v('مُدَرِّسَاتٌ', 'des enseignantes', '👩‍🏫'), v('طَالِبَاتٌ', 'des étudiantes', '👩‍🎓'), v('مُمَرِّضَاتٌ', 'des infirmières', '👩‍⚕️'), v('سَيَّارَاتٌ', 'des voitures', '🚗'), v('أَخَوَاتٌ', 'des sœurs', '👭'), v('مُسْتَشْفًى', 'un hôpital', '🏥'), v('شَارِعٌ', 'une rue', '🛣️')],
sents: [s('الْمُدَرِّسَاتُ فِي الْمَدْرَسَةِ.', 'Les enseignantes sont à l’école.'), s('هَؤُلَاءِ طَالِبَاتٌ مُجْتَهِدَاتٌ.', 'Ce sont des étudiantes travailleuses.'), s('أَخَوَاتِي فِي الْبَيْتِ.', 'Mes sœurs sont à la maison.'), s('الْمُمَرِّضَاتُ فِي الْمُسْتَشْفَى.', 'Les infirmières sont à l’hôpital.'), s('فِي الشَّارِعِ سَيَّارَاتٌ كَثِيرَةٌ.', 'Il y a beaucoup de voitures dans la rue.')],
fills: [f('…… فِي الْمَدْرَسَةِ.', 'الْمُدَرِّسَاتُ', 'الْمُدَرِّسَاتَ'), f('هَؤُلَاءِ ……', 'طَالِبَاتٌ', 'طَالِبَةٌ', 'طَالِبٌ'), f('فِي الشَّارِعِ …… كَثِيرَةٌ.', 'سَيَّارَاتٌ', 'سَيَّارَةٌ')],
qs: [qa('Quel est le pluriel de « مُسْلِمَةٌ » ?', 'مُسْلِمَاتٌ', ['مُسْلِمُونَ', 'مُسْلِمَةٌ'])] });

T1.l29 = lessonUnit({ id: 't29', title: 'Leçon 29 — Le pluriel brisé', icon: 'كُتُبٌ', rules: [
  r('Un pluriel qui change le mot', 'Beaucoup de noms changent de forme à l’intérieur : c’est le <b>pluriel brisé</b> (جَمْعُ التَّكْسِيرِ). On l’apprend avec le mot.', 'كِتَابٌ ← كُتُبٌ', 'un livre → des livres'),
  r('Les pluriels de choses', 'Le pluriel de <b>choses ou d’animaux</b> se traite comme un <b>féminin singulier</b> : هَذِهِ كُتُبٌ (et pas هَؤُلَاءِ).', 'هَذِهِ كُتُبٌ جَدِيدَةٌ.', 'Ce sont des livres neufs.'),
], vocab: [v('كُتُبٌ', 'des livres (كِتَابٌ)', '📚'), v('أَقْلَامٌ', 'des stylos (قَلَمٌ)', '✏️'), v('بُيُوتٌ', 'des maisons (بَيْتٌ)', '🏘️'), v('أَبْوَابٌ', 'des portes (بَابٌ)', '🚪'), v('دُرُوسٌ', 'des leçons (دَرْسٌ)', '📝'), v('نُجُومٌ', 'des étoiles (نَجْمٌ)', '✨'), v('جِمَالٌ', 'des chameaux (جَمَلٌ)', '🐪'), v('أَوْلَادٌ', 'des enfants (وَلَدٌ)', '👦')],
sents: [s('هَذِهِ كُتُبٌ جَدِيدَةٌ.', 'Ce sont des livres neufs.'), s('الْأَقْلَامُ عَلَى الْمَكْتَبِ.', 'Les stylos sont sur le bureau.'), s('تِلْكَ بُيُوتٌ كَبِيرَةٌ.', 'Ce sont de grandes maisons.'), s('هَؤُلَاءِ رِجَالٌ وَتِلْكَ جِمَالٌ.', 'Ceux-ci sont des hommes et ceux-là des chameaux.'), s('الْأَبْوَابُ مَفْتُوحَةٌ.', 'Les portes sont ouvertes.'), s('فِي السَّمَاءِ نُجُومٌ كَثِيرَةٌ.', 'Il y a beaucoup d’étoiles dans le ciel.')],
fills: [f('…… كُتُبٌ.', 'هَذِهِ', 'هَؤُلَاءِ'), f('…… رِجَالٌ.', 'هَؤُلَاءِ', 'هَذِهِ'), f('الْأَبْوَابُ ……', 'مَفْتُوحَةٌ', 'مَفْتُوحُونَ'), f('تِلْكَ بُيُوتٌ ……', 'كَبِيرَةٌ', 'كَبِيرُونَ')],
qs: [qa('Quel est le pluriel de « كِتَابٌ » ?', 'كُتُبٌ', ['كِتَابَاتٌ', 'كِتَابُونَ']), qa('Quel est le pluriel de « قَلَمٌ » ?', 'أَقْلَامٌ', ['قَلَمَاتٌ', 'قَلَمُونَ'])] });

T1.l30 = lessonUnit({ id: 't30', title: 'Leçon 30 — Le duel : deux', icon: 'ـَانِ', rules: [
  r('Deux : ـَانِ / ـَيْنِ', 'Pour <b>deux</b>, on ajoute <b>ـَانِ</b> (sujet) ou <b>ـَيْنِ</b> (complément, après préposition).', 'كِتَابٌ ← كِتَابَانِ', 'un livre → deux livres'),
  r('Avec ة', 'Le ة redevient ت : سَيَّارَةٌ → <b>سَيَّارَتَانِ</b>.', 'عِنْدِي سَيَّارَتَانِ.', 'J’ai deux voitures.'),
], vocab: [v('كِتَابَانِ', 'deux livres', '📚'), v('قَلَمَانِ', 'deux stylos', '✏️'), v('وَلَدَانِ', 'deux garçons', '👦'), v('بِنْتَانِ', 'deux filles', '👧'), v('سَيَّارَتَانِ', 'deux voitures', '🚗'), v('عَيْنَانِ', 'deux yeux', '👀'), v('يَدَانِ', 'deux mains', '🙌'), v('عِنْدِي', 'j’ai (chez moi)')],
sents: [s('عَلَى الْمَكْتَبِ كِتَابَانِ.', 'Il y a deux livres sur le bureau.'), s('لِي أَخَوَانِ.', 'J’ai deux frères.'), s('لِلْإِنْسَانِ عَيْنَانِ وَيَدَانِ.', 'L’être humain a deux yeux et deux mains.'), s('جَلَسَ الْمُدَرِّسُ بَيْنَ الطَّالِبَيْنِ.', 'L’enseignant s’est assis entre les deux étudiants.'), s('عِنْدِي سَيَّارَتَانِ.', 'J’ai deux voitures.')],
fills: [f('عَلَى الْمَكْتَبِ ……', 'كِتَابَانِ', 'كِتَابَيْنِ'), f('جَلَسَ الْمُدَرِّسُ بَيْنَ ……', 'الطَّالِبَيْنِ', 'الطَّالِبَانِ'), f('لِلْإِنْسَانِ …… وَيَدَانِ.', 'عَيْنَانِ', 'عَيْنَيْنِ')],
qs: [qa('« Deux voitures » se dit…', 'سَيَّارَتَانِ', ['سَيَّارَاتٌ', 'سَيَّارَةٌ'])] });

T1.l31 = lessonUnit({ id: 't31', title: 'Leçon 31 — Ces deux… et كَمْ ?', icon: 'كَمْ', rules: [
  r('Ces deux…', '<b>هَذَانِ</b> (m) / <b>هَاتَانِ</b> (f) = ces deux-ci<br><b>ذَانِكَ</b> (m) / <b>تَانِكَ</b> (f) = ces deux-là', 'هَذَانِ طَالِبَانِ وَهَاتَانِ طَالِبَتَانِ.', 'Voici deux étudiants et deux étudiantes.'),
  r('Combien ? : كَمْ', '<b>كَمْ</b> + nom <b>singulier</b> avec tanwin fatha (ـًا).<br>Le mot رَكْعَةٌ a deux sens : une unité de prière, ou l’inclinaison.', 'كَمْ رَكْعَةً فِي صَلَاةِ الْفَجْرِ؟', 'Combien de rak‘a dans la prière de l’aube ?'),
], vocab: [v('هَذَانِ', 'ces deux-ci (m)'), v('هَاتَانِ', 'ces deux-ci (f)'), v('ذَانِكَ', 'ces deux-là (m)'), v('تَانِكَ', 'ces deux-là (f)'), v('كَمْ', 'combien ?', '🔢'), v('رَكْعَةٌ', 'une rak‘a', '🕌')],
sents: [s('هَذَانِ طَالِبَانِ.', 'Voici deux étudiants.'), s('هَاتَانِ مُدَرِّسَتَانِ.', 'Voici deux enseignantes.'), s('كَمْ أَخًا لَكَ؟', 'Combien de frères as-tu ?'), s('لِي أَخَوَانِ.', 'J’ai deux frères.'), s('كَمْ رَكْعَةً فِي صَلَاةِ الْفَجْرِ؟', 'Combien de rak‘a dans la prière de l’aube ?'), s('فِي صَلَاةِ الْفَجْرِ رَكْعَتَانِ.', 'Il y a deux rak‘a dans la prière de l’aube.')],
fills: [f('…… طَالِبَانِ.', 'هَذَانِ', 'هَاتَانِ', 'هَذَا'), f('…… مُدَرِّسَتَانِ.', 'هَاتَانِ', 'هَذَانِ', 'هَذِهِ'), f('كَمْ …… عِنْدَكَ؟', 'كِتَابًا', 'كِتَابٌ', 'كُتُبٌ'), f('فِي صَلَاةِ الْفَجْرِ ……', 'رَكْعَتَانِ', 'رَكْعَتَيْنِ', 'رَكَعَاتٌ')] });

T1.l32 = lessonUnit({ id: 't32', title: 'Leçon 32 — Les nombres de 1 à 10', icon: '١٢٣', rules: [
  r('Compter', '١ وَاحِدٌ • ٢ اِثْنَانِ • ٣ ثَلَاثَةٌ • ٤ أَرْبَعَةٌ • ٥ خَمْسَةٌ<br>٦ سِتَّةٌ • ٧ سَبْعَةٌ • ٨ ثَمَانِيَةٌ • ٩ تِسْعَةٌ • ١٠ عَشَرَةٌ', 'وَاحِدٌ، اِثْنَانِ، ثَلَاثَةٌ، أَرْبَعَةٌ، خَمْسَةٌ', 'un, deux, trois, quatre, cinq'),
  r('Les chiffres', 'En Orient, on écrit : ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠.<br>Les chiffres qu’on utilise en France (1, 2, 3…) s’appellent d’ailleurs « chiffres arabes » : ils viennent du Maghreb !', 'سِتَّةٌ، سَبْعَةٌ، ثَمَانِيَةٌ، تِسْعَةٌ، عَشَرَةٌ', 'six, sept, huit, neuf, dix'),
], vocab: [v('وَاحِدٌ', 'un (١)'), v('اِثْنَانِ', 'deux (٢)'), v('ثَلَاثَةٌ', 'trois (٣)'), v('أَرْبَعَةٌ', 'quatre (٤)'), v('خَمْسَةٌ', 'cinq (٥)'), v('سِتَّةٌ', 'six (٦)'), v('سَبْعَةٌ', 'sept (٧)'), v('ثَمَانِيَةٌ', 'huit (٨)'), v('تِسْعَةٌ', 'neuf (٩)'), v('عَشَرَةٌ', 'dix (١٠)')], nv: 7,
qs: [qa('Combien font ٢ + ٣ ?', 'خَمْسَةٌ', ['أَرْبَعَةٌ', 'سِتَّةٌ']), qa('Quel nombre vient après سَبْعَةٌ ?', 'ثَمَانِيَةٌ', ['سِتَّةٌ', 'تِسْعَةٌ']), q('Quel chiffre est « ٧ » ?', '7', ['6', '8', '9']), q('Quel chiffre est « ٤ » ?', '4', ['3', '5', '6']), qa('Combien font ٥ + ٥ ?', 'عَشَرَةٌ', ['تِسْعَةٌ', 'ثَمَانِيَةٌ'])], trace: '١٢٣' });

T1.l33 = lessonUnit({ id: 't33', title: 'Leçon 33 — Compter des choses', icon: '٣', rules: [
  r('Un, deux… puis à partir de trois', '• <b>1 et 2</b> viennent après le nom : كِتَابٌ وَاحِدٌ — ou simplement le duel : كِتَابَانِ.<br>• De <b>3 à 10</b> : le nombre vient <b>avant</b>, et le nom est au <b>pluriel</b>, au génitif.', 'ثَلَاثَةُ كُتُبٍ', 'trois livres'),
  r('Le genre « à l’envers »', 'De 3 à 10, le nombre prend le genre <b>inverse</b> du nom (au singulier) :<br>• nom masculin → nombre avec ة : خَمْسَةُ أَوْلَادٍ<br>• nom féminin → nombre sans ة : خَمْسُ بَنَاتٍ', 'خَمْسُ بَنَاتٍ وَخَمْسَةُ أَوْلَادٍ', 'cinq filles et cinq garçons'),
], vocab: [v('أُسْبُوعٌ', 'une semaine', '🗓️'), v('أَيَّامٌ', 'des jours'), v('رَكَعَاتٌ', 'des rak‘a'), v('طُلَّابٌ', 'des étudiants'), v('عِنْدَهُ', 'il a')],
sents: [s('عِنْدِي ثَلَاثَةُ أَقْلَامٍ.', 'J’ai trois stylos.'), s('فِي الْفَصْلِ عَشَرَةُ طُلَّابٍ.', 'Il y a dix étudiants dans la classe.'), s('لِي أَرْبَعُ أَخَوَاتٍ.', 'J’ai quatre sœurs.'), s('صَلَاةُ الظُّهْرِ أَرْبَعُ رَكَعَاتٍ.', 'La prière de midi a quatre rak‘a.'), s('فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.', 'Il y a sept jours dans la semaine.'), s('عِنْدَهُ سَيَّارَةٌ وَاحِدَةٌ.', 'Il a une seule voiture.')],
fills: [f('عِنْدِي …… أَقْلَامٍ.', 'ثَلَاثَةُ', 'ثَلَاثُ'), f('لِي …… أَخَوَاتٍ.', 'أَرْبَعُ', 'أَرْبَعَةُ'), f('فِي الْأُسْبُوعِ سَبْعَةُ ……', 'أَيَّامٍ', 'يَوْمٍ', 'أَيَّامٌ'), f('فِي الْفَصْلِ عَشَرَةُ ……', 'طُلَّابٍ', 'طَالِبٍ', 'طُلَّابٌ'), f('عِنْدَهُ سَيَّارَةٌ ……', 'وَاحِدَةٌ', 'وَاحِدٌ')] });

T1.l34 = lessonUnit({ id: 't34', title: 'Leçon 34 — ذَاكَ et un petit texte', icon: 'ذَاكَ', rules: [
  r('ذَاكَ', '<b>ذَاكَ</b> veut dire « cela », comme ذَلِكَ, pour une chose à distance moyenne.', 'ذَاكَ بَيْتُ الْإِمَامِ.', 'Ça, c’est la maison de l’imam.'),
], text: { title: 'Texte : le vendredi de Hamid', lines: [
  s('ذَهَبَ حَامِدٌ إِلَى الْمَسْجِدِ قَبْلَ صَلَاةِ الْجُمُعَةِ.', 'Hamid est allé à la mosquée avant la prière du vendredi.'),
  s('الْمَسْجِدُ كَبِيرٌ وَجَمِيلٌ.', 'La mosquée est grande et belle.'),
  s('جَلَسَ حَامِدٌ أَمَامَ الْإِمَامِ.', 'Hamid s’est assis devant l’imam.'),
  s('بَعْدَ الصَّلَاةِ قَرَأَ الْقُرْآنَ.', 'Après la prière, il a lu le Coran.'),
  s('ثُمَّ رَجَعَ إِلَى الْبَيْتِ.', 'Puis il est rentré à la maison.'),
  s('أُمُّهُ فِي الْمَطْبَخِ وَأَبُوهُ فِي الْحَدِيقَةِ.', 'Sa mère est dans la cuisine et son père dans le jardin.')] },
vocab: [v('ذَاكَ', 'cela'), v('جُمُعَةٌ', 'le vendredi', '🕌'), v('قُرْآنٌ', 'le Coran', '📗'), v('ثُمَّ', 'puis, ensuite'), v('إِمَامٌ', 'un imam')],
qs: [q('Où Hamid s’est-il assis ?', 'devant l’imam', ['derrière l’imam', 'dans la cuisine']), q('Qu’a fait Hamid après la prière ?', 'il a lu le Coran', ['il a mangé', 'il est allé au marché']), q('Où est sa mère ?', 'dans la cuisine', ['dans le jardin', 'à la mosquée']), q('Où est son père ?', 'dans le jardin', ['dans la cuisine', 'à l’école'])] });

T1.l35 = lessonUnit({ id: 't35', title: 'Leçon 35 — Les couleurs', icon: '🎨', rules: [
  r('Masculin et féminin', 'Les couleurs : masculin sur le modèle <b>أَفْعَلُ</b>, féminin sur le modèle <b>فَعْلَاءُ</b>. Elles ne prennent <b>jamais de tanwin</b>.<br>أَحْمَرُ / حَمْرَاءُ rouge • أَصْفَرُ / صَفْرَاءُ jaune • أَخْضَرُ / خَضْرَاءُ vert<br>أَزْرَقُ / زَرْقَاءُ bleu • أَبْيَضُ / بَيْضَاءُ blanc • أَسْوَدُ / سَوْدَاءُ noir', 'قَلَمٌ أَحْمَرُ وَسَيَّارَةٌ حَمْرَاءُ', 'un stylo rouge et une voiture rouge'),
], vocab: [v('أَحْمَرُ', 'rouge', '🔴'), v('أَصْفَرُ', 'jaune', '🟡'), v('أَخْضَرُ', 'vert', '🟢'), v('أَزْرَقُ', 'bleu', '🔵'), v('أَبْيَضُ', 'blanc', '⚪'), v('أَسْوَدُ', 'noir', '⚫'), v('لَوْنٌ', 'une couleur', '🎨')], nv: 6,
sents: [s('مَا لَوْنُ السَّيَّارَةِ؟', 'De quelle couleur est la voiture ?'), s('السَّيَّارَةُ بَيْضَاءُ.', 'La voiture est blanche.'), s('قَمِيصِي أَزْرَقُ.', 'Ma chemise est bleue.'), s('السَّمَاءُ زَرْقَاءُ.', 'Le ciel est bleu.'), s('هَذَا قَلَمٌ أَسْوَدُ.', 'C’est un stylo noir.'), s('الشَّجَرَةُ خَضْرَاءُ.', 'L’arbre est vert.')],
fills: [f('السَّيَّارَةُ ……', 'بَيْضَاءُ', 'أَبْيَضُ'), f('قَمِيصِي ……', 'أَزْرَقُ', 'زَرْقَاءُ'), f('هَذَا قَلَمٌ ……', 'أَسْوَدُ', 'أَسْوَدٌ', 'سَوْدَاءُ'), f('الشَّجَرَةُ ……', 'خَضْرَاءُ', 'أَخْضَرُ')] });

T1.l36 = lessonUnit({ id: 't36', title: 'Leçon 36 — Encore des noms sans tanwin', icon: 'مَسَاجِدُ', rules: [
  r('Les pluriels « lourds »', 'Ne prennent pas de tanwin :<br>• les pluriels sur les modèles <b>مَفَاعِلُ / مَفَاعِيلُ</b> : مَسَاجِدُ، مَفَاتِيحُ، مَدَارِسُ<br>• les pluriels en <b>ـَاءُ</b> : أَصْدِقَاءُ، أَطِبَّاءُ<br>Au génitif indéfini, ils prennent une <b>fatha</b> : فِي مَسَاجِدَ كَثِيرَةٍ.', 'فِي الْمَدِينَةِ مَسَاجِدُ كَثِيرَةٌ.', 'Il y a beaucoup de mosquées dans la ville.'),
  r('Avec ال ou en annexion', 'Avec <b>ال</b>, ou quand ils sont annexés, ils reprennent la kasra normale : فِي <b>الْمَسَاجِدِ</b>.', 'الْمَفَاتِيحُ فِي الْحَقِيبَةِ.', 'Les clés sont dans le sac.'),
], vocab: [v('مَسَاجِدُ', 'des mosquées', '🕌'), v('مَفَاتِيحُ', 'des clés', '🔑'), v('أَصْدِقَاءُ', 'des amis', '🤝'), v('أَطِبَّاءُ', 'des médecins', '🩺'), v('فَنَادِقُ', 'des hôtels', '🏨'), v('شَوَارِعُ', 'des rues', '🛣️'), v('مَدَارِسُ', 'des écoles', '🏫'), v('دَفَاتِرُ', 'des cahiers', '📓')],
sents: [s('فِي الْمَدِينَةِ مَسَاجِدُ كَثِيرَةٌ.', 'Il y a beaucoup de mosquées dans la ville.'), s('هَؤُلَاءِ أَطِبَّاءُ.', 'Ce sont des médecins.'), s('ذَهَبَ حَامِدٌ مَعَ أَصْدِقَائِهِ.', 'Hamid est parti avec ses amis.'), s('الْمَفَاتِيحُ فِي الْحَقِيبَةِ.', 'Les clés sont dans le sac.'), s('فِي هَذَا الشَّارِعِ فَنَادِقُ كَبِيرَةٌ.', 'Il y a de grands hôtels dans cette rue.'), s('دَفَاتِرُ الطُّلَّابِ عَلَى الْمَكْتَبِ.', 'Les cahiers des étudiants sont sur le bureau.')],
fills: [f('فِي الْمَدِينَةِ …… كَثِيرَةٌ.', 'مَسَاجِدُ', 'مَسَاجِدٌ'), f('صَلَّى الْمُسَافِرُ فِي ……', 'مَسَاجِدَ كَثِيرَةٍ', 'مَسَاجِدٍ كَثِيرَةٍ'), f('هَؤُلَاءِ ……', 'أَطِبَّاءُ', 'أَطِبَّاءٌ'), f('الْمَفَاتِيحُ فِي ……', 'الْحَقِيبَةِ', 'الْحَقِيبَةُ')] });

/* Assemblage du Tome 1 */
(function () {
  const L1to6 = T_UNITS;
  const E1 = MOD_TOME.units.find(u => u.id === 'tx');
  E1.title = 'Examen 1 (leçons 1 à 6)';
  const L = T1;
  MOD_TOME.title = 'Tome 1 de Médine';
  MOD_TOME.sub = '39 leçons : les bases de la langue';
  MOD_TOME.units = [
    ...L1to6, E1,
    L.l7, L.l8, L.l9, examUnit('tx2', 'Examen 2 (leçons 7 à 9)', [L.l7, L.l8, L.l9]),
    L.l10, L.l11, L.l12, examUnit('tx3', 'Examen 3 (leçons 10 à 12)', [L.l10, L.l11, L.l12]),
    L.l13, L.l14, L.l15, examUnit('tx4', 'Examen 4 (leçons 13 à 15)', [L.l13, L.l14, L.l15]),
    reviewUnit('t16', 'Leçon 16 — Révision (leçons 7 à 9)', [L.l7, L.l8, L.l9]),
    reviewUnit('t17', 'Leçon 17 — Révision (leçons 10 à 12)', [L.l10, L.l11, L.l12]),
    reviewUnit('t18', 'Leçon 18 — Révision (leçons 13 à 15)', [L.l13, L.l14, L.l15]),
    L.l19, L.l20, examUnit('tx5', 'Examen 5 (leçons 16 à 20)', [L.l13, L.l14, L.l15, L.l19, L.l20]),
    L.l21, L.l22, L.l23, examUnit('tx6', 'Examen 6 (leçons 21 à 23)', [L.l21, L.l22, L.l23]),
    L.l24, L.l25, L.l26, L.l27, L.l28, examUnit('tx7', 'Examen 7 (leçons 24 à 28)', [L.l24, L.l25, L.l26, L.l27, L.l28]),
    L.l29, L.l30, L.l31, examUnit('tx8', 'Examen 8 (leçons 29 à 31)', [L.l29, L.l30, L.l31]),
    L.l32, L.l33, L.l34, examUnit('tx9', 'Examen 9 (leçons 32 à 34)', [L.l32, L.l33, L.l34]),
    L.l35, L.l36,
    reviewUnit('t37', 'Leçon 37 — Révision (leçons 19 à 26)', [L.l19, L.l20, L.l21, L.l22, L.l23, L.l24, L.l25, L.l26]),
    reviewUnit('t38', 'Leçon 38 — Révision (leçons 27 à 31)', [L.l27, L.l28, L.l29, L.l30, L.l31]),
    reviewUnit('t39', 'Leçon 39 — Révision (leçons 32 à 36)', [L.l32, L.l33, L.l34, L.l35, L.l36]),
    examUnit('txf', 'Examen final du Tome 1', [...L1to6.map(u => ({ make: u.make })), ...Object.values(L)]),
  ];
})();
