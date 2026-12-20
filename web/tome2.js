/* Tome 2 — contenu écrit pour Alif, d’après le sommaire du Tome 2 (43 cours) */
'use strict';
addTr([
  { ar: 'مِائَةٌ', tr: 'mi’atoun' }, { ar: 'مِائَةُ', tr: 'mi’atou' }, { ar: 'اِثْنَا', tr: 'ithnâ' }, { ar: 'لَكِنِّي', tr: 'lâkinnî' },
  { ar: 'لَكِنَّهُ', tr: 'lâkinnahou' }, { ar: 'لَكِنَّ', tr: 'lâkinna' }, { ar: 'اشْتَرَيْتَهُ', tr: 'chtaraytahou' }, { ar: 'اسْمَكَ', tr: 'smaka' },
  { ar: 'الَّذِي', tr: 'alladhî' }, { ar: 'الَّتِي', tr: 'allatî' }, { ar: 'الَّذِينَ', tr: 'alladhîna' }, { ar: 'إِلَهَ', tr: 'ilâha' },
]);
const T2 = {};
T2.l1 = lessonUnit({ id: 'u1', title: 'Leçon 1 — إِنَّ : « certes »', icon: 'إِنَّ', rules: [
  r('إِنَّ renforce la phrase', '<b>إِنَّ</b> se place devant une phrase nominale pour l’affirmer. Son sujet prend la <b>fatha</b> ; le khabar garde la damma.<br>الدَّرْسُ سَهْلٌ → إِنَّ <b>الدَّرْسَ</b> سَهْلٌ', 'إِنَّ اللهَ غَفُورٌ رَحِيمٌ.', 'Certes, Allah est Pardonneur et Miséricordieux.'),
  r('Avec un pronom', 'إِنَّ + pronom attaché : إِنَّهُ (certes il) • إِنَّهَا (certes elle) • إِنِّي (certes je) • إِنَّكَ (certes tu)', 'إِنَّهُ طَالِبٌ مُجْتَهِدٌ.', 'C’est vraiment un étudiant travailleur.'),
], vocab: [v('إِنَّ', 'certes, vraiment'), v('مُجْتَهِدٌ', 'travailleur, appliqué', '📚'), v('غَفُورٌ', 'qui pardonne beaucoup'), v('رَحِيمٌ', 'miséricordieux'), v('صَادِقٌ', 'sincère, véridique'), v('كَرِيمٌ', 'généreux', '🎁'), v('عَالِمٌ', 'un savant', '🧑‍🏫'), v('سَهْلٌ', 'facile', '👌')],
sents: [s('إِنَّ اللهَ غَفُورٌ رَحِيمٌ.', 'Certes, Allah est Pardonneur et Miséricordieux.'), s('إِنَّ الدَّرْسَ سَهْلٌ.', 'La leçon est vraiment facile.'), s('إِنَّ الطَّالِبَ مُجْتَهِدٌ.', 'L’étudiant est vraiment travailleur.'), s('إِنَّهُ رَجُلٌ كَرِيمٌ.', 'C’est un homme généreux.'), s('إِنَّ الْمُدَرِّسَةَ فِي الْفَصْلِ.', 'L’enseignante est bien dans la classe.'), s('إِنَّكَ صَادِقٌ.', 'Tu es vraiment sincère.')],
fills: [f('إِنَّ …… سَهْلٌ.', 'الدَّرْسَ', 'الدَّرْسُ', 'الدَّرْسِ'), f('إِنَّ الطَّالِبَ ……', 'مُجْتَهِدٌ', 'مُجْتَهِدًا'), f('إِنَّ …… فِي الْفَصْلِ.', 'الْمُدَرِّسَةَ', 'الْمُدَرِّسَةُ'), f('…… الْبَيْتَ كَبِيرٌ.', 'إِنَّ', 'هُوَ', 'هَذَا')] });

T2.l2 = lessonUnit({ id: 'u2', title: 'Leçon 2 — Les sœurs de إِنَّ, أَمْ, cent et mille', icon: 'لَعَلَّ', rules: [
  r('Les sœurs de إِنَّ', 'Elles marchent pareil (sujet à la fatha) :<br><b>لَكِنَّ</b> mais • <b>كَأَنَّ</b> comme si, on dirait • <b>لَيْتَ</b> si seulement • <b>لَعَلَّ</b> peut-être', 'لَعَلَّ الْمُدَرِّسَ مَرِيضٌ.', 'Peut-être que l’enseignant est malade.'),
  r('Ou bien ? : أَمْ', 'Dans une question à choix : <b>أَ … أَمْ …</b>', 'أَطَبِيبٌ أَنْتَ أَمْ مُهَنْدِسٌ؟', 'Es-tu médecin ou ingénieur ?'),
  r('Cent et mille', '<b>مِائَةٌ</b> = cent (le ا ne se prononce pas : « mi’a ») • <b>أَلْفٌ</b> = mille. Le nom qui suit est au singulier, au génitif.', 'ثَمَنُ الْكِتَابِ مِائَةُ رِيَالٍ.', 'Le prix du livre est de cent riyals.'),
], vocab: [v('لَكِنَّ', 'mais'), v('كَأَنَّ', 'comme si, on dirait'), v('لَيْتَ', 'si seulement'), v('لَعَلَّ', 'peut-être'), v('أَمْ', 'ou bien (question)'), v('مِائَةٌ', 'cent', '💯'), v('أَلْفٌ', 'mille'), v('ثَمَنٌ', 'un prix', '🏷️')],
sents: [s('الْبَيْتُ قَدِيمٌ لَكِنَّهُ جَمِيلٌ.', 'La maison est vieille mais elle est belle.'), s('لَعَلَّ الْمُدَرِّسَ مَرِيضٌ.', 'Peut-être que l’enseignant est malade.'), s('لَيْتَ الْعُطْلَةَ طَوِيلَةٌ.', 'Si seulement les vacances étaient longues !'), s('كَأَنَّ الْقَمَرَ مِصْبَاحٌ.', 'On dirait que la lune est une lampe.'), s('أَطَبِيبٌ أَنْتَ أَمْ مُهَنْدِسٌ؟', 'Es-tu médecin ou ingénieur ?'), s('ثَمَنُ الْكِتَابِ مِائَةُ رِيَالٍ.', 'Le prix du livre est de cent riyals.')],
fills: [f('لَعَلَّ …… مَرِيضٌ.', 'الْمُدَرِّسَ', 'الْمُدَرِّسُ'), fq('« mais » :', 'الْبَيْتُ قَدِيمٌ …… جَمِيلٌ.', 'لَكِنَّهُ', 'لَعَلَّهُ', 'لَيْتَهُ'), fq('Question à choix :', 'أَطَبِيبٌ أَنْتَ …… مُهَنْدِسٌ؟', 'أَمْ', 'إِنَّ', 'لَعَلَّ'), f('ثَمَنُ الْكِتَابِ مِائَةُ ……', 'رِيَالٍ', 'رِيَالَاتٍ', 'رِيَالٌ')] });

T2.l3 = lessonUnit({ id: 'u3', title: 'Leçon 3 — Le passé avec toutes les personnes', icon: 'كَتَبْتُ', rules: [
  r('J’ai écrit, tu as écrit…', 'On ajoute une terminaison au verbe :<br>كَتَبْ<b>تُ</b> j’ai écrit • كَتَبْ<b>تَ</b> tu (h) • كَتَبْ<b>تِ</b> tu (f)<br>كَتَبَ il • كَتَبَ<b>تْ</b> elle<br>كَتَبْ<b>نَا</b> nous • كَتَبْ<b>تُمْ</b> vous • كَتَبُ<b>وا</b> ils (le ا final ne se prononce pas)', 'كَتَبْتُ رِسَالَةً إِلَى أَبِي.', 'J’ai écrit une lettre à mon père.'),
  r('Est-ce que ? : هَلْ', '<b>هَلْ</b> pose une question oui / non, comme أَ.', 'هَلْ فَهِمْتِ الدَّرْسَ يَا مَرْيَمُ؟', 'As-tu compris la leçon, Maryam ?'),
], vocab: [v('كَتَبْتُ', 'j’ai écrit'), v('ذَهَبْتَ', 'tu es allé'), v('ذَهَبْتِ', 'tu es allée'), v('ذَهَبْنَا', 'nous sommes allés'), v('ذَهَبْتُمْ', 'vous êtes allés'), v('ذَهَبُوا', 'ils sont allés'), v('رِسَالَةٌ', 'une lettre', '✉️'), v('هَلْ', 'est-ce que ?')],
sents: [s('كَتَبْتُ رِسَالَةً إِلَى أَبِي.', 'J’ai écrit une lettre à mon père.'), s('أَيْنَ ذَهَبْتَ يَا خَالِدُ؟', 'Où es-tu allé, Khaled ?'), s('ذَهَبْتُ إِلَى السُّوقِ.', 'Je suis allé au marché.'), s('هَلْ فَهِمْتِ الدَّرْسَ يَا مَرْيَمُ؟', 'As-tu compris la leçon, Maryam ?'), s('ذَهَبْنَا إِلَى الْمَسْجِدِ.', 'Nous sommes allés à la mosquée.'), s('خَرَجُوا مِنَ الْفَصْلِ.', 'Ils sont sortis de la classe.'), s('مَتَى رَجَعْتُمْ؟', 'Quand êtes-vous revenus ?')],
fills: [fq('« J’ »ai écrit :', '…… رِسَالَةً.', 'كَتَبْتُ', 'كَتَبَ', 'كَتَبُوا'), fq('« Nous » sommes allés à la mosquée :', '…… إِلَى الْمَسْجِدِ.', 'ذَهَبْنَا', 'ذَهَبُوا', 'ذَهَبْتُ'), fq('« Ils » sont sortis :', '…… مِنَ الْفَصْلِ.', 'خَرَجُوا', 'خَرَجْنَا', 'خَرَجَتْ'), fq('À une femme : « As-tu compris ? »', 'هَلْ …… الدَّرْسَ؟', 'فَهِمْتِ', 'فَهِمْتَ', 'فَهِمَ')] });

