/* Tome 3 — contenu écrit pour Alif, d’après le sommaire du Tome 3 (41 cours).
   Les histoires des prophètes sont racontées simplement, avec nos propres phrases. */
'use strict';
addTr([
  { ar: 'أَلْقَوْا', tr: 'alqaw' }, { ar: 'أَلْقَوْهُ', tr: 'alqawhou' }, { ar: 'اِئْتُونِي', tr: 'i’toûnî' }, { ar: 'لِامْرَأَتِهِ', tr: 'li-mra’atihi' },
  { ar: 'الِامْتِحَانِ', tr: 'al-imtiḥâni' }, { ar: 'الِامْتِحَانُ', tr: 'al-imtiḥânou' }, { ar: 'بِاللهِ', tr: 'billâhi' }, { ar: 'وَاللهِ', tr: 'wallâhi' },
  { ar: 'اغْفِرْ', tr: 'ghfir' }, { ar: 'ابْنَ', tr: 'bna' }, { ar: 'اللهُ', tr: 'Allâhou' }, { ar: 'لِلَّهِ', tr: 'lillâhi' },
]);
const T3 = {};
const story = (id, title, lines, vocab, qs, icon) => lessonUnit({ id, title, icon: icon || '📜', rules: [r('Une histoire de prophète', 'Lis le texte phrase par phrase. Appuie sur chaque phrase pour l’écouter, puis essaie de la lire seul.<br>Après le nom d’un prophète, on dit <b>عَلَيْهِ السَّلَامُ</b> (que la paix soit sur lui).')], text: { title, lines }, vocab, qs, nv: 4 });

T3.l1 = lessonUnit({ id: 'v1', title: 'Leçon 1 — Variable et invariable (révision)', icon: 'مَبْنِيٌّ', rules: [
  r('Rappel', '<b>مُعْرَبٌ</b> : la fin change selon le rôle (الْكِتَابُ، الْكِتَابَ، الْكِتَابِ).<br><b>مَبْنِيٌّ</b> : la fin ne change jamais.', 'جَاءَ هَؤُلَاءِ الطُّلَّابُ.', 'Ces étudiants sont venus.'),
  r('Les mots invariables', '• les pronoms : هُوَ، أَنْتَ…<br>• les démonstratifs : هَذَا، تِلْكَ… (sauf le duel)<br>• les relatifs : الَّذِي، الَّتِي… (sauf le duel)<br>• les interrogatifs : مَنْ، مَا، أَيْنَ، كَيْفَ…<br>• le verbe au passé et à l’impératif<br>• toutes les particules : فِي، مِنْ، إِنَّ…', 'مَنْ هَذَا الَّذِي فِي الْبَيْتِ؟', 'Qui est celui qui est dans la maison ?'),
], vocab: [v('جَامِعَةٌ', 'une université', '🎓'), v('كُلِّيَّةٌ', 'une faculté', '🏛️'), v('مُحَاضَرَةٌ', 'un cours magistral', '🧑‍🏫'), v('اِمْتِحَانٌ', 'un examen', '📝'), v('نَتِيجَةٌ', 'un résultat', '📊'), v('سَكَنٌ', 'un logement', '🏠')],
sents: [s('دَرَسْتُ فِي هَذِهِ الْجَامِعَةِ.', 'J’ai étudié dans cette université.'), s('مَتَى الْمُحَاضَرَةُ؟', 'Quand a lieu le cours ?'), s('نَجَحْتُ فِي الِامْتِحَانِ وَالْحَمْدُ لِلَّهِ.', 'J’ai réussi l’examen, louange à Allah.'), s('هَذِهِ كُلِّيَّةُ اللُّغَةِ الْعَرَبِيَّةِ.', 'Voici la faculté de langue arabe.')],
qs: [qa('Quel mot est variable (مُعْرَبٌ) ?', 'الْجَامِعَةُ', ['هُوَ', 'الَّذِي', 'كَيْفَ']), qa('Quel mot est invariable (مَبْنِيٌّ) ?', 'أَيْنَ', ['طَالِبٌ', 'الْكِتَابُ']), q('Le verbe au passé est…', 'toujours invariable', ['toujours variable', 'variable au pluriel seulement'])] });

T3.l2 = story('v2', 'Leçon 2 — Histoire : les prophètes', [
  s('أَرْسَلَ اللهُ الْأَنْبِيَاءَ إِلَى النَّاسِ.', 'Allah a envoyé les prophètes aux gens.'),
  s('دَعَا الْأَنْبِيَاءُ النَّاسَ إِلَى عِبَادَةِ اللهِ وَحْدَهُ.', 'Les prophètes ont appelé les gens à adorer Allah seul.'),
  s('كَانَ الْأَنْبِيَاءُ صَادِقِينَ وَصَابِرِينَ.', 'Les prophètes étaient sincères et patients.'),
  s('أَوَّلُ الرُّسُلِ نُوحٌ عَلَيْهِ السَّلَامُ.', 'Le premier des messagers est Nouh, paix sur lui.'),
  s('وَآخِرُهُمْ مُحَمَّدٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ.', 'Et le dernier d’entre eux est Mohammed ﷺ.'),
  s('مِنْهُمْ إِبْرَاهِيمُ وَمُوسَى وَعِيسَى.', 'Parmi eux, il y a Ibrahim, Moussa et Issa.')],
  [v('نَبِيٌّ', 'un prophète'), v('أَنْبِيَاءُ', 'des prophètes'), v('رَسُولٌ', 'un messager'), v('رُسُلٌ', 'des messagers'), v('عِبَادَةٌ', 'l’adoration'), v('وَحْدَهُ', 'seul, lui seul')],
  [q('À quoi les prophètes ont-ils appelé ?', 'à adorer Allah seul', ['à construire des villes', 'à faire du commerce']), q('Qui est le premier des messagers ?', 'Nouh', ['Moussa', 'Issa']), q('Qui est le dernier des messagers ?', 'Mohammed ﷺ', ['Ibrahim', 'Youssouf'])]);

T3.l3 = lessonUnit({ id: 'v3', title: 'Leçon 3 — La voyelle cachée et la « place »', icon: 'الْفَتَى', rules: [
  r('La voyelle estimée (مُقَدَّرٌ)', 'Pour les noms qui finissent par <b>ـَى</b> (الْفَتَى) ou <b>ـِي</b> (الْقَاضِي), la voyelle du cas existe mais <b>ne s’entend pas</b> : on dit qu’elle est « estimée ».', 'جَاءَ الْفَتَى.', 'Le jeune homme est venu.'),
  r('La place d’un mot invariable (مَحَلِّيٌّ)', 'Un mot invariable (هَذَا، هُوَ…) ne change pas, mais il <b>occupe la place</b> d’un sujet ou d’un complément. Dans « رَأَيْتُ هَذَا », هَذَا est « à la place du cas direct ».', 'رَأَيْتُ هَذَا الرَّجُلَ.', 'J’ai vu cet homme.'),
], vocab: [v('فَتًى', 'un jeune homme', '🧑'), v('قَاضٍ', 'un juge', '⚖️'), v('مُسْتَشْفًى', 'un hôpital', '🏥'), v('مَقْهًى', 'un café (lieu)', '☕'), v('عَدْلٌ', 'la justice'), v('حَكَمَ', 'il a jugé')],
sents: [s('جَاءَ الْفَتَى.', 'Le jeune homme est venu.'), s('رَأَيْتُ الْفَتَى.', 'J’ai vu le jeune homme.'), s('سَلَّمْتُ عَلَى الْفَتَى.', 'J’ai salué le jeune homme.'), s('حَكَمَ الْقَاضِي بِالْعَدْلِ.', 'Le juge a jugé avec justice.'), s('ذَهَبْتُ إِلَى الْمُسْتَشْفَى.', 'Je suis allé à l’hôpital.')],
qs: [q('Dans « جَاءَ الْفَتَى », la damma de الْفَتَى…', 'existe mais ne s’entend pas', ['n’existe pas', 's’entend clairement']), q('Dans « رَأَيْتُ هَذَا », le mot هَذَا…', 'ne change pas mais occupe la place du complément', ['prend une fatha', 'devient un verbe'])],
fills: [fq('Le jeune homme est venu :', 'جَاءَ ……', 'الْفَتَى', 'الْفَتَا', 'الْفَتِي')] });

T3.l4 = lessonUnit({ id: 'v4', title: 'Leçon 4 — Les signes des cas', icon: 'أَبُوكَ', rules: [
  r('Le cas sujet (رَفْعٌ)', '• <b>ـُ</b> : الطَّالِبُ<br>• <b>و</b> : الْمُسْلِمُونَ، أَبُوكَ<br>• <b>ا</b> (duel) : الطَّالِبَانِ<br>• <b>ن</b> (cinq verbes) : يَكْتُبُونَ', 'جَاءَ أَبُوكَ.', 'Ton père est venu.'),
  r('Les cas direct et indirect', 'Direct (نَصْبٌ) : ـَ • <b>ا</b> (أَبَاكَ) • <b>ي</b> (الطَّالِبَيْنِ، الْمُسْلِمِينَ) • ـِ pour ـَاتٍ<br>Indirect (جَرٌّ) : ـِ • <b>ي</b> (أَبِيكَ، الْمُسْلِمِينَ) • ـَ pour les noms sans tanwin<br>Verbe : ـُ (normal) • ـَ (après أَنْ، لَنْ) • soukoun (après لَمْ، لَا)', 'رَأَيْتُ أَبَاكَ وَسَلَّمْتُ عَلَى أَبِيكَ.', 'J’ai vu ton père et je l’ai salué.'),
], vocab: [v('أَبُوكَ', 'ton père (sujet)'), v('أَبَاكَ', 'ton père (complément)'), v('أَبِيكَ', 'ton père (après préposition)'), v('أَخُوكَ', 'ton frère (sujet)'), v('ذُو', 'qui possède, doté de')],
sents: [s('جَاءَ أَبُوكَ.', 'Ton père est venu.'), s('رَأَيْتُ أَبَاكَ فِي الْمَسْجِدِ.', 'J’ai vu ton père à la mosquée.'), s('ذَهَبْتُ مَعَ أَخِيكَ.', 'Je suis parti avec ton frère.'), s('هَذَا رَجُلٌ ذُو عِلْمٍ.', 'C’est un homme de savoir.')],
fills: [f('جَاءَ ……', 'أَبُوكَ', 'أَبَاكَ', 'أَبِيكَ'), f('رَأَيْتُ …… فِي الْمَسْجِدِ.', 'أَبَاكَ', 'أَبُوكَ', 'أَبِيكَ'), f('سَلَّمْتُ عَلَى ……', 'أَبِيكَ', 'أَبُوكَ', 'أَبَاكَ'), f('رَأَيْتُ ……', 'الْمُسْلِمِينَ', 'الْمُسْلِمُونَ'), f('لَمْ ……', 'يَكْتُبُوا', 'يَكْتُبُونَ')] });

T3.l5 = story('v5', 'Leçon 5 — Histoire : Ibrahim et les idoles', [
  s('كَانَ قَوْمُ إِبْرَاهِيمَ يَعْبُدُونَ الْأَصْنَامَ.', 'Le peuple d’Ibrahim adorait des idoles.'),
  s('وَكَانَ أَبُوهُ آزَرُ يَصْنَعُ الْأَصْنَامَ.', 'Son père Azar fabriquait les idoles.'),
  s('قَالَ إِبْرَاهِيمُ: إِنَّ هَذِهِ الْأَصْنَامَ لَا تَسْمَعُ وَلَا تَنْفَعُ.', 'Ibrahim dit : ces idoles n’entendent pas et ne servent à rien.'),
  s('فِي يَوْمٍ خَرَجَ النَّاسُ مِنَ الْمَدِينَةِ.', 'Un jour, les gens sortirent de la ville.'),
  s('فَكَسَرَ إِبْرَاهِيمُ الْأَصْنَامَ إِلَّا كَبِيرَهَا.', 'Ibrahim brisa alors les idoles, sauf la plus grande.'),
  s('رَجَعَ النَّاسُ وَغَضِبُوا غَضَبًا شَدِيدًا.', 'Les gens revinrent et se mirent dans une grande colère.'),
  s('أَلْقَوْهُ فِي النَّارِ فَجَعَلَهَا اللهُ بَرْدًا وَسَلَامًا.', 'Ils le jetèrent dans le feu, et Allah le rendit fraîcheur et paix.')],
  [v('قَوْمٌ', 'un peuple'), v('صَنَمٌ', 'une idole'), v('يَعْبُدُ', 'il adore'), v('يَصْنَعُ', 'il fabrique', '🔨'), v('كَسَرَ', 'il a brisé'), v('غَضِبَ', 'il s’est mis en colère', '😠'), v('بَرْدٌ', 'la fraîcheur', '❄️')],
  [q('Que fabriquait le père d’Ibrahim ?', 'des idoles', ['des maisons', 'des épées']), q('Quelle idole Ibrahim n’a-t-il pas brisée ?', 'la plus grande', ['la plus petite', 'aucune']), q('Qu’a fait Allah du feu ?', 'il l’a rendu fraîcheur et paix', ['il l’a éteint avec la pluie', 'il l’a rendu plus fort'])], 'إِبْرَاهِيمُ');

T3.l6 = lessonUnit({ id: 'v6', title: 'Leçon 6 — La balance des mots (الْمِيزَانُ)', icon: 'فَعَلَ', rules: [
  r('Les racines', 'Presque tous les mots arabes viennent d’une <b>racine</b> de 3 lettres. On les « pèse » avec les lettres <b>ف ع ل</b> :<br>كَتَبَ = فَعَلَ • كَاتِبٌ = فَاعِلٌ • مَكْتُوبٌ = مَفْعُولٌ', 'كَتَبَ، كَاتِبٌ، مَكْتُوبٌ، مَكْتَبٌ', 'il a écrit, écrivain, écrit, bureau'),
  r('Une famille de mots', 'Racine <b>ع ل م</b> : عَلِمَ (savoir) • عِلْمٌ (science) • عَالِمٌ (savant) • مُعَلِّمٌ (enseignant) • مَعْلُومٌ (connu)', 'عَلِمَ، عِلْمٌ، عَالِمٌ، مُعَلِّمٌ، مَعْلُومٌ', 'savoir, science, savant, enseignant, connu'),
], vocab: [v('جِذْرٌ', 'une racine', '🌱'), v('وَزْنٌ', 'un schème, un poids', '⚖️'), v('كَاتِبٌ', 'un écrivain', '✍️'), v('مَكْتُوبٌ', 'écrit'), v('عَالِمٌ', 'un savant'), v('مَعْلُومٌ', 'connu')],
qs: [qa('Quel est le schème de « كَاتِبٌ » ?', 'فَاعِلٌ', ['مَفْعُولٌ', 'فَعَلَ']), qa('Quel est le schème de « مَكْتُوبٌ » ?', 'مَفْعُولٌ', ['فَاعِلٌ', 'مَفْعَلٌ']), qa('Schème de « جَلَسَ » ?', 'فَعَلَ', ['فَاعِلٌ', 'مَفْعُولٌ']), qa('Quelle est la racine de « مُعَلِّمٌ » ?', 'ع ل م', ['م ع ل', 'ع ل ي']), qa('Schème de « جَالِسٌ » ?', 'فَاعِلٌ', ['فَعَلَ', 'مَفْعُولٌ'])] });

