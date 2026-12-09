#!/usr/bin/env python3
"""Turns downloaded Sanskrit Wikisource pages (CC BY-SA 4.0) into the reader's JSON format.

  python3 scripts/stotras/convert-wikisource.py scripts/stotras/wikisource-pages.json public/devotional
  (also run at the end of scripts/build-devotional.mjs)

pages.json: { "<page title>": { "rev": <revision id>, "ts": "<timestamp>", "text": "<wikitext>" } }
Writes ws-<n>.json per text and adds the entries to index.json (existing entries are kept and win on duplicates).
Only formatting is removed; the wording of the verses is not changed.
"""
import json, re, sys, os, unicodedata, urllib.parse

DEV = re.compile(r'[ऀ-ॿ]')

# ---- Devanagari -> plain Latin title ---------------------------------------------------------
V = {'अ':'a','आ':'a','इ':'i','ई':'i','उ':'u','ऊ':'u','ऋ':'ri','ॠ':'ri','ऌ':'li','ए':'e','ऐ':'ai','ओ':'o','औ':'au'}
M = {'ा':'a','ि':'i','ी':'i','ु':'u','ू':'u','ृ':'ri','ॄ':'ri','ॢ':'li','े':'e','ै':'ai','ो':'o','ौ':'au'}
C = {'क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'n','च':'ch','छ':'chh','ज':'j','झ':'jh','ञ':'n','ट':'t','ठ':'th','ड':'d','ढ':'dh','ण':'n',
     'त':'t','थ':'th','द':'d','ध':'dh','न':'n','प':'p','फ':'ph','ब':'b','भ':'bh','म':'m','य':'y','र':'r','ल':'l','व':'v','श':'sh','ष':'sh',
     'स':'s','ह':'h','ळ':'l'}
def latin(s):
    out = []; i = 0; n = len(s)
    while i < n:
        ch = s[i]
        if ch in C:
            out.append(C[ch]); nxt = s[i+1] if i+1 < n else ''
            if nxt == '़': i += 1; nxt = s[i+1] if i+1 < n else ''
            if nxt == '्': i += 1
            elif nxt in M: out.append(M[nxt]); i += 1
            else: out.append('a')
        elif ch in V: out.append(V[ch])
        elif ch == 'ं':
            nxt = s[i+1] if i+1 < n else ''
            out.append('m' if nxt in 'पफबभम' or not nxt.strip() or nxt not in C else 'n')
        elif ch == 'ः': out.append('h')
        elif ch == 'ँ': out.append('n')
        elif ch == 'ऽ': pass
        elif ch == 'ॐ': out.append('Om')
        elif '०' <= ch <= '९': out.append(str(ord(ch) - 0x966))
        elif DEV.match(ch): pass
        else: out.append(ch)
        i += 1
    t = ''.join(out)
    t = re.sub(r'j(n)(?=[aeiou])', 'gy', t).replace('jn', 'gn')  # ज्ञ
    t = re.sub(r'\s+', ' ', t).strip(' -–')
    t = re.sub(r'^shri(?=[a-z]{4})', 'shri ', t); t = re.sub(r'^shrimach?chhankaracharyakritam ', '', t)
    # readable breaks before common final words
    for w in ['sahasranamastotram', 'sahasranamavalih', 'sahasranamavali', 'ashtottarashatanamastotram', 'ashtottarashatanamavalih', 'ashtottarashatanamavali',
              'shatanamastotram', 'namastotram', 'stotram', 'stotra', 'kavacham', 'stutih', 'stuti', 'stavarajah', 'stavah', 'stava', 'suprabhatam',
              'pancharatnam', 'bhujangam', 'hridayam', 'mangalam', 'lahari', 'dashakam', 'shatakam', 'panchakam', 'shatkam', 'dandakam', 'suktam', 'gita', 'mala', 'manasapuja', 'puja']:
        m = re.search(r'(?<=[a-z]{3})' + w + r'(?= |$|\()', t)
        if m and m.start() > 0 and t[m.start()-1] != ' ':
            t = t[:m.start()] + ' ' + t[m.start():]; break
    t = ' '.join(p[:1].upper() + p[1:] if not p.startswith('(') else '(' + p[1:2].upper() + p[2:] for p in t.split(' '))
    return t