T2.l4 = lessonUnit({ id: 'u4', title: 'Leçon 4 — كَانَ et ses sœurs', icon: 'كَانَ', rules: [
  r('كَانَ : « était »', '<b>كَانَ</b> met une phrase nominale au passé. Le sujet garde la damma, mais le khabar prend la <b>fatha</b> :<br>الْجَوُّ بَارِدٌ → كَانَ الْجَوُّ <b>بَارِدًا</b>', 'كَانَ الْجَوُّ بَارِدًا.', 'Il faisait froid.'),
  r('Les sœurs de كَانَ', 'Même fonctionnement : <b>صَارَ</b> devenir • <b>لَيْسَ</b> ne pas être • <b>أَصْبَحَ</b> devenir', 'لَيْسَ الدَّرْسُ صَعْبًا.', 'La leçon n’est pas difficile.'),
], vocab: [v('كَانَ', 'il était'), v('صَارَ', 'il est devenu'), v('لَيْسَ', 'il n’est pas'), v('جَوٌّ', 'le temps (météo)', '🌦️'), v('صَعْبٌ', 'difficile', '😓'), v('غَنِيٌّ', 'riche', '💰'), v('فَقِيرٌ', 'pauvre'), v('نَظِيفٌ', 'propre', '✨')],
sents: [s('كَانَ الْجَوُّ بَارِدًا.', 'Il faisait froid.'), s('كَانَ أَبِي مُدَرِّسًا.', 'Mon père était enseignant.'), s('لَيْسَ الدَّرْسُ صَعْبًا.', 'La leçon n’est pas difficile.'), s('صَارَ الْوَلَدُ رَجُلًا.', 'Le garçon est devenu un homme.'), s('كَانَتِ الْغُرْفَةُ نَظِيفَةً.', 'La chambre était propre.'), s('كَانَ الرَّجُلُ فَقِيرًا فَصَارَ غَنِيًّا.', 'L’homme était pauvre puis il est devenu riche.')],
fills: [f('كَانَ الْجَوُّ ……', 'بَارِدًا', 'بَارِدٌ'), f('لَيْسَ الدَّرْسُ ……', 'صَعْبًا', 'صَعْبٌ'), f('صَارَ …… رَجُلًا.', 'الْوَلَدُ', 'الْوَلَدَ'), f('كَانَ أَبِي ……', 'مُدَرِّسًا', 'مُدَرِّسٌ')] });

T2.l5 = lessonUnit({ id: 'u5', title: 'Leçon 5 — De 11 à 19, et « plus… que »', icon: 'أَكْبَرُ', rules: [
  r('De 11 à 19', '١١ أَحَدَ عَشَرَ • ١٢ اِثْنَا عَشَرَ • ١٣ ثَلَاثَةَ عَشَرَ … ١٩ تِسْعَةَ عَشَرَ<br>Le nom qui suit est au <b>singulier avec tanwin fatha</b> (ـًا).', 'أَحَدَ عَشَرَ كَوْكَبًا', 'onze astres'),
  r('Plus grand que : أَفْعَلُ مِنْ', 'Pour comparer : modèle <b>أَفْعَلُ</b> + <b>مِنْ</b>.<br>كَبِيرٌ → أَكْبَرُ • صَغِيرٌ → أَصْغَرُ • جَمِيلٌ → أَجْمَلُ • قَرِيبٌ → أَقْرَبُ', 'الْفِيلُ أَكْبَرُ مِنَ الْجَمَلِ.', 'L’éléphant est plus grand que le chameau.'),
], vocab: [v('أَحَدَ عَشَرَ', 'onze'), v('اِثْنَا عَشَرَ', 'douze'), v('خَمْسَةَ عَشَرَ', 'quinze'), v('أَكْبَرُ', 'plus grand'), v('أَصْغَرُ', 'plus petit, plus jeune'), v('أَجْمَلُ', 'plus beau'), v('أَقْرَبُ', 'plus proche'), v('سَنَةٌ', 'une année', '📆')],
sents: [s('الْفِيلُ أَكْبَرُ مِنَ الْجَمَلِ.', 'L’éléphant est plus grand que le chameau.'), s('أَخِي أَصْغَرُ مِنِّي.', 'Mon frère est plus jeune que moi.'), s('فِي الْفَصْلِ خَمْسَةَ عَشَرَ طَالِبًا.', 'Il y a quinze étudiants dans la classe.'), s('فِي السَّنَةِ اِثْنَا عَشَرَ شَهْرًا.', 'Il y a douze mois dans l’année.'), s('الْمَسْجِدُ أَقْرَبُ مِنَ السُّوقِ.', 'La mosquée est plus proche que le marché.')],
fills: [f('الْفِيلُ …… مِنَ الْجَمَلِ.', 'أَكْبَرُ', 'كَبِيرٌ', 'أَكْبَرٌ'), f('فِي السَّنَةِ اِثْنَا عَشَرَ ……', 'شَهْرًا', 'شُهُورٍ', 'شَهْرٌ'), f('فِي الْفَصْلِ خَمْسَةَ عَشَرَ ……', 'طَالِبًا', 'طُلَّابٍ'), fq('« plus proche que » :', 'الْمَسْجِدُ …… مِنَ السُّوقِ.', 'أَقْرَبُ', 'قَرِيبٌ', 'أَبْعَدُ')] });

T2.l6 = lessonUnit({ id: 'u6', title: 'Leçon 6 — مَا (négation), كَأَنَّ et لَكِنَّ', icon: 'مَا', rules: [
  r('Ne… pas au passé : مَا', '<b>مَا</b> + verbe au passé = négation : مَا ذَهَبْتُ (je ne suis pas allé).', 'مَا ذَهَبْتُ إِلَى السُّوقِ.', 'Je ne suis pas allé au marché.'),
  r('Rappel : كَأَنَّ et لَكِنَّ', '<b>كَأَنَّ</b> = on dirait que • <b>لَكِنَّ</b> = mais. Leur sujet prend la fatha.', 'حَضَرَ الطُّلَّابُ لَكِنَّ الْمُدَرِّسَ غَابَ.', 'Les étudiants sont venus mais l’enseignant était absent.'),
], vocab: [v('أَكَلْتُ', 'j’ai mangé', '🍽️'), v('نِمْتُ', 'j’ai dormi', '😴'), v('فَهِمْتُ', 'j’ai compris', '💡'), v('حَضَرَ', 'il est venu, il était présent'), v('غَابَ', 'il était absent'), v('شَيْءٌ', 'une chose')],
sents: [s('مَا ذَهَبْتُ إِلَى السُّوقِ.', 'Je ne suis pas allé au marché.'), s('مَا أَكَلْتُ شَيْئًا.', 'Je n’ai rien mangé.'), s('مَا فَهِمْتُ الدَّرْسَ لَكِنِّي سَأَلْتُ الْمُدَرِّسَ.', 'Je n’ai pas compris la leçon mais j’ai demandé à l’enseignant.'), s('حَضَرَ الطُّلَّابُ لَكِنَّ الْمُدَرِّسَ غَابَ.', 'Les étudiants sont venus mais l’enseignant était absent.'), s('كَأَنَّ الطِّفْلَ قَمَرٌ.', 'On dirait que l’enfant est une lune (tant il est beau).')],
fills: [fq('Je NE suis PAS allé :', '…… ذَهَبْتُ إِلَى السُّوقِ.', 'مَا', 'لَمْ', 'لَنْ'), f('حَضَرَ الطُّلَّابُ لَكِنَّ …… غَابَ.', 'الْمُدَرِّسَ', 'الْمُدَرِّسُ'), f('كَأَنَّ …… قَمَرٌ.', 'الطِّفْلَ', 'الطِّفْلُ')] });

T2.l7 = lessonUnit({ id: 'u7', title: 'Leçon 7 — Transitif, intransitif et COD', icon: 'فَتَحَ', rules: [
  r('Avec ou sans complément', 'Un verbe <b>transitif</b> (مُتَعَدٍّ) a un complément direct : فَتَحَ <b>الْبَابَ</b>.<br>Un verbe <b>intransitif</b> (لَازِمٌ) n’en a pas : جَلَسَ، نَامَ.', 'فَتَحَ الْوَلَدُ الْبَابَ.', 'Le garçon a ouvert la porte.'),
  r('Le complément direct', 'Le complément direct (الْمَفْعُولُ بِهِ) est au cas direct : <b>fatha</b> ـَ / ـًا.', 'لَبِسَ أَبِي قَمِيصًا جَدِيدًا.', 'Mon père a mis une chemise neuve.'),
], vocab: [v('فَتَحَ', 'il a ouvert', '🔓'), v('أَغْلَقَ', 'il a fermé', '🔒'), v('نَامَ', 'il a dormi', '😴'), v('غَسَلَ', 'il a lavé', '🧼'), v('لَبِسَ', 'il a mis (un vêtement)', '👕'), v('حَمَلَ', 'il a porté', '📦'), v('ضَحِكَ', 'il a ri', '😂')],
sents: [s('فَتَحَ الْوَلَدُ الْبَابَ.', 'Le garçon a ouvert la porte.'), s('أَغْلَقَتِ الْبِنْتُ النَّافِذَةَ.', 'La fille a fermé la fenêtre.'), s('نَامَ الطِّفْلُ.', 'L’enfant s’est endormi.'), s('غَسَلْتُ يَدِي.', 'Je me suis lavé la main.'), s('لَبِسَ أَبِي قَمِيصًا جَدِيدًا.', 'Mon père a mis une chemise neuve.'), s('حَمَلَ الرَّجُلُ الْحَقِيبَةَ.', 'L’homme a porté le sac.')],
fills: [f('فَتَحَ الْوَلَدُ ……', 'الْبَابَ', 'الْبَابُ', 'الْبَابِ'), f('لَبِسَ أَبِي …… جَدِيدًا.', 'قَمِيصًا', 'قَمِيصٌ'), f('حَمَلَ …… الْحَقِيبَةَ.', 'الرَّجُلُ', 'الرَّجُلَ')],
qs: [qa('Quel verbe est intransitif (sans complément) ?', 'نَامَ', ['فَتَحَ', 'غَسَلَ'])] });

