"""Build assets/express.js (Alpico Nagano <-> Hakuba express bus, winter timetable).

usage: python3 tools/alpico_extract.py winter_tt.pdf winter.json
       python3 tools/alpico_build.py winter.json assets/express.js

Bus types come from the PDF's text colours: green = reservation required (予約制),
blue = direct Nagano Sta. East exit <-> Hakuba Happo Bus Terminal, no reservation,
black = stopping service, no reservation. Column numbers below were read from the
PDF header (bus numbers and colours) and must be re-checked when the PDF changes.
"""
import json, sys

SRC = json.load(open(sys.argv[1], encoding='utf-8'))
STOPS = {  # key: (match of the PDF's English name, ja, zh, en)
    'metro':   ('Hotel Metropolitan', 'ホテルメトロポリタン長野', 'Hotel Metropolitan 長野', 'Hotel Metropolitan Nagano'),
    'nagano':  ('Nagano Sta.', '長野駅東口', '長野站東口', 'Nagano Sta. (East exit)'),
    'senmi':   ('Senmi', '千見', '千見', 'Senmi'),
    'miasa':   ('Miasa', '美麻ぽかぽかランド前', '美麻 Pokapoka Land', 'Miasa Pokapokaland'),
    'sansan':  ('Sansanpark', 'サンサンパーク白馬', 'Sansan Park 白馬', 'Sansanpark Hakuba'),
    'escal':   ('Goryu Escal', '五竜エスカルプラザ', '五龍 Escal Plaza', 'Goryu Escal Plaza'),
    'goryu':   ('Hakuba Goryu', '白馬五竜', '白馬五龍', 'Hakuba Goryu'),
    'sta':     ('Hakuba Sta.', '白馬駅前', 'JR 白馬站', 'Hakuba Sta.'),
    'snowpeak':('Snow Peak', 'スノーピークランドステーション白馬', 'Snow Peak LAND STATION 白馬', 'Snow Peak LAND STATION HAKUBA'),
    'happo':   ('Hakuba Happo Bus', '白馬八方バスターミナル', '白馬八方巴士總站', 'Hakuba Happo Bus Terminal'),
    'iwatake': ('Hakuba Iwatake', '白馬岩岳マウンテンリゾート', '白馬岩岳滑雪場', 'Hakuba Iwatake Mountain Resort'),
    'shinden': ('Iwatake Shinden', '岩岳新田', '岩岳新田', 'Iwatake Shinden'),
    'kirikubo':('Kirikubo', '特急切久保', '切久保', 'Kirikubo'),
    'ochikura':('Ochikura', '特急落倉', '落倉', 'Ochikura'),
    'tsugaike':('Tsugaike Kogen', '栂池高原', '栂池高原', 'Tsugaike Kogen'),
    'norikura':('Hakuba Norikura', '白馬乗鞍', '白馬乘鞍', 'Hakuba Norikura'),
    'cortina': ('Hakuba Cortina', '白馬コルチナ', '白馬 Cortina', 'Hakuba Cortina'),
    'zenkoji': ('Zenkoji Daimon', '善光寺大門', '善光寺大門', 'Zenkoji Daimon'),
}
# Column -> (type, bus number). r = reservation required, d = direct (no reservation),
# n = no reservation (stopping service), s = reservation + specific days only.
TYPES = {
    'down': {0: ('r', '24851'), 1: ('r', '24801'), 3: ('r', '24803'), 5: ('r', '24805'), 7: ('r', '24807'), 8: ('r', '24809'),
             10: ('r', '24811'), 12: ('r', '24813'), 15: ('r', '24815'), 18: ('r', '24817'), 21: ('r', '24819'), 26: ('r', '24821'),
             23: ('n', ''), 24: ('n', '')},
    'up':   {0: ('s', '24852'), 2: ('r', '24804'), 4: ('r', '24806'), 6: ('r', '24808'), 9: ('r', '24810'), 12: ('r', '24812'),
             14: ('r', '24814'), 16: ('r', '24816'), 17: ('r', '24818'), 19: ('r', '24820'), 20: ('r', '24822'), 21: ('r', '24854'),
             22: ('r', '24824')},
}
# Which stops only allow boarding (1) or alighting (2), per direction (from the PDF's 乗/降 marks).
BOARD_ONLY = {'down': {'metro', 'nagano'}, 'up': {'cortina', 'norikura', 'tsugaike', 'ochikura', 'kirikubo', 'shinden', 'iwatake', 'happo', 'snowpeak', 'sta', 'goryu', 'escal', 'sansan'}}
ALIGHT_ONLY = {'down': {'sansan', 'escal', 'goryu', 'sta', 'snowpeak', 'happo', 'iwatake', 'shinden', 'kirikubo', 'ochikura', 'tsugaike', 'norikura', 'cortina'}, 'up': {'nagano', 'zenkoji'}}

def key_for(en):
    for k, v in STOPS.items():
        if en.startswith(v[0]): return k
    return None

def fmt(v):
    if v is None or v in ('…', '↓', '|', '||'): return None
    assert v.isdigit() and len(v) in (3, 4), v
    return v[:-2] + ':' + v[-2:]

out = {'stops': {k: {'ja': v[1], 'zh': v[2], 'en': v[3]} for k, v in STOPS.items()}, 'dirs': []}
for d in ('down', 'up'):
    rows = [(key_for(r['en']), r['cells']) for r in SRC[d] if r['en'] and key_for(r['en'])]
    stops = [k for k, _ in rows]
    ncols = len(rows[0][1])
    buses = []
    for c in range(ncols):
        times = [fmt(cells[c]) for _, cells in rows]
        if not any(times): continue
        typ, no = TYPES[d].get(c, ('d', ''))
        if typ == 'd':  # direct buses only serve Nagano Sta. East exit and Happo
            served = {s for s, t in zip(stops, times) if t}
            assert served == {'nagano', 'happo'}, (d, c, served)
        buses.append({'type': typ, 'no': no, 't': times})
    flags = [1 if s in BOARD_ONLY[d] else 2 if s in ALIGHT_ONLY[d] else 0 for s in stops]
    out['dirs'].append({'id': d, 'stops': stops, 'flags': flags, 'buses': buses})
    print(d, len(buses), 'buses', sum(1 for b in buses for t in b['t'] if t), 'times',
          {t: sum(1 for b in buses if b['type'] == t) for t in 'rdns'})

out['period'] = ['2026-12-12', '2027-03-26']
out['edition'] = '2026-10-31'
# One-way adult fares from Nagano (Metropolitan / Nagano Sta. East exit), fare table revised 2025-12-13.
out['fares'] = [[['senmi'], 1600], [['miasa'], 1700], [['sansan'], 2600],
                [['escal', 'goryu', 'sta', 'snowpeak', 'happo', 'shinden', 'iwatake', 'kirikubo'], 3500],
                [['ochikura', 'tsugaike', 'norikura', 'cortina'], 3800]]
out['links'] = {'reserve': 'https://www.highwaybus.com/gp/reservation/rsvPlanList?lineId=248',
                'official': 'https://www.alpico.co.jp/traffic/express/nagano_hakuba/',
                'english': 'https://www.alpico.co.jp/en/'}
open(sys.argv[2], 'w', encoding='utf-8').write('window.EXPRESS = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