# ---- classification -------------------------------------------------------------------------
DEITY = [
 ('ganesha', 'गणेश|गणपति|गणनाय|गणाधि|विनायक|विघ्न|हेरम्ब|गजानन|गणेशा|ढुण्ढि|वक्रतुण्ड'),
 ('subrahmanya', 'सुब्रह्मण्य|सुब्रमण्य|स्कन्द|कार्तिकेय|षण्मुख|कुमार(?!ी)|गुह|मुरुग|शरवण'),
 ('hanuman', 'हनुम|हनूम|आञ्जनेय|आंजनेय|मारुति|अञ्जनेय|वायुपुत्र'),
 ('rama', 'राम(?!ानुज)|रघु|राघव|सीताराम|कोदण्ड'),
 ('krishna', 'कृष्ण|गोविन्द|गोपाल|मुकुन्द|मधुर|बालमुकुन्द|गोपी|राधा|यमुना|गोवर्ध|दामोदर|वासुदेव|जगन्नाथ|विठ्ठल|पाण्डुरङ्ग|नारायणीय|भागवत'),
 ('narasimha', 'नृसिंह|नरसिंह|नारसिंह|लक्ष्मीनृ'),
 ('venkateshwara', 'वेङ्कट|वेंकट|व्यंकट|श्रीनिवास|अञ्जनशैल|शेषाचल|तिरुप'),
 ('dattatreya', 'दत्त|अनसूया|अवधूत'),
 ('ayyappa', 'शास्त|अय्यप्प|हरिहरात्मज|धर्मशास्'),
 ('lakshmi', 'लक्ष्मी(?!नृ|पति)|लक्ष्म्य|श्रीसूक्त|कनकधारा|महालक्ष्|पद्मावती|कमला|श्रीस्तुति|श्रीस्तव'),
 ('saraswati', 'सरस्वती|सरस्वति|सरस्वत्|शारदा|वाणी|वाग्देव|भारती'),
 ('lalita', 'ललिता|त्रिपुरसुन्दर|त्रिपुर|कामाक्षी|राजराजेश्वरी|सौन्दर्यलहरी|आनन्दलहरी|श्रीविद्या|षोडशी|बाला'),
 ('durga', 'दुर्गा|भवान|शक्राद|विन्ध्यवासिन|चण्डी|चण्डिका|महिषासुर|सप्तशती|अर्गला|कीलक|देव्याः|देवीकवच|कात्यायनी|भवानी|अपराजिता|विन्ध्यवासिनी|चामुण्ड|देवीमाहात्म्य'),
 ('kali', 'काली|कालिका|दक्षिणकाल|श्यामा|तारा(?!क)|छिन्नमस्ता|बगला|धूमावती|मातङ्गी|भुवनेश्वरी|भैरवी|दशमहाविद्या'),
 ('parvati', 'पार्वती|गौरी|गौर्य|उमा(?!पति|मह)|अन्नपूर्णा|मीनाक्षी|अखिलाण्ड|शाकम्भरी'),
 ('devi', 'गायत्री|तुलजा|आदिमाता|अम्बा|अम्बिका|जगदम्ब|देवी|देव्य|शक्ति|मातृ|भगवती|कात्यायन|कुमारी|कुण्डलिनी|आद्या|जगद्धात्री|शीतला|रेणुका|मूकाम्बिका|योगिनी|भ्रमराम्ब|राज्ञी|वाराही|प्रत्यङ्गिरा|मनसा|षष्ठी'),
 ('ganga', 'गङ्गा|गंगा|नर्मदा|यमुनाष्ट|कावेरी|गोदावरी|तुलसी|सरयू|नदी'),
 ('navagraha', 'नवग्रह|अङ्गारक|मङ्गल(?=स्तो|कवच|ाष्टो)|बुध(?=स्तो|कवच|ाष्टो|पञ्च)|शुक्र|शनि|शनैश्चर|राहु|केतु|बृहस्पति|चन्द्र(?=स्तो|कवच|ाष्टो)|ग्रह'),
 ('surya', 'सूर्य|दिनेश|आदित्य|भास्कर|रवि|सवितृ|अरुण'),
 ('shiva', 'शिव|रुद्र|शङ्कर|शंकर|महादेव|नटराज|नटेश|लिङ्ग|दक्षिणामूर्ति|अर्धनारी|भैरव|विश्वनाथ|मृत्युञ्जय|महेश|ईश्वर|शम्भु|पशुपति|चन्द्रशेखर|चन्द्रमौल|नीलकण्ठ|उमामहेश्वर|महाकाल|ज्योतिर्लिङ्ग|सदाशिव|हर(?=ि?ाष्ट)|काशी|वैद्यनाथ|अरुणाचल|कालभैरव|वीरभद्र|सुन्दर(?=ाष्ट)|अगस्त्याष्टक|प्रदोष|बिल्व|हालास्य|त्र्यम्बक'),
 ('vishnu', 'विष्णु|विष्णो|हर्य|नारायण|हरि|अच्युत|केशव|माधव|वामन|वराह|हयग्रीव|सुदर्शन|अनन्त|पद्मनाभ|कमलापति|लक्ष्मीपति|रमापति|श्रीपति|रङ्गनाथ|रंगनाथ|गरुड|दशावतार|वैकुण्ठ|जनार्दन|पुरुषोत्तम|धन्वन्तरि|मत्स्य|कूर्म|परशुराम|श्रीधर|गजेन्द्र|मुरारि|त्रिविक्रम|वरदराज|भगवत्|भगवन्'),
 ('guru', 'गुरु|गुर्व|शङ्कराचार्य|आचार्य|रामानुज|मध्व|राघवेन्द्र|व्यास|दक्षिणास्य|तोटक'),
 ('brahma', 'ब्रह्मा|ब्रह्मस्तो|ब्रह्मकृत|प्रजापति'),
]
WSCAT = {'शिवस्तोत्राणि': 'shiva', 'विष्णुस्तोत्राणि': 'vishnu', 'देवीस्तोत्राणि': 'devi', 'रामस्तोत्राणि': 'rama', 'नवग्रहस्तोत्राणि': 'navagraha',
         'दत्तात्रेयस्तोत्राणि': 'dattatreya', 'गणेशस्तोत्राणि': 'ganesha', 'कृष्णस्तोत्राणि': 'krishna', 'हनुमत्स्तोत्राणि': 'hanuman', 'सूर्यस्तोत्राणि': 'surya',
         'लक्ष्मीस्तोत्राणि': 'lakshmi', 'सरस्वतीस्तोत्राणि': 'saraswati', 'सुब्रह्मण्यस्तोत्राणि': 'subrahmanya', 'दुर्गास्तोत्राणि': 'durga'}
