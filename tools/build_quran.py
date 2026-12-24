#!/usr/bin/env python3
"""Construit web/quran/ à partir de quran-json (texte uthmani Hafs, King Fahd ; trad. FR).
Génère : phonétique française (avec arrêt en fin de verset), couleurs du tajwid, fichiers par sourate.
Usage : python3 -I build_quran.py <dossier dist de quran-json> <dossier web>"""
import json, sys, os, re, unicodedata

SRC, WEB = sys.argv[1], sys.argv[2]

FATHA, DAMMA, KASRA = '\u064E', '\u064F', '\u0650'
TANW = {'\u064B': 'an', '\u064C': 'oun', '\u064D': 'in', '\u0657': 'an', '\u065E': 'oun', '\u0656': 'in'}
OPEN_TANW = {'\u0657', '\u065E', '\u0656'}
SH, SUK, SIL, RECT = '\u0651', '\u06E1', '\u0652', '\u06E0'
DAG, MADDA, MADDA_SM = '\u0670', '\u0653', '\u06E4'
IQ = {'\u06E2', '\u06ED'}
HZA, HZB, IMALA, SEEN, SNOON, SYEH = '\u0654', '\u0655', '\u065C', '\u06DC', '\u06E8', '\u06E7'
STOPS = set('\u06D6\u06D7\u06D8\u06D9\u06DA\u06DB\u06DC\u06DE\u06E9\u06EC')
HAMZAS = set('ءأإؤئ')
CONS = {'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'ḥ', 'خ': 'kh', 'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z',
        'س': 's', 'ش': 'ch', 'ص': 'ṣ', 'ض': 'ḍ', 'ط': 'ṭ', 'ظ': 'ẓ', 'ع': '‘', 'غ': 'gh', 'ف': 'f', 'ق': 'q',
        'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ة': 't',
        'ء': '’', 'أ': '’', 'إ': '’', 'ؤ': '’', 'ئ': '’'}
QALQALA = set('قطبجد')
MUQ = {'الم': 'alif-lâm-mîm', 'المص': 'alif-lâm-mîm-ṣâd', 'الر': 'alif-lâm-râ', 'المر': 'alif-lâm-mîm-râ',
       'كهيعص': 'kâf-hâ-yâ-‘ayn-ṣâd', 'طه': 'ṭâ-hâ', 'طسم': 'ṭâ-sîn-mîm', 'طس': 'ṭâ-sîn', 'يس': 'yâ-sîn',
       'ص': 'ṣâd', 'حم': 'ḥâ-mîm', 'عسق': '‘ayn-sîn-qâf', 'ق': 'qâf', 'ن': 'noûn'}
# Affichage : tanwin « ouverts » de l'encodage KFGQPC -> codes Unicode standard ; rond = lettre non prononcée
DISP = {'\u0657': '\u08F0', '\u065E': '\u08F1', '\u0656': '\u08F2', '\u0652': '\u06DF'}

def is_base(ch):
    return unicodedata.category(ch) != 'Mn'

def clusters(word):
    out = []
    for ch in word:
        if is_base(ch) or not out:
            out.append({'b': ch, 'm': set(), 'raw': ch})
        else:
            out[-1]['m'].add(ch); out[-1]['raw'] += ch
    return out

def vowel_of(c):
    m = c['m']
    if FATHA in m: return 'a'
    if KASRA in m: return 'i'
    if DAMMA in m: return 'ou'
    return ''

def tanw_of(c):
    for k, v in TANW.items():
        if k in c['m']: return k
    return None

def bare(c):  # ni voyelle, ni sukun, ni shadda, ni tanwin
    m = c['m']
    return not (m & {FATHA, KASRA, DAMMA, SH, SUK, SIL}) and tanw_of(c) is None

def plain(word):
    return ''.join(ch for ch in word if is_base(ch) and ch != 'ـ')

def lengthen(s):
    for a, b in (('ou', 'oû'), ('a', 'â'), ('i', 'î')):
        if s.endswith(a): return s[:-len(a)] + b
    return s

def shorten(s):
    for a, b in (('oû', 'ou'), ('â', 'a'), ('î', 'i'), ('ê', 'e')):
        if s.endswith(a): return s[:-len(a)] + b
    return s

def dbl(c):
    return c + '-' + c if len(c) > 1 else c + c