T3.l7 = lessonUnit({ id: 'v7', title: 'Leçon 7 — L’état (الْحَالُ) et les و', icon: 'حَالٌ', rules: [
  r('Comment était-il ? : الْحَالُ', 'Le <b>ḥâl</b> décrit l’état du sujet pendant l’action. Il est <b>indéfini</b> et au cas direct (ـًا).', 'جَاءَ الطِّفْلُ ضَاحِكًا.', 'L’enfant est venu en riant.'),
  r('Le و du serment et le و « et »', '<b>وَاللهِ</b> = par Allah (le nom qui suit prend la kasra).<br><b>وَ</b> « et » donne au 2e mot le <b>même cas</b> que le 1er : جَاءَ حَامِدٌ وَخَالِدٌ.', 'وَاللهِ إِنَّ الدَّرْسَ سَهْلٌ.', 'Par Allah, la leçon est facile.'),
], vocab: [v('ضَاحِكًا', 'en riant', '😂'), v('مُسْرِعًا', 'en se dépêchant', '🏃'), v('مَاشِيًا', 'à pied', '🚶'), v('رَاكِبًا', 'en voiture, à cheval', '🚗'), v('حَزِينًا', 'tristement', '😢'), v('وَاللهِ', 'par Allah')],
sents: [s('جَاءَ الطِّفْلُ ضَاحِكًا.', 'L’enfant est venu en riant.'), s('ذَهَبْتُ إِلَى الْمَدْرَسَةِ مَاشِيًا.', 'Je suis allé à l’école à pied.'), s('رَجَعَ الْوَلَدُ حَزِينًا.', 'Le garçon est revenu triste.'), s('خَرَجَ أَبِي مُسْرِعًا.', 'Mon père est sorti en se dépêchant.'), s('جَاءَ حَامِدٌ وَخَالِدٌ.', 'Hamid et Khaled sont venus.')],
fills: [f('جَاءَ الطِّفْلُ ……', 'ضَاحِكًا', 'ضَاحِكٌ', 'الضَّاحِكُ'), f('ذَهَبْتُ إِلَى الْمَدْرَسَةِ ……', 'مَاشِيًا', 'الْمَاشِي'), f('جَاءَ حَامِدٌ وَ……', 'خَالِدٌ', 'خَالِدًا', 'خَالِدٍ'), f('رَأَيْتُ حَامِدًا وَ……', 'خَالِدًا', 'خَالِدٌ', 'خَالِدٍ')] });

T3.l8 = story('v8', 'Leçon 8 — Histoire : le rêve de Youssouf', [
  s('كَانَ يُوسُفُ ابْنَ يَعْقُوبَ عَلَيْهِمَا السَّلَامُ.', 'Youssouf était le fils de Ya‘qoub, paix sur eux.'),
  s('رَأَى يُوسُفُ فِي الْمَنَامِ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ.', 'Youssouf vit en rêve onze astres, le soleil et la lune.'),
  s('رَآهُمْ يَسْجُدُونَ لَهُ.', 'Il les vit se prosterner devant lui.'),
  s('قَصَّ يُوسُفُ رُؤْيَاهُ عَلَى أَبِيهِ.', 'Youssouf raconta son rêve à son père.'),
  s('قَالَ يَعْقُوبُ: يَا بُنَيَّ، لَا تَقْصُصْ رُؤْيَاكَ عَلَى إِخْوَتِكَ.', 'Ya‘qoub dit : mon fils, ne raconte pas ton rêve à tes frères.'),
  s('كَانَ يَعْقُوبُ يُحِبُّ يُوسُفَ حُبًّا كَبِيرًا.', 'Ya‘qoub aimait énormément Youssouf.')],
  [v('مَنَامٌ', 'le sommeil, un rêve', '😴'), v('رُؤْيَا', 'une vision, un rêve', '💭'), v('كَوْكَبٌ', 'un astre', '🌟'), v('يَسْجُدُ', 'il se prosterne'), v('قَصَّ', 'il a raconté'), v('بُنَيَّ', 'mon petit fils')],
  [q('Combien d’astres Youssouf a-t-il vus ?', 'onze', ['dix', 'douze']), q('À qui Youssouf a-t-il raconté son rêve ?', 'à son père', ['à ses frères', 'au roi']), q('Que lui a conseillé son père ?', 'de ne pas le raconter à ses frères', ['de le raconter à tout le monde', 'de l’oublier'])], 'يُوسُفُ');

T3.l9 = lessonUnit({ id: 'v9', title: 'Leçon 9 — Verbe simple, verbe augmenté', icon: 'مُجَرَّدٌ', rules: [
  r('Simple ou augmenté', 'Un verbe <b>مُجَرَّدٌ</b> n’a que ses 3 lettres de racine : كَتَبَ.<br>Un verbe <b>مَزِيدٌ</b> a des lettres en plus : أَكْرَمَ، عَلَّمَ، اِسْتَغْفَرَ.', 'كَتَبَ، عَلَّمَ، اِسْتَغْفَرَ', 'il a écrit, il a enseigné, il a demandé pardon'),
  r('Les 6 modèles du verbe simple', 'فَعَلَ يَفْعُلُ : نَصَرَ يَنْصُرُ<br>فَعَلَ يَفْعِلُ : ضَرَبَ يَضْرِبُ<br>فَعَلَ يَفْعَلُ : فَتَحَ يَفْتَحُ<br>فَعِلَ يَفْعَلُ : عَلِمَ يَعْلَمُ<br>فَعُلَ يَفْعُلُ : كَرُمَ يَكْرُمُ<br>فَعِلَ يَفْعِلُ : حَسِبَ يَحْسِبُ', 'نَصَرَ يَنْصُرُ، ضَرَبَ يَضْرِبُ، فَتَحَ يَفْتَحُ', ''),
], vocab: [v('نَصَرَ', 'il a secouru'), v('ضَرَبَ', 'il a frappé'), v('فَتَحَ', 'il a ouvert'), v('عَلِمَ', 'il a su'), v('كَرُمَ', 'il a été noble'), v('حَسِبَ', 'il a pensé')],
qs: [qa('Quel verbe est مَزِيدٌ (augmenté) ?', 'أَكْرَمَ', ['كَتَبَ', 'جَلَسَ']), qa('Quel verbe est مُجَرَّدٌ (simple) ?', 'فَتَحَ', ['عَلَّمَ', 'اِسْتَغْفَرَ']), qa('Présent de « فَتَحَ » ?', 'يَفْتَحُ', ['يَفْتُحُ', 'يَفْتِحُ']), qa('Présent de « نَصَرَ » ?', 'يَنْصُرُ', ['يَنْصَرُ', 'يَنْصِرُ']), qa('Présent de « ضَرَبَ » ?', 'يَضْرِبُ', ['يَضْرُبُ', 'يَضْرَبُ']), qa('Présent de « عَلِمَ » ?', 'يَعْلَمُ', ['يَعْلِمُ', 'يَعْلُمُ'])] });

T3.l10 = lessonUnit({ id: 'v10', title: 'Leçon 10 — La voix passive', icon: 'كُتِبَ', rules: [
  r('On ne dit pas qui a fait l’action', 'Passé : <b>فُعِلَ</b> : كَتَبَ → <b>كُتِبَ</b> (a été écrit)<br>Présent : <b>يُفْعَلُ</b> : يَكْتُبُ → <b>يُكْتَبُ</b> (est écrit)', 'كُتِبَ الدَّرْسُ عَلَى السَّبُّورَةِ.', 'La leçon a été écrite au tableau.'),
  r('Le remplaçant du sujet (نَائِبُ الْفَاعِلِ)', 'Le complément devient le « sujet » et prend la <b>damma</b> :<br>كَتَبَ الطَّالِبُ <b>الدَّرْسَ</b> → كُتِبَ <b>الدَّرْسُ</b>', 'فُتِحَ الْبَابُ.', 'La porte a été ouverte.'),
], vocab: [v('كُتِبَ', 'a été écrit'), v('فُتِحَ', 'a été ouvert'), v('سُرِقَ', 'a été volé', '🕵️'), v('خُلِقَ', 'a été créé'), v('يُقْرَأُ', 'est lu'), v('طِينٌ', 'l’argile', '🏺')],
sents: [s('كُتِبَ الدَّرْسُ عَلَى السَّبُّورَةِ.', 'La leçon a été écrite au tableau.'), s('فُتِحَ الْبَابُ.', 'La porte a été ouverte.'), s('سُرِقَتِ السَّيَّارَةُ.', 'La voiture a été volée.'), s('خُلِقَ الْإِنْسَانُ مِنْ طِينٍ.', 'L’homme a été créé d’argile.'), s('يُقْرَأُ الْقُرْآنُ فِي الْمَسْجِدِ.', 'Le Coran est lu à la mosquée.')],
fills: [f('فُتِحَ ……', 'الْبَابُ', 'الْبَابَ'), fq('Passif de « كَتَبَ » :', '…… الدَّرْسُ.', 'كُتِبَ', 'كَتَبَ', 'كَاتِبٌ'), f('سُرِقَتِ ……', 'السَّيَّارَةُ', 'السَّيَّارَةَ'), fq('Présent passif : « est lu »', '…… الْقُرْآنُ فِي الْمَسْجِدِ.', 'يُقْرَأُ', 'يَقْرَأُ', 'قَرَأَ')] });

T3.l11 = story('v11', 'Leçon 11 — Histoire : Youssouf et le puits', [
  s('حَسَدَ إِخْوَةُ يُوسُفَ أَخَاهُمْ.', 'Les frères de Youssouf furent jaloux de leur frère.'),
  s('قَالُوا لِأَبِيهِمْ: أَرْسِلْهُ مَعَنَا غَدًا.', 'Ils dirent à leur père : envoie-le avec nous demain.'),
  s('أَلْقَوْا يُوسُفَ فِي الْبِئْرِ.', 'Ils jetèrent Youssouf au fond du puits.'),
  s('رَجَعُوا إِلَى أَبِيهِمْ عِشَاءً يَبْكُونَ.', 'Ils revinrent le soir auprès de leur père en pleurant.'),
  s('قَالُوا: أَكَلَهُ الذِّئْبُ.', 'Ils dirent : le loup l’a mangé.'),
  s('قَالَ يَعْقُوبُ: فَصَبْرٌ جَمِيلٌ.', 'Ya‘qoub dit : (je m’arme d’)une belle patience.')],
  [v('حَسَدَ', 'il a jalousé'), v('بِئْرٌ', 'un puits', '🕳️'), v('ذِئْبٌ', 'un loup', '🐺'), v('صَبْرٌ', 'la patience'), v('أَرْسِلْ', 'envoie !'), v('عِشَاءً', 'le soir')],
  [q('Pourquoi les frères ont-ils fait cela ?', 'par jalousie', ['par peur', 'pour jouer']), q('Où ont-ils jeté Youssouf ?', 'dans un puits', ['dans la mer', 'dans le feu']), q('Qu’ont-ils dit à leur père ?', 'le loup l’a mangé', ['il s’est perdu', 'il est parti en voyage'])], 'بِئْرٌ');

T3.l12 = lessonUnit({ id: 'v12', title: 'Leçon 12 — Verbes avec une lettre en plus', icon: 'عَلَّمَ', rules: [
  r('Trois modèles', '<b>أَفْعَلَ / يُفْعِلُ</b> : أَكْرَمَ يُكْرِمُ (honorer)<br><b>فَعَّلَ / يُفَعِّلُ</b> : عَلَّمَ يُعَلِّمُ (enseigner)<br><b>فَاعَلَ / يُفَاعِلُ</b> : سَاعَدَ يُسَاعِدُ (aider)', 'عَلَّمَ الْمُدَرِّسُ الطُّلَّابَ.', 'L’enseignant a instruit les étudiants.'),
  r('Le sens change', 'أَفْعَلَ et فَعَّلَ font souvent « faire faire » : خَرَجَ (sortir) → <b>أَخْرَجَ</b> (faire sortir).<br>فَاعَلَ indique souvent une action avec quelqu’un : سَافَرَ، شَارَكَ.', 'أَخْرَجَ الْمُدَرِّسُ الْكِتَابَ.', 'L’enseignant a sorti le livre.'),
], vocab: [v('أَكْرَمَ', 'il a honoré'), v('أَخْرَجَ', 'il a fait sortir'), v('عَلَّمَ', 'il a enseigné'), v('سَاعَدَ', 'il a aidé', '🤝'), v('سَافَرَ', 'il a voyagé', '✈️'), v('شَاهَدَ', 'il a regardé', '👀'), v('ضَيْفٌ', 'un invité', '🧳')],
sents: [s('أَكْرَمَ الرَّجُلُ ضَيْفَهُ.', 'L’homme a bien reçu son invité.'), s('عَلَّمَ الْمُدَرِّسُ الطُّلَّابَ.', 'L’enseignant a instruit les étudiants.'), s('يُسَاعِدُ الْوَلَدُ أُمَّهُ.', 'Le garçon aide sa mère.'), s('سَافَرَ أَبِي إِلَى الْمَغْرِبِ.', 'Mon père a voyagé au Maroc.'), s('شَاهَدْنَا الْمُبَارَاةَ.', 'Nous avons regardé le match.')],
qs: [qa('Quel verbe est sur le modèle فَعَّلَ ?', 'عَلَّمَ', ['أَكْرَمَ', 'سَاعَدَ']), qa('Quel verbe est sur le modèle فَاعَلَ ?', 'سَافَرَ', ['أَخْرَجَ', 'عَلَّمَ']), qa('Présent de « أَكْرَمَ » ?', 'يُكْرِمُ', ['يَكْرُمُ', 'يُكْرَمُ']), qa('« Faire sortir » se dit…', 'أَخْرَجَ', ['خَرَجَ', 'مَخْرَجٌ'])] });

T3.l13 = lessonUnit({ id: 'v13', title: 'Leçon 13 — Participe actif et passif', icon: 'فَاعِلٌ', rules: [
  r('Celui qui fait : اسْمُ الْفَاعِلِ', 'Verbe simple : <b>فَاعِلٌ</b> : كَتَبَ → كَاتِبٌ (qui écrit)<br>Verbe augmenté : <b>مُـ</b> + kasra avant la dernière lettre : عَلَّمَ → مُعَلِّمٌ', 'الْكَاتِبُ يَكْتُبُ قِصَّةً.', 'L’écrivain écrit une histoire.'),
  r('Ce qui subit : اسْمُ الْمَفْعُولِ', 'Verbe simple : <b>مَفْعُولٌ</b> : فَتَحَ → مَفْتُوحٌ (ouvert)<br>Verbe augmenté : <b>مُـ</b> + fatha avant la dernière lettre : أَكْرَمَ → مُكْرَمٌ', 'الْبَابُ مَفْتُوحٌ.', 'La porte est ouverte.'),
], vocab: [v('كَاتِبٌ', 'qui écrit'), v('مَكْتُوبٌ', 'écrit'), v('فَاتِحٌ', 'qui ouvre'), v('مَفْتُوحٌ', 'ouvert'), v('سَامِعٌ', 'qui entend'), v('مَسْمُوعٌ', 'entendu'), v('مُكْرَمٌ', 'honoré')],
sents: [s('الْكَاتِبُ يَكْتُبُ قِصَّةً.', 'L’écrivain écrit une histoire.'), s('الْبَابُ مَفْتُوحٌ.', 'La porte est ouverte.'), s('الدَّرْسُ مَكْتُوبٌ عَلَى السَّبُّورَةِ.', 'La leçon est écrite au tableau.'), s('الضَّيْفُ مُكْرَمٌ فِي بَيْتِنَا.', 'L’invité est honoré dans notre maison.')],
qs: [qa('Celui qui ouvre :', 'فَاتِحٌ', ['مَفْتُوحٌ', 'فَتْحٌ']), qa('Ce qui est entendu :', 'مَسْمُوعٌ', ['سَامِعٌ', 'سَمْعٌ']), qa('Participe actif de « عَلَّمَ » ?', 'مُعَلِّمٌ', ['مُعَلَّمٌ', 'عَالِمٌ']), qa('Participe passif de « أَكْرَمَ » ?', 'مُكْرَمٌ', ['مُكْرِمٌ', 'كَرِيمٌ'])] });