T2.l8 = lessonUnit({ id: 'u8', title: 'Leçon 8 — أَنَّ (« que ») et ظَنَّ', icon: 'أَنَّ', rules: [
  r('Que… : أَنَّ', '<b>أَنَّ</b> = « que ». Comme إِنَّ, son sujet prend la fatha.', 'عَلِمْتُ أَنَّ الْمُدَرِّسَ مَرِيضٌ.', 'J’ai appris que l’enseignant était malade.'),
  r('Penser : ظَنَّ', '<b>ظَنَّ</b> = penser, croire. Il peut prendre deux compléments directs : ظَنَّ الطَّالِبُ الدَّرْسَ سَهْلًا.', 'ظَنَنْتُ أَنَّ الْمَسْجِدَ بَعِيدٌ.', 'Je pensais que la mosquée était loin.'),
], vocab: [v('أَنَّ', 'que'), v('ظَنَّ', 'il a pensé, cru', '🤔'), v('عَلِمَ', 'il a su', '🧠'), v('سَمِعَ', 'il a entendu', '👂'), v('عَرَفَ', 'il a connu, reconnu'), v('ظَنَنْتُ', 'j’ai pensé')],
sents: [s('عَلِمْتُ أَنَّ الْمُدَرِّسَ مَرِيضٌ.', 'J’ai appris que l’enseignant était malade.'), s('ظَنَنْتُ أَنَّ الْمَسْجِدَ بَعِيدٌ.', 'Je pensais que la mosquée était loin.'), s('سَمِعْتُ أَنَّ أَخَاكَ مُهَنْدِسٌ.', 'J’ai entendu dire que ton frère est ingénieur.'), s('ظَنَّ الطَّالِبُ الدَّرْسَ سَهْلًا.', 'L’étudiant a pensé que la leçon était facile.'), s('عَرَفْتُ أَنَّكَ مِنَ الْمَغْرِبِ.', 'J’ai su que tu venais du Maroc.')],
fills: [f('عَلِمْتُ أَنَّ …… مَرِيضٌ.', 'الْمُدَرِّسَ', 'الْمُدَرِّسُ'), f('ظَنَّ الطَّالِبُ الدَّرْسَ ……', 'سَهْلًا', 'سَهْلٌ'), f('عَرَفْتُ …… مِنَ الْمَغْرِبِ.', 'أَنَّكَ', 'أَنْتَ')] });

T2.l9 = lessonUnit({ id: 'u9', title: 'Leçon 9 — Les signes du féminin', icon: 'ـَى', rules: [
  r('Trois signes', '• <b>ة</b> : طَالِبَةٌ<br>• <b>ـَى</b> (alif maqsoura) : كُبْرَى (la plus grande), صُغْرَى (la plus petite)<br>• <b>ـَاءُ</b> : حَمْرَاءُ، صَحْرَاءُ (désert)', 'الْمَدِينَةُ الْكُبْرَى', 'la plus grande ville'),
  r('Des féminins sans signe', 'أُمٌّ، بِنْتٌ، أُخْتٌ، شَمْسٌ، أَرْضٌ، دَارٌ، نَارٌ، رِيحٌ, et les parties doubles du corps : عَيْنٌ، أُذُنٌ، يَدٌ، رِجْلٌ.', 'النَّارُ حَارَّةٌ.', 'Le feu est chaud.'),
], vocab: [v('كُبْرَى', 'la plus grande'), v('صُغْرَى', 'la plus petite'), v('صَحْرَاءُ', 'un désert', '🏜️'), v('نَارٌ', 'un feu', '🔥'), v('رِيحٌ', 'un vent', '🌬️'), v('دَارٌ', 'une demeure', '🏠'), v('رِجْلٌ', 'un pied, une jambe', '🦵'), v('أُذُنٌ', 'une oreille', '👂')],
sents: [s('النَّارُ حَارَّةٌ.', 'Le feu est chaud.'), s('الرِّيحُ شَدِيدَةٌ.', 'Le vent est fort.'), s('هَذِهِ دَارٌ وَاسِعَةٌ.', 'C’est une demeure spacieuse.'), s('الصَّحْرَاءُ كَبِيرَةٌ.', 'Le désert est grand.'), s('رِجْلُ الْوَلَدِ مَكْسُورَةٌ.', 'La jambe du garçon est cassée.')],
fills: [f('النَّارُ ……', 'حَارَّةٌ', 'حَارٌّ'), f('الرِّيحُ ……', 'شَدِيدَةٌ', 'شَدِيدٌ'), f('…… دَارٌ وَاسِعَةٌ.', 'هَذِهِ', 'هَذَا'), f('رِجْلُ الْوَلَدِ ……', 'مَكْسُورَةٌ', 'مَكْسُورٌ')],
qs: [qa('Quel mot est féminin ?', 'صَحْرَاءُ', ['كِتَابٌ', 'قَمَرٌ']), qa('Quel mot est féminin sans signe ?', 'نَارٌ', ['بَابٌ', 'قَلَمٌ'])] });

T2.l10 = lessonUnit({ id: 'u10', title: 'Leçon 10 — Le pronom complément (me, te, le…)', icon: 'رَأَيْتُهُ', rules: [
  r('Collé au verbe', 'Le complément direct peut être un pronom collé au verbe :<br>ـنِي me • ـكَ / ـكِ te • ـهُ le • ـهَا la • ـنَا nous • ـهُمْ les', 'رَأَيْتُهُ فِي الْمَسْجِدِ.', 'Je l’ai vu à la mosquée.'),
], vocab: [v('رَأَيْتُهُ', 'je l’ai vu'), v('رَأَيْتُهَا', 'je l’ai vue'), v('سَأَلَنِي', 'il m’a demandé'), v('زَارَنَا', 'il nous a rendu visite'), v('نَسِيتُهُ', 'je l’ai oublié'), v('سَاعَدَهُمْ', 'il les a aidés')],
sents: [s('رَأَيْتُهُ فِي الْمَسْجِدِ.', 'Je l’ai vu à la mosquée.'), s('سَأَلَنِي الْمُدَرِّسُ.', 'L’enseignant m’a interrogé.'), s('زَارَنَا جَدِّي أَمْسِ.', 'Mon grand-père nous a rendu visite hier.'), s('أَيْنَ الْكِتَابُ؟ نَسِيتُهُ فِي الْبَيْتِ.', 'Où est le livre ? Je l’ai oublié à la maison.'), s('هَلْ رَأَيْتَ فَاطِمَةَ؟ نَعَمْ، رَأَيْتُهَا.', 'As-tu vu Fatima ? Oui, je l’ai vue.')],
fills: [fq('Je « l’ »ai oublié (le livre) :', '…… فِي الْبَيْتِ.', 'نَسِيتُهُ', 'نَسِيتُهَا', 'نَسِيتُ'), fq('Je « l’ »ai vue (Fatima) :', 'نَعَمْ، ……', 'رَأَيْتُهَا', 'رَأَيْتُهُ', 'رَأَيْتُهُمْ'), fq('L’enseignant « m’ »a interrogé :', '…… الْمُدَرِّسُ.', 'سَأَلَنِي', 'سَأَلَهُ', 'سَأَلَهَا')] });

T2.l11 = lessonUnit({ id: 'u11', title: 'Leçon 11 — Les pronoms relatifs (qui, que)', icon: 'الَّذِي', rules: [
  r('الَّذِي، الَّتِي، الَّذِينَ', '<b>الَّذِي</b> (masc.) • <b>الَّتِي</b> (fém.) • <b>الَّذِينَ</b> (plusieurs personnes)<br>Ils suivent un nom <b>défini</b> et veulent dire « qui, que ».', 'الرَّجُلُ الَّذِي فِي الْمَسْجِدِ إِمَامٌ.', 'L’homme qui est à la mosquée est imam.'),
], vocab: [v('الَّذِي', 'qui, que (masc.)'), v('الَّتِي', 'qui, que (fém.)'), v('الَّذِينَ', 'qui, que (pluriel)'), v('نَجَحَ', 'il a réussi', '🏆'), v('اِشْتَرَى', 'il a acheté', '🛍️'), v('سَعِيدٌ', 'heureux', '😊')],
sents: [s('الرَّجُلُ الَّذِي فِي الْمَسْجِدِ إِمَامٌ.', 'L’homme qui est à la mosquée est imam.'), s('الْبِنْتُ الَّتِي جَلَسَتْ أَمَامِي أُخْتِي.', 'La fille qui s’est assise devant moi est ma sœur.'), s('الطُّلَّابُ الَّذِينَ نَجَحُوا سُعَدَاءُ.', 'Les étudiants qui ont réussi sont heureux.'), s('أَيْنَ الْكِتَابُ الَّذِي اشْتَرَيْتَهُ؟', 'Où est le livre que tu as acheté ?'), s('هَذِهِ هِيَ السَّيَّارَةُ الَّتِي رَأَيْتُهَا.', 'C’est la voiture que j’ai vue.')],
fills: [f('الرَّجُلُ …… فِي الْمَسْجِدِ إِمَامٌ.', 'الَّذِي', 'الَّتِي', 'الَّذِينَ'), f('الْبِنْتُ …… جَلَسَتْ أَمَامِي أُخْتِي.', 'الَّتِي', 'الَّذِي', 'الَّذِينَ'), f('الطُّلَّابُ …… نَجَحُوا سُعَدَاءُ.', 'الَّذِينَ', 'الَّذِي', 'الَّتِي')] });

T2.l12 = lessonUnit({ id: 'u12', title: 'Leçon 12 — Les nombres de 20 à 99', icon: '٢٠', rules: [
  r('Les dizaines', '٢٠ عِشْرُونَ • ٣٠ ثَلَاثُونَ • ٤٠ أَرْبَعُونَ • ٥٠ خَمْسُونَ<br>٦٠ سِتُّونَ • ٧٠ سَبْعُونَ • ٨٠ ثَمَانُونَ • ٩٠ تِسْعُونَ', 'عِشْرُونَ، ثَلَاثُونَ، أَرْبَعُونَ، خَمْسُونَ', 'vingt, trente, quarante, cinquante'),
  r('21, 35… : l’unité d’abord', 'On dit l’<b>unité</b>, puis <b>وَ</b>, puis la <b>dizaine</b> : ٢٥ = خَمْسَةٌ وَعِشْرُونَ (« cinq et vingt »). Le nom suit au singulier avec ـًا.', 'فِي الْفَصْلِ خَمْسَةٌ وَعِشْرُونَ طَالِبًا.', 'Il y a vingt-cinq étudiants dans la classe.'),
], vocab: [v('عِشْرُونَ', 'vingt (٢٠)'), v('ثَلَاثُونَ', 'trente (٣٠)'), v('أَرْبَعُونَ', 'quarante (٤٠)'), v('خَمْسُونَ', 'cinquante (٥٠)'), v('سِتُّونَ', 'soixante (٦٠)'), v('سَبْعُونَ', 'soixante-dix (٧٠)'), v('ثَمَانُونَ', 'quatre-vingts (٨٠)'), v('تِسْعُونَ', 'quatre-vingt-dix (٩٠)')],
sents: [s('فِي الْمَدْرَسَةِ ثَلَاثُونَ مُدَرِّسًا.', 'Il y a trente enseignants dans l’école.'), s('عُمْرُ أَبِي أَرْبَعُونَ سَنَةً.', 'Mon père a quarante ans.'), s('فِي الشَّهْرِ ثَلَاثُونَ يَوْمًا.', 'Il y a trente jours dans le mois.'), s('فِي الْفَصْلِ خَمْسَةٌ وَعِشْرُونَ طَالِبًا.', 'Il y a vingt-cinq étudiants dans la classe.')],
fills: [f('فِي الشَّهْرِ ثَلَاثُونَ ……', 'يَوْمًا', 'أَيَّامٍ'), f('عُمْرُ أَبِي أَرْبَعُونَ ……', 'سَنَةً', 'سَنَوَاتٍ')],
qs: [qa('٤٠ se dit…', 'أَرْبَعُونَ', ['أَرْبَعَةٌ', 'أَرْبَعَةَ عَشَرَ']), qa('٢٥ se dit…', 'خَمْسَةٌ وَعِشْرُونَ', ['عِشْرُونَ وَخَمْسَةٌ', 'خَمْسَةَ عَشَرَ']), q('« سَبْعُونَ » =', '70', ['17', '7', '700']), qa('٩٠ se dit…', 'تِسْعُونَ', ['تِسْعَةٌ', 'سَبْعُونَ'])] });

