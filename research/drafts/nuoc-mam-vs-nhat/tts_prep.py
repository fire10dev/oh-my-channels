# tts_prep.py: beats.json -> build/lines.json (mỗi câu 1 dòng, chữ đã phiên âm cho VieNeu)
import json, re
SAY = {r'\bsushi\b': 'su si', r'\bmiso\b': 'mi sô', r'\bsake\b': 'sa kê', r'\bnatto\b': 'nát tô', r'\bKoji\b': 'Cô di',
       r'\bkioke\b': 'ki ô kê', r'\bKioke\b': 'Ki ô kê', r'\bHonjozo\b': 'Hôn giô dô', r'\bMarudaizu\b': 'Ma ru đai du',
       r'\bWashoku\b': 'Oa sô cu', r'\bUNESCO\b': 'U nét xcô', r'\b2013\b': 'hai nghìn không trăm mười ba'}
def say(t):
    for k, v in SAY.items(): t = re.sub(k, v, t, flags=0)
    return t
beats = json.load(open('beats.json')); lines = []
for b in beats:
    for s in b['say']:
        for sent in re.findall(r'[^.?!]+[.?!]?', s):
            sent = sent.strip()
            if sent: lines.append({'i': len(lines), 'beat': b['id'], 'voice': 'MN', 'preset': 'Thiện Minh', 'show': sent, 'text': say(sent)})
json.dump(lines, open('build/lines.json', 'w'), ensure_ascii=False, indent=0)
print(len(lines), 'câu'); print([l['text'] for l in lines if l['text'] != l['show']][:20])