KIND = [
 ('sahasranama', 'सहस्रनाम'), ('ashtottara', 'अष्टोत्तर|शतनाम|नामावलि|द्वादशनाम|षोडशनाम|नामाष्टक|अष्टाविंशतिनाम'),
 ('kavacham', 'कवच|रक्षा|पञ्जर|वर्म'), ('ashtakam', 'ष्टक'), ('pancharatnam', 'पञ्चरत्न|पंचरत्न|पञ्चक|षट्क|दशक|त्रिंशति|नवरत्न|चतुःषष्ट|पञ्चाशत्|शतक|द्वादशक|सप्तक'),
 ('bhujangam', 'भुजङ्ग|भुजंग|दण्डक|लहरी|माला|मञ्जरी|गद्य'), ('suprabhatam', 'सुप्रभात|प्रातःस्मरण|प्रपत्ति|मङ्गलाशासन|मङ्गल(?!स्तो)|शरणागति'),
 ('hridayam', 'हृदय|हृदयं'), ('stuti', 'स्तुति|स्तव|स्तवः|स्तवराज|नुति|प्रार्थना|वन्दना'), ('manasapuja', 'मानसपूजा|मानसिकपूजा|पूजा|आराधन|अर्चन'),
 ('stotram', 'स्तोत्र|स्त्रोत्र|स्तवन|अथर्वशीर्ष'),
]
def classify(title, wikitext):
    deity = None
    for k, pat in DEITY:
        if re.search(pat, title): deity = k; break
    if not deity:
        for c, d in WSCAT.items():
            if c in wikitext: deity = d; break
    kind = 'other'
    for k, pat in KIND:
        if re.search(pat, title): kind = k; break
    return deity or 'other', kind

# ---- wikitext -> verses ---------------------------------------------------------------------
def strip_templates(t):
    for _ in range(6):
        n = re.sub(r'\{\{[^{}]*\}\}', '', t)
        if n == t: break
        t = n
    return t