T3.l14 = story('v14', 'Leçon 14 — Histoire : Youssouf en Égypte', [
  s('مَرَّتْ قَافِلَةٌ بِالْبِئْرِ.', 'Une caravane passa près du puits.'),
  s('أَخْرَجُوا يُوسُفَ مِنَ الْبِئْرِ.', 'Ils sortirent Youssouf du puits.'),
  s('بَاعُوهُ فِي مِصْرَ بِثَمَنٍ قَلِيلٍ.', 'Ils le vendirent en Égypte pour un prix modique.'),
  s('اِشْتَرَاهُ عَزِيزُ مِصْرَ.', 'Le ‘Azîz (le grand ministre) d’Égypte l’acheta.'),
  s('قَالَ لِامْرَأَتِهِ: أَكْرِمِيهِ.', 'Il dit à sa femme : traite-le avec honneur.'),
  s('كَبِرَ يُوسُفُ فِي بَيْتِ الْعَزِيزِ.', 'Youssouf grandit dans la maison du ‘Azîz.')],
  [v('قَافِلَةٌ', 'une caravane', '🐫'), v('مَرَّ', 'il est passé'), v('بَاعَ', 'il a vendu'), v('اِشْتَرَى', 'il a acheté'), v('قَلِيلٌ', 'peu, modique'), v('كَبِرَ', 'il a grandi')],
  [q('Qui a sorti Youssouf du puits ?', 'une caravane', ['ses frères', 'son père']), q('Où a-t-il été vendu ?', 'en Égypte', ['à La Mecque', 'en Syrie']), q('Qui l’a acheté ?', 'le ‘Azîz d’Égypte', ['le roi de Perse', 'un berger'])], 'مِصْرُ');

T3.l15 = lessonUnit({ id: 'v15', title: 'Leçon 15 — Verbes avec deux lettres en plus', icon: 'تَعَلَّمَ', rules: [
  r('Cinq modèles', '<b>اِنْفَعَلَ</b> : اِنْكَسَرَ (se casser)<br><b>اِفْتَعَلَ</b> : اِجْتَمَعَ (se réunir)<br><b>تَفَعَّلَ</b> : تَعَلَّمَ (apprendre)<br><b>تَفَاعَلَ</b> : تَعَاوَنَ (coopérer)<br><b>اِفْعَلَّ</b> : اِحْمَرَّ (rougir)', 'اِنْكَسَرَ الزُّجَاجُ.', 'Le verre s’est cassé.'),
], vocab: [v('اِنْكَسَرَ', 'il s’est cassé', '💥'), v('اِجْتَمَعَ', 'il s’est réuni', '👥'), v('تَعَلَّمَ', 'il a appris', '📘'), v('تَكَلَّمَ', 'il a parlé', '🗣️'), v('تَعَاوَنَ', 'il a coopéré', '🤝'), v('اِحْمَرَّ', 'il a rougi', '🔴')],
sents: [s('اِنْكَسَرَ الزُّجَاجُ.', 'Le verre s’est cassé.'), s('اِجْتَمَعَ الطُّلَّابُ فِي الْفَصْلِ.', 'Les étudiants se sont réunis dans la classe.'), s('تَعَلَّمْتُ الْعَرَبِيَّةَ.', 'J’ai appris l’arabe.'), s('تَكَلَّمَ الْمُدَرِّسُ طَوِيلًا.', 'L’enseignant a parlé longtemps.'), s('تَعَاوَنَ الْإِخْوَةُ فِي الْعَمَلِ.', 'Les frères ont coopéré dans le travail.'), s('اِحْمَرَّ وَجْهُ الطِّفْلِ.', 'Le visage de l’enfant a rougi.')],
qs: [qa('Modèle de « تَعَلَّمَ » ?', 'تَفَعَّلَ', ['تَفَاعَلَ', 'اِفْتَعَلَ']), qa('Modèle de « اِجْتَمَعَ » ?', 'اِفْتَعَلَ', ['اِنْفَعَلَ', 'تَفَعَّلَ']), qa('Modèle de « تَعَاوَنَ » ?', 'تَفَاعَلَ', ['تَفَعَّلَ', 'فَاعَلَ']), qa('Modèle de « اِنْكَسَرَ » ?', 'اِنْفَعَلَ', ['اِفْتَعَلَ', 'اِسْتَفْعَلَ'])] });

T3.l16 = lessonUnit({ id: 'v16', title: 'Leçon 16 — Participes du verbe creux', icon: 'قَائِلٌ', rules: [
  r('Participe actif', 'Le ا du milieu devient une <b>hamza</b> : قَالَ → <b>قَائِلٌ</b> • بَاعَ → بَائِعٌ • نَامَ → نَائِمٌ • صَامَ → صَائِمٌ', 'الْبَائِعُ فِي الدُّكَّانِ.', 'Le vendeur est dans la boutique.'),
  r('Participe passif', 'قَالَ → <b>مَقُولٌ</b> • بَاعَ → <b>مَبِيعٌ</b> • زَارَ → مَزُورٌ', 'هَذَا الْبَيْتُ مَبِيعٌ.', 'Cette maison est vendue.'),
], vocab: [v('بَائِعٌ', 'un vendeur', '🧑‍💼'), v('زَائِرٌ', 'un visiteur', '🚶'), v('صَائِمٌ', 'qui jeûne', '🌙'), v('نَائِمٌ', 'endormi', '😴'), v('مَبِيعٌ', 'vendu', '🏷️'), v('دُكَّانٌ', 'une boutique', '🏪')],
sents: [s('الْبَائِعُ فِي الدُّكَّانِ.', 'Le vendeur est dans la boutique.'), s('هَذَا الْبَيْتُ مَبِيعٌ.', 'Cette maison est vendue.'), s('جَاءَ زَائِرٌ إِلَى الْمَدْرَسَةِ.', 'Un visiteur est venu à l’école.'), s('أَنَا صَائِمٌ الْيَوْمَ.', 'Je jeûne aujourd’hui.'), s('الطِّفْلُ نَائِمٌ.', 'L’enfant dort.')],
qs: [qa('Participe actif de « بَاعَ » ?', 'بَائِعٌ', ['بَاوِعٌ', 'مَبِيعٌ']), qa('Participe actif de « صَامَ » ?', 'صَائِمٌ', ['صَاوِمٌ', 'مَصُومٌ']), qa('Participe passif de « قَالَ » ?', 'مَقُولٌ', ['قَائِلٌ', 'قَوْلٌ'])] });

T3.l17 = story('v17', 'Leçon 17 — Histoire : Youssouf en prison', [
  s('دَخَلَ يُوسُفُ السِّجْنَ وَهُوَ بَرِيءٌ.', 'Youssouf entra en prison alors qu’il était innocent.'),
  s('دَخَلَ مَعَهُ السِّجْنَ فَتَيَانِ.', 'Deux jeunes hommes entrèrent en prison avec lui.'),
  s('رَأَى كُلُّ وَاحِدٍ مِنْهُمَا رُؤْيَا.', 'Chacun des deux fit un rêve.'),
  s('دَعَاهُمَا يُوسُفُ إِلَى عِبَادَةِ اللهِ.', 'Youssouf les appela à adorer Allah.'),
  s('ثُمَّ فَسَّرَ رُؤْيَاهُمَا.', 'Puis il expliqua leurs rêves.'),
  s('خَرَجَ أَحَدُهُمَا مِنَ السِّجْنِ.', 'L’un des deux sortit de prison.')],
  [v('سِجْنٌ', 'une prison', '⛓️'), v('بَرِيءٌ', 'innocent'), v('فَتَيَانِ', 'deux jeunes hommes'), v('فَسَّرَ', 'il a expliqué, interprété'), v('أَحَدُهُمَا', 'l’un des deux')],
  [q('Youssouf était-il coupable ?', 'non, il était innocent', ['oui', 'on ne sait pas']), q('Combien de jeunes hommes sont entrés en prison avec lui ?', 'deux', ['trois', 'un']), q('À quoi Youssouf les a-t-il d’abord appelés ?', 'à adorer Allah', ['à s’évader', 'à travailler'])], 'سِجْنٌ');

T3.l18 = lessonUnit({ id: 'v18', title: 'Leçon 18 — اِسْتَفْعَلَ et les verbes de 6 lettres', icon: 'اِسْتَغْفَرَ', rules: [
  r('Demander : اِسْتَفْعَلَ', 'Le modèle <b>اِسْتَفْعَلَ / يَسْتَفْعِلُ</b> exprime souvent la <b>demande</b> : غَفَرَ (pardonner) → <b>اِسْتَغْفَرَ</b> (demander pardon).', 'أَسْتَغْفِرُ اللهَ.', 'Je demande pardon à Allah.'),
  r('Autres modèles de 6 lettres', '<b>اِفْعَوْعَلَ</b> : اِخْشَوْشَنَ (devenir rude) • <b>اِفْعَالَّ</b> : اِحْمَارَّ (devenir tout rouge). Ils sont rares.', 'اِسْتَخْدَمْتُ الْحَاسُوبَ.', 'J’ai utilisé l’ordinateur.'),
], vocab: [v('اِسْتَغْفَرَ', 'il a demandé pardon', '🤲'), v('اِسْتَقْبَلَ', 'il a accueilli', '🙌'), v('اِسْتَخْدَمَ', 'il a utilisé'), v('اِسْتَيْقَظَ', 'il s’est réveillé', '⏰'), v('اِسْتَطَاعَ', 'il a pu'), v('حَاسُوبٌ', 'un ordinateur', '💻')],
sents: [s('أَسْتَغْفِرُ اللهَ.', 'Je demande pardon à Allah.'), s('اِسْتَقْبَلْنَا الضُّيُوفَ.', 'Nous avons accueilli les invités.'), s('اِسْتَيْقَظْتُ لِصَلَاةِ الْفَجْرِ.', 'Je me suis réveillé pour la prière de l’aube.'), s('اِسْتَخْدَمْتُ الْحَاسُوبَ.', 'J’ai utilisé l’ordinateur.'), s('لَا أَسْتَطِيعُ أَنْ أَحْمِلَ هَذِهِ الْحَقِيبَةَ.', 'Je ne peux pas porter ce sac.')],
qs: [qa('Modèle de « اِسْتَغْفَرَ » ?', 'اِسْتَفْعَلَ', ['اِفْتَعَلَ', 'تَفَعَّلَ']), qa('« Demander pardon » se dit…', 'اِسْتَغْفَرَ', ['غَفَرَ', 'مَغْفِرَةٌ'])] });

T3.l19 = lessonUnit({ id: 'v19', title: 'Leçon 19 — Les noms de lieu et de temps', icon: 'مَلْعَبٌ', rules: [
  r('مَفْعَلٌ / مَفْعِلٌ', 'Le nom de lieu (ou de temps) se forme avec <b>مَفْعَلٌ</b> ou <b>مَفْعِلٌ</b> :<br>لَعِبَ → مَلْعَبٌ (terrain) • جَلَسَ → مَجْلِسٌ (salon) • سَجَدَ → مَسْجِدٌ (lieu de prosternation) • وَعَدَ → مَوْعِدٌ (rendez-vous)', 'الْأَوْلَادُ فِي الْمَلْعَبِ.', 'Les enfants sont au terrain de jeu.'),
], vocab: [v('مَلْعَبٌ', 'un terrain de jeu', '🏟️'), v('مَجْلِسٌ', 'un salon, une assemblée', '🛋️'), v('مَدْخَلٌ', 'une entrée', '🚪'), v('مَخْرَجٌ', 'une sortie', '🚪'), v('مَوْعِدٌ', 'un rendez-vous', '📅'), v('مَطْبَخٌ', 'une cuisine', '🍳')],
sents: [s('الْأَوْلَادُ فِي الْمَلْعَبِ.', 'Les enfants sont au terrain de jeu.'), s('جَلَسَ الضُّيُوفُ فِي الْمَجْلِسِ.', 'Les invités se sont assis au salon.'), s('أَيْنَ الْمَخْرَجُ؟', 'Où est la sortie ?'), s('مَوْعِدُ الطَّبِيبِ غَدًا.', 'Le rendez-vous chez le médecin est demain.'), s('الْمَدْخَلُ أَمَامَ الْمَسْجِدِ.', 'L’entrée est devant la mosquée.')],
qs: [qa('Lieu où l’on joue (لَعِبَ) :', 'مَلْعَبٌ', ['لَاعِبٌ', 'مَلْعُوبٌ']), qa('Lieu par où l’on sort (خَرَجَ) :', 'مَخْرَجٌ', ['خَارِجٌ', 'مَخْرُوجٌ']), qa('Lieu où l’on s’assied (جَلَسَ) :', 'مَجْلِسٌ', ['جَالِسٌ', 'مَجْلُوسٌ'])] });

T3.l20 = story('v20', 'Leçon 20 — Histoire : le rêve du roi', [
  s('رَأَى الْمَلِكُ فِي الْمَنَامِ سَبْعَ بَقَرَاتٍ سِمَانٍ.', 'Le roi vit en rêve sept vaches grasses.'),
  s('وَرَأَى سَبْعَ بَقَرَاتٍ عِجَافٍ تَأْكُلُهُنَّ.', 'Et il vit sept vaches maigres qui les mangeaient.'),
  s('لَمْ يَفْهَمْ أَحَدٌ رُؤْيَا الْمَلِكِ.', 'Personne ne comprit le rêve du roi.'),
  s('تَذَكَّرَ صَاحِبُ يُوسُفَ فَذَهَبَ إِلَيْهِ.', 'Le compagnon de prison de Youssouf se souvint et alla le voir.'),
  s('قَالَ يُوسُفُ: سَتَأْتِي سَبْعُ سَنَوَاتٍ فِيهَا خَيْرٌ كَثِيرٌ، ثُمَّ سَبْعُ سَنَوَاتٍ صَعْبَةٍ.', 'Youssouf dit : viendront sept années d’abondance, puis sept années difficiles.'),
  s('جَعَلَهُ الْمَلِكُ عَلَى خَزَائِنِ الْأَرْضِ.', 'Le roi lui confia les réserves du pays.')],
  [v('مَلِكٌ', 'un roi', '👑'), v('سِمَانٌ', 'grasses'), v('عِجَافٌ', 'maigres'), v('تَذَكَّرَ', 'il s’est souvenu'), v('خَيْرٌ', 'le bien, l’abondance'), v('خَزَائِنُ', 'des réserves, des trésors')],
  [q('Combien de vaches grasses le roi a-t-il vues ?', 'sept', ['six', 'onze']), q('Que signifiaient les vaches maigres ?', 'sept années difficiles', ['sept rois', 'sept frères']), q('Quelle charge le roi a-t-il donnée à Youssouf ?', 'les réserves du pays', ['l’armée', 'la prison'])], 'مَلِكٌ');

T3.l21 = lessonUnit({ id: 'v21', title: 'Leçon 21 — Le verbe de quatre lettres', icon: 'تَرْجَمَ', rules: [
  r('فَعْلَلَ', 'Certains verbes ont <b>4 lettres</b> de racine. Modèle <b>فَعْلَلَ / يُفَعْلِلُ</b> : تَرْجَمَ يُتَرْجِمُ (traduire), زَلْزَلَ (secouer).', 'تَرْجَمَ الطَّالِبُ النَّصَّ.', 'L’étudiant a traduit le texte.'),
  r('Avec une lettre en plus : تَفَعْلَلَ', '<b>تَفَعْلَلَ</b> : تَدَحْرَجَ (rouler), تَزَلْزَلَ (trembler)', 'تَدَحْرَجَتِ الْكُرَةُ.', 'Le ballon a roulé.'),
], vocab: [v('تَرْجَمَ', 'il a traduit', '🌐'), v('مُتَرْجِمٌ', 'un traducteur'), v('زَلْزَلَ', 'il a secoué'), v('زِلْزَالٌ', 'un tremblement de terre', '🌋'), v('تَدَحْرَجَ', 'il a roulé', '⚽'), v('نَصٌّ', 'un texte', '📄')],
sents: [s('تَرْجَمَ الطَّالِبُ النَّصَّ.', 'L’étudiant a traduit le texte.'), s('أَخِي مُتَرْجِمٌ.', 'Mon frère est traducteur.'), s('تَدَحْرَجَتِ الْكُرَةُ.', 'Le ballon a roulé.'), s('وَقَعَ زِلْزَالٌ فِي الْمَدِينَةِ.', 'Un tremblement de terre a eu lieu dans la ville.')],
qs: [qa('Quel verbe a 4 lettres de racine ?', 'تَرْجَمَ', ['كَتَبَ', 'عَلَّمَ']), qa('Présent de « تَرْجَمَ » ?', 'يُتَرْجِمُ', ['يَتَرْجَمُ', 'يَتَرْجُمُ'])] });

