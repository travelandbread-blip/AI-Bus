// JAMJAM Liner "Snow Liner" Nagano <-> Hakuba (run by JamJam Express, sold by Nihon Youth Travel).
// Source: jamjamliner.jp/nagano_ski/ and /ski_nagano/ (bus pages SL651-SL658), checked 2026-12-12.
// Arrival times are published as approximate ("頃着").
// Stop details and maps: jamjamliner.jp/meetmap/meetmap.html (boarding) and downmap.html (alighting), checked 2026-12-12.
// Boarding / alighting: buses to Hakuba take passengers on only at Nagano and set down only at the Hakuba stops;
// buses to Nagano are the reverse (bus pages list 【boarding stops】 ⇒ 【alighting stops】). flags: 1 board only, 2 alight only.
window.JAMJAM = {
  period: ['2026-12-19', '2027-03-14'], fare: 3000, deadline: '06:00', checked: '2026-12-12',
  stops: {
    nagano: { zh: '長野站東口', ja: '長野駅東口', en: 'Nagano Sta. (East exit)', map: 'nagano',
      place: { zh: '長野站東口巴士站：從東口步行約 2 分鐘，在圓環外側的市區道路旁。不是圓環內的 26 號（往白馬）乘車處。',
               ja: '長野駅東口 バス停：東口から徒歩約2分、ロータリー外側の市道沿い。ロータリーの26番のりば（白馬方面行き）ではありません。',
               en: 'Nagano Sta. East Exit bus stop: about 2 min walk from the East exit, on the city road outside the rotary. Not stand 26 (Hakuba-bound) inside the rotary.' } },
    h47: { zh: '白馬47', ja: '白馬47', en: 'Hakuba47', map: 'yukurid',
      place: { zh: '白馬47 基地中心「Euclid（ユークリッド）」', ja: '白馬47 ベースセンター「ユークリッド」', en: 'Hakuba47 base center "Euclid"' } },
    happo: { zh: '白馬八方巴士總站', ja: '八方バスターミナル', en: 'Hakuba Happo Bus Terminal', map: 'happo_information_center',
      place: { zh: '八方資訊中心後方、八方文化會館前（白馬村北城 5732）', ja: '八方インフォメーションセンター裏 八方文化会館前（白馬村北城5732）', en: 'Behind the Happo Information Center, in front of Happo Bunka Kaikan (Hokujo 5732, Hakuba)' } },
    gondola: { zh: '白馬岩岳（岩岳纜車站）', ja: '岩岳ゴンドラ', en: 'Hakuba Iwatake (gondola)', map: 'gondora',
      place: { zh: '岩岳纜車前巴士總站（白馬村北城 12096）', ja: 'ゴンドラ前バスターミナル（白馬村北城12096）', en: 'Bus terminal in front of the Iwatake gondola (Hokujo 12096, Hakuba)' } },
    tsugaikeA: { zh: '栂池高原（A 中央停車場）', ja: '栂池高原A（中央駐車場）', en: 'Tsugaike Kogen (A, Central Parking Lot)', map: 'tsugaikeA_winter',
      place: { zh: '中央停車場（親之原停車場）巴士站：縣道 433 號旁、栂池會館對面。不是栂池會館前圓環內的 Alpico 巴士站。',
               ja: '中央駐車場（親の原駐車場）バス停：県道433号沿い、栂池会館向かい。栂池会館前ロータリー内のバス停（アルピコ交通）ではありません。',
               en: 'Central Parking Lot (Oyanohara) bus stop: on Prefectural Road 433, opposite Tsugaike Kaikan. Not the Alpico stop inside the Tsugaike Kaikan rotary.' } }
  },
  dirs: [
    { id: 'down', stops: ['nagano', 'h47', 'happo', 'gondola', 'tsugaikeA'], link: 'https://jamjamliner.jp/nagano_ski/', flags: [1, 2, 2, 2, 2],
      buses: [{ no: 'SL652', t: ['9:40', '10:55', '11:10', '11:20', '11:30'] }, { no: 'SL654', t: ['12:40', '13:55', '14:10', '14:20', '14:30'] },
              { no: 'SL656', t: ['17:40', '18:55', '19:10', '19:20', '19:30'] }, { no: 'SL658', t: ['19:40', '20:55', '21:10', '21:20', '21:30'] }] },
    { id: 'up', stops: ['tsugaikeA', 'gondola', 'happo', 'h47', 'nagano'], link: 'https://jamjamliner.jp/ski_nagano/', flags: [1, 1, 1, 1, 2],
      buses: [{ no: 'SL651', t: ['7:00', '7:10', '7:20', '7:35', '8:50'] }, { no: 'SL653', t: ['10:00', '10:10', '10:20', '10:35', '11:50'] },
              { no: 'SL655', t: ['15:00', '15:10', '15:20', '15:35', '16:50'] }, { no: 'SL657', t: ['16:00', '16:10', '16:20', '16:35', '17:50'] }] }
  ]
};
// Each bus's own booking page, e.g. SL652 -> https://jamjamliner.jp/nagano_ski/SL00652_74.html
window.JAMJAM.dirs.forEach(function (d) { d.buses.forEach(function (b) { b.book = d.link + 'SL00' + b.no.slice(2) + '_74.html'; }); });
window.JAMJAM.mapUrl = function (id, alight) {
  return 'https://jamjamliner.jp/meetmap/' + (alight ? 'downmap.html?MEETMAP=' + id : 'meetmap.html?MEETMAP=' + id + '&DEPHOME=');
};