T2.l13 = lessonUnit({ id: 'u13', title: 'Leçon 13 — Le présent (الْمُضَارِعُ)', icon: 'يَكْتُبُ', rules: [
  r('Les préfixes du présent', 'On ajoute un <b>préfixe</b> :<br><b>أَ</b>كْتُبُ j’écris • <b>تَ</b>كْتُبُ tu écris / elle écrit • <b>يَ</b>كْتُبُ il écrit • <b>نَ</b>كْتُبُ nous écrivons', 'أَنَا أَكْتُبُ وَأَنْتَ تَقْرَأُ.', 'J’écris et toi, tu lis.'),
], vocab: [v('أَكْتُبُ', 'j’écris'), v('تَكْتُبُ', 'tu écris, elle écrit'), v('يَكْتُبُ', 'il écrit'), v('نَكْتُبُ', 'nous écrivons'), v('يَذْهَبُ', 'il va', '🚶'), v('يَشْرَبُ', 'il boit', '🥤'), v('يَأْكُلُ', 'il mange', '🍽️'), v('يَدْرُسُ', 'il étudie', '📚')],
sents: [s('أَنَا أَكْتُبُ وَأَنْتَ تَقْرَأُ.', 'J’écris et toi, tu lis.'), s('يَذْهَبُ أَبِي إِلَى الْعَمَلِ.', 'Mon père va au travail.'), s('تَشْرَبُ أُمِّي الشَّايَ.', 'Ma mère boit du thé.'), s('نَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ.', 'Nous étudions la langue arabe.'), s('مَاذَا تَأْكُلُ؟', 'Que manges-tu ?'), s('أَيْنَ تَذْهَبُ؟', 'Où vas-tu ?')],
fills: [fq('« J’ »écris :', 'أَنَا …… .', 'أَكْتُبُ', 'يَكْتُبُ', 'نَكْتُبُ'), fq('« Nous » étudions :', '…… اللُّغَةَ الْعَرَبِيَّةَ.', 'نَدْرُسُ', 'يَدْرُسُ', 'أَدْرُسُ'), fq('« Elle » boit du thé :', '…… أُمِّي الشَّايَ.', 'تَشْرَبُ', 'يَشْرَبُ', 'أَشْرَبُ'), fq('« Il » va au travail :', '…… أَبِي إِلَى الْعَمَلِ.', 'يَذْهَبُ', 'تَذْهَبُ', 'نَذْهَبُ')] });

T2.l14 = lessonUnit({ id: 'u14', title: 'Leçon 14 — Passé, présent, impératif', icon: 'فَعَلَ', rules: [
  r('Trois formes', '• <b>الْمَاضِي</b> (passé) : كَتَبَ il a écrit<br>• <b>الْمُضَارِعُ</b> (présent) : يَكْتُبُ il écrit<br>• <b>الْأَمْرُ</b> (impératif) : اُكْتُبْ écris !', 'كَتَبَ، يَكْتُبُ، اُكْتُبْ', 'il a écrit, il écrit, écris !'),
  r('Le présent finit par une damma', 'Normalement, le présent finit par <b>ـُ</b> (مَرْفُوعٌ). Il ne change qu’après certains petits mots (أَنْ، لَنْ، لَمْ…).', 'الطَّالِبُ يَقْرَأُ الْكِتَابَ.', 'L’étudiant lit le livre.'),
], vocab: [v('يَفْتَحُ', 'il ouvre (فَتَحَ)'), v('يَجْلِسُ', 'il s’assied (جَلَسَ)'), v('يَخْرُجُ', 'il sort (خَرَجَ)'), v('يَدْخُلُ', 'il entre (دَخَلَ)'), v('يَسْمَعُ', 'il entend (سَمِعَ)'), v('يَعْمَلُ', 'il travaille (عَمِلَ)')],
sents: [s('الطَّالِبُ يَقْرَأُ الْكِتَابَ.', 'L’étudiant lit le livre.'), s('يَجْلِسُ الْمُدَرِّسُ عَلَى الْكُرْسِيِّ.', 'L’enseignant s’assied sur la chaise.'), s('يَخْرُجُ أَبِي مِنَ الْبَيْتِ بَعْدَ الْفَجْرِ.', 'Mon père sort de la maison après l’aube.'), s('يَعْمَلُ أَخِي فِي الْمُسْتَشْفَى.', 'Mon frère travaille à l’hôpital.'), s('نَسْمَعُ الْأَذَانَ.', 'Nous entendons l’appel à la prière.')],
fills: [f('الطَّالِبُ …… الْكِتَابَ.', 'يَقْرَأُ', 'قَرَأْتُ'), f('…… أَبِي مِنَ الْبَيْتِ.', 'يَخْرُجُ', 'نَخْرُجُ', 'أَخْرُجُ')],
qs: [qa('Quel verbe est au présent ?', 'يَكْتُبُ', ['كَتَبَ', 'اُكْتُبْ']), qa('Quel verbe est à l’impératif ?', 'اُكْتُبْ', ['يَكْتُبُ', 'كَتَبَ'])] });

T2.l15 = lessonUnit({ id: 'u15', title: 'Leçon 15 — Les cinq verbes', icon: 'يَكْتُبُونَ', rules: [
  r('Le présent en ـنَ / ـنِ', '<b>يَكْتُبُونَ</b> ils écrivent • <b>تَكْتُبُونَ</b> vous écrivez<br><b>يَكْتُبَانِ</b> ils (deux) écrivent • <b>تَكْتُبَانِ</b> vous (deux)<br><b>تَكْتُبِينَ</b> tu écris (à une femme)', 'الطُّلَّابُ يَكْتُبُونَ الدَّرْسَ.', 'Les étudiants écrivent la leçon.'),
  r('Le ن tombe', 'Après <b>أَنْ، لَنْ، لَمْ</b>, le ن final tombe : لَمْ يَذْهَبُوا (ils ne sont pas partis).', 'الْأَوْلَادُ لَمْ يَذْهَبُوا إِلَى الْمَدْرَسَةِ.', 'Les enfants ne sont pas allés à l’école.'),
], vocab: [v('يَكْتُبُونَ', 'ils écrivent'), v('تَكْتُبُونَ', 'vous écrivez'), v('يَكْتُبَانِ', 'ils (deux) écrivent'), v('تَكْتُبِينَ', 'tu écris (f)'), v('يَلْعَبُونَ', 'ils jouent', '⚽'), v('تَسْكُنِينَ', 'tu habites (f)', '🏠')],
sents: [s('الطُّلَّابُ يَكْتُبُونَ الدَّرْسَ.', 'Les étudiants écrivent la leçon.'), s('الْوَلَدَانِ يَلْعَبَانِ فِي الْحَدِيقَةِ.', 'Les deux garçons jouent dans le jardin.'), s('أَيْنَ تَسْكُنِينَ يَا مَرْيَمُ؟', 'Où habites-tu, Maryam ?'), s('أَنْتُمْ تَدْرُسُونَ الْعَرَبِيَّةَ.', 'Vous étudiez l’arabe.'), s('الْأَوْلَادُ لَمْ يَذْهَبُوا إِلَى الْمَدْرَسَةِ.', 'Les enfants ne sont pas allés à l’école.')],
fills: [f('الطُّلَّابُ …… الدَّرْسَ.', 'يَكْتُبُونَ', 'يَكْتُبُ', 'تَكْتُبِينَ'), f('الْوَلَدَانِ …… فِي الْحَدِيقَةِ.', 'يَلْعَبَانِ', 'يَلْعَبُونَ'), fq('À une femme : « Où habites-tu ? »', 'أَيْنَ …… يَا مَرْيَمُ؟', 'تَسْكُنِينَ', 'تَسْكُنُ', 'يَسْكُنُونَ'), f('الْأَوْلَادُ لَمْ ……', 'يَذْهَبُوا', 'يَذْهَبُونَ')] });

T2.l16 = lessonUnit({ id: 'u16', title: 'Leçon 16 — Les verbes à fin faible', icon: 'يَمْشِي', rules: [
  r('Fin en voyelle longue', 'Certains verbes finissent par <b>و</b>, <b>ي</b> ou <b>ى</b> : يَدْعُو (il invoque), يَمْشِي (il marche), يَنْسَى (il oublie).', 'يَمْشِي الْوَلَدُ إِلَى الْمَدْرَسَةِ.', 'Le garçon marche jusqu’à l’école.'),
  r('Après لَمْ', 'La voyelle longue tombe : لَمْ يَمْشِ • لَمْ يَدْعُ • لَمْ يَنْسَ.', 'لَمْ يَنْسَ الطَّالِبُ كِتَابَهُ.', 'L’étudiant n’a pas oublié son livre.'),
], vocab: [v('يَدْعُو', 'il invoque', '🤲'), v('يَمْشِي', 'il marche', '🚶'), v('يَنْسَى', 'il oublie'), v('يَرْمِي', 'il lance', '🎯'), v('يَجْرِي', 'il court', '🏃'), v('يَبْكِي', 'il pleure', '😢')],
sents: [s('يَمْشِي الْوَلَدُ إِلَى الْمَدْرَسَةِ.', 'Le garçon marche jusqu’à l’école.'), s('يَدْعُو الْمُسْلِمُ رَبَّهُ.', 'Le musulman invoque son Seigneur.'), s('الطِّفْلُ يَبْكِي.', 'L’enfant pleure.'), s('لَمْ يَنْسَ الطَّالِبُ كِتَابَهُ.', 'L’étudiant n’a pas oublié son livre.'), s('يَجْرِي الْحِصَانُ فِي الصَّحْرَاءِ.', 'Le cheval court dans le désert.')],
fills: [f('لَمْ …… الطَّالِبُ كِتَابَهُ.', 'يَنْسَ', 'يَنْسَى'), f('لَمْ …… الْوَلَدُ إِلَى الْمَدْرَسَةِ.', 'يَمْشِ', 'يَمْشِي'), f('يَدْعُو الْمُسْلِمُ ……', 'رَبَّهُ', 'رَبُّهُ')] });