T3.l22 = lessonUnit({ id: 'v22', title: 'Leçon 22 — Les noms d’outils', icon: 'مِفْتَاحٌ', rules: [
  r('L’outil (اسْمُ الْآلَةِ)', 'Trois modèles :<br>• <b>مِفْعَلٌ</b> : مِبْرَدٌ (une lime)<br>• <b>مِفْعَالٌ</b> : مِفْتَاحٌ (une clé), مِنْشَارٌ (une scie)<br>• <b>مِفْعَلَةٌ</b> : مِكْنَسَةٌ (un balai), مِلْعَقَةٌ (une cuillère)', 'نَظَّفْتُ الْغُرْفَةَ بِالْمِكْنَسَةِ.', 'J’ai nettoyé la chambre avec le balai.'),
], vocab: [v('مِفْتَاحٌ', 'une clé', '🔑'), v('مِنْشَارٌ', 'une scie', '🪚'), v('مِكْنَسَةٌ', 'un balai', '🧹'), v('مِلْعَقَةٌ', 'une cuillère', '🥄'), v('مِقَصٌّ', 'des ciseaux', '✂️'), v('مِصْبَاحٌ', 'une lampe', '💡'), v('مِنْظَارٌ', 'des jumelles', '🔭')],
sents: [s('نَظَّفْتُ الْغُرْفَةَ بِالْمِكْنَسَةِ.', 'J’ai nettoyé la chambre avec le balai.'), s('قَطَعَ النَّجَّارُ الْخَشَبَ بِالْمِنْشَارِ.', 'Le menuisier a coupé le bois avec la scie.'), s('أَيْنَ الْمِقَصُّ؟', 'Où sont les ciseaux ?'), s('أَكَلَ الطِّفْلُ بِالْمِلْعَقَةِ.', 'L’enfant a mangé avec la cuillère.')],
qs: [qa('Outil pour ouvrir (فَتَحَ) :', 'مِفْتَاحٌ', ['فَاتِحٌ', 'مَفْتُوحٌ']), qa('Outil pour balayer (كَنَسَ) :', 'مِكْنَسَةٌ', ['كَانِسٌ', 'مَكْنُوسٌ'])] });

T3.l23 = story('v23', 'Leçon 23 — Histoire : les frères viennent en Égypte', [
  s('جَاءَ إِخْوَةُ يُوسُفَ إِلَى مِصْرَ لِيَشْتَرُوا الطَّعَامَ.', 'Les frères de Youssouf vinrent en Égypte pour acheter de la nourriture.'),
  s('دَخَلُوا عَلَى يُوسُفَ فَعَرَفَهُمْ.', 'Ils entrèrent chez Youssouf et il les reconnut.'),
  s('وَهُمْ لَمْ يَعْرِفُوهُ.', 'Mais eux ne le reconnurent pas.'),
  s('أَعْطَاهُمْ يُوسُفُ الطَّعَامَ.', 'Youssouf leur donna la nourriture.'),
  s('قَالَ: اِئْتُونِي بِأَخٍ لَكُمْ مِنْ أَبِيكُمْ.', 'Il dit : amenez-moi votre frère de père.'),
  s('رَجَعُوا إِلَى أَبِيهِمْ وَطَلَبُوا مِنْهُ بِنْيَامِينَ.', 'Ils retournèrent chez leur père et lui demandèrent Benjamin.')],
  [v('طَعَامٌ', 'de la nourriture', '🍞'), v('عَرَفَ', 'il a reconnu'), v('أَعْطَى', 'il a donné', '🎁'), v('طَلَبَ', 'il a demandé'), v('إِخْوَةٌ', 'des frères')],
  [q('Pourquoi les frères sont-ils venus en Égypte ?', 'pour acheter de la nourriture', ['pour chercher Youssouf', 'pour faire la guerre']), q('Les frères ont-ils reconnu Youssouf ?', 'non', ['oui', 'seulement le plus grand']), q('Qui Youssouf a-t-il demandé de lui amener ?', 'leur frère Benjamin', ['leur père', 'un marchand'])], 'إِخْوَةٌ');

T3.l24 = lessonUnit({ id: 'v24', title: 'Leçon 24 — اِفْعَلَلَّ et révision des modèles', icon: 'اِطْمَأَنَّ', rules: [
  r('اِفْعَلَلَّ', 'Le verbe de 4 lettres avec deux lettres en plus : <b>اِفْعَلَلَّ</b> : اِطْمَأَنَّ (être rassuré, apaisé), اِقْشَعَرَّ (frissonner).', 'اِطْمَأَنَّ قَلْبِي.', 'Mon cœur s’est apaisé.'),
  r('Tous les modèles', 'فَعَلَ • أَفْعَلَ • فَعَّلَ • فَاعَلَ • اِنْفَعَلَ • اِفْتَعَلَ • تَفَعَّلَ • تَفَاعَلَ • اِفْعَلَّ • اِسْتَفْعَلَ • فَعْلَلَ • تَفَعْلَلَ • اِفْعَلَلَّ', 'أَلَا بِذِكْرِ اللهِ تَطْمَئِنُّ الْقُلُوبُ.', 'C’est par l’évocation d’Allah que les cœurs s’apaisent.'),
], vocab: [v('اِطْمَأَنَّ', 'il s’est apaisé', '😌'), v('اِقْشَعَرَّ', 'il a frissonné'), v('ذِكْرٌ', 'l’évocation, le rappel'), v('قُلُوبٌ', 'des cœurs')],
qs: [qa('Modèle de « اِطْمَأَنَّ » ?', 'اِفْعَلَلَّ', ['اِفْعَلَّ', 'تَفَعْلَلَ']), qa('Modèle de « أَكْرَمَ » ?', 'أَفْعَلَ', ['فَعَّلَ', 'فَاعَلَ']), qa('Modèle de « اِنْكَسَرَ » ?', 'اِنْفَعَلَ', ['اِفْتَعَلَ', 'اِسْتَفْعَلَ']), qa('Modèle de « سَاعَدَ » ?', 'فَاعَلَ', ['فَعَّلَ', 'تَفَاعَلَ']), qa('Modèle de « اِسْتَقْبَلَ » ?', 'اِسْتَفْعَلَ', ['اِفْتَعَلَ', 'تَفَعَّلَ']), qa('Modèle de « تَدَحْرَجَ » ?', 'تَفَعْلَلَ', ['تَفَعَّلَ', 'فَعْلَلَ'])] });

T3.l25 = lessonUnit({ id: 'v25', title: 'Leçon 25 — Indéfini et défini', icon: 'مَعْرِفَةٌ', rules: [
  r('نَكِرَةٌ et مَعْرِفَةٌ', 'Un nom <b>نَكِرَةٌ</b> est indéfini : كِتَابٌ (un livre).<br>Un nom <b>مَعْرِفَةٌ</b> est défini. Il y en a <b>6 sortes</b> :<br>1. les pronoms (هُوَ) • 2. les noms propres (مَكَّةُ) • 3. les démonstratifs (هَذَا) • 4. les relatifs (الَّذِي) • 5. les noms avec ال • 6. un nom annexé à un défini (كِتَابُ الطَّالِبِ)', 'هَذَا كِتَابُ الطَّالِبِ الْجَدِيدِ.', 'C’est le livre du nouvel étudiant.'),
], vocab: [v('نَكِرَةٌ', 'un nom indéfini'), v('مَعْرِفَةٌ', 'un nom défini'), v('مَكَّةُ', 'La Mecque', '🕋'), v('مُقَدَّسَةٌ', 'sainte, sacrée')],
sents: [s('خَرَجَ رَجُلٌ مِنَ الْمَسْجِدِ.', 'Un homme est sorti de la mosquée.'), s('الرَّجُلُ الَّذِي خَرَجَ مِنَ الْمَسْجِدِ إِمَامٌ.', 'L’homme qui est sorti de la mosquée est imam.'), s('مَكَّةُ مَدِينَةٌ مُقَدَّسَةٌ.', 'La Mecque est une ville sacrée.'), s('هَذَا كِتَابُ الطَّالِبِ الْجَدِيدِ.', 'C’est le livre du nouvel étudiant.')],
qs: [qa('Quel nom est indéfini (نَكِرَةٌ) ?', 'قَلَمٌ', ['الْقَلَمُ', 'قَلَمُ حَامِدٍ', 'مَكَّةُ']), qa('Quel mot est défini parce que c’est un nom propre ?', 'مَكَّةُ', ['مَدِينَةٌ', 'بَيْتٌ']), qa('Quel groupe est défini par annexion ?', 'بَيْتُ الْإِمَامِ', ['بَيْتٌ كَبِيرٌ', 'بَيْتٌ']), q('Combien de sortes de noms définis ?', '6', ['2', '4', '10'])] });

T3.l26 = story('v26', 'Leçon 26 — Histoire : Youssouf et Benjamin', [
  s('ذَهَبَ بِنْيَامِينُ مَعَ إِخْوَتِهِ إِلَى مِصْرَ.', 'Benjamin partit avec ses frères en Égypte.'),
  s('قَالَ يُوسُفُ لِأَخِيهِ: إِنِّي أَنَا أَخُوكَ.', 'Youssouf dit à son frère : c’est moi, ton frère.'),
  s('وَضَعَ يُوسُفُ السِّقَايَةَ فِي رَحْلِ أَخِيهِ.', 'Youssouf mit la coupe dans le bagage de son frère.'),
  s('فَبَقِيَ بِنْيَامِينُ عِنْدَ يُوسُفَ.', 'Benjamin resta donc auprès de Youssouf.'),
  s('حَزِنَ يَعْقُوبُ حُزْنًا شَدِيدًا.', 'Ya‘qoub fut profondément attristé.'),
  s('قَالَ: يَا بَنِيَّ، اِبْحَثُوا عَنْ يُوسُفَ وَأَخِيهِ.', 'Il dit : mes fils, cherchez Youssouf et son frère.')],
  [v('سِقَايَةٌ', 'une coupe', '🏆'), v('رَحْلٌ', 'un bagage', '🎒'), v('بَقِيَ', 'il est resté'), v('حَزِنَ', 'il a été triste', '😢'), v('اِبْحَثُوا', 'cherchez !', '🔍')],
  [q('Qu’a dit Youssouf à Benjamin ?', 'c’est moi ton frère', ['va-t’en', 'tu es un voleur']), q('Où Youssouf a-t-il mis la coupe ?', 'dans le bagage de son frère', ['dans le puits', 'chez le roi']), q('Qu’a demandé Ya‘qoub à ses fils ?', 'de chercher Youssouf et son frère', ['de rester à la maison', 'de vendre leurs bêtes'])], 'بِنْيَامِينُ');

T3.l27 = lessonUnit({ id: 'v27', title: 'Leçon 27 — Noms figés et noms dérivés', icon: 'مُشْتَقٌّ', rules: [
  r('Figé ou dérivé', 'Un nom <b>جَامِدٌ</b> (figé) ne vient pas d’un verbe : رَجُلٌ، شَمْسٌ، حَجَرٌ.<br>Un nom <b>مُشْتَقٌّ</b> (dérivé) vient d’un verbe : كَاتِبٌ، مَكْتُوبٌ، مَكْتَبٌ، مِفْتَاحٌ، أَكْبَرُ.', 'الْكَاتِبُ فِي الْمَكْتَبِ.', 'L’écrivain est dans le bureau.'),
  r('Simple ou augmenté', 'Un nom <b>مُجَرَّدٌ</b> n’a que ses lettres de racine : رَجُلٌ.<br>Un nom <b>مَزِيدٌ</b> a des lettres en plus : كِتَابٌ (le ا est ajouté).', 'رَجُلٌ — كِتَابٌ', 'un homme — un livre'),
], vocab: [v('جَامِدٌ', 'figé (nom)'), v('مُشْتَقٌّ', 'dérivé (nom)'), v('حَجَرٌ', 'une pierre', '🪨'), v('نَهْرٌ', 'une rivière', '🏞️')],
qs: [qa('Quel nom est dérivé (مُشْتَقٌّ) ?', 'كَاتِبٌ', ['شَمْسٌ', 'حَجَرٌ', 'رَجُلٌ']), qa('Quel nom est figé (جَامِدٌ) ?', 'أَسَدٌ', ['مَكْتُوبٌ', 'مَلْعَبٌ']), qa('Quel nom est dérivé ?', 'مِفْتَاحٌ', ['جَبَلٌ', 'بَحْرٌ']), qa('Quel nom est augmenté (مَزِيدٌ) ?', 'كِتَابٌ', ['رَجُلٌ', 'قَلَمٌ'])] });

T3.l28 = lessonUnit({ id: 'v28', title: 'Leçon 28 — Le nom annexé à ي', icon: 'رَبِّ', rules: [
  r('« mon » : ـِي', 'Nom + <b>ـِي</b> : كِتَابِي. La voyelle du cas n’apparaît plus.<br>Après يَا, on abrège souvent : <b>يَا رَبِّ</b> (ô mon Seigneur).', 'رَبِّ اغْفِرْ لِي.', 'Mon Seigneur, pardonne-moi.'),
  r('Cas particuliers', 'Après un duel ou un pluriel en ـُونَ, le ن tombe et on obtient <b>ـَيَّ</b> ou <b>ـِيَّ</b> : يَدَيَّ (mes deux mains), مُعَلِّمِيَّ (mes enseignants).<br>Avec les prépositions : فِيَّ (en moi), عَلَيَّ (sur moi).', 'رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ.', 'Seigneur, pardonne-moi ainsi qu’à mes parents.'),
], vocab: [v('رَبِّ', 'mon Seigneur'), v('عَلَيَّ', 'sur moi'), v('يَدَيَّ', 'mes deux mains', '🙌'), v('وَالِدَيَّ', 'mes parents', '👨‍👩‍👧'), v('صَدِيقِي', 'mon ami', '🤝')],
sents: [s('رَبِّ اغْفِرْ لِي.', 'Mon Seigneur, pardonne-moi.'), s('رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ.', 'Seigneur, pardonne-moi ainsi qu’à mes parents.'), s('غَسَلْتُ يَدَيَّ.', 'Je me suis lavé les mains.'), s('هَذَا صَدِيقِي.', 'Voici mon ami.'), s('سَلِّمْ عَلَى مُعَلِّمِيَّ.', 'Salue mes enseignants.')],
fills: [fq('« mes deux mains » :', 'غَسَلْتُ ……', 'يَدَيَّ', 'يَدِي', 'يَدَاكَ'), fq('« mes enseignants » :', 'سَلِّمْ عَلَى ……', 'مُعَلِّمِيَّ', 'مُعَلِّمُونَ', 'مُعَلِّمِي')] });