def verse(text, vid):
    words = [w for w in text.replace('\u2009', ' ').split(' ') if w]
    lead = ['۞' if w.startswith('۞') else '' for w in words]
    words = [w.lstrip('۞') for w in words]
    W = [clusters(w) for w in words]
    flat = [(wi, ci) for wi, cl in enumerate(W) for ci in range(len(cl))]
    pos = {k: i for i, k in enumerate(flat)}
    def nxt(wi, ci):
        i = pos[(wi, ci)] + 1
        while i < len(flat):
            c = W[flat[i][0]][flat[i][1]]
            seat = c['b'] in 'اى' and not (c['m'] - STOPS - {MADDA, DAG})
            sil = SIL in c['m'] or c['b'] in ('\u06E5', '\u06E6')
            if not seat and not sil and (c['b'] not in STOPS and c['b'] != 'ـ' or c['m'] - STOPS): return c, flat[i][0] != wi
            i += 1
        return None, True
    out_words = []
    classes = []          # par mot : liste de classes par cluster
    nodbl = set()          # (wi,ci) dont la shadda est déjà « portée » par le mot précédent
    lastw = len(W) - 1
    imala_skip = False
    for wi, cl in enumerate(W):
        pw = plain(words[wi])
        wcls = [''] * len(cl)
        if wi == 0 and vid <= 2 and pw in MUQ and (any(MADDA in c['m'] for c in cl) or pw in ('طه',)):
            out_words.append(MUQ[pw]); classes.append(['md6' if MADDA in c['m'] else '' for c in cl]); continue
        segs = []
        glue = False
        allah = 'لله' in pw
        for ci, c in enumerate(cl):
            b, m = c['b'], c['m']
            n, ncross = nxt(wi, ci)
            s = ''
            last_seg = ''.join(segs)
            if b in STOPS: segs.append(''); continue
            if b == 'ٱ':
                if wi == 0 and ci == 0:
                    if n and n['b'] == 'ل': s = 'a'
                    else:
                        third = cl[2] if len(cl) > 2 else None
                        s = 'ou' if third and DAMMA in third['m'] else 'i'
                else:
                    if ci == 0: glue = True
                    wcls[ci] = 'sil'
                segs.append(s); continue
            if b == 'ـ':
                if DAG in m: s = 'â' if not imala_skip else ''
                elif SYEH in m:
                    if segs and segs[-1].endswith('i'): segs[-1] = lengthen(segs[-1]); s = ''
                    else: s = 'î'
                elif SNOON in m: s = 'n'
                elif HZA in m or HZB in m: s = '’' + vowel_of(c)
                if DAG in m and segs and segs[-1].endswith('a'):
                    segs[-1] = segs[-1][:-1]; s = 'â'
                imala_skip = False
                segs.append(s); continue
            if b in ('\u06E5', '\u06E6'):  # petit waw / petit ya (silat)
                if segs: segs[-1] = lengthen(segs[-1])
                if MADDA in m: wcls[ci] = 'md4'
                segs.append(''); continue
            if b in 'اى' and not (m & {FATHA, KASRA, DAMMA}) and not (HZA in m or HZB in m):
                prev = cl[ci - 1] if ci else None
                if SIL in m or (RECT in m and not (wi == lastw)):
                    wcls[ci] = 'sil'; segs.append(''); continue
                if prev is not None and (tanw_of(prev) in ('\u064B', '\u0657') or (prev['m'] & IQ)):
                    segs.append(''); continue  # support du tanwin
                if imala_skip:
                    imala_skip = False; segs.append(''); continue
                if segs and (segs[-1].endswith('a') or DAG in m):
                    if segs[-1].endswith('a'): segs[-1] = lengthen(segs[-1])
                    elif DAG in m: segs[-1] += 'â'
                if MADDA in m:
                    wcls[ci] = 'md6' if (n and not ncross and (SH in n['m'] or SUK in n['m'])) else 'md4'
                segs.append(' ·' if (SEEN in m and wi != lastw) else ''); continue
            if b in 'وي' and not (m & {FATHA, KASRA, DAMMA, SH, SUK}) and tanw_of(c) is None and not (HZA in m or HZB in m):
                if SIL in m: wcls[ci] = 'sil'; segs.append(''); continue
                if DAG in m:
                    if segs and segs[-1].endswith('a'): segs[-1] = lengthen(segs[-1])
                    else: segs.append('â'); continue
                elif segs:
                    if b == 'و' and segs[-1].endswith('ou'): segs[-1] = lengthen(segs[-1])
                    elif b == 'ي' and segs[-1].endswith('i'): segs[-1] = lengthen(segs[-1])
                    elif b == 'ي' and segs[-1].endswith('ê'): pass
                    else:
                        segs.append(CONS[b]); continue
                if MADDA in m:
                    wcls[ci] = 'md6' if (n and not ncross and (SH in n['m'] or SUK in n['m'])) else 'md4'
                segs.append(''); continue
            # consonne
            cons = CONS.get(b, '')
            if b == 'ي' and (HZA in m or HZB in m): cons = '’'
            if SEEN in m and b == 'ص': cons = 's'
            if b in HAMZAS or cons == '’':
                if ci == 0 or (ci == 1 and wi == 0 and cl[0]['b'] == 'ٱ'):
                    cons = '' if (wi == 0 or glue is False) else '’'
                    if wi > 0: cons = ''
            if cons == '’' and segs and segs[-1].endswith('-'): cons = ''
            # lam de l'article
            if b == 'ل' and ci >= 1 and cl[ci - 1]['b'] == 'ٱ' or (b == 'ل' and ci >= 1 and cl[ci-1]['b'] == 'ٱ'):
                pass
            if b == 'ل' and ci >= 1 and cl[ci - 1]['b'] == 'ٱ' and bare(c):
                if n and SH in n['m'] and n['b'] != 'ل':
                    segs.append(CONS[n['b']] + '-'); nodbl.add((wi, ci + 1)); wcls[ci] = 'sil'; continue
                if n and n['b'] == 'ل' and SH in n['m']:
                    segs.append(''); wcls[ci] = 'sil'; continue
            if b == 'ل' and ci >= 1 and cl[ci - 1]['b'] == 'ٱ' and SUK in m:
                segs.append('l-'); continue
            core = cons
            if SH in m:
                if (wi, ci) not in nodbl and not (wi == 0 and ci == 0): core = dbl(cons)
                if b in 'نم': wcls[ci] = 'gh'
            v = vowel_of(c)
            t = tanw_of(c)
            if IMALA in m: v = 'ê'; imala_skip = True
            if allah and b == 'ل' and SH in m and v == 'a' and n and n['b'] == 'ه':
                v = 'â'
            if DAG in m:
                v = 'â' if v in ('a', '') else v + 'â'
            if v and (m & IQ):
                s = core + v + 'm'; wcls[ci] = 'iq'
            elif v:
                s = core + v
            elif t:
                tv = TANW[t]
                if m & IQ: tv = tv[:-1] + 'm'; wcls[ci] = 'iq'
                elif t in OPEN_TANW and n is not None:
                    if SH in n['m']:
                        tv = tv[:-1] + CONS.get(n['b'], ''); wcls[ci] = 'id' if n['b'] in 'ينمو' else 'idn'
                        k = flat[pos[(wi, ci)] + 1]
                        # première lettre du mot suivant : déjà doublée ici
                        for j in range(pos[(wi, ci)] + 1, len(flat)):
                            if W[flat[j][0]][flat[j][1]] is n: nodbl.add(flat[j]); break
                    else:
                        wcls[ci] = 'ik'
                s = core + tv
            elif SUK in m or SIL in m:
                s = core
                if b in QALQALA and SUK in m: wcls[ci] = 'qa'
            elif bare(c) and b not in 'اوىي':
                if m & IQ or (n is not None and SNOON in m):
                    s = 'm'; wcls[ci] = 'iq'
                elif n is not None and SH in n['m'] and (b in 'نمتدذطثلبكقر' or n['b'] == b):
                    s = CONS.get(n['b'], '')
                    wcls[ci] = 'id' if (b == 'ن' and n['b'] in 'ينمو') else ('idn' if b == 'ن' else 'idm' if b == 'م' else '')
                    for j in range(pos[(wi, ci)] + 1, len(flat)):
                        if W[flat[j][0]][flat[j][1]] is n: nodbl.add(flat[j]); break
                else:
                    s = core
                    if b == 'ن' and n is not None: wcls[ci] = 'ik'
                    if b == 'م' and n is not None and n['b'] == 'ب': wcls[ci] = 'ik'
            else:
                s = core
            segs.append(s)
            if SEEN in m and b != 'ص' and wi != lastw: segs[-1] += ' ·'
        # arrêt en fin de verset
        if wi == lastw:
            i = len(segs) - 1
            while i >= 0 and segs[i] == '': i -= 1
            if i >= 0:
                lc = cl[i]; sg = segs[i]
                t = tanw_of(lc)
                if lc['b'] == 'ة':
                    segs[i] = re.sub(r't+(a|i|ou|an|oun|in)$', 'h', sg)
                elif lc['m'] & IQ:
                    wcls[i] = ''
                    if FATHA in lc['m']: segs[i] = re.sub(r'am$', 'â', sg)
                    else: segs[i] = re.sub(r'(oum|im)$', '', sg)
                elif t in ('\u064B', '\u0657'):
                    segs[i] = re.sub(r'an$', 'â', re.sub(r'a[a-zḥṣḍṭẓ’‘]+$', 'â', sg) if False else sg)
                    if segs[i].endswith('an'): segs[i] = segs[i][:-2] + 'â'
                elif t:
                    segs[i] = re.sub(r'(oun|in|oum|im|am|an)$', '', sg)
                    segs[i] = re.sub(r'(ou|i)[a-zḥṣḍṭẓ’‘\-]*$', '', segs[i]) if not segs[i] else segs[i]
                else:
                    if sg.endswith('ou'): segs[i] = sg[:-2]
                    elif sg.endswith(('a', 'i')) and not sg.endswith(('â', 'î')): segs[i] = sg[:-1]
                # silat finale (لَهُۥ) : on revient au court puis on coupe
                if segs[i].endswith('oû') and i + 1 < len(cl) and cl[i + 1]['b'] == '\u06E5': segs[i] = segs[i][:-2]
                if segs[i].endswith('î') and i + 1 < len(cl) and cl[i + 1]['b'] == '\u06E6': segs[i] = segs[i][:-1]
                if lc['b'] in QALQALA and not wcls[i]: wcls[i] = 'qa'
        w = ''.join(segs)
        if glue and out_words:
            out_words[-1] = shorten(out_words[-1]) + w
        else:
            out_words.append(w)
        classes.append(wcls)
    ph = ' '.join(out_words).replace('--', '-').strip()
    ph = re.sub(r'\s+', ' ', ph)
    # HTML coloré
    SHORT = {'sil': 's', 'gh': 'g', 'ik': 'k', 'id': 'd', 'idn': 'n', 'idm': 'm', 'iq': 'q', 'qa': 'l', 'md4': 'a', 'md6': 'b'}
    html_words = []
    for wi, cl in enumerate(W):
        runs = []
        for ci, c in enumerate(cl):
            raw = ''.join(DISP.get(ch, ch) for ch in c['raw'])
            k = classes[wi][ci] if wi < len(classes) and ci < len(classes[wi]) else ''
            k = SHORT.get(k, '')
            if runs and runs[-1][0] == k: runs[-1][1] += raw
            else: runs.append([k, raw])
        html_words.append(lead[wi] + ''.join(f'<i class={k}>{t}</i>' if k else t for k, t in runs))
    return ' '.join(html_words), ph[:1].upper() + ph[1:] if ph else ph

