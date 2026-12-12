// JAMJAM Liner "Snow Liner" Nagano <-> Hakuba (run by JamJam Express, sold by Nihon Youth Travel).
// Source: jamjamliner.jp/nagano_ski/ and /ski_nagano/ (bus pages SL651-SL658), checked 2026-12-12.
// Arrival times are published as approximate ("頃着").
window.JAMJAM = {
  period: ['2026-12-19', '2027-03-14'], fare: 3000, deadline: '06:00', checked: '2026-12-12',
  stops: {
    nagano: { zh: '長野站東口', ja: '長野駅東口', en: 'Nagano Sta. (East exit)' },
    h47: { zh: '白馬47', ja: '白馬47', en: 'Hakuba47' },
    happo: { zh: '白馬八方巴士總站', ja: '八方バスターミナル', en: 'Hakuba Happo Bus Terminal' },
    gondola: { zh: '白馬岩岳（岩岳纜車站）', ja: '岩岳ゴンドラ', en: 'Hakuba Iwatake (gondola)' },
    tsugaikeA: { zh: '栂池高原（A 中央停車場）', ja: '栂池高原A（中央駐車場）', en: 'Tsugaike Kogen (A, Central Parking Lot)' }
  },
  dirs: [
    { id: 'down', stops: ['nagano', 'h47', 'happo', 'gondola', 'tsugaikeA'], link: 'https://jamjamliner.jp/nagano_ski/',
      buses: [{ no: 'SL652', t: ['9:40', '10:55', '11:10', '11:20', '11:30'] }, { no: 'SL654', t: ['12:40', '13:55', '14:10', '14:20', '14:30'] },
              { no: 'SL656', t: ['17:40', '18:55', '19:10', '19:20', '19:30'] }, { no: 'SL658', t: ['19:40', '20:55', '21:10', '21:20', '21:30'] }] },
    { id: 'up', stops: ['tsugaikeA', 'gondola', 'happo', 'h47', 'nagano'], link: 'https://jamjamliner.jp/ski_nagano/',
      buses: [{ no: 'SL651', t: ['7:00', '7:10', '7:20', '7:35', '8:50'] }, { no: 'SL653', t: ['10:00', '10:10', '10:20', '10:35', '11:50'] },
              { no: 'SL655', t: ['15:00', '15:10', '15:20', '15:35', '16:50'] }, { no: 'SL657', t: ['16:00', '16:10', '16:20', '16:35', '17:50'] }] }
  ]
};