def clean(wt):
    author = None
    m = re.search(r'\|\s*author\s*=\s*([^\n|}]*)', wt)
    if m:
        a = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', m.group(1)).strip()
        if a and DEV.search(a) and len(a) < 60: author = a
    t = re.sub(r'<!--[\s\S]*?-->', '', wt)
    t = re.sub(r'<ref[^>]*>[\s\S]*?</ref>|<ref[^>]*/>', '', t)
    t = re.sub(r'\{\|[\s\S]*?\|\}', '', t)
    t = strip_templates(t)
    t = re.sub(r'\[\[(?:वर्गः|Category|category|वर्ग|श्रेणी)\s*:[^\]]*\]\]', '', t)
    t = re.sub(r'\[\[[a-z-]{2,12}:[^\]]*\]\]', '', t)
    t = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', t)
    t = re.sub(r'\[https?://\S+\s*([^\]]*)\]', r'\1', t)
    t = re.sub(r'https?://\S+', '', t)
    t = re.sub(r'<br\s*/?>', '\n', t, flags=re.I)
    t = re.sub(r'</?(?:poem|span|center|div|font|big|small|b|i|u|p|blockquote|nowiki|noinclude|includeonly|onlyinclude|section|sup|sub)\b[^>]*>', '', t, flags=re.I)
    t = re.sub(r'</?[A-Za-z][^>\n]{0,80}>', '', t)
    t = re.sub(r"'{2,}", '', t)
    t = re.sub(r'^=+\s*(.*?)\s*=+\s*$', r'\n\1\n', t, flags=re.M)
    t = re.sub(r'^[:;*#]+\s*', '', t, flags=re.M)
    t = t.replace('&nbsp;', ' ').replace(' ', ' ').replace('‌', '').replace('‍', '').replace('﻿', '').replace('¬', '')
    t = re.sub(r'__[A-Z]+__', '', t)
    # ITRANS-style dots used as dandas
    t = re.sub(r'\s*\.\.\s*', ' ॥ ', t); t = re.sub(r'(?<=[ऀ-ॿ])\s+\.(?=\s|$)', ' ।', t, flags=re.M)
    t = t.replace('।।', '॥').replace('||', '॥').replace('|', '।')
    t = unicodedata.normalize('NFC', t)
    lines = [re.sub(r'[ \t]+', ' ', l).strip() for l in t.split('\n')]
    return author, lines