T2.l17 = lessonUnit({ id: 'u17', title: 'Leçon 17 — L’impératif', icon: 'اُكْتُبْ', rules: [
  r('Donner un ordre', 'On part du présent : تَكْتُبُ → on enlève تَ → كْتُبْ → on ajoute un alif : <b>اُكْتُبْ</b> !<br>Si la voyelle du milieu est « ou », l’alif prend une damma (اُكْتُبْ). Sinon, une kasra (اِجْلِسْ، اِفْتَحْ).', 'اُكْتُبْ اسْمَكَ.', 'Écris ton nom.'),
], vocab: [v('اُكْتُبْ', 'écris !', '✍️'), v('اِجْلِسْ', 'assieds-toi !', '🪑'), v('اِفْتَحْ', 'ouvre !', '🔓'), v('اُدْخُلْ', 'entre !', '🚪'), v('اِسْمَعْ', 'écoute !', '👂'), v('اِقْرَأْ', 'lis !', '📖'), v('اِشْرَبْ', 'bois !', '🥤'), v('اُخْرُجْ', 'sors !')],
sents: [s('اُكْتُبْ اسْمَكَ.', 'Écris ton nom.'), s('اِفْتَحِ الْبَابَ يَا حَامِدُ.', 'Ouvre la porte, Hamid.'), s('اِقْرَأِ الدَّرْسَ.', 'Lis la leçon.'), s('اِجْلِسْ هُنَا.', 'Assieds-toi ici.'), s('اِشْرَبِ الْحَلِيبَ.', 'Bois le lait.'), s('اُخْرُجْ مِنَ الْغُرْفَةِ.', 'Sors de la chambre.')],
fills: [fq('Ordre : « Écris ! »', '…… اسْمَكَ.', 'اُكْتُبْ', 'يَكْتُبُ', 'كَتَبَ'), fq('Ordre : « Assieds-toi ! »', '…… هُنَا.', 'اِجْلِسْ', 'جَلَسَ', 'تَجْلِسُ'), fq('Ordre : « Lis ! »', '…… الدَّرْسَ.', 'اِقْرَأِ', 'قَرَأَ', 'يَقْرَأُ')] });

T2.l22 = lessonUnit({ id: 'u22', title: 'Leçon 22 — L’impératif au féminin et au pluriel', icon: 'اُكْتُبِي', rules: [
  r('À une femme, à plusieurs', 'اُكْتُبْ (à un homme) → <b>اُكْتُبِي</b> (à une femme) → <b>اُكْتُبُوا</b> (à plusieurs)', 'اِجْلِسِي يَا فَاطِمَةُ.', 'Assieds-toi, Fatima.'),
], vocab: [v('اُكْتُبِي', 'écris ! (à une femme)'), v('اُكْتُبُوا', 'écrivez !'), v('اِجْلِسِي', 'assieds-toi ! (f)'), v('اِجْلِسُوا', 'asseyez-vous !'), v('اِسْمَعُوا', 'écoutez !'), v('اُدْخُلُوا', 'entrez !')],
sents: [s('اِجْلِسِي يَا فَاطِمَةُ.', 'Assieds-toi, Fatima.'), s('اُدْخُلُوا يَا أَوْلَادُ.', 'Entrez, les enfants.'), s('اِسْمَعُوا الدَّرْسَ.', 'Écoutez la leçon.'), s('اُكْتُبِي الْوَاجِبَ.', 'Écris le devoir.'), s('اِفْتَحُوا الْكُتُبَ.', 'Ouvrez les livres.')],
fills: [fq('À une femme :', '…… يَا فَاطِمَةُ.', 'اِجْلِسِي', 'اِجْلِسْ', 'اِجْلِسُوا'), fq('À plusieurs enfants :', '…… يَا أَوْلَادُ.', 'اُدْخُلُوا', 'اُدْخُلْ', 'اُدْخُلِي'), fq('À plusieurs :', '…… الْكُتُبَ.', 'اِفْتَحُوا', 'اِفْتَحْ', 'اِفْتَحِي')] });

T2.l23 = lessonUnit({ id: 'u23', title: 'Leçon 23 — لَمْ, l’interdiction لَا, et كَادَ', icon: 'لَمْ', rules: [
  r('Il n’a pas… : لَمْ', '<b>لَمْ</b> + présent avec <b>soukoun</b> = négation du passé : لَمْ يَذْهَبْ (il n’est pas allé).', 'لَمْ يَذْهَبْ أَخِي إِلَى الْمَدْرَسَةِ.', 'Mon frère n’est pas allé à l’école.'),
  r('Ne fais pas ! : لَا', '<b>لَا</b> + présent avec soukoun = interdiction : لَا تَلْعَبْ (ne joue pas).', 'لَا تَأْكُلْ بِيَدِكَ الْيُسْرَى.', 'Ne mange pas de la main gauche.'),
  r('Faillir : كَادَ', '<b>كَادَ</b> + présent = « faillir, être sur le point de ».', 'كَادَ الطِّفْلُ يَسْقُطُ.', 'L’enfant a failli tomber.'),
], vocab: [v('لَمْ', 'ne… pas (passé)'), v('كَادَ', 'il a failli'), v('يَسْقُطُ', 'il tombe'), v('تَتَأَخَّرُ', 'tu es en retard', '⏰'), v('الْيُسْرَى', 'la gauche'), v('الْيُمْنَى', 'la droite')],
sents: [s('لَمْ يَذْهَبْ أَخِي إِلَى الْمَدْرَسَةِ.', 'Mon frère n’est pas allé à l’école.'), s('لَا تَأْكُلْ بِيَدِكَ الْيُسْرَى.', 'Ne mange pas de la main gauche.'), s('لَا تَلْعَبْ فِي الشَّارِعِ.', 'Ne joue pas dans la rue.'), s('كَادَ الطِّفْلُ يَسْقُطُ.', 'L’enfant a failli tomber.'), s('لَمْ أَفْهَمِ الدَّرْسَ.', 'Je n’ai pas compris la leçon.'), s('لَا تَتَأَخَّرْ.', 'Ne sois pas en retard.')],
fills: [f('لَمْ …… أَخِي.', 'يَذْهَبْ', 'يَذْهَبُ', 'ذَهَبَ'), f('لَا …… فِي الشَّارِعِ.', 'تَلْعَبْ', 'تَلْعَبُ', 'لَعِبَ'), f('…… الطِّفْلُ يَسْقُطُ.', 'كَادَ', 'لَمْ')] });

T2.l24 = lessonUnit({ id: 'u24', title: 'Leçon 24 — مَا (« ce que ») et غَيْرُ', icon: 'غَيْرُ', rules: [
  r('Ce que : مَا', '<b>مَا</b> peut aussi vouloir dire « ce que ».', 'فَهِمْتُ مَا قَالَ الْمُدَرِّسُ.', 'J’ai compris ce qu’a dit l’enseignant.'),
  r('Autre que, non- : غَيْرُ', '<b>غَيْرُ</b> + nom au génitif = « autre que, non- ». Après une phrase complète, il peut vouloir dire « sauf » : غَيْرَ.', 'هَذَا الْجَوَابُ غَيْرُ صَحِيحٍ.', 'Cette réponse n’est pas correcte.'),
], vocab: [v('غَيْرُ', 'autre que, non-'), v('قَالَ', 'il a dit', '💬'), v('جَيِّدٌ', 'bon', '👍'), v('صَحِيحٌ', 'correct, juste', '✔️'), v('جَوَابٌ', 'une réponse'), v('تُرِيدُ', 'tu veux')],
sents: [s('فَهِمْتُ مَا قَالَ الْمُدَرِّسُ.', 'J’ai compris ce qu’a dit l’enseignant.'), s('خُذْ مَا تُرِيدُ.', 'Prends ce que tu veux.'), s('هَذَا الْقَلَمُ غَيْرُ جَيِّدٍ.', 'Ce stylo n’est pas bon.'), s('جَاءَ الطُّلَّابُ غَيْرَ خَالِدٍ.', 'Les étudiants sont venus, sauf Khaled.'), s('هَذَا الْجَوَابُ غَيْرُ صَحِيحٍ.', 'Cette réponse n’est pas correcte.')],
fills: [f('هَذَا الْجَوَابُ غَيْرُ ……', 'صَحِيحٍ', 'صَحِيحٌ'), f('فَهِمْتُ …… قَالَ الْمُدَرِّسُ.', 'مَا', 'مَنْ'), f('هَذَا الْقَلَمُ …… جَيِّدٍ.', 'غَيْرُ', 'غَيْرٌ')] });

