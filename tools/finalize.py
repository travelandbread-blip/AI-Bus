"""Merge parsed timetable (raw.json) with route metadata and Chinese names -> assets/data.js"""
import json, sys, os
here = os.path.dirname(os.path.abspath(__file__))
raw = json.load(open(sys.argv[1]))
zh = json.load(open(os.path.join(here, 'zh.json'), encoding='utf-8'))
areas = json.load(open(os.path.join(here, 'areas.json'), encoding='utf-8'))
area_of = {n: a for a, names in areas.items() if not a.startswith('_') for n in names}
for s in raw['stops']:
    s['zh'] = zh.get(s['en'], s['ja'] or s['en'])
    s['a'] = area_of.get(s['en'], 'other')
    if s['a'] == 'other': print('WARN no area:', s['en'])
ski_order = [next(i for i, s in enumerate(raw['stops']) if s['en'] == n) for n in areas['ski']]

FREE_NOTE = True
def R(id, color, zh_, en, period, phone, cat, subs, fare=None, notes=None):
    return dict(id=id, color=color, zh=zh_, en=en, period=period, phone=phone, cat=cat, subs=subs, fare=fare, notes=notes or [])
def S(id, zh_, en, period=None): return dict(id=id, zh=zh_, en=en, period=period)

routes = [
 R('V', '#2f8aa0', '前往各滑雪場（白馬谷接駁巴士）', 'Bound for all ski resorts', ['2026-12-14', '2027-03-26'],
   ['0261-72-3155（Japanese only / 日本語のみ）'], 'paid',
   [S('V1', '八方 ↔ 爺岳', 'Happo ↔ Jigatake', ['2026-12-26', '2027-03-14']),
    S('V2', 'Cortina ↔ 白馬五龍', 'Cortina ↔ Hakuba GORYU', ['2026-12-14', '2027-03-26'])],
   fare={'zh': '大人 ¥1,000／兒童 ¥500（持白馬谷全山共通季票／全山共通纜車券者免費；車上不收現金，請線上付款或感應付款）',
         'en': 'Adults ¥1,000 / Children ¥500 (free with Hakuba Valley All-Mountain Season Pass / Lift Pass; no cash on board — pay online or tap to pay)'},
   notes=[{'zh': 'V2：各班次行駛日期不同（2026/12/14～2027/3/26 之間），日期寫在時刻表的班次編號下方；選擇日期後，不行駛的班次會變淡。',
           'en': 'V2: services run on different dates (between 2026/12/14 and 2027/3/26); each one’s dates are shown under its number in the timetable. Services not running on the chosen date are greyed out.'},
          {'zh': 'V2 第 1、2 班（南行）由 JR 白馬站發車，經八方巴士總站前往八方名木山雪道。',
           'en': 'V2 southbound services 1 & 2 depart JR Hakuba Sta. and stop at Happo Bus Terminal en route to Happo Nakiyama Slope.'}]),
 R('N', '#a3733f', '前往白馬乘鞍溫泉滑雪場', 'Bound for Hakuba Norikura Onsen Snow Resort', ['2026-12-26', '2027-02-28'],
   ['0261-82-2821'], 'free', [S('N1', 'Echoland 發，經八方', 'From Echoland via Happo')]),
 R('T', '#3fb3d9', '前往栂池山岳度假村', 'Bound for Tsugaike Mountain Resort', ['2026-12-18', '2027-03-28'],
   ['T1/T2: 0261-72-3280', 'T3: 050-1809-2606', 'Lost & Found / 失物・忘れ物: 050-1809-2606'], 'free',
   [S('T1', '美空野發，經 Echoland・八方・落倉', 'From Misorano via Echoland・Happo・Ochikura'),
    S('T2', '八方（纜車）發，經和田野・八方・落倉', 'From Happo (Gondola) via Wadano・Happo・Ochikura'),
    S('T3', '八方（咲花）發，經和田野・八方・落倉', 'From Happo (Sakka) via Wadano・Happo・Ochikura')]),
 R('E', '#4f86b5', '前往白馬岩岳滑雪場 & 白馬八方尾根滑雪場', 'Bound for Hakuba Iwatake Snow Field & Hakuba Happo-One Snow Resort', ['2026-12-18', '2027-03-28'],
   ['0261-72-3280', 'Lost & Found / 失物・忘れ物: 0261-72-3066'], 'free',
   [S('E1', 'Echoland 發，經瑞穗・八方', 'From Echoland via Mizuho・Happo'),
    S('E2', '美空野發，經八方口・八方', 'From Misorano via Happo-guchi・Happo'),
    S('E3', '蕨平發，經 JR 白馬站・八方口・八方', 'From Warabidaira via JR Hakuba・Happo-guchi・Happo'),
    S('E4', '岩岳發，經岩岳地區・八方・和田野', 'From Iwatake via Iwatake area・Happo・Wadano')],
   notes=[{'zh': 'E2：Courtyard by Marriott、Oak Forest 站僅限前往岩岳的乘客搭乘。', 'en': 'E2: Courtyard by Marriott & Hotel Oak Forest stops are for Iwatake travelers only.'}]),
 R('I', '#66768c', '前往白馬岩岳滑雪場', 'Bound for Hakuba Iwatake Snow Field', ['2026-12-18', '2027-03-28'],
   ['I1: 0261-72-3280', 'I2/I3: 0261-72-2474'], 'free',
   [S('I1', '八方（咲花）發，經和田野', 'From Happo (Sakka) via Wadano'),
    S('I2', '八方發（僅第 1 班由栂池發）', 'From Happo (from Tsugaike for the first bus)'),
    S('I3', '和田野發，經岩岳地區', 'From Wadano via Iwatake Area')],
   notes=[{'zh': 'I3：Rakuten STAY VILLA 白馬站自 1 月中旬起停靠。', 'en': 'I3: Rakuten STAY VILLA Hakuba stop from mid January.'}]),
 R('H', '#2d4f9e', '前往白馬八方尾根滑雪場', 'Bound for Hakuba Happo-One Snow Resort', ['2026-12-19', '2027-03-28'],
   ['0261-72-7872', 'Lost & Found / 失物・忘れ物: 0261-72-3066'], 'free',
   [S('H1', '八方尾根循環巴士（順時針）', 'Happo-One Snow Resort Loop Bus (Clockwise)'),
    S('H2', '八方尾根循環巴士（逆時針）', 'Happo-One Snow Resort Loop Bus (Counterclockwise)'),
    S('H3', '美空野發，經 Echoland・八方', 'From Misorano via Echoland・Happo')]),
 R('R', '#5fb544', '前往 White Resort 白馬佐野坂 & 鹿島槍滑雪場', 'Bound for White Resort HAKUBA SANOSAKA & Kashimayari Ski Resort Family Park', ['2026-12-19', '2027-03-22'],
   ['佐野坂 Sanosaka: 0261-75-2452', '鹿島槍 Kashimayari: 0261-23-1231'], 'free',
   [S('R1', '美空野發，經 Echoland・佐野坂', 'From Misorano via Echoland・Sanosaka'),
    S('R2', '蕨平發，經八方口・瑞穗・Echoland・美空野・佐野坂', 'From Warabidaira via Happo-guchi・Mizuho・Echoland・Misorano・Sanosaka')]),
 R('F', '#ec7f86', '前往 Hakuba47 山岳度假村', 'Bound for Hakuba47 Mountain Resort', ['2026-12-19', '2027-03-31'],
   ['0261-75-3533'], 'free',
   [S('F1', '美空野發', 'From Misorano'), S('F2', '美空野發，經 Echoland・飯森地區', 'From Misorano via Echoland・Iimori Area'),
    S('F3', '八方口發，經瑞穗・Echoland・美空野', 'From Happo-guchi via Mizuho・Echoland・Misorano'), S('F4', '八方發', 'From Happo'),
    S('F5', '和田野發，經八方', 'From Wadano via Happo'), S('F6', '蕨平發，經 JR 白馬站・和田野', 'From Warabidaira via JR Hakuba・Wadano')],
   notes=[{'zh': '只標示起點發車時間，中途站請依發車時間提早候車；停靠順序可能變動。', 'en': 'Only the first departure time is shown; wait at each stop based on it. The order of stops may vary.'}]),
 R('G', '#d23f87', '前往 ABLE 白馬五龍', 'Bound for ABLE Hakuba GORYU', ['2026-12-19', '2027-03-31'],
   ['0261-75-2101'], 'free',
   [S('G1', '蕨平發，經八方口・五龍地區', 'From Warabidaira via Happo-guchi・Goryu Area'), S('G2', '美空野發，經 Echoland', 'From Misorano via Echoland'),
    S('G3', '八方發，經和田野・美空野', 'From Happo via Wadano・Misorano'), S('G4', '和田野發，經八方・美空野', 'From Wadano via Happo・Misorano'),
    S('G5', '八方發，經瑞穗・Echoland・美空野', 'From Happo via Mizuho・Echoland・Misorano'), S('G6', '美空野發，經 Echoland', 'From Misorano via Echoland'),
    S('G7', '五龍地區發', 'From Goryu Area'), S('G8', '和田野發，經瑞穗・Echoland・飯森地區', 'From Wadano via Mizuho・Echoland・Iimori Area'),
    S('G9', '大町溫泉鄉發', 'From Omachi Onsenkyo')],
   notes=[{'zh': '只標示起點發車時間，中途站請依發車時間提早候車。', 'en': 'Only the first departure time is shown; wait at each stop based on it.'}]),
 R('L', '#e23b3f', '前往 ABLE 白馬五龍 & Hakuba47（三角接駁）', 'Bound for ABLE Hakuba GORYU & Hakuba47 Mountain Resort', ['2026-12-19', '2027-03-31'],
   ['Hakuba47: 0261-75-3533', 'ABLE Hakuba GORYU: 0261-75-2101'], 'free',
   [S('L1', 'Hakuba47 & 五龍三角接駁巴士', 'Hakuba47 & ABLE Hakuba GORYU Triangle Shuttle Bus')]),
 R('O', '#b5c400', '前往鹿島槍滑雪場 & 爺岳滑雪場', 'Bound for Kashimayari Ski Resort Family Park & Jigatake Snow Resort', ['2026-12-12', '2027-03-22'],
   ['0261-23-1231'], 'free',
   [S('O1', 'JR 信濃大町站發，經大町溫泉鄉・爺岳', 'From JR Shinano Omachi Sta. via Omachi Onsenkyo・Jigatake')],
   notes=[{'zh': '大町溫泉鄉停靠三處：立山王子飯店別館旁、Alpine Route 飯店、黑部 View 飯店。', 'en': 'In the Omachi Onsen area, the bus stops at three locations: next to the Tateyama Prince Hotel Annex, at the Alpine Route Hotel, and at the Kurobe View Hotel.'}]),
 R('GO', '#97ad3c', '大町 ↔ 白馬 Gurutto 巴士（大町白馬社區滑雪接駁）', 'Omachi ↔ Hakuba Gurutto Bus (Omachi-Hakuba Community Ski Shuttle)', ['2026-12-26', '2027-02-21'],
   ['0261-22-0190'], 'free', [S('GO', '大町溫泉鄉 ↔ 白馬', 'Between Omachi Onsenkyo and Hakuba')]),
 R('KN', '#c3a046', '小谷 ↔ 白馬「粉雪」夜間巴士', 'Otari ↔ Hakuba "Konayuki" Night Bus', ['2026-12-19', '2027-02-21'],
   ['0261-85-4150'], 'night', [S('KN', '小谷 ↔ 白馬八方', 'Between Otari and Hakuba Happo')],
   fare={'zh': '大人 ¥500／兒童 ¥250', 'en': 'Adults ¥500 / Children ¥250'}),
 R('HAS', '#e2722f', '白馬 Après-ski 接駁', 'Hakuba Après-ski Shuttle', ['2026-12-18', '2027-02-28'],
   ['0261-75-7898（No English / 英語不可, 9:00–18:00）'], 'night', [S('HAS', '白馬八方 ↔ Echoland', 'Between Hakuba Happo ↔ Echoland')],
   fare={'zh': '大人、兒童皆 ¥500', 'en': 'Adult / Children ¥500 each'},
   notes=[{'zh': '16:00～23:00 兩台小巴持續來回，約每 10 分鐘一班（無固定時刻表）。', 'en': '16:00–23:00 continuous shuttle with 2 minibuses, about every 10 minutes (no fixed timetable).'}]),
]
has_stops = [i for i, s in enumerate(raw['stops']) if s['en'] in ('Hakuba Happo Bus Terminal', 'Echoland (SPICY)')]
freq = [dict(l='HAS', s='HAS', stops=has_stops, from_='16:00', to='23:00', every=10)]
taxi = [
 dict(zh='Alpico 計程車', en='Alpico Taxi', area='大町 / Omachi', tel='0261-23-2323'),
 dict(zh='Alpico 計程車', en='Alpico Taxi', area='白馬 / Hakuba', tel='0261-72-2236'),
 dict(zh='Alps 第一交通', en='Alps Daiichi Kotsu', area='HAKUBA VALLEY', tel='0261-22-2121'),
 dict(zh='JAMJAM 計程車', en='JAMJAM Taxi', area='HAKUBA VALLEY', tel='0261-85-2899'),
 dict(zh='小谷觀光計程車', en='Otari Kanko Taxi', area='小谷 / Otari', tel='0261-82-2045（Japanese only / 日本語のみ）'),
]
ja = json.load(open(os.path.join(here, 'ja.json'), encoding='utf-8'))
for r in routes:
    r['ja'] = ja['routes'][r['id']]
    for sb in r['subs']: sb['ja'] = ja['subs'][sb['id']]
    if r['fare']: r['fare']['ja'] = ja['fares'][r['id']]
    for n, txt in zip(r['notes'], ja['notes'].get(r['id'], [])): n['ja'] = txt
    assert all('ja' in n for n in r['notes']), r['id']