END = re.compile(r'॥\s*[०-९0-9]*\s*[॥।]?\s*$')
def verses(lines, by_blank=None):
    paras, cur = [], []
    blank = sum(1 for l in lines if not l)
    use_blank = blank >= max(3, len([l for l in lines if l]) // 8) if by_blank is None else by_blank
    for l in lines:
        if not l:
            if use_blank and cur: paras.append(cur); cur = []
            continue
        cur.append(l)
        if not use_blank and END.search(l): paras.append(cur); cur = []
        elif len(cur) >= 8 and END.search(l): paras.append(cur); cur = []
    if cur: paras.append(cur)
    return ['\n'.join(p) for p in paras]

def norm(s): return re.sub(r'[^ऀ-ॿ]', '', s).replace('ं', 'म').replace('श्री', '').replace('्', '').rstrip('मः')

def main(src, outdir):
    pages = json.load(open(src, encoding='utf8'))
    idx_path = os.path.join(outdir, 'index.json')
    index = json.load(open(idx_path, encoding='utf8'))
    base = [i for i in index['items'] if not i['id'].startswith('ws-')]
    for f in os.listdir(outdir):
        if f.startswith('ws-'): os.remove(os.path.join(outdir, f))
    have = {norm(i['titleDeva']) for i in base}
    items, skipped, used_slugs = [], {}, set()
    def skip(why, t): skipped.setdefault(why, []).append(t)
    BOOK = re.compile(r'\s*\([^)]*रत्नाकर[^)]*\)')
    # texts proofread against a scanned book come first, so they win over an unsourced copy of the same hymn
    for title in sorted(pages, key=lambda t: (0 if pages[t].get('rendered') else 1, t)):
        p = pages[title]; wt = p['text']; core = BOOK.sub('', title).strip()
        if re.match(r'\s*#', wt): skip('redirect', title); continue
        scan = '<pages' in wt or '{{:' in wt or 'Page:' in wt or 'पृष्ठम्:' in wt
        if scan and not p.get('rendered'): skip('scan transclusion', title); continue
        if '/' in title: skip('subpage', title); continue
        if re.search(r'विधि|कोश|प्रकरण|पद्धति|कल्प|तन्त्र|सूत्र|भाष्य|व्याख्या|टीका|अनुक्रमणिका|साहित्यम्|स्तोत्राणि$|सङ्ग्रह|संग्रह|काव्य|नाटक|चरित|पुराण|संहिता|उपनिषद|प्रयोग|निघण्टु', title): skip('not a hymn', title); continue
        author, lines = clean(wt)
        if scan:
            # text of a proofread book scan: one printed line per row, with running page headers
            rows = [re.sub(r'[ \t\u00a0]+', ' ', l).strip() for l in p['rendered'].split('\n')]
            rows = [l for l in rows if l and not re.fullmatch(r'[०-९0-9 ]+', l) and 'रत्नाकरे' not in l and 'भागः' not in l and 'भाग:' not in l]
            k = next((i for i, l in enumerate(rows) if '॥' in l or '।' in l), 0)
            lines = [l.replace('।।', '॥') for l in rows[k:] if norm(l) != norm(core)]
            vs = verses(lines, False)
        else:
            vs = verses(lines)
        # drop a heading that only repeats the title
        while vs and '\n' not in vs[0] and len(vs[0]) < 90 and norm(title)[:8] in norm(vs[0]) and vs[0].count('।') + vs[0].count('॥') <= 4 and not re.search(r'[०-९]', vs[0]): vs.pop(0)
        vs = [v for v in vs if DEV.search(v)]
        vs = [re.sub(r'[ \t]+', ' ', re.sub(r'\([A-Za-z ,.;-]+\)|[\[\]*_#<>]', '', v)).strip() for v in vs]
        vs = [v for v in vs if DEV.search(v)]
        body = '\n'.join(vs)
        if len(re.findall(r'=|[A-Za-z]{4,}', body)) > 1: skip('leftover markup', title); continue
        dev = len(DEV.findall(body)); other = len(re.findall(r'[A-Za-z]', body))
        if dev < 250: skip('too short', title); continue
        if other > dev * 0.08: skip('mixed with other languages', title); continue
        if body.count('॥') + body.count('।') < 4: skip('not verse text', title); continue
        if len(body) > 90000: skip('too long', title); continue
        if len(vs) < 2: skip('unstructured', title); continue
        if norm(core) in have: skip('already in library', title); continue
        have.add(norm(core))
        tdeva = re.sub(r'\s+', ' ', core).strip()
        tlat = latin(tdeva)
        if not re.search(r'[A-Za-z]{3}', tlat): skip('title', title); continue
        slug = re.sub(r'[^a-z0-9]+', '-', tlat.lower()).strip('-')[:60].strip('-') or 'text'
        s2, k = slug, 2
        while s2 in used_slugs: s2 = f'{slug}-{k}'; k += 1
        used_slugs.add(s2)
        deity, kind = classify(tdeva, wt)
        if kind == 'other' and (len(vs) > 120 or deity == 'other'): skip('not a hymn', title); continue
        cat = 'sahasranama' if kind == 'sahasranama' else 'ashtottara' if kind == 'ashtottara' else 'stotra'
        it = {'id': 'ws-' + s2, 'cat': cat, 'kind': kind, 'title': tlat, 'titleDeva': tdeva, 'deity': deity, 'review': True, 'n': len(vs), 'src': 'ws'}
        doc = dict(it); 
        if author: doc['author'] = author
        doc['url'] = 'https://sa.wikisource.org/wiki/' + urllib.parse.quote(title.replace(' ', '_'))
        doc['rev'] = p['rev']
        doc['sections'] = [{'d': vs}]
        json.dump(doc, open(os.path.join(outdir, it['id'] + '.json'), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
        items.append(it)
    items.sort(key=lambda i: i['id'])
    index['items'] = base + items
    index['wikisource'] = {'count': len(items), 'license': 'CC BY-SA 4.0', 'site': 'https://sa.wikisource.org'}
    json.dump(index, open(idx_path, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    print('added', len(items), '| skipped', {k: len(v) for k, v in skipped.items()})
    return items, skipped

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