T3.l29 = story('v29', 'Leçon 29 — Histoire : la famille réunie', [
  s('رَجَعَ الْإِخْوَةُ إِلَى مِصْرَ.', 'Les frères retournèrent en Égypte.'),
  s('قَالَ لَهُمْ يُوسُفُ: أَنَا يُوسُفُ وَهَذَا أَخِي.', 'Youssouf leur dit : je suis Youssouf, et voici mon frère.'),
  s('قَالَ: لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ.', 'Il dit : pas de reproche contre vous aujourd’hui.'),
  s('أَرْسَلَ يُوسُفُ قَمِيصَهُ إِلَى أَبِيهِ فَعَادَ بَصِيرًا.', 'Youssouf envoya sa chemise à son père, qui recouvra la vue.'),
  s('جَاءَ يَعْقُوبُ وَأَهْلُهُ إِلَى مِصْرَ.', 'Ya‘qoub et sa famille vinrent en Égypte.'),
  s('سَجَدُوا لَهُ، فَتَحَقَّقَتْ رُؤْيَا يُوسُفَ.', 'Ils se prosternèrent devant lui, et le rêve de Youssouf se réalisa.')],
  [v('تَثْرِيبٌ', 'un reproche'), v('بَصِيرٌ', 'qui voit'), v('أَهْلٌ', 'la famille', '👨‍👩‍👧‍👦'), v('تَحَقَّقَ', 'il s’est réalisé'), v('قَمِيصٌ', 'une chemise', '👕')],
  [q('Youssouf a-t-il puni ses frères ?', 'non, il leur a pardonné', ['oui, en prison', 'il les a chassés']), q('Qu’a envoyé Youssouf à son père ?', 'sa chemise', ['une lettre', 'de l’or']), q('Que s’est-il passé à la fin ?', 'le rêve de Youssouf s’est réalisé', ['Youssouf est reparti au puits', 'Ya‘qoub est resté seul'])], 'أَهْلٌ');

T3.l30 = lessonUnit({ id: 'v30', title: 'Leçon 30 — D’autres noms dérivés', icon: 'غَفُورٌ', rules: [
  r('Trois autres dérivés', '• <b>الصِّفَةُ الْمُشَبَّهَةُ</b> (qualité durable) : كَرِيمٌ، جَمِيلٌ، أَحْمَرُ<br>• <b>اسْمُ التَّفْضِيلِ</b> (plus… que) : أَكْبَرُ، أَحْسَنُ<br>• <b>صِيغَةُ الْمُبَالَغَةِ</b> (intensité) : غَفُورٌ (qui pardonne beaucoup), عَلِيمٌ، صَبُورٌ، كَذَّابٌ', 'إِنَّ اللهَ غَفُورٌ رَحِيمٌ.', 'Certes, Allah est Pardonneur et Miséricordieux.'),
], vocab: [v('غَفُورٌ', 'qui pardonne beaucoup'), v('عَلِيمٌ', 'qui sait tout'), v('صَبُورٌ', 'très patient'), v('شَكُورٌ', 'très reconnaissant'), v('كَذَّابٌ', 'grand menteur', '🤥'), v('أَحْسَنُ', 'meilleur')],
sents: [s('إِنَّ اللهَ غَفُورٌ رَحِيمٌ.', 'Certes, Allah est Pardonneur et Miséricordieux.'), s('إِنَّ اللهَ عَلِيمٌ بِكُلِّ شَيْءٍ.', 'Allah sait tout de toute chose.'), s('كَانَ أَيُّوبُ صَبُورًا.', 'Ayyoub était très patient.'), s('الْمُؤْمِنُ شَكُورٌ.', 'Le croyant est très reconnaissant.')],
qs: [qa('Qui pardonne BEAUCOUP :', 'غَفُورٌ', ['غَافِرٌ', 'مَغْفُورٌ']), qa('« plus beau » :', 'أَجْمَلُ', ['جَمِيلٌ', 'جَمَالٌ']), qa('Quelle forme exprime une qualité durable ?', 'كَرِيمٌ', ['مُكْرَمٌ', 'أَكْرَمَ'])] });

T3.l31 = lessonUnit({ id: 'v31', title: 'Leçon 31 — Se mettre à… (أَفْعَالُ الشُّرُوعِ)', icon: 'بَدَأَ', rules: [
  r('Commencer à', '<b>بَدَأَ</b>، <b>أَخَذَ</b>، <b>شَرَعَ</b>، <b>جَعَلَ</b> + verbe au <b>présent</b> = « se mettre à ». Ils fonctionnent comme كَانَ.', 'بَدَأَ الطُّلَّابُ يَكْتُبُونَ.', 'Les étudiants se sont mis à écrire.'),
], vocab: [v('بَدَأَ', 'il a commencé'), v('شَرَعَ', 'il s’est mis à'), v('يَشْرَحُ', 'il explique', '🧑‍🏫'), v('تُمْطِرُ', 'elle (le ciel) pleut', '🌧️'), v('يَبْكِي', 'il pleure', '😢')],
sents: [s('بَدَأَ الطُّلَّابُ يَكْتُبُونَ.', 'Les étudiants se sont mis à écrire.'), s('أَخَذَ الطِّفْلُ يَبْكِي.', 'L’enfant s’est mis à pleurer.'), s('شَرَعَ الْمُدَرِّسُ يَشْرَحُ الدَّرْسَ.', 'L’enseignant s’est mis à expliquer la leçon.'), s('جَعَلَتِ السَّمَاءُ تُمْطِرُ.', 'Il s’est mis à pleuvoir.')],
fills: [f('بَدَأَ الطُّلَّابُ ……', 'يَكْتُبُونَ', 'كَتَبُوا', 'كِتَابَةً'), f('أَخَذَ الطِّفْلُ ……', 'يَبْكِي', 'بَكَى')] });

T3.l32 = story('v32', 'Leçon 32 — Histoire : Nouh et l’arche', [
  s('أَرْسَلَ اللهُ نُوحًا إِلَى قَوْمِهِ.', 'Allah envoya Nouh à son peuple.'),
  s('دَعَاهُمْ نُوحٌ إِلَى اللهِ سَنَوَاتٍ طَوِيلَةً.', 'Nouh les appela à Allah pendant de longues années.'),
  s('لَمْ يُؤْمِنْ مَعَهُ إِلَّا قَلِيلٌ.', 'Seul un petit nombre crut avec lui.'),
  s('أَمَرَهُ اللهُ أَنْ يَصْنَعَ سَفِينَةً.', 'Allah lui ordonna de construire une arche.'),
  s('جَاءَ الطُّوفَانُ فَرَكِبَ الْمُؤْمِنُونَ السَّفِينَةَ.', 'Le déluge arriva et les croyants montèrent dans l’arche.'),
  s('نَجَّى اللهُ نُوحًا وَمَنْ مَعَهُ.', 'Allah sauva Nouh et ceux qui étaient avec lui.')],
  [v('سَفِينَةٌ', 'un navire, l’arche', '🚢'), v('طُوفَانٌ', 'le déluge', '🌊'), v('رَكِبَ', 'il est monté'), v('نَجَّى', 'il a sauvé'), v('آمَنَ', 'il a cru')],
  [q('Combien de gens ont cru avec Nouh ?', 'un petit nombre', ['tout le peuple', 'personne']), q('Qu’a construit Nouh ?', 'une arche', ['une maison', 'une mosquée']), q('Qui Allah a-t-il sauvé ?', 'Nouh et ceux qui étaient avec lui', ['tout le monde', 'personne'])], 'سَفِينَةٌ');

T3.l33 = lessonUnit({ id: 'v33', title: 'Leçon 33 — Le sujet et le khabar (approfondi)', icon: 'خَبَرٌ', rules: [
  r('Le khabar peut être une phrase', '• khabar <b>simple</b> : الْبَيْتُ كَبِيرٌ<br>• khabar <b>phrase verbale</b> : الطَّالِبُ يَكْتُبُ<br>• khabar <b>phrase nominale</b> : الْبَيْتُ بَابُهُ كَبِيرٌ<br>• khabar <b>« semi-phrase »</b> : الْكِتَابُ عَلَى الْمَكْتَبِ', 'الْمُسْلِمُ يُحِبُّ أَخَاهُ.', 'Le musulman aime son frère.'),
  r('Le khabar en premier', 'Si le sujet est <b>indéfini</b>, on commence par le khabar « semi-phrase » : <b>فِي الْبَيْتِ رَجُلٌ</b> (il y a un homme dans la maison).', 'فِي الْفَصْلِ طُلَّابٌ جُدُدٌ.', 'Il y a de nouveaux étudiants dans la classe.'),
], vocab: [v('سُؤَالٌ', 'une question', '❓'), v('جُدُدٌ', 'nouveaux'), v('بَابُهُ', 'sa porte')],
sents: [s('الْمُسْلِمُ يُحِبُّ أَخَاهُ.', 'Le musulman aime son frère.'), s('الْبَيْتُ بَابُهُ كَبِيرٌ.', 'La maison, sa porte est grande.'), s('فِي الْبَيْتِ رَجُلٌ.', 'Il y a un homme dans la maison.'), s('عِنْدِي سُؤَالٌ.', 'J’ai une question.'), s('فِي الْفَصْلِ طُلَّابٌ جُدُدٌ.', 'Il y a de nouveaux étudiants dans la classe.')],
qs: [qa('« Il y a un homme dans la maison » :', 'فِي الْبَيْتِ رَجُلٌ.', ['رَجُلٌ الْبَيْتُ.', 'الْبَيْتُ رَجُلٌ.']), qa('Dans « الطَّالِبُ يَكْتُبُ », le khabar est…', 'يَكْتُبُ', ['الطَّالِبُ'])] });

T3.l34 = lessonUnit({ id: 'v34', title: 'Leçon 34 — Compléments de temps et de lieu, et لَوْ', icon: 'لَوْ', rules: [
  r('Quand ? Où ? (الظَّرْفُ)', 'Le complément de temps ou de lieu prend la <b>fatha</b> : <b>يَوْمَ</b> الْجُمُعَةِ • <b>صَبَاحًا</b> • <b>لَيْلًا</b> • <b>عِنْدَ</b> الْبَابِ • <b>أَمَامَ</b> الْمَسْجِدِ', 'سَافَرْتُ يَوْمَ الْجُمُعَةِ صَبَاحًا.', 'J’ai voyagé vendredi matin.'),
  r('Si (irréel) : لَوْ', '<b>لَوْ</b> + passé … <b>لَـ</b> + passé = « si … alors … » pour une chose qui <b>n’a pas eu lieu</b>.', 'لَوْ دَرَسْتَ لَنَجَحْتَ.', 'Si tu avais étudié, tu aurais réussi.'),
], vocab: [v('صَبَاحًا', 'le matin', '🌅'), v('مَسَاءً', 'le soir', '🌆'), v('لَيْلًا', 'la nuit', '🌙'), v('عِنْدَ', 'auprès de, chez'), v('لَوْ', 'si (irréel)'), v('حَارِسٌ', 'un gardien', '💂')],
sents: [s('سَافَرْتُ يَوْمَ الْجُمُعَةِ صَبَاحًا.', 'J’ai voyagé vendredi matin.'), s('أَدْرُسُ لَيْلًا.', 'J’étudie la nuit.'), s('وَقَفَ الْحَارِسُ عِنْدَ الْبَابِ.', 'Le gardien s’est tenu près de la porte.'), s('لَوْ دَرَسْتَ لَنَجَحْتَ.', 'Si tu avais étudié, tu aurais réussi.'), s('لَوْ جِئْتَ مُبَكِّرًا لَرَأَيْتَهُ.', 'Si tu étais venu tôt, tu l’aurais vu.')],
fills: [f('أَدْرُسُ ……', 'لَيْلًا', 'لَيْلٌ', 'اللَّيْلُ'), fq('« Si tu avais étudié… »', '…… دَرَسْتَ لَنَجَحْتَ.', 'لَوْ', 'لَمْ', 'لَنْ')] });

T3.l35 = story('v35', 'Leçon 35 — Histoire : Ibrahim, Hajar et Ismaël', [
  s('ذَهَبَ إِبْرَاهِيمُ بِزَوْجَتِهِ هَاجَرَ وَابْنِهِ إِسْمَاعِيلَ إِلَى مَكَّةَ.', 'Ibrahim emmena sa femme Hajar et son fils Ismaël à La Mecque.'),
  s('لَمْ يَكُنْ فِي مَكَّةَ مَاءٌ وَلَا نَاسٌ.', 'Il n’y avait à La Mecque ni eau ni habitants.'),
  s('سَعَتْ هَاجَرُ بَيْنَ الصَّفَا وَالْمَرْوَةِ.', 'Hajar courut entre Safa et Marwa.'),
  s('فَأَخْرَجَ اللهُ لَهُمَا مَاءَ زَمْزَمَ.', 'Alors Allah fit jaillir pour eux l’eau de Zamzam.'),
  s('لَمَّا كَبِرَ إِسْمَاعِيلُ بَنَى مَعَ أَبِيهِ الْكَعْبَةَ.', 'Quand Ismaël grandit, il construisit la Kaaba avec son père.')],
  [v('زَوْجَةٌ', 'une épouse'), v('سَعَى', 'il a couru, parcouru'), v('بَنَى', 'il a construit', '🧱'), v('الْكَعْبَةُ', 'la Kaaba', '🕋'), v('زَمْزَمُ', 'Zamzam', '💧')],
  [q('Qu’est-ce qui manquait à La Mecque ?', 'l’eau et les habitants', ['les arbres seulement', 'rien']), q('Entre quelles collines Hajar a-t-elle couru ?', 'Safa et Marwa', ['Ouhoud et Thawr', 'Arafat et Mina']), q('Qu’ont construit Ibrahim et Ismaël ?', 'la Kaaba', ['un puits', 'une ville'])], 'الْكَعْبَةُ');

T3.l36 = lessonUnit({ id: 'v36', title: 'Leçon 36 — Qu’il fasse ! (لَامُ الْأَمْرِ)', icon: 'لِيَكْتُبْ', rules: [
  r('L’ordre à la 3e personne', '<b>لِـ</b> + présent avec <b>soukoun</b> = « qu’il… ! » : لِيَكْتُبْ (qu’il écrive).<br>Après وَ ou فَ, le لِـ prend un soukoun : <b>فَلْيَقُلْ</b>.', 'لِيَقُمْ كُلُّ طَالِبٍ.', 'Que chaque étudiant se lève.'),
], vocab: [v('لِيَكْتُبْ', 'qu’il écrive'), v('لِيَذْهَبْ', 'qu’il aille'), v('لِيَقُمْ', 'qu’il se lève'), v('فَلْيَقُلْ', 'qu’il dise'), v('لِيَصْمُتْ', 'qu’il se taise', '🤫')],
sents: [s('لِيَقُمْ كُلُّ طَالِبٍ.', 'Que chaque étudiant se lève.'), s('لِيَذْهَبْ حَامِدٌ إِلَى الْمُدِيرِ.', 'Que Hamid aille voir le directeur.'), s('مَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ.', 'Que celui qui croit en Allah et au Jour dernier dise du bien ou se taise (hadith).')],
fills: [f('لِيَذْهَبْ …… إِلَى الْمُدِيرِ.', 'حَامِدٌ', 'حَامِدًا'), fq('« Qu’il écrive » :', '…… الدَّرْسَ.', 'لِيَكْتُبْ', 'لِيَكْتُبُ', 'كَتَبَ'), fq('« Qu’il dise » du bien :', 'فَ…… خَيْرًا.', 'لْيَقُلْ', 'لْيَقُولُ', 'قَالَ')] });