T2.l25 = lessonUnit({ id: 'u25', title: 'Leçon 25 — أَنْ, لِـ (« pour ») et مُنْذُ', icon: 'أَنْ', rules: [
  r('أَنْ + présent', '<b>أَنْ</b> (que) met le présent à la <b>fatha</b> : أُرِيدُ أَنْ أَذْهَبَ.', 'أُرِيدُ أَنْ أَتَعَلَّمَ الْعَرَبِيَّةَ.', 'Je veux apprendre l’arabe.'),
  r('Pour : لِـ', '<b>لِـ</b> + présent avec fatha = « pour ».', 'ذَهَبْتُ إِلَى الْمَسْجِدِ لِأُصَلِّيَ.', 'Je suis allé à la mosquée pour prier.'),
  r('Depuis : مُنْذُ', '<b>مُنْذُ</b> = depuis.', 'أَدْرُسُ الْعَرَبِيَّةَ مُنْذُ شَهْرٍ.', 'J’étudie l’arabe depuis un mois.'),
], vocab: [v('أُرِيدُ', 'je veux'), v('أَنْ', 'que'), v('مُنْذُ', 'depuis', '⏳'), v('أَتَعَلَّمُ', 'j’apprends', '📘'), v('أُصَلِّي', 'je prie', '🕌'), v('أَسْتَطِيعُ', 'je peux', '💪')],
sents: [s('أُرِيدُ أَنْ أَتَعَلَّمَ الْعَرَبِيَّةَ.', 'Je veux apprendre l’arabe.'), s('ذَهَبْتُ إِلَى الْمَسْجِدِ لِأُصَلِّيَ.', 'Je suis allé à la mosquée pour prier.'), s('أَدْرُسُ الْعَرَبِيَّةَ مُنْذُ شَهْرٍ.', 'J’étudie l’arabe depuis un mois.'), s('لَا أَسْتَطِيعُ أَنْ أَنَامَ.', 'Je n’arrive pas à dormir.'), s('جِئْتُ لِأَسْأَلَ الْمُدَرِّسَ.', 'Je suis venu pour interroger l’enseignant.')],
fills: [f('أُرِيدُ أَنْ ……', 'أَذْهَبَ', 'أَذْهَبُ', 'أَذْهَبْ'), f('ذَهَبْتُ إِلَى الْمَسْجِدِ ……', 'لِأُصَلِّيَ', 'لِأُصَلِّي'), fq('« depuis » :', 'أَدْرُسُ الْعَرَبِيَّةَ …… شَهْرٍ.', 'مُنْذُ', 'أَنْ', 'لَنْ')] });

T2.l26 = lessonUnit({ id: 'u26', title: 'Leçon 26 — كَـ (« comme ») et أَلَّا', icon: 'كَـ', rules: [
  r('Comme : كَـ', '<b>كَـ</b> collé au nom = « comme ». Le nom prend la kasra.', 'الْعِلْمُ كَالنُّورِ.', 'La science est comme la lumière.'),
  r('Que… ne… pas : أَلَّا', '<b>أَنْ + لَا = أَلَّا</b> : أَرْجُو أَلَّا تَتَأَخَّرَ.', 'أَرْجُو أَلَّا تَتَأَخَّرَ.', 'J’espère que tu ne seras pas en retard.'),
], vocab: [v('أَلَّا', 'que… ne… pas'), v('أَرْجُو', 'j’espère', '🤞'), v('عِلْمٌ', 'la science, le savoir', '🧠'), v('شُجَاعٌ', 'courageux', '🦁'), v('ثَلْجٌ', 'la neige', '❄️'), v('نُورٌ', 'la lumière', '💡')],
sents: [s('الْعِلْمُ كَالنُّورِ.', 'La science est comme la lumière.'), s('هُوَ شُجَاعٌ كَالْأَسَدِ.', 'Il est courageux comme un lion.'), s('هَذَا الْقَمِيصُ أَبْيَضُ كَالثَّلْجِ.', 'Cette chemise est blanche comme la neige.'), s('أَرْجُو أَلَّا تَتَأَخَّرَ.', 'J’espère que tu ne seras pas en retard.'), s('قَالَ لِي أَبِي أَلَّا أَلْعَبَ فِي الشَّارِعِ.', 'Mon père m’a dit de ne pas jouer dans la rue.')],
fills: [f('هُوَ شُجَاعٌ ……', 'كَالْأَسَدِ', 'كَالْأَسَدُ'), f('أَرْجُو …… تَتَأَخَّرَ.', 'أَلَّا', 'لَمْ'), f('هَذَا الْقَمِيصُ أَبْيَضُ ……', 'كَالثَّلْجِ', 'كَالثَّلْجُ')] });

T2.l27 = lessonUnit({ id: 'u27', title: 'Leçon 27 — Le futur et لَنْ', icon: 'لَنْ', rules: [
  r('Le futur : سَـ / سَوْفَ', '<b>سَـ</b> ou <b>سَوْفَ</b> + présent = futur : سَأَذْهَبُ (j’irai).', 'سَأُسَافِرُ غَدًا إِلَى الْمَغْرِبِ.', 'Je voyagerai demain au Maroc.'),
  r('Ne… pas (futur) : لَنْ', '<b>لَنْ</b> + présent avec <b>fatha</b> = négation du futur : لَنْ أَذْهَبَ (je n’irai pas).', 'لَنْ أَنْسَى هَذَا الْيَوْمَ.', 'Je n’oublierai pas ce jour.'),
], vocab: [v('سَوْفَ', '(marque du futur)'), v('لَنْ', 'ne… pas (futur)'), v('أُسَافِرُ', 'je voyage', '✈️'), v('نَعُودُ', 'nous revenons'), v('أَبَدًا', 'jamais'), v('أَكْذِبُ', 'je mens', '🤥')],
sents: [s('لَنْ أَنْسَى هَذَا الْيَوْمَ.', 'Je n’oublierai pas ce jour.'), s('سَأُسَافِرُ غَدًا إِلَى الْمَغْرِبِ.', 'Je voyagerai demain au Maroc.'), s('لَنْ يَتَأَخَّرَ الطَّالِبُ.', 'L’étudiant ne sera pas en retard.'), s('سَوْفَ نَعُودُ بَعْدَ الصَّلَاةِ.', 'Nous reviendrons après la prière.'), s('لَنْ أَكْذِبَ أَبَدًا.', 'Je ne mentirai jamais.')],
fills: [f('لَنْ ……', 'أَذْهَبَ', 'أَذْهَبُ', 'أَذْهَبْ'), fq('Futur : « je voyagerai »', '…… غَدًا.', 'سَأُسَافِرُ', 'سَافَرْتُ', 'لَمْ أُسَافِرْ'), f('لَنْ يَتَأَخَّرَ ……', 'الطَّالِبُ', 'الطَّالِبَ')] });

T2.l28 = lessonUnit({ id: 'u28', title: 'Leçon 28 — Les verbes au duel', icon: 'ذَهَبَا', rules: [
  r('Deux personnes agissent', 'Passé : ذَهَبَ<b>ا</b> (eux deux) • ذَهَبَتَ<b>ا</b> (elles deux)<br>Présent : يَذْهَبَ<b>انِ</b> • تَذْهَبَ<b>انِ</b>', 'الطَّالِبَانِ ذَهَبَا إِلَى الْمَكْتَبَةِ.', 'Les deux étudiants sont allés à la bibliothèque.'),
], vocab: [v('ذَهَبَا', 'ils (deux) sont allés'), v('ذَهَبَتَا', 'elles (deux) sont allées'), v('يَذْهَبَانِ', 'ils (deux) vont'), v('مَكْتَبَةٌ', 'une bibliothèque', '📚'), v('تَوْأَمَانِ', 'des jumeaux', '👯'), v('أَنْتُمَا', 'vous deux')],
sents: [s('الطَّالِبَانِ ذَهَبَا إِلَى الْمَكْتَبَةِ.', 'Les deux étudiants sont allés à la bibliothèque.'), s('الْبِنْتَانِ رَجَعَتَا مِنَ الْمَدْرَسَةِ.', 'Les deux filles sont revenues de l’école.'), s('الْوَلَدَانِ يَلْعَبَانِ.', 'Les deux garçons jouent.'), s('هَلْ أَنْتُمَا أَخَوَانِ؟', 'Êtes-vous frères (tous les deux) ?'), s('نَعَمْ، نَحْنُ تَوْأَمَانِ.', 'Oui, nous sommes jumeaux.')],
fills: [f('الطَّالِبَانِ …… إِلَى الْمَكْتَبَةِ.', 'ذَهَبَا', 'ذَهَبُوا', 'ذَهَبَ'), f('الْبِنْتَانِ …… مِنَ الْمَدْرَسَةِ.', 'رَجَعَتَا', 'رَجَعَا', 'رَجَعَتْ'), f('الْوَلَدَانِ ……', 'يَلْعَبَانِ', 'يَلْعَبُونَ')] });

T2.l29 = lessonUnit({ id: 'u29', title: 'Leçon 29 — لَمْ, لَمَّا et deux soukoun', icon: 'لَمَّا', rules: [
  r('لَمْ et لَمَّا', '<b>لَمْ يَصِلْ</b> = il n’est pas arrivé.<br><b>لَمَّا يَصِلْ</b> = il n’est <b>pas encore</b> arrivé (mais on l’attend).', 'لَمَّا يَصِلِ الْقِطَارُ.', 'Le train n’est pas encore arrivé.'),
  r('Deux soukoun de suite', 'Si un mot finit par un soukoun et que le suivant commence par ال, on met une <b>kasra</b> pour pouvoir prononcer : لَمْ يَكْتُبِ الطَّالِبُ.', 'لَمْ يَكْتُبِ الطَّالِبُ الدَّرْسَ.', 'L’étudiant n’a pas écrit la leçon.'),
], vocab: [v('لَمَّا', 'pas encore'), v('يَصِلُ', 'il arrive'), v('قِطَارٌ', 'un train', '🚆'), v('الْآنَ', 'maintenant', '⏱️'), v('يَحْضُرُ', 'il vient, il assiste')],
sents: [s('لَمَّا يَصِلِ الْقِطَارُ.', 'Le train n’est pas encore arrivé.'), s('لَمْ يَكْتُبِ الطَّالِبُ الدَّرْسَ.', 'L’étudiant n’a pas écrit la leçon.'), s('لَمْ أَرَهُ حَتَّى الْآنَ.', 'Je ne l’ai pas vu jusqu’à maintenant.'), s('لَمْ يَحْضُرِ الْمُدَرِّسُ الْيَوْمَ.', 'L’enseignant n’est pas venu aujourd’hui.')],
fills: [f('لَمْ يَكْتُبِ …… الدَّرْسَ.', 'الطَّالِبُ', 'الطَّالِبَ'), f('لَمْ …… الطَّالِبُ الدَّرْسَ.', 'يَكْتُبِ', 'يَكْتُبُ'), fq('« pas encore » :', '…… يَصِلِ الْقِطَارُ.', 'لَمَّا', 'لَنْ', 'سَوْفَ')] });

