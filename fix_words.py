#!/usr/bin/env python3
"""Manual corrections to words_refined.json where whisper's early token timestamps pulled a word
into the previous VAD chunk (verified against the energy contour of voice_src.wav):
  * opening lines start at 1.08 s (soft breath before the first word is not speech)
  * «Глоток.» sits at 22.62–23.23, «Он открывает глаза:» at 24.13–25.22
  * «верят.» closes the 55.02–56.31 chunk; «Он притворялся…» starts at 56.92
  * «получил „не выдумывай“.» is 64.75–65.40; «Он спасал…» 66.47–68.98
  * final line: «На фото — вся семья.» 73.36–74.34; «В углу — пустая» 75.30–75.78;
    «бутылка, которую он больше» 76.53–78.02; «не открывал.» 78.44–79.43
"""
import json, re
W = json.load(open('words_refined.json', encoding='utf-8'))
VOW = set('аеёиоуыэюя')

def weight(w):
    n = w.lower().replace('ё', 'е')
    return 0.55 + sum(1 for c in n if c in VOW) + 0.07 * len(n)

def place(i, j, a, b):
    ws = [weight(W[k]['w']) for k in range(i, j)]
    tot = sum(ws); t = a
    for k in range(i, j):
        d = (b - a) * ws[k - i] / tot
        W[k]['s'] = round(t, 3); W[k]['e'] = round(t + d, 3); t += d

def find(phrase, start=0):
    ws = phrase.split()
    for i in range(start, len(W) - len(ws) + 1):
        if all(W[i + k]['w'].lower().strip('.,:;!?»«—') == ws[k].lower().strip('.,:;!?»«—') for k in range(len(ws))):
            return i
    raise SystemExit('not found: ' + phrase)

# 1) opening
i0 = find('Он вернулся в четыре года спасти сестру.', 0)
place(i0, i0 + 7, 1.08, 4.114)
# 2) «Глоток.» / «Он открывает глаза:»
g = find('Глоток.', 0); place(g, g + 1, 22.62, 23.23)
o = find('Он открывает глаза:', 0); place(o, o + 3, 24.131, 25.216)
# 3) «верят.»
v = find('четырёхлетним не верят.', 0); place(v, v + 3, 55.024, 56.31)
p = find('Он притворялся ребёнком, ждал момента.', 0); place(p, p + 5, 56.918, 59.088)
# 4) «получил «не выдумывай».»
q = find('получил «не выдумывай».', 0); place(q, q + 3, 64.751, 65.40)
s = find('Он спасал не словами, а', 0); place(s, s + 5, 66.472, 67.981)
pr = find('присутствием.', 0); place(pr, pr + 1, 68.251, 68.984)
# 5) final line
f = find('На фото — вся семья.', 0); place(f, f + 5, 73.364, 74.341)
u = find('В углу — пустая', 0); place(u, u + 4, 75.301, 75.78)
b = find('бутылка, которую он больше', 0); place(b, b + 4, 76.534, 78.018)
n = find('не открывал.', 0); place(n, n + 2, 78.44, 79.43)
# sanity: monotonic
for k in range(1, len(W)):
    assert W[k]['s'] >= W[k - 1]['e'] - 0.031, (k, W[k - 1], W[k])
    assert W[k]['e'] > W[k]['s']
json.dump(W, open('words_refined.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('patched; span', W[0]['s'], W[-1]['e'], 'words', len(W))