T3.l37 = lessonUnit({ id: 'v37', title: 'Leçon 37 — L’adjectif de relation et إِذَا', icon: 'عَرَبِيٌّ', rules: [
  r('Marocain, arabe… : ـِيٌّ', 'On ajoute <b>ـِيٌّ</b> : الْمَغْرِبُ → <b>مَغْرِبِيٌّ</b> • الْعَرَبُ → عَرَبِيٌّ • مِصْرُ → مِصْرِيٌّ. Au féminin : <b>ـِيَّةٌ</b>.', 'حَامِدٌ مَغْرِبِيٌّ وَفَاطِمَةُ مِصْرِيَّةٌ.', 'Hamid est marocain et Fatima est égyptienne.'),
  r('Quand : إِذَا', '<b>إِذَا</b> + passé = « quand, si » (pour une chose qui va arriver).', 'إِذَا جَاءَ رَمَضَانُ صُمْنَا.', 'Quand Ramadan arrive, nous jeûnons.'),
], vocab: [v('مَغْرِبِيٌّ', 'marocain'), v('جَزَائِرِيٌّ', 'algérien'), v('تُونُسِيٌّ', 'tunisien'), v('مِصْرِيٌّ', 'égyptien'), v('فَرَنْسِيٌّ', 'français'), v('عَرَبِيٌّ', 'arabe'), v('إِذَا', 'quand, si')],
sents: [s('حَامِدٌ مَغْرِبِيٌّ وَفَاطِمَةُ مِصْرِيَّةٌ.', 'Hamid est marocain et Fatima est égyptienne.'), s('أَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ.', 'J’apprends la langue arabe.'), s('إِذَا جَاءَ رَمَضَانُ صُمْنَا.', 'Quand Ramadan arrive, nous jeûnons.'), s('إِذَا دَخَلْتَ الْمَسْجِدَ فَصَلِّ رَكْعَتَيْنِ.', 'Quand tu entres dans la mosquée, prie deux rak‘a.')],
fills: [fq('Fatima vient d’Égypte, elle est…', 'فَاطِمَةُ ……', 'مِصْرِيَّةٌ', 'مِصْرِيٌّ', 'مِصْرُ'), fq('Il vient de France, il est…', 'هُوَ ……', 'فَرَنْسِيٌّ', 'فَرَنْسِيَّةٌ', 'فَرَنْسَا')] });

T3.l38 = lessonUnit({ id: 'v38', title: 'Leçon 38 — Si… alors… (الشَّرْطُ)', icon: 'إِنْ', rules: [
  r('إِنْ + deux verbes', '<b>إِنْ</b> + verbe, puis la réponse. Au présent, les <b>deux</b> verbes prennent le <b>soukoun</b> : إِنْ تَدْرُسْ تَنْجَحْ.', 'إِنْ تَدْرُسْ تَنْجَحْ.', 'Si tu étudies, tu réussiras.'),
  r('Autres mots du conditionnel', '<b>مَنْ</b> (celui qui) • <b>مَا</b> (ce que) • <b>مَتَى</b> (quand) • <b>أَيْنَمَا</b> (où que)', 'مَنْ يَجْتَهِدْ يَنْجَحْ.', 'Celui qui fait des efforts réussit.'),
], vocab: [v('إِنْ', 'si'), v('أَيْنَمَا', 'où que'), v('يَجْتَهِدُ', 'il fait des efforts', '💪'), v('يَنْجَحُ', 'il réussit', '🏆')],
sents: [s('إِنْ تَدْرُسْ تَنْجَحْ.', 'Si tu étudies, tu réussiras.'), s('مَنْ يَجْتَهِدْ يَنْجَحْ.', 'Celui qui fait des efforts réussit.'), s('وَمَا تَفْعَلُوا مِنْ خَيْرٍ يَعْلَمْهُ اللهُ.', 'Et quelque bien que vous fassiez, Allah le sait.'), s('أَيْنَمَا تَذْهَبْ أَذْهَبْ مَعَكَ.', 'Où que tu ailles, j’irai avec toi.')],
fills: [f('إِنْ تَدْرُسْ ……', 'تَنْجَحْ', 'تَنْجَحُ', 'نَجَحَ'), f('مَنْ …… يَنْجَحْ.', 'يَجْتَهِدْ', 'يَجْتَهِدُ')] });

T3.l39 = story('v39', 'Leçon 39 — Histoire : Younous et la baleine', [
  s('أَرْسَلَ اللهُ يُونُسَ إِلَى قَوْمِهِ.', 'Allah envoya Younous à son peuple.'),
  s('لَمْ يُؤْمِنْ قَوْمُهُ فَغَضِبَ وَخَرَجَ مِنْ بَيْنِهِمْ.', 'Son peuple ne crut pas ; il se fâcha et les quitta.'),
  s('رَكِبَ يُونُسُ سَفِينَةً فَابْتَلَعَهُ الْحُوتُ.', 'Younous monta sur un navire, puis la baleine l’avala.'),
  s('دَعَا يُونُسُ فِي بَطْنِ الْحُوتِ: لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ.', 'Dans le ventre de la baleine, Younous invoqua : « Pas de divinité à part Toi, gloire à Toi, j’ai été parmi les injustes. »'),
  s('فَنَجَّاهُ اللهُ وَرَجَعَ إِلَى قَوْمِهِ فَآمَنُوا.', 'Allah le sauva ; il retourna auprès de son peuple, et ils crurent.')],
  [v('حُوتٌ', 'une baleine, un grand poisson', '🐋'), v('بَطْنٌ', 'un ventre'), v('اِبْتَلَعَ', 'il a avalé'), v('سُبْحَانَكَ', 'gloire à Toi'), v('ظَالِمٌ', 'injuste')],
  [q('Qu’est-il arrivé à Younous sur le navire ?', 'une baleine l’a avalé', ['il est tombé malade', 'il est devenu roi']), q('Où Younous a-t-il fait son invocation ?', 'dans le ventre de la baleine', ['à la mosquée', 'au sommet d’une montagne']), q('Qu’a fait son peuple à son retour ?', 'ils ont cru', ['ils l’ont chassé', 'ils sont partis'])], 'حُوتٌ');

T3.l41 = lessonUnit({ id: 'v41', title: 'Leçon 41 — أَصْبَحَ, صَارَ et les moments de la journée', icon: 'أَصْبَحَ', rules: [
  r('Devenir, au fil de la journée', '<b>أَصْبَحَ</b> (le matin) • <b>أَضْحَى</b> (dans la matinée) • <b>ظَلَّ</b> (toute la journée) • <b>أَمْسَى</b> (le soir) • <b>بَاتَ</b> (la nuit) • <b>صَارَ</b> (devenir, en général).<br>Comme كَانَ, leur khabar prend la <b>fatha</b>.', 'أَصْبَحَ الْجَوُّ جَمِيلًا.', 'Le temps est devenu beau ce matin.'),
], vocab: [v('أَضْحَى', 'devenir (dans la matinée)'), v('بَاتَ', 'passer la nuit'), v('قَوِيٌّ', 'fort', '💪'), v('صَابِرٌ', 'patient'), v('مَرِيضٌ', 'un malade', '🤒')],
sents: [s('أَصْبَحَ الْجَوُّ جَمِيلًا.', 'Le temps est devenu beau ce matin.'), s('بَاتَ الْمَرِيضُ مُسْتَيْقِظًا.', 'Le malade a passé la nuit éveillé.'), s('ظَلَّ الصَّائِمُ صَابِرًا.', 'Celui qui jeûne est resté patient.'), s('صَارَ الطِّفْلُ رَجُلًا قَوِيًّا.', 'L’enfant est devenu un homme fort.')],
fills: [f('أَصْبَحَ الْجَوُّ ……', 'جَمِيلًا', 'جَمِيلٌ'), f('بَاتَ …… مُسْتَيْقِظًا.', 'الْمَرِيضُ', 'الْمَرِيضَ'), f('صَارَ الطِّفْلُ رَجُلًا ……', 'قَوِيًّا', 'قَوِيٌّ')] });