T2.l32 = lessonUnit({ id: 'u32', title: 'Leçon 32 — Tous les nombres, premier, deuxième…', icon: '١٠٠٠', rules: [
  r('Récapitulatif', '• 3 à 10 : ثَلَاثَةُ كُتُبٍ (nom au pluriel, génitif)<br>• 11 à 19 : خَمْسَةَ عَشَرَ كِتَابًا (singulier, ـًا)<br>• 21 à 99 : خَمْسَةٌ وَعِشْرُونَ كِتَابًا<br>• 100 et 1000 : مِائَةُ كِتَابٍ، أَلْفُ كِتَابٍ (singulier, génitif)', 'فِي الْمَكْتَبَةِ أَلْفُ كِتَابٍ.', 'Il y a mille livres dans la bibliothèque.'),
  r('Premier, deuxième…', 'الْأَوَّلُ • الثَّانِي • الثَّالِثُ • الرَّابِعُ • الْخَامِسُ<br>Au féminin : الْأُولَى • الثَّانِيَةُ • الثَّالِثَةُ…', 'هَذَا الدَّرْسُ الْأَوَّلُ.', 'C’est la première leçon.'),
], vocab: [v('الْأَوَّلُ', 'le premier', '🥇'), v('الثَّانِي', 'le deuxième', '🥈'), v('الثَّالِثُ', 'le troisième', '🥉'), v('الرَّابِعُ', 'le quatrième'), v('الْخَامِسُ', 'le cinquième'), v('طَابَقٌ', 'un étage', '🏢')],
sents: [s('هَذَا الدَّرْسُ الْأَوَّلُ.', 'C’est la première leçon.'), s('فِي الْمَكْتَبَةِ أَلْفُ كِتَابٍ.', 'Il y a mille livres dans la bibliothèque.'), s('أَسْكُنُ فِي الطَّابَقِ الثَّالِثِ.', 'J’habite au troisième étage.'), s('رَمَضَانُ هُوَ الشَّهْرُ التَّاسِعُ.', 'Ramadan est le neuvième mois.')],
qs: [qa('« Trois livres »', 'ثَلَاثَةُ كُتُبٍ', ['ثَلَاثُ كُتُبٍ', 'ثَلَاثَةُ كِتَابًا']), qa('« Quinze livres »', 'خَمْسَةَ عَشَرَ كِتَابًا', ['خَمْسَةُ كُتُبٍ', 'خَمْسُونَ كِتَابًا']), qa('« Mille livres »', 'أَلْفُ كِتَابٍ', ['أَلْفُ كُتُبٍ', 'مِائَةُ كِتَابٍ']), q('« الثَّالِثُ » veut dire…', 'le troisième', ['trois', 'le treizième'])] });

T2.l33 = lessonUnit({ id: 'u33', title: 'Leçon 33 — مَا زَالَ et les sœurs de كَانَ', icon: 'مَا زَالَ', rules: [
  r('Toujours : مَا زَالَ', '<b>مَا زَالَ</b> = « être encore, toujours ». Comme كَانَ, son khabar prend la <b>fatha</b>.', 'مَا زَالَ الْجَوُّ حَارًّا.', 'Il fait toujours chaud.'),
  r('Autres sœurs de كَانَ', '<b>أَصْبَحَ</b> devenir (le matin) • <b>أَمْسَى</b> devenir (le soir) • <b>ظَلَّ</b> rester • <b>صَارَ</b> devenir', 'ظَلَّ الطَّالِبُ مُسْتَيْقِظًا.', 'L’étudiant est resté éveillé.'),
], vocab: [v('مَا زَالَ', 'être encore, toujours'), v('أَصْبَحَ', 'devenir (le matin)', '🌅'), v('أَمْسَى', 'devenir (le soir)', '🌆'), v('ظَلَّ', 'rester'), v('نَائِمٌ', 'endormi', '😴'), v('مُسْتَيْقِظٌ', 'réveillé', '⏰')],
sents: [s('مَا زَالَ الْجَوُّ حَارًّا.', 'Il fait toujours chaud.'), s('مَا زَالَ أَخِي نَائِمًا.', 'Mon frère dort encore.'), s('ظَلَّ الطَّالِبُ مُسْتَيْقِظًا.', 'L’étudiant est resté éveillé.'), s('أَصْبَحَ الْجَوُّ بَارِدًا.', 'Le temps est devenu froid.'), s('صَارَ الْمَاءُ ثَلْجًا.', 'L’eau est devenue de la glace.')],
fills: [f('مَا زَالَ الْجَوُّ ……', 'حَارًّا', 'حَارٌّ'), f('مَا زَالَ أَخِي ……', 'نَائِمًا', 'نَائِمٌ'), f('صَارَ الْمَاءُ ……', 'ثَلْجًا', 'ثَلْجٌ')] });

T2.l34 = lessonUnit({ id: 'u34', title: 'Leçon 34 — Le verbe qui commence par و (مِثَالٌ)', icon: 'وَصَلَ', rules: [
  r('Le و disparaît au présent', 'Quand un verbe commence par <b>و</b>, celui-ci tombe au présent et à l’impératif :<br>وَصَلَ → يَصِلُ • وَجَدَ → يَجِدُ • وَضَعَ → يَضَعُ → ضَعْ !', 'يَصِلُ أَبِي غَدًا.', 'Mon père arrive demain.'),
], vocab: [v('وَصَلَ', 'il est arrivé (يَصِلُ)'), v('وَجَدَ', 'il a trouvé (يَجِدُ)', '🔍'), v('وَقَفَ', 'il s’est arrêté, levé (يَقِفُ)', '🧍'), v('وَضَعَ', 'il a posé (يَضَعُ)'), v('وَعَدَ', 'il a promis (يَعِدُ)', '🤝')],
sents: [s('يَصِلُ أَبِي غَدًا.', 'Mon père arrive demain.'), s('وَجَدْتُ مِفْتَاحِي.', 'J’ai trouvé ma clé.'), s('يَقِفُ الطَّالِبُ أَمَامَ السَّبُّورَةِ.', 'L’étudiant se tient devant le tableau.'), s('ضَعِ الْكِتَابَ عَلَى الْمَكْتَبِ.', 'Pose le livre sur le bureau.'), s('وَعَدَنِي صَدِيقِي.', 'Mon ami m’a fait une promesse.')],
fills: [f('…… أَبِي غَدًا.', 'يَصِلُ', 'يَوْصِلُ'), f('…… الطَّالِبُ أَمَامَ السَّبُّورَةِ.', 'يَقِفُ', 'يَوْقِفُ'), fq('Ordre : « pose ! »', '…… الْكِتَابَ عَلَى الْمَكْتَبِ.', 'ضَعِ', 'وَضَعَ', 'يَضَعُ')] });

T2.l35 = lessonUnit({ id: 'u35', title: 'Leçon 35 — Le verbe creux (أَجْوَفُ)', icon: 'قَالَ', rules: [
  r('Une voyelle longue au milieu', 'Au passé, la lettre du milieu est un <b>ا</b>. Au présent, elle devient <b>و</b>, <b>ي</b> ou <b>ا</b> :<br>قَالَ → يَقُولُ • بَاعَ → يَبِيعُ • نَامَ → يَنَامُ', 'يَقُولُ الْمُدَرِّسُ: اِسْمَعُوا.', 'L’enseignant dit : écoutez.'),
  r('Avec ـتُ', 'Au passé avec ـتُ, la voyelle longue devient courte : قُلْتُ • بِعْتُ • نِمْتُ.', 'قُلْتُ لَهُ: شُكْرًا.', 'Je lui ai dit : merci.'),
], vocab: [v('قَالَ', 'il a dit (يَقُولُ)', '💬'), v('بَاعَ', 'il a vendu (يَبِيعُ)', '🏷️'), v('نَامَ', 'il a dormi (يَنَامُ)', '😴'), v('زَارَ', 'il a visité (يَزُورُ)'), v('عَادَ', 'il est revenu (يَعُودُ)'), v('قُلْتُ', 'j’ai dit')],
sents: [s('يَقُولُ الْمُدَرِّسُ: اِسْمَعُوا.', 'L’enseignant dit : écoutez.'), s('قُلْتُ لَهُ: شُكْرًا.', 'Je lui ai dit : merci.'), s('يَبِيعُ التَّاجِرُ الْفَوَاكِهَ.', 'Le commerçant vend des fruits.'), s('نِمْتُ مُبَكِّرًا.', 'Je me suis couché tôt.'), s('نَزُورُ جَدَّتِي كُلَّ جُمُعَةٍ.', 'Nous rendons visite à ma grand-mère chaque vendredi.')],
fills: [f('…… التَّاجِرُ الْفَوَاكِهَ.', 'يَبِيعُ', 'يَبُوعُ'), fq('« J’ai dormi » tôt :', '…… مُبَكِّرًا.', 'نِمْتُ', 'نَامْتُ', 'نُمْتُ'), fq('Présent de « قَالَ » :', 'الْمُدَرِّسُ …… : اِسْمَعُوا.', 'يَقُولُ', 'يَقِيلُ', 'يَقَالُ')] });

T2.l36 = lessonUnit({ id: 'u36', title: 'Leçon 36 — Le verbe défectueux (نَاقِصٌ)', icon: 'دَعَا', rules: [
  r('Une lettre faible à la fin', 'Sa <b>dernière</b> lettre est faible (و، ي، ى) :<br>دَعَا → يَدْعُو • مَشَى → يَمْشِي • نَسِيَ → يَنْسَى', 'دَعَا الْمُسْلِمُ رَبَّهُ.', 'Le musulman a invoqué son Seigneur.'),
], vocab: [v('دَعَا', 'il a invoqué (يَدْعُو)', '🤲'), v('مَشَى', 'il a marché (يَمْشِي)', '🚶'), v('نَسِيَ', 'il a oublié (يَنْسَى)'), v('بَكَى', 'il a pleuré (يَبْكِي)', '😢'), v('رَمَى', 'il a lancé (يَرْمِي)', '⚾'), v('لَقِيَ', 'il a rencontré (يَلْقَى)', '🤝')],
sents: [s('دَعَا الْمُسْلِمُ رَبَّهُ.', 'Le musulman a invoqué son Seigneur.'), s('مَشَيْتُ إِلَى الْمَسْجِدِ.', 'J’ai marché jusqu’à la mosquée.'), s('نَسِيتُ قَلَمِي فِي الْفَصْلِ.', 'J’ai oublié mon stylo dans la classe.'), s('رَمَى الْوَلَدُ الْكُرَةَ.', 'Le garçon a lancé le ballon.'), s('لَقِيتُ صَدِيقِي فِي السُّوقِ.', 'J’ai rencontré mon ami au marché.')],
fills: [f('…… الْوَلَدُ الْكُرَةَ.', 'رَمَى', 'رَمَا'), f('…… إِلَى الْمَسْجِدِ.', 'مَشَيْتُ', 'مَشَتُ'), fq('Présent de « دَعَا » :', 'الْمُسْلِمُ …… رَبَّهُ.', 'يَدْعُو', 'يَدْعَى', 'يَدْعِي')] });