for x, name in zip(taxi, ja['taxi']): x['ja'] = name
for g in raw['groups']:
    for c in g['cols']: c.pop('tr', None)
hub_names = ['Echoland (SPICY)', 'Echoland Main Str.', 'Hakuba Happo Bus Terminal', 'JR Hakuba Sta.']
hub_order = [next(i for i, s in enumerate(raw['stops']) if s['en'] == n) for n in hub_names]
out = dict(version='2026-27 v2', skiOrder=ski_order, hubOrder=hub_order, areas=[dict(id=a[0], zh=a[1], en=a[2], ja=ja['areas'][a[0]]) for a in areas['_areas']], stops=raw['stops'], routes=routes, trips=raw['trips'], groups=raw['groups'], freq=freq, taxi=taxi,
           v2days=dict(M=[['2026-12-23', '2027-03-08']], S=[['2026-12-14', '2026-12-22'], ['2027-03-09', '2027-03-20']], L=[['2027-03-21', '2027-03-26']]))
s = json.dumps(out, ensure_ascii=False, separators=(',', ':')).replace('"from_"', '"from"')
open(sys.argv[2], 'w', encoding='utf-8').write('/* Hakuba Valley Shuttle Bus 2026-27 timetable data (generated by tools/finalize.py) */\nwindow.TT=' + s + ';\n')
print('wrote', len(s), 'bytes')