/* Exercices en images (scènes écrites pour Alif) */
T3.l1.pics = [
  p('📝 ✔️ 🙋', 'Tu as réussi l’examen :', 'نَجَحْتُ فِي الِامْتِحَانِ.', 'نَجَحْتَ فِي الِامْتِحَانِ.', 'نَجَحْتُ فِي الِامْتِحَانُ.'),
  p('🏛️', 'مَا هَذِهِ؟', 'هَذِهِ كُلِّيَّةُ اللُّغَةِ الْعَرَبِيَّةِ.', 'هَذَا كُلِّيَّةُ اللُّغَةِ الْعَرَبِيَّةِ.', 'هَذِهِ كُلِّيَّةٌ اللُّغَةِ الْعَرَبِيَّةِ.'),
];
T3.l3.pics = [
  p('🧑 ➡️ 🏠', '', 'جَاءَ الْفَتَى.', 'جَاءَ الْفَتَيُ.', 'جَاءَ الْفَتًا.'),
  p('⚖️', '', 'حَكَمَ الْقَاضِي بِالْعَدْلِ.', 'حَكَمَ الْقَاضِيُ بِالْعَدْلِ.', 'حَكَمَ الْقَاضُ بِالْعَدْلِ.'),
  p('☕', 'مَا هَذَا؟', 'هَذَا مَقْهًى.', 'هَذَا مَقْهَى.', 'هَذِهِ مَقْهًى.'),
  p('🏥', 'أَيْنَ الطَّبِيبُ؟', 'الطَّبِيبُ فِي الْمُسْتَشْفَى.', 'الطَّبِيبُ فِي الْمُسْتَشْفَيِ.', 'الطَّبِيبُ فِي مُسْتَشْفًى.'),
];
T3.l4.pics = [
  p('👨 ➡️ 🏠', 'Ton père est venu :', 'جَاءَ أَبُوكَ.', 'جَاءَ أَبَاكَ.', 'جَاءَ أَبِيكَ.'),
  p('👀 👨@🕌', 'Tu as vu ton père à la mosquée :', 'رَأَيْتُ أَبَاكَ فِي الْمَسْجِدِ.', 'رَأَيْتُ أَبُوكَ فِي الْمَسْجِدِ.', 'رَأَيْتُ أَبِيكَ فِي الْمَسْجِدِ.'),
  p('🙋 🤝 👦', 'Tu es parti avec ton frère :', 'ذَهَبْتُ مَعَ أَخِيكَ.', 'ذَهَبْتُ مَعَ أَخُوكَ.', 'ذَهَبْتُ مَعَ أَخَاكَ.'),
  p('🧔 🧠', '', 'هَذَا رَجُلٌ ذُو عِلْمٍ.', 'هَذَا رَجُلٌ ذَا عِلْمٍ.', 'هَذَا رَجُلٌ ذِي عِلْمٍ.'),
];
T3.l6.pics = [
  p('✍️', 'Celui qui écrit :', 'كَاتِبٌ', 'مَكْتُوبٌ', 'مَكْتَبٌ'),
  p('✉️', 'Ce qui est écrit :', 'مَكْتُوبٌ', 'كَاتِبٌ', 'كِتَابَةٌ'),
  p('🧑‍🏫 🧠', 'Celui qui sait :', 'عَالِمٌ', 'مَعْلُومٌ', 'عِلْمٌ'),
];
T3.l7.pics = [
  p('🧒 😂 ➡️', '', 'جَاءَ الطِّفْلُ ضَاحِكًا.', 'جَاءَ الطِّفْلُ ضَاحِكٌ.', 'جَاءَ الطِّفْلُ حَزِينًا.'),
  p('🚶 ➡️ 🏫', 'Tu es allé à l’école à pied :', 'ذَهَبْتُ إِلَى الْمَدْرَسَةِ مَاشِيًا.', 'ذَهَبْتُ إِلَى الْمَدْرَسَةِ رَاكِبًا.', 'ذَهَبْتُ إِلَى الْمَدْرَسَةِ مَاشٍ.'),
  p('👦 😢', '', 'رَجَعَ الْوَلَدُ حَزِينًا.', 'رَجَعَ الْوَلَدُ ضَاحِكًا.', 'رَجَعَ الْوَلَدُ حَزِينٌ.'),
  p('🏃 🚪', '', 'خَرَجَ أَبِي مُسْرِعًا.', 'خَرَجَ أَبِي مَاشِيًا.', 'خَرَجَ أَبِي مُسْرِعٌ.'),
  p('🚗 ➡️ 🏢', '', 'ذَهَبَ أَبِي إِلَى الْعَمَلِ رَاكِبًا.', 'ذَهَبَ أَبِي إِلَى الْعَمَلِ مَاشِيًا.', 'ذَهَبَ أَبِي إِلَى الْعَمَلِ رَاكِبٌ.'),
];
T3.l10.pics = [
  p('🟩 ✍️', '', 'كُتِبَ الدَّرْسُ عَلَى السَّبُّورَةِ.', 'كَتَبَ الدَّرْسُ عَلَى السَّبُّورَةِ.', 'كُتِبَ الدَّرْسَ عَلَى السَّبُّورَةِ.'),
  p('🚪 🔓', '', 'فُتِحَ الْبَابُ.', 'فَتَحَ الْبَابُ.', 'فُتِحَ الْبَابَ.'),
  p('🚗 🕵️', '', 'سُرِقَتِ السَّيَّارَةُ.', 'سَرَقَتِ السَّيَّارَةُ.', 'سُرِقَ السَّيَّارَةُ.'),
];
T3.l12.pics = [
  p('🧔 🎁 🧳', '', 'أَكْرَمَ الرَّجُلُ ضَيْفَهُ.', 'أَكْرَمَ الرَّجُلُ ضَيْفُهُ.', 'كَرُمَ الرَّجُلُ ضَيْفَهُ.'),
  p('👦 🤝 👩', '', 'يُسَاعِدُ الْوَلَدُ أُمَّهُ.', 'يَسْعَدُ الْوَلَدُ أُمَّهُ.', 'يُسَاعِدُ الْوَلَدُ أُمُّهُ.'),
  p('👨 ✈️', '', 'سَافَرَ أَبِي.', 'سَفَرَ أَبِي.', 'سُوفِرَ أَبِي.'),
  p('🧑‍🏫 🧑‍🎓 🧑‍🎓', '', 'عَلَّمَ الْمُدَرِّسُ الطُّلَّابَ.', 'عَلِمَ الْمُدَرِّسُ الطُّلَّابَ.', 'عَلَّمَ الْمُدَرِّسَ الطُّلَّابُ.'),
];
T3.l13.pics = [
  p('🚪 🔓', '', 'الْبَابُ مَفْتُوحٌ.', 'الْبَابُ فَاتِحٌ.', 'الْبَابُ مَفْتُوحٍ.'),
  p('✍️ 📖', 'Celui qui écrit une histoire :', 'الْكَاتِبُ يَكْتُبُ قِصَّةً.', 'الْمَكْتُوبُ يَكْتُبُ قِصَّةً.', 'الْكَاتِبُ يَكْتُبُ قِصَّةٌ.'),
  p('🧳 🎁', 'L’invité est honoré chez nous :', 'الضَّيْفُ مُكْرَمٌ فِي بَيْتِنَا.', 'الضَّيْفُ مُكْرِمٌ فِي بَيْتِنَا.', 'الضَّيْفُ مُكْرَمٍ فِي بَيْتِنَا.'),
];
T3.l15.pics = [
  p('🪟 💥', '', 'اِنْكَسَرَ الزُّجَاجُ.', 'كُسِّرَ الزُّجَاجَ.', 'اِنْكَسَرَ الزُّجَاجَ.'),
  p('🧑‍🎓 🧑‍🎓 🧑‍🎓 👥', '', 'اِجْتَمَعَ الطُّلَّابُ فِي الْفَصْلِ.', 'اِجْتَمَعَ الطُّلَّابَ فِي الْفَصْلِ.', 'اِجْتَمَعَ الطُّلَّابُ فِي الْفَصْلُ.'),
  p('🍎 🔴', '', 'اِحْمَرَّتِ التُّفَّاحَةُ.', 'اِحْمَرَّ التُّفَّاحَةُ.', 'اِحْمَرَرَتِ التُّفَّاحَةُ.'),
  p('🙋 📘', 'Tu as appris l’arabe :', 'تَعَلَّمْتُ الْعَرَبِيَّةَ.', 'تَعَلَّمَ الْعَرَبِيَّةَ.', 'عَلِمْتُ الْعَرَبِيَّةُ.'),
];
T3.l16.pics = [
  p('🧑‍💼@🏪', '', 'الْبَائِعُ فِي الدُّكَّانِ.', 'الْبَايِعُ فِي الدُّكَّانِ.', 'الْمَبِيعُ فِي الدُّكَّانِ.'),
  p('🏠 🏷️', '', 'هَذَا الْبَيْتُ مَبِيعٌ.', 'هَذَا الْبَيْتُ بَائِعٌ.', 'هَذَا الْبَيْتُ مَبْيُوعٌ.'),
  p('🌙 🚫🍽️', 'Tu jeûnes aujourd’hui :', 'أَنَا صَائِمٌ الْيَوْمَ.', 'أَنَا صَايِمٌ الْيَوْمَ.', 'أَنَا مَصُومٌ الْيَوْمَ.'),
  p('👦 😴', '', 'الْوَلَدُ نَائِمٌ.', 'الْوَلَدُ نَايِمٌ.', 'الْوَلَدُ مَنُومٌ.'),
];
T3.l18.pics = [
  p('⏰ 🌅', 'Tu t’es réveillé pour Fajr :', 'اِسْتَيْقَظْتُ لِصَلَاةِ الْفَجْرِ.', 'اِسْتَيْقَظَ لِصَلَاةِ الْفَجْرِ.', 'اِسْتَيْقَظْتُ لِصَلَاةُ الْفَجْرِ.'),
  p('💻', 'Tu as utilisé l’ordinateur :', 'اِسْتَخْدَمْتُ الْحَاسُوبَ.', 'خَدَمْتُ الْحَاسُوبَ.', 'اِسْتَخْدَمْتُ الْحَاسُوبُ.'),
  p('🙌 🧳 🧳', 'Nous avons accueilli les invités :', 'اِسْتَقْبَلْنَا الضُّيُوفَ.', 'قَبِلْنَا الضُّيُوفَ.', 'اِسْتَقْبَلْنَا الضُّيُوفُ.'),
  p('🤲', 'Tu demandes pardon à Allah :', 'أَسْتَغْفِرُ اللهَ.', 'أَغْفِرُ اللهَ.', 'أَسْتَغْفِرُ اللهُ.'),
];
T3.l19.pics = [
  p('⚽@🏟️', 'أَيْنَ الْأَوْلَادُ؟', 'الْأَوْلَادُ فِي الْمَلْعَبِ.', 'الْأَوْلَادُ فِي الْمَطْبَخِ.', 'الْأَوْلَادُ فِي الْمَلْعَبُ.'),
  p('🧳 🧳 🛋️', '', 'جَلَسَ الضُّيُوفُ فِي الْمَجْلِسِ.', 'جَلَسَ الضُّيُوفُ فِي الْمَلْعَبِ.', 'جَلَسَ الضُّيُوفُ فِي الْمَجْلِسُ.'),
  p('📅 🧑‍⚕️', '', 'مَوْعِدُ الطَّبِيبِ غَدًا.', 'مَطْبَخُ الطَّبِيبِ غَدًا.', 'مَوْعِدٌ الطَّبِيبِ غَدًا.'),
  p('🍳', 'مَا هَذَا؟', 'هَذَا مَطْبَخٌ.', 'هَذَا مَلْعَبٌ.', 'هَذَا مَجْلِسٌ.'),
];
T3.l21.pics = [
  p('📄 🌐', '', 'تَرْجَمَ الطَّالِبُ النَّصَّ.', 'تَرْجَمَ الطَّالِبَ النَّصُّ.', 'تُرْجِمَ الطَّالِبُ النَّصَّ.'),
  p('⚽ 💨', '', 'تَدَحْرَجَتِ الْكُرَةُ.', 'تَدَحْرَجَ الْكُرَةُ.', 'تَدَحْرَجَتِ الْكُرَةَ.'),
  p('🌋 🏙️', '', 'وَقَعَ زِلْزَالٌ فِي الْمَدِينَةِ.', 'وَقَعَ زَلْزَلَ فِي الْمَدِينَةِ.', 'وَقَعَ زِلْزَالٌ فِي الْمَدِينَةُ.'),
];
T3.l22.pics = [
  p('🧹', 'بِمَ نَظَّفْتَ الْغُرْفَةَ؟', 'نَظَّفْتُهَا بِالْمِكْنَسَةِ.', 'نَظَّفْتُهَا بِالْمِنْشَارِ.', 'نَظَّفْتُهَا بِالْمِلْعَقَةِ.'),
  p('🪚 🪵', '', 'قَطَعَ النَّجَّارُ الْخَشَبَ بِالْمِنْشَارِ.', 'قَطَعَ النَّجَّارُ الْخَشَبَ بِالْمِكْنَسَةِ.', 'قَطَعَ النَّجَّارُ الْخَشَبَ بِالْمِصْبَاحِ.'),
  p('🧒 🥄', '', 'أَكَلَ الطِّفْلُ بِالْمِلْعَقَةِ.', 'أَكَلَ الطِّفْلُ بِالْمِقَصِّ.', 'أَكَلَ الطِّفْلُ بِالْمِنْظَارِ.'),
  p('🔭 ⭐', '', 'نَظَرْتُ إِلَى النُّجُومِ بِالْمِنْظَارِ.', 'نَظَرْتُ إِلَى النُّجُومِ بِالْمِفْتَاحِ.', 'نَظَرْتُ إِلَى النُّجُومِ بِالْمِكْنَسَةِ.'),
  p('✂️ 📄', '', 'قَطَعْتُ الْوَرَقَ بِالْمِقَصِّ.', 'قَطَعْتُ الْوَرَقَ بِالْمِلْعَقَةِ.', 'قَطَعْتُ الْوَرَقَ بِالْمِصْبَاحِ.'),
];
T3.l25.pics = [
  p('🧔 🕌 ➡️', '', 'خَرَجَ رَجُلٌ مِنَ الْمَسْجِدِ.', 'خَرَجَ الرَّجُلٌ مِنَ الْمَسْجِدِ.', 'خَرَجَ رَجُلٌ مِنْ مَسْجِدٌ.'),
  p('🕋', '', 'مَكَّةُ مَدِينَةٌ مُقَدَّسَةٌ.', 'مَكَّةُ الْمَدِينَةُ مُقَدَّسَةٌ.', 'مَكَّةٌ مَدِينَةٌ مُقَدَّسَةٌ.'),
];
T3.l27.pics = [
  p('🪨', 'حَجَرٌ : جَامِدٌ أَمْ مُشْتَقٌّ؟', 'جَامِدٌ', 'مُشْتَقٌّ'),
  p('✍️', 'كَاتِبٌ : جَامِدٌ أَمْ مُشْتَقٌّ؟', 'مُشْتَقٌّ', 'جَامِدٌ'),
  p('🏞️', 'نَهْرٌ : جَامِدٌ أَمْ مُشْتَقٌّ؟', 'جَامِدٌ', 'مُشْتَقٌّ'),
];
T3.l28.pics = [
  p('🙌 🧼', 'Tu as lavé tes deux mains :', 'غَسَلْتُ يَدَيَّ.', 'غَسَلْتُ يَدَايَ.', 'غَسَلْتُ يَدَيْنِي.'),
  p('🤝', 'C’est ton ami :', 'هَذَا صَدِيقِي.', 'هَذَا صَدِيقُي.', 'هَذَا صَدِيقِيَّ.'),
  p('👨‍👩‍👧 🤲', 'Tu demandes pardon pour toi et tes parents :', 'رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ.', 'رَبِّ اغْفِرْ لِي وَلِوَالِدَايَ.', 'رَبِّ اغْفِرْ لِي وَلِوَالِدَيْنِي.'),
];
T3.l30.pics = [
  p('🤥', 'Celui qui ment beaucoup :', 'كَذَّابٌ', 'صَبُورٌ', 'شَكُورٌ'),
  p('⏳ 🙂', 'Celui qui est très patient :', 'صَبُورٌ', 'كَذَّابٌ', 'غَفُورٌ'),
];
T3.l31.pics = [
  p('🧑‍🎓 🧑‍🎓 ✍️', '', 'بَدَأَ الطُّلَّابُ يَكْتُبُونَ.', 'بَدَأَ الطُّلَّابُ كَتَبُوا.', 'بَدَأَ الطُّلَّابُ يَكْتُبُ.'),
  p('🧒 😢', '', 'أَخَذَ الطِّفْلُ يَبْكِي.', 'أَخَذَ الطِّفْلُ بَكَى.', 'أَخَذَ الطِّفْلُ يَبْكُونَ.'),
  p('🌧️', '', 'جَعَلَتِ السَّمَاءُ تُمْطِرُ.', 'جَعَلَ السَّمَاءُ تُمْطِرُ.', 'جَعَلَتِ السَّمَاءُ أَمْطَرَتْ.'),
  p('🧑‍🏫 🟩', '', 'شَرَعَ الْمُدَرِّسُ يَشْرَحُ الدَّرْسَ.', 'شَرَعَ الْمُدَرِّسُ شَرَحَ الدَّرْسَ.', 'شَرَعَ الْمُدَرِّسَ يَشْرَحُ الدَّرْسَ.'),
];
T3.l33.pics = [
  p('🏠 🚪', '', 'الْبَيْتُ بَابُهُ كَبِيرٌ.', 'الْبَيْتُ بَابُهُ كَبِيرَةٌ.', 'الْبَيْتُ بَابَهُ كَبِيرٌ.'),
  p('👨@🏠', '', 'فِي الْبَيْتِ رَجُلٌ.', 'فِي الْبَيْتُ رَجُلٌ.', 'فِي الْبَيْتِ رَجُلًا.'),
  p('🙋 ❓', 'Tu as une question :', 'عِنْدِي سُؤَالٌ.', 'عِنْدِي سُؤَالًا.', 'عِنْدِي سُؤَالٍ.'),
];
T3.l34.pics = [
  p('🌅 ✈️', '', 'سَافَرْتُ صَبَاحًا.', 'سَافَرْتُ مَسَاءً.', 'سَافَرْتُ صَبَاحٌ.'),
  p('🌙 📚', 'Tu étudies la nuit :', 'أَدْرُسُ لَيْلًا.', 'أَدْرُسُ صَبَاحًا.', 'أَدْرُسُ لَيْلٌ.'),
  p('💂^🚪', '', 'وَقَفَ الْحَارِسُ عِنْدَ الْبَابِ.', 'وَقَفَ الْحَارِسُ عِنْدَ الْبَابُ.', 'وَقَفَ الْحَارِسَ عِنْدَ الْبَابِ.'),
  p('🌆 🏠', '', 'رَجَعْتُ إِلَى الْبَيْتِ مَسَاءً.', 'رَجَعْتُ إِلَى الْبَيْتِ صَبَاحًا.', 'رَجَعْتُ إِلَى الْبَيْتِ مَسَاءٌ.'),
];
T3.l36.pics = [
  p('🧑‍🎓 🧑‍🎓 ⬆️', 'Que chaque étudiant se lève :', 'لِيَقُمْ كُلُّ طَالِبٍ.', 'لِيَقُومُ كُلُّ طَالِبٍ.', 'قَامَ كُلُّ طَالِبٍ.'),
  p('👦|حَامِدٌ ➡️ 🤵', 'Que Hamid aille chez le directeur :', 'لِيَذْهَبْ حَامِدٌ إِلَى الْمُدِيرِ.', 'لِيَذْهَبُ حَامِدٌ إِلَى الْمُدِيرِ.', 'ذَهَبَ حَامِدٌ إِلَى الْمُدِيرِ.'),
  p('✍️ 🏷️', 'Que chacun écrive son nom :', 'لِيَكْتُبْ كُلُّ وَاحِدٍ اسْمَهُ.', 'لِيَكْتُبُ كُلُّ وَاحِدٍ اسْمَهُ.', 'كَتَبَ كُلُّ وَاحِدٍ اسْمَهُ.'),
];
T3.l37.pics = [
  p('👨|حَامِدٌ', 'Hamid vient du Maroc :', 'حَامِدٌ مَغْرِبِيٌّ.', 'حَامِدٌ مَغْرِبٌ.', 'حَامِدٌ مَغْرِبِيَّةٌ.'),
  p('👩|فَاطِمَةُ', 'Fatima vient d’Égypte :', 'فَاطِمَةُ مِصْرِيَّةٌ.', 'فَاطِمَةُ مِصْرِيٌّ.', 'فَاطِمَةُ مِصْرُ.'),
  p('🗼 👨', 'Cet homme vient de France :', 'هُوَ فَرَنْسِيٌّ.', 'هُوَ فَرَنْسَا.', 'هِيَ فَرَنْسِيٌّ.'),
  p('🌙 🚫🍽️', 'Quand vient Ramadan :', 'إِذَا جَاءَ رَمَضَانُ صُمْنَا.', 'إِذَا جَاءَ رَمَضَانُ أَكَلْنَا.', 'إِذَا جَاءَ رَمَضَانَ صُمْنَا.'),
];
T3.l38.pics = [
  p('📚 ➡️ 🏆', '', 'إِنْ تَدْرُسْ تَنْجَحْ.', 'إِنْ تَدْرُسُ تَنْجَحُ.', 'إِنْ تَدْرُسْ تَنْجَحُوا.'),
  p('💪 ➡️ 🏆', '', 'مَنْ يَجْتَهِدْ يَنْجَحْ.', 'مَنْ يَجْتَهِدُ يَنْجَحُوا.', 'مَنْ يَجْتَهِدْ يَنْجَحُوا.'),
];
T3.l41.pics = [
  p('🌅 ✨', '', 'أَصْبَحَ الْجَوُّ جَمِيلًا.', 'أَصْبَحَ الْجَوُّ جَمِيلٌ.', 'أَصْبَحَ الْجَوَّ جَمِيلًا.'),
  p('🧒 ➡️ 💪', '', 'صَارَ الطِّفْلُ رَجُلًا قَوِيًّا.', 'صَارَ الطِّفْلُ رَجُلٌ قَوِيٌّ.', 'صَارَ الطِّفْلَ رَجُلًا قَوِيًّا.'),
  p('🤒 🌙 👀', '', 'بَاتَ الْمَرِيضُ مُسْتَيْقِظًا.', 'بَاتَ الْمَرِيضُ مُسْتَيْقِظٌ.', 'بَاتَ الْمَرِيضَ مُسْتَيْقِظًا.'),
];
T3.l5.pics = [
  p('🔨 🗿', 'Quelle phrase de l’histoire va avec l’image ?', 'وَكَانَ أَبُوهُ آزَرُ يَصْنَعُ الْأَصْنَامَ.', 'قَالَ إِبْرَاهِيمُ: إِنَّ هَذِهِ الْأَصْنَامَ لَا تَسْمَعُ وَلَا تَنْفَعُ.', 'كَانَ قَوْمُ إِبْرَاهِيمَ يَعْبُدُونَ الْأَصْنَامَ.'),
  p('🗿 💥', 'Quelle phrase de l’histoire va avec l’image ?', 'فَكَسَرَ إِبْرَاهِيمُ الْأَصْنَامَ إِلَّا كَبِيرَهَا.', 'قَالَ إِبْرَاهِيمُ: إِنَّ هَذِهِ الْأَصْنَامَ لَا تَسْمَعُ وَلَا تَنْفَعُ.', 'وَكَانَ أَبُوهُ آزَرُ يَصْنَعُ الْأَصْنَامَ.'),
  p('🔥 ❄️', 'Quelle phrase de l’histoire va avec l’image ?', 'أَلْقَوْهُ فِي النَّارِ فَجَعَلَهَا اللهُ بَرْدًا وَسَلَامًا.', 'وَكَانَ أَبُوهُ آزَرُ يَصْنَعُ الْأَصْنَامَ.', 'كَانَ قَوْمُ إِبْرَاهِيمَ يَعْبُدُونَ الْأَصْنَامَ.'),
  p('🏙️ ➡️ 👥', 'Quelle phrase de l’histoire va avec l’image ?', 'فِي يَوْمٍ خَرَجَ النَّاسُ مِنَ الْمَدِينَةِ.', 'وَكَانَ أَبُوهُ آزَرُ يَصْنَعُ الْأَصْنَامَ.', 'رَجَعَ النَّاسُ وَغَضِبُوا غَضَبًا شَدِيدًا.'),
];
T3.l8.pics = [
  p('⭐*11 ☀️ 🌙', 'Quelle phrase de l’histoire va avec l’image ?', 'رَأَى يُوسُفُ فِي الْمَنَامِ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ.', 'قَصَّ يُوسُفُ رُؤْيَاهُ عَلَى أَبِيهِ.', 'كَانَ يُوسُفُ ابْنَ يَعْقُوبَ عَلَيْهِمَا السَّلَامُ.'),
  p('❤️', 'Quelle phrase de l’histoire va avec l’image ?', 'كَانَ يَعْقُوبُ يُحِبُّ يُوسُفَ حُبًّا كَبِيرًا.', 'قَالَ يَعْقُوبُ: يَا بُنَيَّ، لَا تَقْصُصْ رُؤْيَاكَ عَلَى إِخْوَتِكَ.', 'كَانَ يُوسُفُ ابْنَ يَعْقُوبَ عَلَيْهِمَا السَّلَامُ.'),
  p('💭 🗣️', 'Quelle phrase de l’histoire va avec l’image ?', 'قَصَّ يُوسُفُ رُؤْيَاهُ عَلَى أَبِيهِ.', 'رَأَى يُوسُفُ فِي الْمَنَامِ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ.', 'قَالَ يَعْقُوبُ: يَا بُنَيَّ، لَا تَقْصُصْ رُؤْيَاكَ عَلَى إِخْوَتِكَ.'),
  p('⭐*11', 'كَمْ كَوْكَبًا رَأَى يُوسُفُ؟', 'أَحَدَ عَشَرَ كَوْكَبًا', 'عَشَرَةَ كَوَاكِبَ', 'سَبْعَةَ كَوَاكِبَ'),
];
T3.l11.pics = [
  p('🕳️', 'Quelle phrase de l’histoire va avec l’image ?', 'أَلْقَوْا يُوسُفَ فِي الْبِئْرِ.', 'قَالُوا لِأَبِيهِمْ: أَرْسِلْهُ مَعَنَا غَدًا.', 'قَالَ يَعْقُوبُ: فَصَبْرٌ جَمِيلٌ.'),
  p('🐺', 'Quelle phrase de l’histoire va avec l’image ?', 'قَالُوا: أَكَلَهُ الذِّئْبُ.', 'قَالُوا لِأَبِيهِمْ: أَرْسِلْهُ مَعَنَا غَدًا.', 'قَالَ يَعْقُوبُ: فَصَبْرٌ جَمِيلٌ.'),
  p('🌙 😢', 'Quelle phrase de l’histoire va avec l’image ?', 'رَجَعُوا إِلَى أَبِيهِمْ عِشَاءً يَبْكُونَ.', 'قَالُوا لِأَبِيهِمْ: أَرْسِلْهُ مَعَنَا غَدًا.', 'أَلْقَوْا يُوسُفَ فِي الْبِئْرِ.'),
  p('🐺', 'مَا هَذَا؟', 'هَذَا ذِئْبٌ.', 'هَذَا كَلْبٌ.', 'هَذِهِ ذِئْبٌ.'),
];
T3.l14.pics = [
  p('🐫 🐫 🕳️', 'Quelle phrase de l’histoire va avec l’image ?', 'مَرَّتْ قَافِلَةٌ بِالْبِئْرِ.', 'كَبِرَ يُوسُفُ فِي بَيْتِ الْعَزِيزِ.', 'قَالَ لِامْرَأَتِهِ: أَكْرِمِيهِ.'),
  p('🪙 🏷️', 'Quelle phrase de l’histoire va avec l’image ?', 'بَاعُوهُ فِي مِصْرَ بِثَمَنٍ قَلِيلٍ.', 'مَرَّتْ قَافِلَةٌ بِالْبِئْرِ.', 'قَالَ لِامْرَأَتِهِ: أَكْرِمِيهِ.'),
  p('🏛️ 🏠', 'Quelle phrase de l’histoire va avec l’image ?', 'كَبِرَ يُوسُفُ فِي بَيْتِ الْعَزِيزِ.', 'قَالَ لِامْرَأَتِهِ: أَكْرِمِيهِ.', 'مَرَّتْ قَافِلَةٌ بِالْبِئْرِ.'),
];
T3.l17.pics = [
  p('⛓️', 'Quelle phrase de l’histoire va avec l’image ?', 'دَخَلَ يُوسُفُ السِّجْنَ وَهُوَ بَرِيءٌ.', 'دَعَاهُمَا يُوسُفُ إِلَى عِبَادَةِ اللهِ.', 'دَخَلَ مَعَهُ السِّجْنَ فَتَيَانِ.'),
  p('💭 💭', 'Quelle phrase de l’histoire va avec l’image ?', 'رَأَى كُلُّ وَاحِدٍ مِنْهُمَا رُؤْيَا.', 'دَخَلَ مَعَهُ السِّجْنَ فَتَيَانِ.', 'خَرَجَ أَحَدُهُمَا مِنَ السِّجْنِ.'),
];
T3.l20.pics = [
  p('👑 😴 🐄*7', 'Quelle phrase de l’histoire va avec l’image ?', 'رَأَى الْمَلِكُ فِي الْمَنَامِ سَبْعَ بَقَرَاتٍ سِمَانٍ.', 'جَعَلَهُ الْمَلِكُ عَلَى خَزَائِنِ الْأَرْضِ.', 'تَذَكَّرَ صَاحِبُ يُوسُفَ فَذَهَبَ إِلَيْهِ.'),
  p('🌾 🏛️', 'Quelle phrase de l’histoire va avec l’image ?', 'جَعَلَهُ الْمَلِكُ عَلَى خَزَائِنِ الْأَرْضِ.', 'تَذَكَّرَ صَاحِبُ يُوسُفَ فَذَهَبَ إِلَيْهِ.', 'رَأَى الْمَلِكُ فِي الْمَنَامِ سَبْعَ بَقَرَاتٍ سِمَانٍ.'),
  p('🐄*7', 'كَمْ بَقَرَةً سَمِينَةً رَأَى الْمَلِكُ؟', 'سَبْعَ بَقَرَاتٍ', 'سَبْعَةَ بَقَرَاتٍ', 'سَبْعَ بَقَرَةٍ'),
];
T3.l23.pics = [
  p('🐫 ➡️ 🍞', 'Quelle phrase de l’histoire va avec l’image ?', 'جَاءَ إِخْوَةُ يُوسُفَ إِلَى مِصْرَ لِيَشْتَرُوا الطَّعَامَ.', 'رَجَعُوا إِلَى أَبِيهِمْ وَطَلَبُوا مِنْهُ بِنْيَامِينَ.', 'أَعْطَاهُمْ يُوسُفُ الطَّعَامَ.'),
  p('🎁 🍞', 'Quelle phrase de l’histoire va avec l’image ?', 'أَعْطَاهُمْ يُوسُفُ الطَّعَامَ.', 'جَاءَ إِخْوَةُ يُوسُفَ إِلَى مِصْرَ لِيَشْتَرُوا الطَّعَامَ.', 'رَجَعُوا إِلَى أَبِيهِمْ وَطَلَبُوا مِنْهُ بِنْيَامِينَ.'),
];
T3.l26.pics = [
  p('🏆@🎒', 'Quelle phrase de l’histoire va avec l’image ?', 'وَضَعَ يُوسُفُ السِّقَايَةَ فِي رَحْلِ أَخِيهِ.', 'حَزِنَ يَعْقُوبُ حُزْنًا شَدِيدًا.', 'ذَهَبَ بِنْيَامِينُ مَعَ إِخْوَتِهِ إِلَى مِصْرَ.'),
  p('😢', 'Quelle phrase de l’histoire va avec l’image ?', 'حَزِنَ يَعْقُوبُ حُزْنًا شَدِيدًا.', 'قَالَ يُوسُفُ لِأَخِيهِ: إِنِّي أَنَا أَخُوكَ.', 'وَضَعَ يُوسُفُ السِّقَايَةَ فِي رَحْلِ أَخِيهِ.'),
  p('🔍', 'Quelle phrase de l’histoire va avec l’image ?', 'قَالَ: يَا بَنِيَّ، اِبْحَثُوا عَنْ يُوسُفَ وَأَخِيهِ.', 'وَضَعَ يُوسُفُ السِّقَايَةَ فِي رَحْلِ أَخِيهِ.', 'ذَهَبَ بِنْيَامِينُ مَعَ إِخْوَتِهِ إِلَى مِصْرَ.'),
];
T3.l29.pics = [
  p('👕 👁️', 'Quelle phrase de l’histoire va avec l’image ?', 'أَرْسَلَ يُوسُفُ قَمِيصَهُ إِلَى أَبِيهِ فَعَادَ بَصِيرًا.', 'سَجَدُوا لَهُ، فَتَحَقَّقَتْ رُؤْيَا يُوسُفَ.', 'رَجَعَ الْإِخْوَةُ إِلَى مِصْرَ.'),
  p('👨‍👩‍👧‍👦 ➡️ 🏛️', 'Quelle phrase de l’histoire va avec l’image ?', 'جَاءَ يَعْقُوبُ وَأَهْلُهُ إِلَى مِصْرَ.', 'رَجَعَ الْإِخْوَةُ إِلَى مِصْرَ.', 'قَالَ لَهُمْ يُوسُفُ: أَنَا يُوسُفُ وَهَذَا أَخِي.'),
];
T3.l32.pics = [
  p('🚢 🌊', 'Quelle phrase de l’histoire va avec l’image ?', 'جَاءَ الطُّوفَانُ فَرَكِبَ الْمُؤْمِنُونَ السَّفِينَةَ.', 'لَمْ يُؤْمِنْ مَعَهُ إِلَّا قَلِيلٌ.', 'أَرْسَلَ اللهُ نُوحًا إِلَى قَوْمِهِ.'),
  p('🔨 🚢', 'Quelle phrase de l’histoire va avec l’image ?', 'أَمَرَهُ اللهُ أَنْ يَصْنَعَ سَفِينَةً.', 'أَرْسَلَ اللهُ نُوحًا إِلَى قَوْمِهِ.', 'نَجَّى اللهُ نُوحًا وَمَنْ مَعَهُ.'),
  p('🚢', 'مَا هَذِهِ؟', 'هَذِهِ سَفِينَةٌ.', 'هَذَا سَفِينَةٌ.', 'هَذِهِ طُوفَانٌ.'),
];
T3.l35.pics = [
  p('💧', 'Quelle phrase de l’histoire va avec l’image ?', 'فَأَخْرَجَ اللهُ لَهُمَا مَاءَ زَمْزَمَ.', 'لَمْ يَكُنْ فِي مَكَّةَ مَاءٌ وَلَا نَاسٌ.', 'سَعَتْ هَاجَرُ بَيْنَ الصَّفَا وَالْمَرْوَةِ.'),
  p('🕋 🧱', 'Quelle phrase de l’histoire va avec l’image ?', 'لَمَّا كَبِرَ إِسْمَاعِيلُ بَنَى مَعَ أَبِيهِ الْكَعْبَةَ.', 'لَمْ يَكُنْ فِي مَكَّةَ مَاءٌ وَلَا نَاسٌ.', 'سَعَتْ هَاجَرُ بَيْنَ الصَّفَا وَالْمَرْوَةِ.'),
  p('🏜️ 🚫💧', 'Quelle phrase de l’histoire va avec l’image ?', 'لَمْ يَكُنْ فِي مَكَّةَ مَاءٌ وَلَا نَاسٌ.', 'فَأَخْرَجَ اللهُ لَهُمَا مَاءَ زَمْزَمَ.', 'سَعَتْ هَاجَرُ بَيْنَ الصَّفَا وَالْمَرْوَةِ.'),
  p('⛰️ ↔️ ⛰️', 'Quelle phrase de l’histoire va avec l’image ?', 'سَعَتْ هَاجَرُ بَيْنَ الصَّفَا وَالْمَرْوَةِ.', 'ذَهَبَ إِبْرَاهِيمُ بِزَوْجَتِهِ هَاجَرَ وَابْنِهِ إِسْمَاعِيلَ إِلَى مَكَّةَ.', 'لَمَّا كَبِرَ إِسْمَاعِيلُ بَنَى مَعَ أَبِيهِ الْكَعْبَةَ.'),
];
T3.l39.pics = [
  p('🐋', 'Quelle phrase de l’histoire va avec l’image ?', 'رَكِبَ يُونُسُ سَفِينَةً فَابْتَلَعَهُ الْحُوتُ.', 'لَمْ يُؤْمِنْ قَوْمُهُ فَغَضِبَ وَخَرَجَ مِنْ بَيْنِهِمْ.', 'دَعَا يُونُسُ فِي بَطْنِ الْحُوتِ: لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ.'),
  p('🐋', 'مَا هَذَا؟', 'هَذَا حُوتٌ.', 'هَذِهِ حُوتٌ.', 'هَذَا سَفِينَةٌ.'),
];