T2.l37 = lessonUnit({ id: 'u37', title: 'Leçon 37 — Le verbe redoublé (مُضَعَّفٌ)', icon: 'رَدَّ', rules: [
  r('Deux lettres identiques', 'Ses deux dernières lettres sont <b>identiques</b>, écrites avec une chadda : رَدَّ (répondre), مَدَّ (tendre), عَدَّ (compter).<br>Avec ـتُ, on les sépare : رَدَدْتُ، عَدَدْتُ.', 'رَدَّ الطَّالِبُ عَلَى السُّؤَالِ.', 'L’étudiant a répondu à la question.'),
], vocab: [v('رَدَّ', 'il a répondu (يَرُدُّ)', '↩️'), v('مَدَّ', 'il a tendu (يَمُدُّ)', '🤚'), v('عَدَّ', 'il a compté (يَعُدُّ)', '🔢'), v('حَجَّ', 'il a fait le hajj (يَحُجُّ)', '🕋'), v('أَحَبَّ', 'il a aimé (يُحِبُّ)', '❤️')],
sents: [s('رَدَّ الطَّالِبُ عَلَى السُّؤَالِ.', 'L’étudiant a répondu à la question.'), s('عَدَدْتُ الْكُتُبَ.', 'J’ai compté les livres.'), s('حَجَّ جَدِّي الْعَامَ الْمَاضِيَ.', 'Mon grand-père a fait le hajj l’an dernier.'), s('يَمُدُّ الطِّفْلُ يَدَهُ.', 'L’enfant tend la main.'), s('أُحِبُّ أُمِّي.', 'J’aime ma mère.')],
fills: [f('…… الطَّالِبُ عَلَى السُّؤَالِ.', 'رَدَّ', 'رَدَدَ'), fq('« J’ai compté » les livres :', '…… الْكُتُبَ.', 'عَدَدْتُ', 'عَدَّتُ', 'عَدَّ'), fq('Présent de « مَدَّ » :', '…… الطِّفْلُ يَدَهُ.', 'يَمُدُّ', 'يَمْدَدُ', 'مَدَّ')] });

T2.l38 = lessonUnit({ id: 'u38', title: 'Leçon 38 — Le verbe sain et les familles de verbes', icon: 'سَالِمٌ', rules: [
  r('Le verbe sain (سَالِمٌ)', 'Ses trois lettres sont « solides » : pas de و، ي، ا, pas de hamza, pas de lettre doublée. Il se conjugue sans surprise : كَتَبَ، يَكْتُبُ، اُكْتُبْ.', 'كَتَبَ الطَّالِبُ الدَّرْسَ.', 'L’étudiant a écrit la leçon.'),
  r('Les familles de verbes', '• <b>سَالِمٌ</b> sain : جَلَسَ • <b>مِثَالٌ</b> commence par و : وَصَلَ<br>• <b>أَجْوَفُ</b> creux : قَالَ • <b>نَاقِصٌ</b> fin faible : دَعَا<br>• <b>مُضَعَّفٌ</b> redoublé : رَدَّ • <b>مَهْمُوزٌ</b> avec hamza : أَكَلَ', 'جَلَسَ، وَصَلَ، قَالَ، دَعَا، رَدَّ، أَكَلَ', ''),
], vocab: [v('نَصَرَ', 'il a secouru'), v('شَرِبْنَا', 'nous avons bu'), v('فَهِمْتُ', 'j’ai compris'), v('كُلَّ', 'tout, chaque')],
sents: [s('كَتَبَ الطَّالِبُ الدَّرْسَ.', 'L’étudiant a écrit la leçon.'), s('فَهِمْتُ كُلَّ شَيْءٍ.', 'J’ai tout compris.'), s('شَرِبْنَا الْمَاءَ.', 'Nous avons bu l’eau.'), s('نَصَرَ اللهُ الْمُؤْمِنِينَ.', 'Allah a secouru les croyants.')],
qs: [qa('Quel verbe est « sain » (سَالِمٌ) ?', 'جَلَسَ', ['قَالَ', 'دَعَا', 'أَكَلَ']), qa('Quel verbe est « creux » (أَجْوَفُ) ?', 'قَالَ', ['كَتَبَ', 'رَدَّ']), qa('Quel verbe est « redoublé » ?', 'رَدَّ', ['وَصَلَ', 'نَسِيَ']), qa('Quel verbe commence par و (مِثَالٌ) ?', 'وَصَلَ', ['قَالَ', 'جَلَسَ']), qa('Quel verbe a une fin faible (نَاقِصٌ) ?', 'دَعَا', ['فَتَحَ', 'بَاعَ'])] });

T2.l39 = lessonUnit({ id: 'u39', title: 'Leçon 39 — Le verbe avec hamza (مَهْمُوزٌ)', icon: 'أَكَلَ', rules: [
  r('Une hamza dans le verbe', 'La hamza peut être au début (أَكَلَ), au milieu (سَأَلَ) ou à la fin (قَرَأَ).<br>Impératifs spéciaux : أَكَلَ → <b>كُلْ</b> • أَخَذَ → <b>خُذْ</b> • أَمَرَ → <b>مُرْ</b>', 'خُذْ هَذَا الْكِتَابَ.', 'Prends ce livre.'),
], vocab: [v('أَكَلَ', 'il a mangé (يَأْكُلُ)', '🍽️'), v('أَخَذَ', 'il a pris (يَأْخُذُ)', '✋'), v('سَأَلَ', 'il a demandé (يَسْأَلُ)', '❓'), v('قَرَأَ', 'il a lu (يَقْرَأُ)', '📖'), v('كُلْ', 'mange !'), v('خُذْ', 'prends !')],
sents: [s('خُذْ هَذَا الْكِتَابَ.', 'Prends ce livre.'), s('كُلْ بِيَمِينِكَ.', 'Mange de ta main droite.'), s('سَأَلَ الطَّالِبُ سُؤَالًا.', 'L’étudiant a posé une question.'), s('يَقْرَأُ أَبِي الْقُرْآنَ كُلَّ يَوْمٍ.', 'Mon père lit le Coran chaque jour.'), s('أَخَذْتُ الْقَلَمَ مِنْ أَخِي.', 'J’ai pris le stylo à mon frère.')],
fills: [fq('Ordre : « mange ! »', '…… بِيَمِينِكَ.', 'كُلْ', 'أُكُلْ', 'أَكَلَ'), fq('Ordre : « prends ! »', '…… هَذَا الْكِتَابَ.', 'خُذْ', 'أَخَذَ', 'يَأْخُذُ'), f('…… أَبِي الْقُرْآنَ كُلَّ يَوْمٍ.', 'يَقْرَأُ', 'يَقْرُأُ')] });

(function () {
  const L = T2;
  const R = (id, title, from) => reviewUnit(id, title, from);
  const E = (id, title, from) => examUnit(id, title, from);
  MODULES.push(tomeModule('tome2', 'Tome 2 de Médine', '43 leçons : verbes, nombres et phrases', 'يَكْتُبُ', 'saffron', [
    L.l1, L.l2, L.l3, L.l4, E('ux1', 'Examen 1 (leçons 1 à 4)', [L.l1, L.l2, L.l3, L.l4]),
    L.l5, L.l6, L.l7, E('ux2', 'Examen 2 (leçons 5 à 7)', [L.l5, L.l6, L.l7]),
    L.l8, L.l9, L.l10, E('ux3', 'Examen 3 (leçons 8 à 10)', [L.l8, L.l9, L.l10]),
    L.l11, L.l12, E('ux4', 'Examen 4 (leçons 11 et 12)', [L.l11, L.l12]),
    L.l13, L.l14, E('ux5', 'Examen 5 (leçons 13 et 14)', [L.l13, L.l14]),
    L.l15, L.l16, L.l17, E('ux6', 'Examen 6 (leçons 15 à 17)', [L.l15, L.l16, L.l17]),
    R('u18', 'Leçon 18 — Révision (leçons 1 à 4)', [L.l1, L.l2, L.l3, L.l4]),
    R('u19', 'Leçon 19 — Révision (leçons 5 à 10)', [L.l5, L.l6, L.l7, L.l8, L.l9, L.l10]),
    R('u20', 'Leçon 20 — Révision (leçons 11 à 14)', [L.l11, L.l12, L.l13, L.l14]),
    R('u21', 'Leçon 21 — Révision (leçons 15 à 17)', [L.l15, L.l16, L.l17]),
    E('ux7', 'Examen 7 (leçons 1 à 17)', [L.l1, L.l3, L.l4, L.l7, L.l10, L.l11, L.l13, L.l15, L.l17]),
    L.l22, L.l23, E('ux8', 'Examen 8 (leçons 22 et 23)', [L.l22, L.l23]),
    L.l24, L.l25, L.l26, E('ux9', 'Examen 9 (leçons 24 à 26)', [L.l24, L.l25, L.l26]),
    L.l27, L.l28, L.l29, E('ux10', 'Examen 10 (leçons 27 à 29)', [L.l27, L.l28, L.l29]),
    R('u30', 'Leçon 30 — Révision (leçons 22 à 25)', [L.l22, L.l23, L.l24, L.l25]),
    R('u31', 'Leçon 31 — Révision (leçons 26 à 29)', [L.l26, L.l27, L.l28, L.l29]),
    L.l32, L.l33, E('ux11', 'Examen 11 (leçons 30 à 33)', [L.l32, L.l33, L.l27, L.l29]),
    L.l34, L.l35, L.l36, L.l37, L.l38, L.l39,
    R('u40', 'Leçon 40 — Révision : les familles de verbes', [L.l34, L.l35, L.l36, L.l37, L.l38, L.l39]),
    R('u41', 'Leçon 41 — Révision : les particules', [L.l23, L.l25, L.l26, L.l27, L.l29]),
    R('u42', 'Leçon 42 — Révision : phrases et pronoms', [L.l1, L.l2, L.l4, L.l10, L.l11, L.l33]),
    R('u43', 'Leçon 43 — Révision : nombres et pluriels', [L.l5, L.l12, L.l15, L.l28, L.l32]),
    E('uxf', 'Examen final du Tome 2', Object.values(L)),
  ]));
})();