def main():
    q = json.load(open(os.path.join(SRC, 'quran.json')))
    fr = json.load(open(os.path.join(SRC, 'quran_fr.json')))
    frn = {s['id']: s for s in fr}
    os.makedirs(os.path.join(WEB, 'quran'), exist_ok=True)
    index = []
    total = 0
    for s in q:
        sid = s['id']; fs = frn[sid]
        vs = []
        for v, vf in zip(s['verses'], fs['verses']):
            h, p = verse(v['text'], v['id'])
            vs.append([h, p, vf['translation'].strip()])
        index.append([sid, s['name'], s['transliteration'], fs.get('translation', ''), 'M' if s['type'] == 'meccan' else 'D', s['total_verses']])
        js = 'QURAN.put(%d,%s);\n' % (sid, json.dumps(vs, ensure_ascii=False, separators=(',', ':')))
        open(os.path.join(WEB, 'quran', 's%03d.js' % sid), 'w').write(js)
        total += len(js.encode())
    bism = verse(q[0]['verses'][0]['text'], 1)
    open(os.path.join(WEB, 'quran', 'index.js'), 'w').write(
        '/* Texte : Coran uthmani (Hafs), Complexe du Roi Fahd via quran-json (CC BY-SA 4.0). '
        'Traduction : Muhammad Hamidullah (révisée). Phonétique et couleurs du tajwid : générées pour Alif. */\n'
        'const QURAN = { data: {}, put(n, v) { this.data[n] = v; } };\n'
        'const QURAN_INDEX=%s;\nconst QURAN_BASMALA=%s;\n' % (json.dumps(index, ensure_ascii=False, separators=(',', ':')),
                                                         json.dumps(list(bism), ensure_ascii=False)))
    print('ok', len(index), 'sourates', total // 1024, 'Ko')

if __name__ == '__main__':
    if len(sys.argv) > 3:
        q = json.load(open(os.path.join(SRC, 'quran.json')))
        V = {(s['id'], v['id']): v['text'] for s in q for v in s['verses']}
        for ref in sys.argv[3:]:
            a, b = map(int, ref.split(':'))
            h, p = verse(V[(a, b)], b)
            print(ref, '|', V[(a, b)], '|', p)
    else:
        main()