(function () {
  const L = T3, E = examUnit;
  MODULES.push(tomeModule('tome3', 'Tome 3 de Médine', '41 leçons : morphologie, syntaxe et histoires des prophètes', 'يُوسُفُ', 'rose', [
    L.l1, L.l2, L.l3, E('vx1', 'Examen 1 (leçons 1 à 3)', [L.l1, L.l2, L.l3]),
    L.l4, L.l5, L.l6, E('vx2', 'Examen 2 (leçons 4 à 6)', [L.l4, L.l5, L.l6]),
    L.l7, L.l8, L.l9, E('vx3', 'Examen 3 (leçons 7 à 9)', [L.l7, L.l8, L.l9]),
    L.l10, L.l11, L.l12, E('vx4', 'Examen 4 (leçons 10 à 12)', [L.l10, L.l11, L.l12]),
    L.l13, L.l14, L.l15, E('vx5', 'Examen 5 (leçons 13 à 15)', [L.l13, L.l14, L.l15]),
    L.l16, L.l17, L.l18, E('vx6', 'Examen 6 (leçons 16 à 18)', [L.l16, L.l17, L.l18]),
    L.l19, L.l20, L.l21, E('vx7', 'Examen 7 (leçons 19 à 21)', [L.l19, L.l20, L.l21]),
    L.l22, L.l23, L.l24, E('vx8', 'Examen 8 (leçons 22 à 24)', [L.l22, L.l23, L.l24]),
    L.l25, L.l26, L.l27, L.l28, L.l29, L.l30, E('vx9', 'Examen 9 (leçons 25 à 30)', [L.l25, L.l26, L.l27, L.l28, L.l29, L.l30]),
    L.l31, L.l32, L.l33, E('vx10', 'Examen 10 (leçons 31 à 33)', [L.l31, L.l32, L.l33]),
    L.l34, L.l35, L.l36, E('vx11', 'Examen 11 (leçons 34 à 36)', [L.l34, L.l35, L.l36]),
    L.l37, L.l38, L.l39, E('vx12', 'Examen 12 (leçons 37 à 39)', [L.l37, L.l38, L.l39]),
    reviewUnit('v40', 'Leçon 40 — Révision de la morphologie (الصَّرْفُ)', [L.l6, L.l9, L.l12, L.l13, L.l15, L.l16, L.l18, L.l19, L.l21, L.l22, L.l24]),
    L.l41,
    E('vxf', 'Examen final du Tome 3', Object.values(L)),
  ]));
})();
