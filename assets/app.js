(function () {
  'use strict';
  var TT = window.TT;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // ---------- i18n ----------
  var I18N = {
    zh: {
      credit: '關於我們',
      intro: '這個免費的巴士時刻表查詢工具，由日本長野的在地旅遊公司「長野玩家・旅行麵包 Travel and Bread」製作，希望幫助大家在白馬移動得更輕鬆。',
      hope: '祝大家在白馬玩得開心！',
      dev: '由 Travel and Bread 開發',
      showMore: '顯示其餘 {n} 班 ▾',
      about: '關於更多 Travel & Bread →',
      title: '白馬滑雪接駁巴士時刻表｜長野⇄白馬高速巴士', subtitle: '白馬谷接駁巴士・長野⇄白馬高速巴士 2026-27・轉乘查詢',
      tabPlan: '路線查詢', tabLines: '各路線時刻表', tabInfo: '票價・資訊', tabExpress: '長野⇄白馬',
      from: '上車站', to: '下車站', date: '日期', departAfter: '出發時間（之後）', allDay: '顯示全天',
      choose: '— 請選擇車站 —', now: '現在', arrS: '到', depS: '發', skiPick: '點選下方站點設為：', hubLbl: '主要站點', skiLbl2: '⛷ 滑雪場', skiFrom: '上車站', skiTo: '下車站', tagFrom: '上車', tagTo: '下車', skiGroup: '⛷ 滑雪場', skiTag: '滑雪場', direct: '直達班次', transfer: '轉乘方案', freq: '循環接駁',
      noResult: '這一天沒有符合條件的班次。', pickBoth: '請選擇上車站與下車站。', same: '上車站與下車站相同。',
      noService: '這一天沒有行駛中的路線（運行期間約為 2026/12/12～2027/3/31）。',
      board: '上車', alight: '下車', min: '分', xferAt: '在此轉乘，等候 {m} 分',
      approx: '起點發車', approxTip: '本站時刻未公布，顯示的是起點發車時間，請提早候車。',
      directTag: '直達', xferTag: '轉乘 1 次', every: '約每 {n} 分鐘一班 {a}～{b}',
      freeRule: '免費滑雪場接駁巴士只能在「住宿附近的站點」和「滑雪場」之間搭乘，不能轉乘其他免費接駁巴士。',
      freeTag: '免費接駁', paidTag: '付費',
      freeNote: '標示「免費接駁」的班次：只能在住宿附近的站點和滑雪場之間搭乘，不能轉乘其他免費接駁巴士。',
      xferNote: '轉乘方案都會搭配一段付費巴士（V 線或 KN 夜間巴士）。',
      noneHint: '找不到班次時：免費接駁巴士只往返「住宿區 ↔ 滑雪場」，可以試著把上車站或下車站改成滑雪場。',
      laterDay: '之後沒有班次了，可勾選「顯示全天」。',
      onlyDate: '只顯示該日期行駛的班次', earlierHidden: '（已隱藏 {n} 個較早的班次）',
      stops: '站', trip: '班', period: '運行期間', phone: '電話', fare: '票價', freeFare: '免費（滑雪場接駁）',
      legend: '說明', lgBoard: '「僅上車」「僅下車」：該班在這站只能上車或只能下車。', lgDown: '「停靠」：會停這站，但沒有公布時間，請依起點發車時間提早候車。', lgNo: '—：不停靠。', cellBoard: '僅上車', cellAlight: '僅下車', cellPass: '停靠',
      v2Legend: 'V2 每個班次的行駛日期不同，日期寫在時刻表的班次編號下方；查詢時會自動只列出當天有開的班次。',
      taxi: '計程車', company: '公司', area: '地區', contact: '聯絡',
      passTitle: '白馬谷全山共通票', passText: '持白馬谷全山共通季票或全山共通纜車券可免費搭乘接駁巴士，上車時請將票卡感應車上或工作人員的讀卡機。使用全山共通纜車券時，僅限滑雪當天免費；即使只搭巴士不滑雪，仍會扣除一天。線上儲值者請出示確認信。',
      catPaid: '付費路線', catFree: '免費滑雪場接駁巴士', catNight: '夜間巴士',
      disclaimer: '※ 時刻表僅供參考，可能因天候、路況或交通壅塞而延誤，請依表定時間提早至站牌候車。可掃描 Hakuba Valley QR code 查看巴士即時位置。',
      source: '資料來源：Hakuba Valley Shuttle Bus 2026-27 New Timetable（v2）。如有變動以官方公告為準。',
      srcLink: 'Hakuba Valley 官方網站 ↗',
      dayOff: '本日不行駛', notRun: '此日期無行駛',
      stopQ: '搜尋站名（中文／日文／英文，可輸入部分文字）', stopQNone: '找不到符合的站名。', jst: '※ 日期、時間及「現在」皆以日本時間計算。', tight: '轉乘時間較緊，下雪或塞車時可能趕不上', longWait: '等待時間較長', longNote: '找不到等候 60 分鐘以內的轉乘，以下是等候較久的方案。', sortLbl: '排序', sortDep: '出發時間', sortArr: '抵達時間', sortDur: '乘車時間', copyLink: '🔗 複製查詢連結', copied: '✓ 已複製連結', noSvc: '這一天沒有行駛中的路線。', seasonStarts: '各路線開始運行日：', goDate: '改查 {d} 的班次 →', seasonOver: '本季運行已結束。', updated: '時刻表資料最後確認：2026/12/11'
    },
    ja: {
      credit: '私たちについて',
      intro: 'この無料のバス時刻表検索ツールは、長野を拠点とする地元の旅行会社 Travel and Bread（長野玩家・旅行麵包）が、白馬での移動をもっと便利にしていただくために制作しました。',
      hope: '白馬での滞在をお楽しみください！',
      dev: '開発：Travel and Bread',
      showMore: '残り {n} 便を表示 ▾',
      about: 'Travel & Bread を詳しく →',
      title: '白馬バレー スキー場シャトルバス時刻表｜長野⇄白馬 高速バス', subtitle: '白馬バレー シャトルバス・長野⇄白馬 高速バス 2026-27・乗換検索',
      tabPlan: '乗換検索', tabLines: '路線別時刻表', tabInfo: '運賃・案内', tabExpress: '長野⇄白馬',
      from: '乗車バス停', to: '降車バス停', date: '日付', departAfter: '出発時刻（以降）', allDay: '終日表示',
      choose: '— バス停を選択 —', now: '現在', arrS: '着', depS: '発', skiPick: '下のバス停をタップして設定：', hubLbl: '主要バス停', skiLbl2: '⛷ スキー場', skiFrom: '乗車', skiTo: '降車', tagFrom: '乗車', tagTo: '降車', skiGroup: '⛷ スキー場', skiTag: 'スキー場', direct: '直通便', transfer: '乗換ルート', freq: '循環シャトル',
      noResult: 'この日は条件に合う便がありません。', pickBoth: '乗車・降車バス停を選択してください。', same: '乗車と降車のバス停が同じです。',
      noService: 'この日は運行している路線がありません（運行期間はおおむね 2026/12/12～2027/3/31）。',
      board: '乗車', alight: '降車', min: '分', xferAt: 'ここで乗換、待ち時間 {m} 分',
      approx: '始発', approxTip: 'このバス停の時刻は未公表のため、始発バス停の発車時刻を表示しています。早めにお待ちください。',
      directTag: '直通', xferTag: '乗換1回', every: '約{n}分間隔 {a}～{b}',
      freeRule: '無料スキー場シャトルバスは「宿泊施設周辺のバス停」と「スキー場」の間のみ利用でき、無料シャトル同士の乗り換えはできません。',
      freeTag: '無料シャトル', paidTag: '有料',
      freeNote: '「無料シャトル」の便は、宿泊施設周辺のバス停とスキー場の間のみ利用でき、他の無料シャトルへの乗り換えはできません。',
      xferNote: '乗換ルートには必ず有料バス（V 線または KN ナイトバス）が含まれます。',
      noneHint: '便が見つからない場合：無料シャトルは「宿泊エリア ↔ スキー場」のみ運行しています。乗車または降車をスキー場にしてお試しください。',
      laterDay: 'これ以降の便はありません。「終日表示」をチェックしてください。',
      onlyDate: '指定日に運行する便のみ表示', earlierHidden: '（それ以前の {n} 便を非表示）',
      stops: '停留所', trip: '便', period: '運行期間', phone: '電話', fare: '運賃', freeFare: '無料（スキー場シャトル）',
      legend: '説明', lgBoard: '「乗車のみ」「降車のみ」：その便はこのバス停で乗車または降車のみ可能です。', lgDown: '「停車」：停車しますが時刻は未掲載です。始発時刻を目安に早めにお待ちください。', lgNo: '—：停車しません。', cellBoard: '乗車のみ', cellAlight: '降車のみ', cellPass: '停車',
      v2Legend: 'V2 は便ごとに運行日が異なります。運行日は時刻表の便番号の下に記載しています。検索では当日運行する便だけを表示します。',
      taxi: 'タクシー', company: '会社', area: 'エリア', contact: '連絡先',
      passTitle: '白馬バレー全山共通券', passText: '白馬バレー全山共通シーズン券または全山共通リフト券をお持ちの方は、シャトルバスを無料でご利用いただけます。ご乗車の際は、車内に設置された端末または係員が持つ端末にシーズン券・リフト券をタッチしてください。全山共通リフト券での無料利用はスキー場を利用する日のみで、バスのみ利用の場合も1日分カウントされます。オンラインでチャージされた方は確認メールをご提示ください。',
      catPaid: '有料路線', catFree: '無料スキー場シャトルバス', catNight: 'ナイトバス',
      disclaimer: '※ 時刻表は目安です。天候や道路状況、交通混雑などにより遅延が発生する場合がございます。各バス停では時刻表に記載された出発時間を目安にお待ちください。Hakuba Valley の QR コードよりバスのリアルタイム位置情報をご確認いただけます。',
      source: '出典：Hakuba Valley Shuttle Bus 2026-27 New Timetable（v2）。変更がある場合は公式発表が優先されます。',
      srcLink: 'Hakuba Valley 公式サイト ↗',
      dayOff: '本日運休', notRun: 'この日は運行しません',
      stopQ: '停留所名で検索（日本語・中文・English、一部でも可）', stopQNone: '該当する停留所はありません。', jst: '※ 日付・時刻・「現在」は日本時間です。', tight: '乗換時間が短めです。雪や渋滞で間に合わない場合があります', longWait: '待ち時間が長めです', longNote: '待ち時間 60 分以内の乗換がないため、待ち時間の長い案を表示しています。', sortLbl: '並び替え', sortDep: '出発時刻', sortArr: '到着時刻', sortDur: '所要時間', copyLink: '🔗 検索リンクをコピー', copied: '✓ コピーしました', noSvc: 'この日は運行している路線がありません。', seasonStarts: '各路線の運行開始日：', goDate: '{d} の便を見る →', seasonOver: '今シーズンの運行は終了しました。', updated: '時刻表データ最終確認：2026/12/11'
    },
    en: {
      credit: 'About Us',
      intro: 'This free bus timetable search tool was created by Travel and Bread, a local travel company based in Nagano, Japan, to help visitors get around Hakuba more easily.',
      hope: 'We hope you enjoy your time in Hakuba!',
      dev: 'Developed by Travel and Bread',
      showMore: 'Show {n} more ▾',
      about: 'More about Travel & Bread →',
      title: 'Hakuba Valley Ski Shuttle Bus Timetable | Nagano ⇄ Hakuba Express Bus', subtitle: 'Hakuba Valley shuttle buses · Nagano ⇄ Hakuba express buses 2026-27 · Journey planner',
      tabPlan: 'Journey', tabLines: 'Timetables', tabInfo: 'Fares & Info', tabExpress: 'Nagano ⇄ Hakuba',
      from: 'From', to: 'To', date: 'Date', departAfter: 'Depart after', allDay: 'Whole day',
      choose: '— Select a stop —', now: 'Now', arrS: 'arr.', depS: 'dep.', skiPick: 'Tap a stop below to set it as:', hubLbl: 'Main stops', skiLbl2: '⛷ Ski resorts', skiFrom: 'From', skiTo: 'To', tagFrom: 'From', tagTo: 'To', skiGroup: '⛷ Ski resorts', skiTag: 'Ski resort', direct: 'Direct services', transfer: 'With a transfer', freq: 'Continuous shuttle',
      noResult: 'No matching services on this day.', pickBoth: 'Please choose both stops.', same: 'Boarding and alighting stops are the same.',
      noService: 'No lines run on this date (season is roughly 2026/12/12 – 2027/3/31).',
      board: 'Board', alight: 'Alight', min: 'min', xferAt: 'Transfer here, wait {m} min',
      approx: 'From 1st stop', approxTip: 'Times at this stop aren’t published; this is the departure time from the first stop. Please wait early.',
      directTag: 'Direct', xferTag: '1 transfer', every: 'About every {n} min, {a}–{b}',
      freeRule: 'Free ski-resort shuttles only run between stops near your accommodation and the ski resort, and you cannot transfer between free shuttles.',
      freeTag: 'Free shuttle', paidTag: 'Paid',
      freeNote: 'Services marked “Free shuttle” only run between stops near your accommodation and the ski resort; you cannot transfer to another free shuttle.',
      xferNote: 'Every transfer option includes one paid bus (Line V or the KN night bus).',
      noneHint: 'Nothing found? Free shuttles only run between lodging areas and ski resorts — try setting the From or To stop to a ski resort.',
      laterDay: 'No later services. Tick “Whole day” to see all.',
      onlyDate: 'Only services running on', earlierHidden: '({n} earlier services hidden)',
      stops: 'stops', trip: 'Trip', period: 'Operation period', phone: 'Phone', fare: 'Fare', freeFare: 'Free (ski resort shuttle)',
      legend: 'Key', lgBoard: '“On only” / “Off only”: at this stop that bus only picks up or only drops off.', lgDown: '“Stops”: the bus stops here but no time is published — wait early, based on the first departure time.', lgNo: '—: does not stop.', cellBoard: 'on only', cellAlight: 'off only', cellPass: 'stops',
      v2Legend: 'V2 services run on different dates; each one’s dates are shown under its number in the timetable. Journey search only lists services running on the chosen day.',
      taxi: 'Taxi', company: 'Company', area: 'Area', contact: 'Contact',
      passTitle: 'Hakuba Valley All-Mountain Pass', passText: 'Holders of a Hakuba Valley All-Mountain Season Pass or All-Mountain Lift Pass can use the shuttle bus free of charge — tap your pass on the reader on the bus or held by staff. With an All-Mountain Lift Pass it is free only on days you ski; even if you only ride the bus, one day is deducted. If you recharged online, show your confirmation email.',
      catPaid: 'Paid line', catFree: 'Free ski-resort shuttle', catNight: 'Night bus',
      disclaimer: '* The timetable is for reference only. Delays may occur due to weather, road conditions or traffic. Please wait at each stop according to the scheduled time. Scan the Hakuba Valley QR code for real-time bus locations.',
      source: 'Source: Hakuba Valley Shuttle Bus 2026-27 New Timetable (v2). Official notices take precedence.',
      srcLink: 'Hakuba Valley official website ↗',
      dayOff: 'Not running today', notRun: 'Not running on this date',
      stopQ: 'Search stops (English, 日本語 or 中文, part of a name is fine)', stopQNone: 'No stop matches.', jst: '* Dates, times and “Now” use Japan time (JST).', tight: 'Tight connection — snow or traffic may make you miss it', longWait: 'Long wait', longNote: 'No transfer with a wait under 60 min, so options with longer waits are shown.', sortLbl: 'Sort by', sortDep: 'Departure', sortArr: 'Arrival', sortDur: 'Travel time', copyLink: '🔗 Copy link', copied: '✓ Link copied', noSvc: 'No lines run on this date.', seasonStarts: 'Lines start running on:', goDate: 'Show buses on {d} →', seasonOver: 'The season has ended.', updated: 'Timetable data last checked: 2026/12/11'
    }
  };
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var lang = (I18N[store.get('hvLang')] && store.get('hvLang')) || (I18N[window.HV_LANG] && window.HV_LANG) || ((function (n) { n = (n || '').toLowerCase(); return n.indexOf('zh') === 0 ? 'zh' : n.indexOf('ja') === 0 ? 'ja' : 'en'; })(navigator.language));
  var params = new URLSearchParams(location.search);
  if (I18N[params.get('lang')]) lang = params.get('lang');
  var langFromUrl = !!I18N[params.get('lang')];
  // the plain-HTML text timetable is for search engines and browsers without JavaScript
  var staticInfo = document.getElementById('static-info'); if (staticInfo) staticInfo.hidden = true;
  function t(k, vars) {
    var s = I18N[lang][k]; if (s == null) s = k;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.replace('{' + v + '}', vars[v]); });
    return s;
  }

  // ---------- Google Analytics 4 ----------
  // Put the GA4 measurement ID (G-XXXXXXXXXX) here. Stats are only sent from the
  // live site, never from local copies, previews or pasted single-file embeds.
  var GA_ID = '';
  var GA_HOSTS = ['bus.travelandbread.com'];
  var gaOn = /^G-[A-Z0-9]+$/.test(GA_ID) && GA_HOSTS.indexOf(location.hostname) >= 0;
  if (gaOn) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { embedded: window.parent !== window ? 'yes' : 'no' });
    var gaScript = document.createElement('script');
    gaScript.async = true; gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(gaScript);
  }
  function track(name, params) { if (gaOn) { try { window.gtag('event', name, params || {}); } catch (e) {} } }
  var lastTracked = {};
  function trackOnce(slot, key, name, params) { if (lastTracked[slot] !== key) { lastTracked[slot] = key; track(name, params); } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ---------- data helpers ----------
  var routeById = {}; TT.routes.forEach(function (r) { routeById[r.id] = r; });
  var subById = {}; TT.routes.forEach(function (r) { r.subs.forEach(function (s) { subById[s.id] = s; }); });
  function L(o) { return o[lang] || o.en; }
  function stopName(i) { var s = TT.stops[i]; return lang === 'zh' ? s.zh : lang === 'ja' ? (s.ja || s.en) : s.en; }
  function isSki(i) { return TT.stops[i].a === 'ski'; }
  function stopHtml(i, tag) {
    tag = tag || 'b';
    var n = esc(stopName(i));
    return isSki(i) ? '<' + tag + ' class="ski">⛷ ' + n + '</' + tag + '>' : '<' + tag + '>' + n + '</' + tag + '>';
  }
  function stopAlt(i) { var s = TT.stops[i]; return lang === 'en' ? (s.ja || s.zh) : s.en; }
  function toMin(hm) { if (!hm) return null; var p = hm.split(':'); return +p[0] * 60 + +p[1]; }
  function fmtMin(m) { return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
  function inRange(d, a, b) { return d >= a && d <= b; }
  function badge(lineId, label) {
    var r = routeById[lineId];
    return '<span class="badge" style="background:' + r.color + '">' + esc(label || lineId) + '</span>';
  }
  function tripActive(tr, date) {
    var r = routeById[tr.l], sub = subById[tr.s];
    var p = (sub && sub.period) || r.period;
    if (!inRange(date, p[0], p[1])) return false;
    if (tr.d) {
      var ok = false;
      tr.d.split('').forEach(function (c) { (TT.v2days[c] || []).forEach(function (rg) { if (inRange(date, rg[0], rg[1])) ok = true; }); });
      return ok;
    }
    return true;
  }
  // V2 running dates as text, e.g. 'MS' -> '12/14–3/20' (no symbols, which
  // could be mistaken for the board/alight marks).
  function dayLabel(d) {
    if (!d) return '';
    var r = [];
    d.split('').forEach(function (c) { (TT.v2days[c] || []).forEach(function (x) { r.push([x[0], x[1]]); }); });
    r.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
    var m = [];
    r.forEach(function (x) {
      var last = m[m.length - 1];
      if (last) {
        var nx = new Date(last[1] + 'T00:00:00Z'); nx.setUTCDate(nx.getUTCDate() + 1);
        if (x[0] <= nx.toISOString().slice(0, 10)) { if (x[1] > last[1]) last[1] = x[1]; return; }
      }
      m.push([x[0], x[1]]);
    });
    function md(s) { return +s.slice(5, 7) + '/' + +s.slice(8, 10); }
    return m.map(function (x) {
      return md(x[0]) + '–' + (x[0].slice(5, 7) === x[1].slice(5, 7) ? +x[1].slice(8, 10) : md(x[1]));
    }).join(lang === 'en' ? ', ' : '、');
  }

  // estimated time at index i (known, else last known earlier time)
  function arrOf(e) { return e[3] || e[1]; } // arrival time at a stop (some stops list arrival and departure)
  function estTime(st, i) {
    for (var k = i; k >= 0; k--) if (st[k][1]) return { m: toMin(st[k][1]), exact: k === i };
    return null;
  }
  // segments of a trip from stop a to b: [{i,j}] using first valid boarding and nearest valid alighting after it
  function tripSegments(tr, a, b) {
    var st = tr.st, res = [];
    for (var i = 0; i < st.length; i++) {
      if (st[i][0] !== a || st[i][2] === 2) continue;
      for (var j = i + 1; j < st.length; j++) {
        if (st[j][0] === a && st[j][2] !== 2) break; // a later boarding point is better
        if (st[j][0] === b && st[j][2] !== 1) { res.push({ i: i, j: j }); break; }
      }
    }
    return res;
  }
  var TRANSFER_LINES = { V: 1, KN: 1 };
  var MIN_XFER = 5;      // shortest transfer offered (minutes)
  var TIGHT_XFER = 10;   // shorter than this gets a 'tight connection' warning
  var MAX_WAIT = 60;     // longer waits are shown only when nothing else exists
  var INEXACT_GRACE = 30; // F/G list only the first stop's time: keep buses that left the first stop up to this long before the chosen time

  // ---------- planner ----------
  function plan(from, to, date, after) {
    var active = TT.trips.filter(function (tr) { return tripActive(tr, date); });
    var direct = [], xfer = [];
    active.forEach(function (tr) {
      tripSegments(tr, from, to).forEach(function (sg) {
        var dep = estTime(tr.st, sg.i); if (!dep) return;
        var arr = arrOf(tr.st[sg.j]) ? toMin(arrOf(tr.st[sg.j])) : null;
        direct.push({ legs: [{ tr: tr, i: sg.i, j: sg.j }], dep: dep.m, depExact: dep.exact, arr: arr });
      });
    });
    // transfers (one change, at least one leg on a transfer-friendly line)
    var byBoardStop = {};
    active.forEach(function (tr) {
      tr.st.forEach(function (s, k) {
        if (s[2] === 2 || !s[1]) return;
        (byBoardStop[s[0]] = byBoardStop[s[0]] || []).push({ tr: tr, k: k });
      });
    });
    var directTrips = {}; direct.forEach(function (d) { directTrips[TT.trips.indexOf(d.legs[0].tr)] = 1; });
    active.forEach(function (A) {
      var st = A.st;
      for (var i = 0; i < st.length; i++) {
        if (st[i][0] !== from || st[i][2] === 2) continue;
        var dep = estTime(st, i); if (!dep) continue;
        for (var k = i + 1; k < st.length; k++) {
          if (st[k][0] === from) break;
          if (st[k][2] === 1 || !st[k][1] || st[k][0] === to) continue;
          var tA = toMin(arrOf(st[k]));
          var cands = byBoardStop[st[k][0]] || [];
          var best = null;
          cands.forEach(function (c) {
            var B = c.tr; if (B === A) return;
            if (!TRANSFER_LINES[A.l] && !TRANSFER_LINES[B.l]) return;
            if (A.l === B.l && A.s === B.s && !TRANSFER_LINES[A.l]) return;
            var tB = toMin(B.st[c.k][1]);
            if (tB < tA + MIN_XFER) return;
            for (var j = c.k + 1; j < B.st.length; j++) {
              if (B.st[j][0] === B.st[c.k][0]) break;
              if (B.st[j][0] === to && B.st[j][2] !== 1 && arrOf(B.st[j])) {
                var arr = toMin(arrOf(B.st[j]));
                if (!best || arr < best.arr || (arr === best.arr && tB > best.tB)) best = { B: B, kb: c.k, j: j, arr: arr, tB: tB };
                break;
              }
            }
          });
          if (best) xfer.push({ legs: [{ tr: A, i: i, j: k }, { tr: best.B, i: best.kb, j: best.j }], dep: dep.m, depExact: dep.exact, arr: best.arr, wait: best.tB - tA });
        }
      }
    });
    // prune transfers: drop those dominated by a direct trip or another transfer
    var sortFn = function (a, b) { return a.dep - b.dep || (a.arr || 9999) - (b.arr || 9999); };
    function prune(list) {
      list = list.slice().sort(function (a, b) { return a.arr - b.arr || b.dep - a.dep; });
      var kept = [];
      list.forEach(function (x) {
        var dominated = direct.some(function (d) { return d.arr != null && d.dep >= x.dep && d.arr <= x.arr; }) ||
          kept.some(function (y) { return y.dep >= x.dep && y.arr <= x.arr; });
        if (!dominated) kept.push(x);
      });
      return kept.sort(sortFn);
    }
    direct.sort(sortFn);
    var tf = after == null ? function () { return true; } : function (x) { return x.dep >= (x.depExact ? after : after - INEXACT_GRACE); };
    var dirF = direct.filter(tf);
    var kept = prune(xfer.filter(function (x) { return x.wait <= MAX_WAIT; })).filter(tf), longOnly = false;
    if (!dirF.length && !kept.length) { var k2 = prune(xfer).filter(tf); if (k2.length) { kept = k2; longOnly = true; } }
    var freq = TT.freq.filter(function (f) {
      var r = routeById[f.l];
      return f.stops.indexOf(from) >= 0 && f.stops.indexOf(to) >= 0 && inRange(date, r.period[0], r.period[1]) && (after == null || after <= toMin(f.to));
    });
    return { direct: dirF, xfer: kept, longOnly: longOnly, freq: freq, hiddenDirect: direct.length - dirF.length, totalActive: active.length };
  }

  function legHtml(leg, last) {
    var st = leg.tr.st, r = routeById[leg.tr.l], sub = subById[leg.tr.s];
    var a = st[leg.i], b = st[leg.j];
    var depE = estTime(st, leg.i);
    var depTxt = a[1] ? a[1] : (depE ? '<span class="approx" title="' + esc(t('approxTip')) + '">' + t('approx') + ' ' + fmtMin(depE.m) + '</span>' : '');
    var arrTxt = arrOf(b) ? arrOf(b) : '<span class="approx">—</span>';
    var nstops = leg.j - leg.i;
    var subName = sub ? (L(sub)) : '';
    return '<div class="lt">' + depTxt + '</div><div class="ls">' + stopHtml(a[0]) + ' <small>' + esc(stopAlt(a[0])) + '</small></div>' +
      '<div class="bus">' + badge(leg.tr.l, leg.tr.s) + (r.cat === 'free' ? '<span class="ftag">' + t('freeTag') + '</span>' : '<span class="ftag paid">' + t('paidTag') + '</span>') + '<span>' + esc(subName) + (leg.tr.n ? ' · ' + t('trip') + ' ' + esc(leg.tr.n) : '') + ' · ' + nstops + ' ' + (lang === 'en' && nstops === 1 ? 'stop' : t('stops')) + '</span></div>' +
      '<div class="lt">' + arrTxt + '</div><div class="ls">' + stopHtml(b[0]) + ' <small>' + esc(stopAlt(b[0])) + '</small></div>' +
      (a[1] ? '' : '<div class="apxnote">ⓘ ' + esc(t('approxTip')) + '</div>');
  }
  function itinHtml(x) {
    var depTxt = x.depExact ? fmtMin(x.dep) : '<span class="approx">' + t('approx') + '</span> ' + fmtMin(x.dep);
    var arrTxt = x.arr != null ? fmtMin(x.arr) : '—';
    var dur = (x.arr != null && x.depExact) ? (x.arr - x.dep) + ' ' + t('min') : '';
    var h = '<div class="itin"><div class="sum"><span class="t">' + depTxt + '</span><span class="arrow">→</span><span class="t">' + arrTxt + '</span>' +
      (dur ? '<span class="dur">' + dur + '</span>' : '') +
      '<span class="tag' + (x.legs.length > 1 ? ' xfer' : '') + '">' + x.legs.map(function (l) { return l.tr.l; }).join(' → ') + ' · ' + (x.legs.length > 1 ? t('xferTag') : t('directTag')) + '</span></div>';
    x.legs.forEach(function (l, n) {
      h += '<div class="leg">' + legHtml(l) + '</div>';
      if (n === 0 && x.legs.length > 1) h += '<div class="leg" style="border:0;padding-top:0;margin-top:0"><div class="xf">⇄ ' + t('xferAt', { m: x.wait }) + (x.wait < TIGHT_XFER ? ' <b class="xwarn">⚠ ' + esc(t('tight')) + '</b>' : x.wait > MAX_WAIT ? ' <b class="xwarn">⚠ ' + esc(t('longWait')) + '</b>' : '') + '</div></div>';
    });
    return h + '</div>';
  }

  function renderPlan() {
    var from = +$('#from').value, to = +$('#to').value, date = $('#date').value;
    var allday = $('#allday').checked;
    var after = allday ? null : toMin($('#time').value || '00:00');
    syncUrl();
    var out = $('#results');
    if (isNaN(from) || isNaN(to) || $('#from').value === '' || $('#to').value === '') { out.innerHTML = '<div class="empty">' + t('pickBoth') + '</div>'; return; }
    if (from === to) { out.innerHTML = '<div class="empty">' + t('same') + '</div>'; return; }
    var res = plan(from, to, date, after);
    trackOnce('plan', from + '>' + to, 'search_route', { from_stop: TT.stops[from].en, to_stop: TT.stops[to].en, results: res.direct.length + res.xfer.length });
    var h = '';
    if (!res.totalActive) { out.innerHTML = offSeasonHtml(date, from, to); return; }
    h += '<div class="reshead"><label>' + esc(t('sortLbl')) + ' <select id="sortSel">' + [['dep', 'sortDep'], ['arr', 'sortArr'], ['dur', 'sortDur']].map(function (o) {
      return '<option value="' + o[0] + '"' + (sortMode === o[0] ? ' selected' : '') + '>' + esc(t(o[1])) + '</option>'; }).join('') + '</select></label>' +
      '<button type="button" class="copybtn">' + esc(t('copyLink')) + '</button></div>';
    if (res.freq.length) {
      h += '<div class="sectitle">' + t('freq') + '</div>';
      res.freq.forEach(function (f) {
        var r = routeById[f.l];
        h += '<div class="itin"><div class="sum">' + badge(f.l) + '<b>' + esc(L(r)) + '</b></div><div class="leg" style="grid-template-columns:1fr">' +
          t('every', { n: f.every, a: f.from, b: f.to }) + (r.fare ? ' · ' + esc(L(r.fare)) : '') + '</div></div>';
      });
    }
    h += '<div class="sectitle">' + t('direct') + '</div>';
    if (res.direct.length) h += listHtml(sortItems(res.direct));
    else h += '<div class="empty">' + (res.hiddenDirect ? t('laterDay') : t('noResult')) + '</div>';
    if (res.xfer.length) {
      h += '<div class="sectitle">' + t('transfer') + '</div><div class="note info">' + t('xferNote') + '</div>' + (res.longOnly ? '<div class="note">' + esc(t('longNote')) + '</div>' : '') + listHtml(sortItems(res.xfer).slice(0, 12));
    }
    var usesFree = res.direct.concat(res.xfer).some(function (x) { return x.legs.some(function (l) { return routeById[l.tr.l].cat === 'free'; }); });
    if (!res.direct.length && !res.xfer.length && !res.hiddenDirect) h += '<div class="note info">' + t('noneHint') + '</div>' + (res.freq.length ? '' : goDateBtn(nextServiceDate(from, to, date)));
    else if (usesFree) h += '<div class="note info">' + t('freeNote') + '</div>';
    out.innerHTML = h;
  }
  // Show the first few buses; the rest sit behind a "show more" button so the
  // page (and an embedded frame) stays short.
  var SHOW_FIRST = 4;
  var sortMode = ['dep', 'arr', 'dur'].indexOf(params.get('sort')) >= 0 ? params.get('sort') : 'dep';
  function durOf(x) { return x.arr != null && x.depExact ? x.arr - x.dep : 9999; }
  function sortItems(list) {
    return list.slice().sort(function (a, b) {
      if (sortMode === 'arr') return (a.arr == null ? 9999 : a.arr) - (b.arr == null ? 9999 : b.arr) || a.dep - b.dep;
      if (sortMode === 'dur') return durOf(a) - durOf(b) || a.dep - b.dep;
      return a.dep - b.dep || (a.arr == null ? 9999 : a.arr) - (b.arr == null ? 9999 : b.arr);
    });
  }
  function md(d) { return +d.slice(5, 7) + '/' + +d.slice(8, 10); }
  // No line runs on the date: say when each line starts, with a button to jump there.
  // First date after `date` on which this pair of stops has any bus (null if none this season).
  function nextServiceDate(from, to, date) {
    var d = new Date(date + 'T00:00:00Z');
    for (var k = 0; k < 140; k++) {
      d.setUTCDate(d.getUTCDate() + 1); var s = d.toISOString().slice(0, 10);
      if (s > '2027-03-31') return null;
      var r = plan(from, to, s, null); if (r.direct.length || r.xfer.length || r.freq.length) return s;
    }
    return null;
  }
  function goDateBtn(d) { return d ? '<button type="button" class="linkbtn" data-godate="' + d + '">' + esc(t('goDate', { d: md(d) })) + '</button>' : ''; }
  function offSeasonHtml(date, from, to) {
    var starts = {};
    TT.routes.forEach(function (r) { (starts[r.period[0]] = starts[r.period[0]] || []).push(r.id); });
    var later = Object.keys(starts).filter(function (d) { return d > date; }).sort();
    if (!later.length) return '<div class="note">' + esc(t('noSvc')) + ' ' + esc(t('seasonOver')) + '</div>';
    return '<div class="note">' + esc(t('noSvc')) + '<br>' + esc(t('seasonStarts')) + ' ' +
      later.map(function (d) { return '<b>' + md(d) + '</b> ' + starts[d].join('・'); }).join('　') + '</div>' + goDateBtn(nextServiceDate(from, to, date));
  }
  // ---- share link ----
  var SITE = 'https://bus.travelandbread.com/', lastQuery = '';
  function copyLink(btn) {
    var url = SITE + '?' + lastQuery, label = btn.textContent;
    var done = function () { btn.textContent = t('copied'); setTimeout(function () { btn.textContent = label; }, 1800); };
    var fallback = function () {
      var ta = document.createElement('textarea'); ta.value = url; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;opacity:0';
      document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta); if (ok) done(); else window.prompt(t('copyLink'), url);
    };
    track('share_link', { tab: curTab });
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, fallback); else fallback();
  }
  function listHtml(items) {
    var h = items.slice(0, SHOW_FIRST).map(itinHtml).join('');
    if (items.length > SHOW_FIRST) {
      h += '<div class="more" hidden>' + items.slice(SHOW_FIRST).map(itinHtml).join('') + '</div>' +
        '<button type="button" class="morebtn">' + esc(t('showMore', { n: items.length - SHOW_FIRST })) + '</button>';
    }
    return h;
  }

  // ---------- stop selects ----------
  function fillStops() {
    var loc = { zh: 'zh-Hant', ja: 'ja', en: 'en' }[lang];
    var byArea = {};
    TT.stops.forEach(function (st, i) { (byArea[st.a] = byArea[st.a] || []).push(i); });
    Object.keys(byArea).forEach(function (a) { byArea[a].sort(function (x, y) { return stopName(x).localeCompare(stopName(y), loc); }); });
    var areas = TT.areas.filter(function (a) { return a.id !== 'ski'; });
    var ski = TT.areas.filter(function (a) { return a.id === 'ski'; });
    function opts(order) {
      return order.map(function (a) {
        var lbl = a.id === 'ski' ? t('skiGroup') : (L(a));
        return '<optgroup label="' + esc(lbl) + '">' + (byArea[a.id] || []).map(function (i) {
          var alt = stopAlt(i);
          return '<option value="' + i + '">' + (isSki(i) ? '⛷ ' : '') + esc(stopName(i)) + (alt && alt !== stopName(i) ? ' · ' + esc(alt) : '') + '</option>';
        }).join('') + '</optgroup>';
      }).join('');
    }
    [['#from', areas.concat(ski)], ['#to', ski.concat(areas)]].forEach(function (x) {
      var el = $(x[0]), v = el.value;
      el.innerHTML = '<option value="">' + t('choose') + '</option>' + opts(x[1]);
      el.value = v;
    });
    renderSkiChips();
  }
  var skiTarget = 'from';
  function renderSkiChips() {
    var from = $('#from').value, to = $('#to').value;
    $('#skiLbl').textContent = t('skiPick');
    $$('#skiTarget button').forEach(function (b) {
      var k = b.getAttribute('data-target');
      b.textContent = k === 'from' ? t('skiFrom') : t('skiTo');
      b.classList.toggle('on', k === skiTarget);
      b.setAttribute('aria-pressed', k === skiTarget);
    });
    function chips(list) {
      return list.map(function (i) {
        var v = String(i), isF = v === from, isT = v === to;
        var cur = skiTarget === 'from' ? isF : isT;
        var tag = isF ? '<span class="ctag">' + t('tagFrom') + '</span>' : isT ? '<span class="ctag">' + t('tagTo') + '</span>' : '';
        return '<button type="button" data-stop="' + i + '" class="' + (cur ? 'on' : (isF || isT) ? 'used' : '') + '">' + tag + esc(stopName(i)) + '</button>';
      }).join('');
    }
    $('#hubLbl').textContent = t('hubLbl');
    $('#skiLbl2').textContent = t('skiLbl2');
    $('#hubChips').innerHTML = chips(TT.hubOrder);
    $('#skiChips').innerHTML = chips(TT.skiOrder);
    renderStopHits();
  }

  // stop search: any part of the Chinese, Japanese or English name (spaces, case and ・ are ignored)
  function normQ(x) { return String(x || '').toLowerCase().replace(/[\s・·\-ー（）()'’.]/g, ''); }
  function renderStopHits() {
    var q = normQ($('#stopQ').value), box = $('#stopHits');
    $('#stopQ').placeholder = t('stopQ');
    if (!q) { box.innerHTML = ''; return; }
    var hits = [];
    TT.stops.forEach(function (st, i) { if ([st.zh, st.ja, st.en].some(function (n) { return normQ(n).indexOf(q) >= 0; })) hits.push(i); });
    hits.sort(function (a, b) { return (isSki(b) - isSki(a)) || stopName(a).localeCompare(stopName(b)); });
    box.innerHTML = hits.length ? hits.slice(0, 12).map(function (i) {
      var alt = stopAlt(i);
      return '<button type="button" data-stop="' + i + '">' + (isSki(i) ? '⛷ ' : '') + esc(stopName(i)) + (alt && alt !== stopName(i) ? ' <small>' + esc(alt) + '</small>' : '') + '</button>';
    }).join('') : '<span class="hint">' + esc(t('stopQNone')) + '</span>';
  }

  // ---------- timetables ----------
  var curLine = params.get('line') || 'V', curSub = params.get('sub') || null;
  function renderLineChips() {
    $('#lineChips').innerHTML = TT.routes.map(function (r) {
      return '<button type="button" data-line="' + r.id + '" style="--c:' + r.color + '" class="' + (r.id === curLine ? 'on' : '') + '">' + r.id + '</button>';
    }).join('');
  }
  function renderLines() {
    var r = routeById[curLine] || TT.routes[0]; curLine = r.id;
    if (!curSub || !r.subs.some(function (s) { return s.id === curSub; })) curSub = r.subs[0].id;
    renderLineChips();
    var date = $('#date').value;
    $('#lineDateLbl').textContent = date;
    var cat = r.cat === 'paid' ? t('catPaid') : r.cat === 'night' ? t('catNight') : t('catFree');
    $('#lineHead').innerHTML = '<h2>' + badge(r.id, 'Line-' + r.id) + ' ' + esc(L(r)) + '</h2>' +
      '<div class="meta">' + cat + ' · ' + t('period') + ' ' + r.period.join(' ～ ') + ' · ☎ ' + r.phone.map(esc).join(' / ') +
      (r.fare ? '<br>' + t('fare') + '：' + esc(L(r.fare)) : '') + '</div>' +
      r.notes.map(function (n) { return '<div class="note">' + esc(L(n)) + '</div>'; }).join('');
    $('#subChips').innerHTML = r.subs.length > 1 ? r.subs.map(function (s) {
      return '<button type="button" data-sub="' + s.id + '" style="--c:' + r.color + '" class="' + (s.id === curSub ? 'on' : '') + '">' + s.id + ' ' + esc(L(s)) + '</button>';
    }).join('') : '';
    var onlyDate = $('#lineDateOnly').checked;
    var hlFrom = $('#from').value === '' ? -1 : +$('#from').value, hlTo = $('#to').value === '' ? -1 : +$('#to').value;
    var sub = subById[curSub];
    var h = '';
    var groups = TT.groups.filter(function (g) { return g.s === curSub; });
    if (curLine === 'HAS' && onlyDate && !inRange(date, r.period[0], r.period[1])) h += '<div class="ttwrap"><div class="empty">' + t('notRun') + '</div></div>';
    else if (curLine === 'HAS') {
      var f = TT.freq[0];
      h += '<div class="ttwrap"><h3>' + esc(L(sub)) + '</h3><div style="padding:12px 14px">' +
        f.stops.map(function (i) { return '<b>' + esc(stopName(i)) + '</b> <small>' + esc(stopAlt(i)) + '</small>'; }).join(' ⇄ ') +
        '<p>' + t('every', { n: f.every, a: f.from, b: f.to }) + '</p></div></div>';
    }
    groups.forEach(function (g, gi) {
      var cols = g.cols.map(function (c, ci) {
        var tr = { l: g.l, s: g.s, d: c.d };
        return { c: c, on: tripActive(tr, date) };
      });
      if (onlyDate) cols = cols.filter(function (x) { return x.on; });
      var first = g.rows[0][0], lastS = g.rows[g.rows.length - 1][0];
      var title = esc(L(sub)) + ' — ' + esc(stopName(first)) + ' → ' + esc(stopName(lastS));
      h += '<div class="ttwrap"><h3>' + badge(g.l, g.s) + ' ' + title + '</h3>';
      if (!cols.length) { h += '<div class="empty">' + t('notRun') + '</div></div>'; return; }
      h += '<div class="ttscroll"><table class="tt"><thead><tr><th class="stop">' + ({ zh: '站名', ja: 'バス停', en: 'Stop' }[lang]) + '</th>' +
        cols.map(function (x) { return '<th class="' + (x.on ? '' : 'off') + '">' + esc(x.c.n) + (x.c.d ? '<span class="dc">' + esc(dayLabel(x.c.d)) + '</span>' : '') + '</th>'; }).join('') + '</tr></thead><tbody>';
      g.rows.forEach(function (row, ri) {
        var sidx = row[0];
        var hl = (sidx === hlFrom || sidx === hlTo) ? ' class="hl"' : '';
        if (isSki(sidx)) hl = hl ? ' class="hl ski"' : ' class="ski"';
        // A board/alight-only flag shared by every bus in the row is shown once, by the stop name.
        var fs = cols.filter(function (x) { return x.c.t[ri] != null; }).map(function (x) { return x.c.f[ri] || 0; });
        var rowF = fs.length && fs.every(function (f) { return f === fs[0]; }) ? fs[0] : 0;
        var rowTag = rowF === 1 ? '<span class="fl rowfl">' + t('cellBoard') + '</span>' : rowF === 2 ? '<span class="fl rowfl">' + t('cellAlight') + '</span>' : '';
        h += '<tr' + hl + '><td class="stop">' + stopHtml(sidx, 'span') + rowTag + '<small>' + esc(stopAlt(sidx)) + '</small></td>';
        cols.forEach(function (x) {
          var v = x.c.t[ri], f = rowF ? 0 : x.c.f[ri], av = x.c.a && x.c.a[ri];
          var fl = f === 1 ? '<span class="fl">' + t('cellBoard') + '</span>' : f === 2 ? '<span class="fl">' + t('cellAlight') + '</span>' : '';
          var cls = (x.on ? '' : 'off ');
          if (v == null) h += '<td class="' + cls + 'no">—</td>';
          else if (v === '') h += '<td class="' + cls + 'dn">' + fl + t('cellPass') + '</td>';
          else if (av) h += '<td class="' + cls + '"><span class="ad">' + av + ' ' + t('arrS') + '</span>' + fl + v + ' ' + t('depS') + '</td>';
          else h += '<td class="' + cls + '">' + fl + v + '</td>';
        });
        h += '</tr>';
      });
      h += '</tbody></table></div></div>';
    });
    h += '<div class="card legend"><span>' + t('lgBoard') + '</span><span>' + t('lgDown') + '</span><span>' + t('lgNo') + '</span>' +
      (curLine === 'V' ? '<p>' + t('v2Legend') + '</p>' : '') + '</div>';
    $('#lineTables').innerHTML = h;
    syncUrl();
  }

  // ---------- info ----------
  function renderInfo() {
    var h = '<div class="card info"><h2>' + t('passTitle') + '</h2><p>' + t('passText') + '</p></div>';
    h += '<div class="card info"><h2>' + t('fare') + ' / ' + t('phone') + '</h2>';
    TT.routes.forEach(function (r) {
      h += '<div class="routeinfo"><div>' + badge(r.id, 'Line-' + r.id) + '</div><div><b>' + esc(L(r)) + '</b><div class="meta">' +
        t('period') + ' ' + r.period.join(' ～ ') + '<br>' + t('fare') + '：' + esc(r.fare ? L(r.fare) : t('freeFare')) + '<br>☎ ' +
        r.phone.map(function (p) { var num = p.match(/0\d{2,3}-\d{2,4}-\d{4}/); return num ? '<a href="tel:' + num[0].replace(/-/g, '') + '">' + esc(p) + '</a>' : esc(p); }).join('<br>☎ ') +
        '</div></div></div>';
    });
    h += '</div>';
    h += '<div class="card info"><h2>' + t('taxi') + '</h2><table><tr><th>' + t('company') + '</th><th>' + t('area') + '</th><th>' + t('contact') + '</th></tr>' +
      TT.taxi.map(function (x) { var num = x.tel.match(/0\d{2,3}-\d{2,4}-\d{4}/)[0]; return '<tr><td>' + esc(L(x)) + '</td><td>' + esc(x.area) + '</td><td><a href="tel:' + num.replace(/-/g, '') + '">' + esc(x.tel) + '</a></td></tr>'; }).join('') +
      '</table><p class="meta">Uber Taxi App</p></div>';
    h += '<div class="card info"><h2>' + t('legend') + '</h2><ul class="rules">' +
      '<li><span class="ftag">' + t('freeTag') + '</span> ' + t('freeRule') + '</li>' +
      '<li>' + t('lgBoard') + '</li>' +
      '<li>' + t('v2Legend') + '</li></ul></div>';
    $('#infoBody').innerHTML = h;
  }

  // ---------- chrome ----------
  var curTab = ['plan', 'lines', 'info', 'express'].indexOf(params.get('tab')) >= 0 ? params.get('tab') : 'plan';
  function applyLang() {
    document.documentElement.lang = { zh: 'zh-Hant', ja: 'ja', en: 'en' }[lang];
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('.lang button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-lang') === lang); });
    document.title = { zh: '白馬巴士時刻表 2026-27｜白馬谷接駁巴士・長野⇄白馬高速巴士 Alpico／JAMJAM',
      ja: '白馬バス時刻表 2026-27｜白馬バレー シャトルバス・長野⇄白馬 高速バス（アルピコ／JAMJAM）',
      en: 'Hakuba Bus Timetable 2026-27 | Hakuba Valley Shuttle Buses & Nagano–Hakuba Express (Alpico, JAMJAM)' }[lang];
    // description and share card in the language shown (search engines that run JavaScript read these)
    var desc = { zh: '2026-27 白馬巴士時刻表：白馬谷滑雪接駁巴士與長野⇄白馬高速巴士（Alpico 交通、JAMJAM Liner）的班次、轉乘查詢、票價、站牌與預約方式。中文・日本語・English。',
      ja: '2026-27 白馬バス時刻表：白馬バレーのスキー場シャトルバスと長野⇄白馬の高速バス（アルピコ交通・JAMJAMライナー）の便、乗換検索、運賃、のりば、予約方法。日本語・中文・English。',
      en: 'Hakuba bus timetable 2026-27: Hakuba Valley ski shuttle buses and Nagano–Hakuba express buses (Alpico, JAMJAM Liner) — journeys with transfers, fares, actual stops and how to book. English, 日本語, 中文.' }[lang];
    [['meta[name=description]', desc], ['meta[property="og:description"]', desc], ['meta[property="og:title"]', document.title]].forEach(function (m) { var el = document.querySelector(m[0]); if (el) el.setAttribute('content', m[1]); });
    // canonical follows the language actually shown: ?lang=xx when the visitor arrived with a language, else the site root
    var cn = document.querySelector('link[rel=canonical]');
    if (cn) cn.href = 'https://bus.travelandbread.com/' + (langFromUrl ? '?lang=' + lang : '');
    fillStops(); renderAll();
  }
  function showTab(id) {
    curTab = id;
    trackOnce('tab', id, 'tab_view', { tab: id });
    $$('.tabs button').forEach(function (b) { var on = b.getAttribute('data-tab') === id; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    $$('.panel').forEach(function (p) { p.hidden = p.id !== 'tab-' + id; });
    renderAll();
  }
  function renderAll() {
    if (curTab === 'plan') { renderPlan(); renderSkiChips(); }
    else if (curTab === 'lines') renderLines();
    else if (curTab === 'info') renderInfo();
    else if (curTab === 'express') renderExpress();
    syncUrl();
  }
  function syncUrl() {
    var q = new URLSearchParams();
    q.set('lang', lang); q.set('tab', curTab);
    if ($('#from').value !== '') q.set('from', $('#from').value);
    if ($('#to').value !== '') q.set('to', $('#to').value);
    q.set('date', $('#date').value);
    if ($('#allday').checked) q.set('all', '1'); else q.set('time', $('#time').value);
    if (sortMode !== 'dep') q.set('sort', sortMode);
    if (curTab === 'lines') { q.set('line', curLine); if (curSub) q.set('sub', curSub); if ($('#lineDateOnly').checked) q.set('only', '1'); }
    if (curTab === 'express') {
      q.set('exdir', exDir); q.set('exfrom', exFrom); q.set('exto', exTo); q.set('exdate', exDate);
      if (exAllDay) q.set('exall', '1'); else q.set('extime', exTime);
      if (exOp !== 'all') q.set('exf', exOp);
      if (exSort !== 'dep') q.set('exsort', exSort);
    }
    lastQuery = q.toString();
    try { history.replaceState(null, '', '?' + lastQuery + location.hash); } catch (e) {}
  }
  // Everything runs on Japan time (UTC+9, no daylight saving), wherever the visitor is.
  function jpNow() { var s = new Date(Date.now() + 9 * 3600000).toISOString(); return { date: s.slice(0, 10), time: s.slice(11, 16) }; }
  function todayStr() { return jpNow().date; }

  // init
  var today = todayStr();
  $('#date').value = params.get('date') || today;
  $('#time').value = /^\d{2}:\d{2}$/.test(params.get('time') || '') ? params.get('time') : jpNow().time;
  $('#allday').checked = params.get('all') === '1' || (!params.get('time') && $('#date').value !== today);
  fillStops();
  if (params.get('from')) $('#from').value = params.get('from');
  if (params.get('to')) $('#to').value = params.get('to');

  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { lang = b.getAttribute('data-lang'); store.set('hvLang', lang); track('change_language', { language: lang }); applyLang(); }); });
  $$('.tabs button').forEach(function (b) { b.addEventListener('click', function () { showTab(b.getAttribute('data-tab')); }); });
  ['#from', '#to', '#time', '#allday'].forEach(function (s) { $(s).addEventListener('change', renderAll); });
  $('#date').addEventListener('change', function () { if ($('#date').value !== today) $('#allday').checked = true; renderAll(); });
  $('#nowBtn').addEventListener('click', function () {
    var n = jpNow(); today = n.date;
    $('#date').value = today;
    $('#time').value = n.time;
    $('#allday').checked = false; renderAll();
  });
  $('#skiChips').addEventListener('click', pickChip);
  $('#hubChips').addEventListener('click', pickChip);
  $('#stopHits').addEventListener('click', function (e) { if (e.target.closest('button')) { pickChip(e); $('#stopQ').value = ''; renderStopHits(); } });
  $('#stopQ').addEventListener('input', renderStopHits);
  function pickChip(e) {
    var b = e.target.closest('button'); if (!b) return;
    var v = b.getAttribute('data-stop'), other = skiTarget === 'from' ? '#to' : '#from';
    $('#' + skiTarget).value = v;
    if ($(other).value === v) $(other).value = '';
    if (skiTarget === 'from') skiTarget = 'to';
    renderAll();
  }
  $('#skiTarget').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    skiTarget = b.getAttribute('data-target'); renderSkiChips();
  });
  $('#swap').addEventListener('click', function () { var a = $('#from').value; $('#from').value = $('#to').value; $('#to').value = a; renderAll(); });
  $('#lineChips').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { curLine = b.getAttribute('data-line'); curSub = null; renderLines(); } });
  $('#subChips').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { curSub = b.getAttribute('data-sub'); renderLines(); } });

  // ---------- Nagano <-> Hakuba express bus (Alpico) ----------
  var EXT = {
    zh: {
      qTitle: '查詢班次', popTitle: "熱門路線", jjClosed: "JAMJAM 當天預約已在 6:00 截止，今天無法再預約（班次仍列出供參考）。", jjOpenToday: "當天搭乘 JAMJAM，需在今天 6:00 前完成預約。", qFilterNone: "目前的篩選條件下沒有班次。", qClearFilter: "顯示全部班次", qNextDay: "查看隔天 {d} →", qPast: "這是已經過去的日期。", qToday: "改查今天 →", fareSortNote: "依票價排序時：Alpico 為固定票價；JAMJAM 以最低價 ¥3,000 計算，實際票價依日期而異。", qTryPlan: "這兩站之間沒有直接的高速巴士。白馬村內移動請用「路線查詢」。", jjFareFrom: "從長野站東口（JAMJAM 站牌）到", qTime: "出發時間（之後）", qNow: "現在", qAllDay: "顯示全天", qAfter: "{t} 之後沒有班次。", qShowAll: "顯示全天班次", fOpA: "Alpico", fOpJ: "JAMJAM", fFree2: "免預約", fRsv2: "需預約", qSort: "排序", sorts: {"dep": "出發時間", "arr": "抵達時間", "dur": "乘車時間", "fare": "票價"}, qBoardAt: "上車", qAlightAt: "下車", qMap: "地圖", qStopInfo: "站牌資訊", jjFare: "¥3,000 起（以官方為準）", jjEst: "預估", qFareNA: "票價見官方", qMore: "顯示其餘 {n} 班 ▾", ttNote: "※ 這裡是時刻表，不是即時空位資訊；有沒有座位，請到各公司的預約網站確認。", jjNoPair: "JAMJAM Liner 不行駛這兩站之間。", aNoPair: "Alpico 不行駛這兩站之間。", aNagano: "長野站東口 26 號乘車處（冬季部分班次在 25 號）", aTitle: "Alpico 交通：預約與乘車注意事項", jjRulesTitle: "JAMJAM Liner「Snow Liner」：預約與乘車注意事項", jjRules: ["運行期間：2026/12/19～2027/3/14，每天行駛，去程、回程各 4 班。", "票價：<b>¥3,000 起</b>，依日期可能不同，實際以預約頁面顯示為準。", "<b class=\"ng\">全部班次都需要預約</b>，最晚在<b>乘車當天早上 6:00</b>前，在 JAMJAM Liner 官網預約。", "付款：信用卡（VISA、MASTER、JCB、AMEX，需 3D 驗證）、超商或銀行轉帳。指定日期前沒付款，預約會自動取消。", "海外預約：官網有中文、英文版，官網沒有註明只能在日本境內預約（只能在日本境內連線的是 Alpico 的預約網站）。", "請在發車 15 分鐘前到乘車地點集合，並帶著預約確認資料。變更或取消：電話 050-3802-1547 或官網取消表單。", "往白馬的班次在長野上車、白馬各站只能下車；往長野的班次在白馬各站上車、長野只能下車。依序停靠，不是直達車；<b>抵達時間為預估</b>。", "<b>JAMJAM 的站牌和 Alpico 不同</b>，請看查詢結果裡的站牌說明和地圖（例如栂池是中央停車場的巴士站，不是栂池會館前圓環）。", "由 JamJam Express 運行、日本ユース旅行販售。"], jjTTTitle: "JAMJAM Liner 完整時刻表", lugTitle: "雪具與行李規定", lugA: ["滑雪板、單板：可以放行李廂（有時改放車內行李座位）。<b>一定要裝在套子裡</b>。", "行李廂：免費，件數、大小沒有限制，但請盡量精簡。貴重物品、易碎品、行動電源不可放行李廂。", "帶上車的行李：10 kg、0.027 m³、長 1 m 以內免費；超過時可付半價買一個座位放行李（上限 30 kg、0.25 m³、長 2 m）。"], lugJ: ["滑雪板、單板：全長 230 cm 以內，每人 1 組，可以在一般行李之外另外寄放行李廂。", "一般行李放行李廂：每人 1 件，三邊合計 160 cm、10 kg 以內。行李廂空間有限，請盡量精簡。", "帶上車的行李：每人 1 件，能放進座位上方行李架的大小。行動電源請帶上車，熊噴霧不能帶上車。", "不接受：樂器、自行車、紙箱、易碎品、危險物品、寵物。"], lugSrc: "依 Alpico 交通「乘車注意事項」與 JAMJAM Liner「使用方法・注意事項」頁面（2026/12/12 確認）。", aboutTitle: "從東京到白馬", lugOpA: "Alpico 交通", lugOpJ: "JAMJAM Liner", qBoth: '長野⇄白馬由 Alpico 和 JAMJAM Liner 兩家巴士營運，詳細介紹請參考下方資訊欄。', jjOnly: '（JAMJAM 站牌）', jjApprox: '預估抵達', jjNotYet: 'JAMJAM Liner 這一天不行駛（運行期間 12/19～3/14）。', jjTag: 'JAMJAM・需預約', jjSub: 'JAMJAM Liner（另一家巴士）', jjRow: '需預約　¥3,000　班次 {no}　預估抵達', jjTitle: '另一家巴士：JAMJAM Liner「Snow Liner」長野 ⇄ 白馬', jjPts: ['運行期間：2026/12/19～2027/3/14，每天行駛，去程、回程各 4 班。', '票價：單程 ¥3,000。', '<b class="ng">全部班次都需要預約</b>：在 JAMJAM Liner 官網預約，最晚在乘車當天早上 6:00 前；指定日期前沒付款，預約會自動取消。', '請在發車 15 分鐘前到乘車地點集合。', '停靠白馬47、白馬八方巴士總站、岩岳纜車站、栂池高原 A。往白馬的班次會依序停靠，不是直達車；抵達時間為預估。', '由 JamJam Express 運行、日本ユース旅行販售。'], jjDown: '去程　長野 → 白馬', jjUp: '回程　白馬 → 長野', jjBus: '班次', jjBook: '前往 JAMJAM Liner 預約', jjOff: '（此日期不行駛）', jjSrc: '資料來源：JAMJAM Liner 官網（2026/12/12 確認）。實際以官方公告為準。', qDate: '乘車日期', qOff: '這一天不在冬季時刻表期間（2026/12/12～2027/3/26），請到 Alpico 官網確認。', qGo: '改查 {d} →', qDown: '去程　長野 → 白馬', qUp: '回程　白馬 → 長野', qFrom: '上車地點', qTo: '下車地點', qCount: '共 {n} 班', qNone: '這兩站之間沒有直接的班次。', qMin: '分', qFare: '單程票價（大人）', qFree: '免預約，直接到站牌搭乘。', qRsv: '需要預約', qBook: '預約 ↗', qSpecial: '只在特定日行駛（見下方說明）', qBus: '便號', fullTT: '完整時刻表',
      title: '長野 ↔ 白馬 高速巴士專區',
      lead: '從東京前往白馬，常見的方式是先搭北陸新幹線到長野站，再從長野站東口轉乘 Alpico 特急巴士前往白馬。巴士可到白馬八方巴士總站及白馬周邊地區。冬季時刻表適用期間：{p}。',
      mustTitle: "Alpico Bus：預約與乘車注意事項", mustSub: "＊大部分巴士都需要預約",
      must: [
        '<b class="ok">免預約：</b>長野站東口 ↔ 白馬八方巴士總站的「直達車」（中途不停），去程每天 {d1} 班、回程 {d2} 班，到站牌直接搭乘即可。',
        '<b class="ng">需預約：</b>要到岩岳、栂池、乘鞍、Cortina 等地的班次，全部都需要預約；從白馬各站（除八方巴士總站出發的直達車之外）回長野的班次也全部需要預約。',
        '<b class="ok">例外：</b>去程前往白馬，17:10、18:20 長野站發車的班次不需預約，可到白馬五龍、JR 白馬站、Snow Peak 和八方巴士總站。',
        '<b class="ng">預約網站只能在日本境內連線使用</b>（海外網路無法開啟）。還沒抵達日本、無法預約時，請搭乘免預約的直達車。',
        '預約請在始發站發車 30 分鐘前完成；客滿時只能改搭下一班，請提早到站牌。'
      ],
      rulePlan: '查詢白馬村內滑雪接駁 →',
      down: '長野 → 白馬', up: '白馬 → 長野',
      fAll: '全部班次', fFree: '只看免預約', fRsv: '只看需預約', allStops: '顯示所有站',
      type: { r: '需預約', s: '需預約・特定日', d: '直達・免預約', n: '免預約' },
      typeCol: '類型', busNo: '便號', board: '上車', alight: '下車', none: '這個條件下沒有班次。',
      special: '「特定日」班次：12/12～3/22 的週六、週日、國定假日，以及 12/29～1/3 每天行駛。平日（12/29～1/3 除外）另有八方 6:30 發、開往長野縣廳・長野巴士總站的班次（不在上表）。',
      tableNote: '「—」表示不停靠或該班不經過。天候與路況可能造成延誤。',
      fareTitle: '票價（單程・大人）', fareFrom: '從長野站東口／Hotel Metropolitan 長野到',
      fareNote: '兒童（小學生）與幼兒（1～6 歲以下）半價，未滿 1 歲免費。依官方運賃表（2025/12/13 改正）。',
      rsvTitle: '預約與購票方式',
      rsv: [
        '<b>需預約的班次：</b>在官方預約網站 Highway Bus.com 預約（只能在日本境內連線）。乘車日 2 個月前的同一天早上 4:00 開放預約，最晚在始發站發車 30 分鐘前完成；發車 15 分鐘前要買好車票。',
        '<b>免預約的班次：</b>在站牌向工作人員買票，或上車後在車上買票。',
        '<b>付款：</b>車上可用信用卡感應支付（Visa、JCB、American Express、Diners、Discover）。',
        '<b>售票處：</b>JR 長野站 2 樓綠色窗口內的售票機（6:00～20:00，現金・信用卡・交通 IC 卡）；Alpico 長野站前案內所（West Plaza 大樓 1 樓，6:20～19:00）；Alpico 白馬營業所（8:00～18:00）。'
      ],
      rsvBtn: '前往預約網站（需在日本境內）', officialBtn: 'Alpico 官方頁面', enBtn: 'Alpico English',
      onTitle: '車上設備', on: '4 列座椅、免費 Wi-Fi（每次 180 分鐘）。<b>沒有廁所，中途不休息</b>，請在上車前先上廁所。沒有插座。',
      src: '資料來源：Alpico 交通官方網站與冬季時刻表（{e} 版）、運賃表（2026/12/12 確認）。實際以官方公告為準。'
    },
    ja: {
      qTitle: '便を検索', popTitle: "人気ルート", jjClosed: "JAMJAM の当日予約は 6:00 で締め切られました。本日分はもう予約できません（便は参考として表示しています）。", jjOpenToday: "本日 JAMJAM に乗車する場合は、本日 6:00 までに予約が必要です。", qFilterNone: "現在の絞り込み条件に合う便はありません。", qClearFilter: "すべての便を表示", qNextDay: "翌日 {d} を表示 →", qPast: "過去の日付です。", qToday: "今日を表示 →", fareSortNote: "運賃順：アルピコは確定運賃、JAMJAM は最低運賃 ¥3,000 で並べています（実際の運賃は日によって異なります）。", qTryPlan: "この 2 停留所間を直接結ぶ高速バスはありません。白馬村内の移動は「乗換検索」をご利用ください。", jjFareFrom: "長野駅東口（JAMJAMのりば）から", qTime: "出発時刻（以降）", qNow: "現在", qAllDay: "終日表示", qAfter: "{t} 以降の便はありません。", qShowAll: "終日の便を表示", fOpA: "アルピコ", fOpJ: "JAMJAM", fFree2: "予約不要", fRsv2: "予約制", qSort: "並び替え", sorts: {"dep": "出発時刻", "arr": "到着時刻", "dur": "所要時間", "fare": "運賃"}, qBoardAt: "乗車", qAlightAt: "降車", qMap: "地図", qStopInfo: "のりば案内", jjFare: "¥3,000〜（公式で要確認）", jjEst: "目安", qFareNA: "運賃は公式で確認", qMore: "残り {n} 便を表示 ▾", ttNote: "※ これは時刻表で、リアルタイムの空席情報ではありません。空席は各社の予約サイトでご確認ください。", jjNoPair: "JAMJAMライナーはこの区間を運行していません。", aNoPair: "アルピコ交通はこの区間を運行していません。", aNagano: "長野駅東口 26番のりば（冬ダイヤの一部便は25番）", aTitle: "アルピコ交通：予約・乗車のご案内", jjRulesTitle: "JAMJAMライナー「スノーライナー」：予約・乗車のご案内", jjRules: ["運行期間：2026/12/19～2027/3/14 毎日運行、各方向 1 日 4 便。", "運賃：<b>¥3,000〜</b>。日によって異なる場合があります。実際の運賃は予約ページでご確認ください。", "<b class=\"ng\">全便予約制</b>。予約締切は<b>乗車当日 6:00</b>（JAMJAMライナー公式サイトで予約）。", "お支払い：クレジットカード（VISA・MASTER・JCB・AMEX、3Dセキュア）、コンビニ、銀行振込。期日までに未払いの予約は自動キャンセル。", "海外からの予約：公式サイトは中国語・英語にも対応。日本国内からの接続に限る旨の記載はありません（国内限定はアルピコ交通の予約サイト）。", "出発 15 分前までに乗車場所へお越しください。予約確認書をご持参ください。変更・取消：050-3802-1547 または公式サイトの取消フォーム。", "白馬行きは長野で乗車・白馬各停留所は降車のみ。長野行きは白馬各停留所で乗車・長野は降車のみ。各停留所に順に停車し、<b>到着時刻は目安</b>です。", "<b>のりばはアルピコ交通と異なります。</b>検索結果ののりば案内と地図をご確認ください（例：栂池は中央駐車場のバス停で、栂池会館前ロータリーではありません）。", "運行：ジャムジャムエクスプレス、販売：日本ユース旅行。"], jjTTTitle: "JAMJAMライナー 全便時刻表", lugTitle: "スキー・スノーボードと手荷物", lugA: ["スキー・スノーボード：トランクでお預かり（車内の荷物席を使う場合あり）。<b>必ずカバーをご利用ください。</b>", "トランク：荷物料なし、個数・大きさの制限なし（最小限に）。貴重品・壊れ物・モバイルバッテリーはトランクに入れないでください。", "車内持ち込み：10 kg・0.027 m³・長さ 1 m 以内は無料。超える場合は運賃の半額で 1 座席を荷物席に（上限 30 kg・0.25 m³・長さ 2 m）。"], lugJ: ["スキー・スノーボード：全長 230 cm 以内、お一人様 1 セットまで、通常荷物とは別にトランクでお預かり。", "トランクの通常荷物：お一人様 1 個、3 辺合計 160 cm・10 kg 以内。トランク容量に限りがあるため少なめに。", "車内持ち込み：座席上の棚に置ける大きさを 1 個。モバイルバッテリーは車内で管理。熊よけスプレーは持ち込み不可。", "お断り：楽器・自転車・段ボール箱・壊れ物・危険物・ペット。"], lugSrc: "アルピコ交通「ご利用上の注意」、JAMJAMライナー「ご利用方法」「注意事項」より（2026/12/12 確認）。", aboutTitle: "東京から白馬へ", lugOpA: "アルピコ交通", lugOpJ: "JAMJAMライナー", qBoth: '長野⇄白馬はアルピコ交通と JAMJAMライナーの 2 社が運行しています。詳しくは下の案内欄をご覧ください。', jjOnly: '（JAMJAM のりば）', jjApprox: '到着は目安', jjNotYet: 'JAMJAMライナーはこの日運行しません（運行期間 12/19～3/14）。', jjTag: 'JAMJAM・要予約', jjSub: 'JAMJAMライナー（別会社のバス）', jjRow: '要予約　¥3,000　便 {no}　到着は目安', jjTitle: '別会社のバス：JAMJAMライナー「スノーライナー」長野 ⇄ 白馬', jjPts: ['運行期間：2026/12/19～2027/3/14、毎日運行。行き・帰り各 4 便。', '運賃：片道 ¥3,000。', '<b class="ng">全便予約制</b>：JAMJAMライナー公式サイトで乗車当日 6:00 までに予約。期日までに支払いがない場合は自動キャンセルになります。', '出発の 15 分前までに乗車場所へお集まりください。', '白馬47・八方バスターミナル・岩岳ゴンドラ・栂池高原A に停車。白馬行きは順に停車する便で、直行便ではありません。到着時刻は目安です。', '運行：ジャムジャムエクスプレス、販売：日本ユース旅行。'], jjDown: '行き　長野 → 白馬', jjUp: '帰り　白馬 → 長野', jjBus: '便', jjBook: 'JAMJAMライナーで予約', jjOff: '（この日は運行しません）', jjSrc: '出典：JAMJAMライナー公式サイト（2026/12/12 確認）。変更がある場合は公式発表が優先されます。', qDate: '乗車日', qOff: 'この日は冬ダイヤの期間外です（2026/12/12～2027/3/26）。アルピコ交通の公式サイトでご確認ください。', qGo: '{d} の便を見る →', qDown: '行き　長野 → 白馬', qUp: '帰り　白馬 → 長野', qFrom: '乗車地', qTo: '降車地', qCount: '{n} 便', qNone: 'この区間を直接結ぶ便はありません。', qMin: '分', qFare: '片道運賃（大人）', qFree: '予約不要。バス停で直接ご乗車いただけます。', qRsv: '予約が必要です', qBook: '予約 ↗', qSpecial: '特定日のみ運行（下記参照）', qBus: '便番号', fullTT: '全便の時刻表',
      title: '長野 ↔ 白馬 高速バス',
      lead: '東京から白馬へは、北陸新幹線で長野駅まで行き、長野駅東口からアルピコ交通の特急バスに乗り換えるのが一般的です。白馬八方バスターミナルや白馬周辺へ運行しています。冬ダイヤ：{p}。',
      mustTitle: "アルピコ交通バス：予約・乗車のご案内", mustSub: "＊ほとんどの便は予約制です",
      must: [
        '<b class="ok">予約不要：</b>長野駅東口 ↔ 白馬八方バスターミナルの「直通便」（途中停車なし）。長野発 {d1} 便・白馬発 {d2} 便。バス停で直接ご乗車いただけます。',
        '<b class="ng">予約制：</b>岩岳・栂池・乗鞍・コルチナ方面の便はすべて予約制です。白馬各停留所から長野へ向かう便も、白馬八方バスターミナル発の直通便を除きすべて予約制です。',
        '<b class="ok">例外：</b>長野駅 17:10・18:20 発の便は予約不要で、白馬五竜・白馬駅・スノーピーク・八方バスターミナルに停車します。',
        '<b class="ng">予約サイトは日本国内からのみ利用できます</b>（海外のネットワークからは開けません）。来日前で予約できない場合は、予約不要の直通便をご利用ください。',
        '予約は始発の発車 30 分前まで。満席の場合は次の便のご案内となります。バス停にはお早めにお越しください。'
      ],
      rulePlan: '白馬村内のスキーシャトルを検索 →',
      down: '長野 → 白馬', up: '白馬 → 長野',
      fAll: 'すべての便', fFree: '予約不要のみ', fRsv: '予約制のみ', allStops: '全停留所を表示',
      type: { r: '予約制', s: '予約制・特定日', d: '直通・予約不要', n: '予約不要' },
      typeCol: '種別', busNo: '便番号', board: '乗車', alight: '降車', none: '該当する便はありません。',
      special: '「特定日」の便：12/12～3/22 の土日祝、および 12/29～1/3 の毎日運行。平日（12/29～1/3 を除く）は、白馬八方 6:30 発 長野県庁・長野バスターミナル行きもあります（上表には未掲載）。',
      tableNote: '「—」は停車しない、または経由しない便です。天候・道路状況により遅れる場合があります。',
      fareTitle: '運賃（片道・大人）', fareFrom: '長野駅東口／ホテルメトロポリタン長野から',
      fareNote: '小児（小学生）・幼児（1～6 歳未満）は半額、1 歳未満は無料。2025/12/13 改正の運賃表によります。',
      rsvTitle: '予約・乗車券',
      rsv: [
        '<b>予約制の便：</b>ハイウェイバスドットコムで予約（日本国内からのみ利用可）。乗車日の 2 か月前の同日 4:00 から受付、始発の発車 30 分前まで。発車 15 分前までに乗車券をお求めください。',
        '<b>予約不要の便：</b>のりば係員またはバス車内で乗車券をお求めください。',
        '<b>お支払い：</b>車内でクレジットカードのタッチ決済（Visa・JCB・American Express・Diners・Discover）が使えます。',
        '<b>窓口・券売機：</b>JR 長野駅 2 階 みどりの窓口内 券売機（6:00～20:00、現金・クレジット・交通系 IC）、アルピコ交通 長野駅前案内所（ウエストプラザビル 1 階、6:20～19:00）、アルピコ交通 白馬営業所（8:00～18:00）。'
      ],
      rsvBtn: '予約サイトへ（日本国内のみ）', officialBtn: 'アルピコ交通 公式ページ', enBtn: 'Alpico English',
      onTitle: '車内設備', on: '4 列シート、無料 Wi-Fi（1 回 180 分）。<b>トイレなし・途中休憩なし</b>のため、乗車前にお済ませください。コンセントはありません。',
      src: '出典：アルピコ交通 公式サイト、冬ダイヤ時刻表（{e} 版）・運賃表（2026/12/12 確認）。最新情報は公式発表をご確認ください。'
    },
    en: {
      qTitle: 'Find a bus', popTitle: "Popular routes", jjClosed: "Same-day JAMJAM booking closed at 6:00 today, so today’s buses can no longer be booked (still listed for reference).", jjOpenToday: "To ride JAMJAM today, book before 6:00 today.", qFilterNone: "No buses match the current filter.", qClearFilter: "Show all buses", qNextDay: "Show next day {d} →", qPast: "This date has already passed.", qToday: "Show today →", fareSortNote: "Sorted by fare: Alpico fares are fixed; JAMJAM is sorted at its lowest fare, ¥3,000 (the actual fare depends on the date).", qTryPlan: "No express bus runs directly between these stops. For trips within Hakuba, use Journey search.", jjFareFrom: "From Nagano Sta. East exit (JAMJAM stop) to", qTime: "Departing after", qNow: "Now", qAllDay: "Whole day", qAfter: "No buses after {t}.", qShowAll: "Show the whole day", fOpA: "Alpico", fOpJ: "JAMJAM", fFree2: "No reservation", fRsv2: "Reservation", qSort: "Sort by", sorts: {"dep": "Departure", "arr": "Arrival", "dur": "Travel time", "fare": "Fare"}, qBoardAt: "Board", qAlightAt: "Get off", qMap: "Map", qStopInfo: "Stop info", jjFare: "from ¥3,000 (check official site)", jjEst: "approx.", qFareNA: "fare: see official site", qMore: "Show {n} more ▾", ttNote: "※ This is a timetable, not live seat availability. Check seats on each company's booking site.", jjNoPair: "JAMJAM Liner does not run between these stops.", aNoPair: "Alpico does not run between these stops.", aNagano: "Nagano Sta. East exit, stand 26 (some winter buses use stand 25)", aTitle: "Alpico Kotsu: booking and boarding", jjRulesTitle: "JAMJAM Liner \"Snow Liner\": booking and boarding", jjRules: ["Runs every day from 2026/12/19 to 2027/3/14, 4 buses each way.", "Fare: <b>from ¥3,000</b>; it may vary by date. The booking page shows the actual fare.", "<b class=\"ng\">Every bus needs a reservation</b>, by <b>6:00 am on the day of travel</b>, on the JAMJAM Liner website.", "Payment: card (VISA, MASTER, JCB, AMEX with 3-D Secure), convenience store or bank transfer. Unpaid bookings are cancelled automatically after the deadline.", "Booking from abroad: the site is also in Chinese and English, and it does not say bookings are limited to Japan (the Japan-only limit applies to Alpico's booking site).", "Be at the stop 15 minutes before departure with your booking confirmation. Changes / cancellation: 050-3802-1547 or the cancellation form on the website.", "Buses to Hakuba pick up only at Nagano and set down only at the Hakuba stops; buses to Nagano are the reverse. They stop in turn (not direct), and <b>arrival times are approximate</b>.", "<b>JAMJAM stops are not the same as Alpico's.</b> Check the stop details and map in each result (e.g. Tsugaike is the Central Parking Lot stop, not the Tsugaike Kaikan rotary).", "Operated by JamJam Express, sold by Nihon Youth Travel."], jjTTTitle: "JAMJAM Liner full timetable", lugTitle: "Skis, snowboards and luggage", lugA: ["Skis / snowboards: carried in the trunk (sometimes on a luggage seat inside). <b>A cover is required.</b>", "Trunk: free, no limit on number or size (please keep it to a minimum). No valuables, fragile items or power banks in the trunk.", "On board: free up to 10 kg, 0.027 m³ and 1 m long; larger items can use a luggage seat at half fare (max 30 kg, 0.25 m³, 2 m)."], lugJ: ["Skis / snowboards: up to 230 cm, 1 set per person, carried in the trunk in addition to normal luggage.", "Normal luggage in the trunk: 1 item per person, up to 160 cm (sum of three sides) and 10 kg. Trunk space is limited.", "On board: 1 item that fits the overhead rack. Keep power banks with you; bear spray is not allowed.", "Not accepted: musical instruments, bicycles, cardboard boxes, fragile or dangerous items, pets."], lugSrc: "From Alpico Kotsu's usage notes and JAMJAM Liner's \"How to use\" and \"Notes\" pages (checked 2026/12/12).", aboutTitle: "From Tokyo to Hakuba", lugOpA: "Alpico Kotsu", lugOpJ: "JAMJAM Liner", qBoth: 'Nagano ⇄ Hakuba is served by two bus companies, Alpico and JAMJAM Liner. See the information below for details.', jjOnly: ' (JAMJAM stop)', jjApprox: 'arrival approx.', jjNotYet: 'JAMJAM Liner does not run on this date (runs 12/19 – 3/14).', jjTag: 'JAMJAM · booking', jjSub: 'JAMJAM Liner (another bus company)', jjRow: 'Booking required　¥3,000　Bus {no}　arrival approx.', jjTitle: 'Another bus: JAMJAM Liner “Snow Liner” Nagano ⇄ Hakuba', jjPts: ['Runs every day from 2026/12/19 to 2027/3/14, 4 buses each way.', 'Fare: ¥3,000 one way.', '<b class="ng">Every bus needs a booking</b> on the JAMJAM Liner website, by 6:00 on the day of travel. Unpaid bookings are cancelled automatically after the payment deadline.', 'Be at the stop 15 minutes before departure.', 'Stops at Hakuba47, Hakuba Happo Bus Terminal, Iwatake Gondola and Tsugaike-kogen A. Buses to Hakuba call at each stop in turn (not direct); arrival times are approximate.', 'Run by JamJam Express, sold by Nihon Youth Travel.'], jjDown: 'To Hakuba　Nagano → Hakuba', jjUp: 'To Nagano　Hakuba → Nagano', jjBus: 'Bus', jjBook: 'Book on JAMJAM Liner', jjOff: '(not running on this date)', jjSrc: 'Source: JAMJAM Liner website (checked 2026/12/12). Official notices take precedence.', qDate: 'Date', qOff: 'This date is outside the winter timetable (2026/12/12 – 2027/3/26). Please check Alpico’s website.', qGo: 'Show {d} →', qDown: 'To Hakuba　Nagano → Hakuba', qUp: 'To Nagano　Hakuba → Nagano', qFrom: 'Get on at', qTo: 'Get off at', qCount: '{n} buses', qNone: 'No bus runs directly between these stops.', qMin: 'min', qFare: 'One-way fare (adult)', qFree: 'No reservation — just go to the stop.', qRsv: 'Reservation required', qBook: 'Book ↗', qSpecial: 'Runs on specific days only (see below)', qBus: 'Bus no.', fullTT: 'Full timetable',
      title: 'Nagano ↔ Hakuba Express Bus',
      lead: 'From Tokyo, most people take the Hokuriku Shinkansen to Nagano and change to the Alpico express bus at Nagano Station’s East exit. The bus serves Hakuba Happo Bus Terminal and the Hakuba area. Winter timetable: {p}.',
      mustTitle: 'Alpico Bus: booking and boarding', mustSub: "* Most buses need a reservation",
      must: [
        '<b class="ok">No reservation:</b> the “Direct” buses between Nagano Sta. East exit and Hakuba Happo Bus Terminal (non-stop) — {d1} a day to Hakuba, {d2} to Nagano. Just go to the stop.',
        '<b class="ng">Reservation required:</b> every bus to Iwatake, Tsugaike, Norikura or Cortina, and every bus from Hakuba stops back to Nagano except the Direct buses from Hakuba Happo Bus Terminal.',
        '<b class="ok">Exception:</b> the 17:10 and 18:20 buses from Nagano need no reservation; they stop at Hakuba Goryu, Hakuba Sta., Snow Peak and Happo Bus Terminal.',
        '<b class="ng">The booking site only works from inside Japan</b> (it does not open from overseas networks). If you cannot book before you arrive, take a Direct bus.',
        'Book at least 30 minutes before the bus leaves its first stop. If a bus is full you will have to take the next one, so arrive early.'
      ],
      rulePlan: 'Find a ski shuttle within Hakuba →',
      down: 'Nagano → Hakuba', up: 'Hakuba → Nagano',
      fAll: 'All buses', fFree: 'No reservation', fRsv: 'Reservation only', allStops: 'Show all stops',
      type: { r: 'Reservation', s: 'Reservation · specific days', d: 'Direct · no reservation', n: 'No reservation' },
      typeCol: 'Type', busNo: 'Bus no.', board: 'board', alight: 'alight', none: 'No buses match.',
      special: '“Specific days”: Sat, Sun & holidays from 12/12 to 3/22, and daily 12/29–1/3. On other weekdays (except 12/29–1/3) a 6:30 bus runs from Hakuba Happo to Nagano Prefectural Office / Nagano Bus Terminal (not in the table).',
      tableNote: '“—” means the bus does not stop there. Weather and road conditions can cause delays.',
      fareTitle: 'Fares (one way, adult)', fareFrom: 'From Nagano Sta. East exit / Hotel Metropolitan Nagano to',
      fareNote: 'Children (elementary school) and infants aged 1–5: half fare; under 1: free. Fare table revised 2025/12/13.',
      rsvTitle: 'Booking & tickets',
      rsv: [
        '<b>Reservation buses:</b> book on Highway Bus.com (only accessible from inside Japan). Booking opens at 4:00, two months before the travel date, and closes 30 minutes before the bus leaves its first stop. Buy your ticket at least 15 minutes before departure.',
        '<b>No-reservation buses:</b> buy a ticket from the staff at the stop or on the bus.',
        '<b>Payment:</b> contactless credit cards (Visa, JCB, American Express, Diners, Discover) on board.',
        '<b>Ticket offices:</b> ticket machines in the JR ticket office (Midori-no-madoguchi), JR Nagano Sta. 2F (6:00–20:00; cash, card, IC cards); Alpico Nagano Station Information Center (West Plaza Bldg 1F, 6:20–19:00); Alpico Hakuba office (8:00–18:00).'
      ],
      rsvBtn: 'Booking site (inside Japan only)', officialBtn: 'Alpico official page', enBtn: 'Alpico English',
      onTitle: 'On board', on: '4-across seats, free Wi-Fi (180 min per session). <b>No toilet and no rest stop</b> — use the toilet before boarding. No power outlets.',
      src: 'Source: Alpico Kotsu official website, winter timetable ({e} edition) and fare table (checked 2026/12/12). Check official announcements for changes.'
    }
  };
  var exFilter = 'all', exAll = false, exDir = params.get('exdir') === 'up' ? 'up' : 'down', exFrom = 'nagano', exTo = 'happo', exOpen = {};
  var exDate = /^\d{4}-\d{2}-\d{2}$/.test(params.get('exdate') || '') ? params.get('exdate') : jpNow().date;
  var exTime = /^\d{2}:\d{2}$/.test(params.get('extime') || '') ? params.get('extime') : jpNow().time;
  var exAllDay = params.get('exall') === '1' || (!params.get('extime') && exDate !== jpNow().date);
  var EX_OPS = ['all', 'free', 'rsv', 'a', 'j'], EX_SORTS = ['dep', 'arr', 'dur', 'fare'];
  var exOp = EX_OPS.indexOf(params.get('exf')) >= 0 ? params.get('exf') : 'all';
  var exSort = EX_SORTS.indexOf(params.get('exsort')) >= 0 ? params.get('exsort') : 'dep';
  // Japanese public holidays in the winter timetable period (3/21 falls on a Sunday, so 3/22 is the substitute holiday)
  var JP_HOLIDAYS = ['2027-01-01', '2027-01-11', '2027-02-11', '2027-02-23', '2027-03-21', '2027-03-22'];
  // "Specific days" buses: Sat, Sun and holidays 12/12–3/22, and every day 12/29–1/3
  function exSpecialDay(d) {
    if (d >= '2026-12-29' && d <= '2027-01-03') return true;
    if (d < '2026-12-12' || d > '2027-03-22') return false;
    var w = new Date(d + 'T00:00:00Z').getUTCDay();
    return w === 0 || w === 6 || JP_HOLIDAYS.indexOf(d) >= 0;
  }
  function exRuns(b, d) { var P = window.EXPRESS.period; return d >= P[0] && d <= P[1] && (b.type !== 's' || exSpecialDay(d)); }
  var EX_DEFAULT = { down: ['nagano', 'happo'], up: ['happo', 'nagano'] };
  // one-tap routes most visitors look for
  var EX_POPULAR = [['down', 'nagano', 'happo'], ['down', 'nagano', 'iwatake'], ['down', 'nagano', 'tsugaike'], ['down', 'nagano', 'jj:h47'], ['up', 'happo', 'nagano'], ['up', 'tsugaike', 'nagano']];
  var EX_POPNAME = { nagano: { zh: '長野', ja: '長野', en: 'Nagano' }, happo: { zh: '八方', ja: '八方', en: 'Happo' }, iwatake: { zh: '岩岳', ja: '岩岳', en: 'Iwatake' },
    tsugaike: { zh: '栂池', ja: '栂池', en: 'Tsugaike' }, 'jj:h47': { zh: '白馬47', ja: '白馬47', en: 'Hakuba47' } };
  function exNextDay(d) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + 1); return x.toISOString().slice(0, 10); }
  // Alpico and JAMJAM Liner share four stops (confirmed by Travel and Bread): Nagano Sta. East exit, Happo Bus Terminal,
  // Iwatake (JAMJAM "Iwatake Gondola") and Tsugaike Kogen (JAMJAM "Tsugaike-kogen A"). They are the same places, but the
  // two companies use different stop poles, so each result shows its own company's stop. Hakuba47 is JAMJAM only ('jj:' key),
  // slotted in after the nearest Alpico stop.
  var JJ_SHARED = { nagano: 'nagano', happo: 'happo', iwatake: 'gondola', tsugaike: 'tsugaikeA' }, JJ_ANCHOR = { h47: 'goryu' };
  function jjDir(dirId) { return window.JAMJAM ? window.JAMJAM.dirs.filter(function (d) { return d.id === dirId; })[0] : null; }
  function exStops(dirId) {
    var D = window.EXPRESS.dirs.filter(function (d) { return d.id === dirId; })[0], stops = D.stops.slice(), flags = D.flags.slice(), J = jjDir(dirId);
    if (J) Object.keys(JJ_ANCHOR).forEach(function (k) {
      // a JAMJAM-only stop takes JAMJAM's own boarding / alighting rule for that stop
      var i = stops.indexOf(JJ_ANCHOR[k]) + 1; stops.splice(i, 0, 'jj:' + k); flags.splice(i, 0, J.flags[J.stops.indexOf(k)]);
    });
    return { stops: stops, flags: flags };
  }
  function jjKey(k) { return JJ_SHARED[k] || (k.indexOf('jj:') === 0 ? k.slice(3) : null); }
  (function () { // stops from a shared link, if valid for the direction
    var D = exStops(exDir);
    exFrom = EX_DEFAULT[exDir][0]; exTo = EX_DEFAULT[exDir][1];
    var f = params.get('exfrom') ? D.stops.indexOf(params.get('exfrom')) : D.stops.indexOf(exFrom), g = D.stops.indexOf(params.get('exto'));
    if (f >= 0 && D.flags[f] !== 2 && g > f && D.flags[g] !== 1) { exFrom = D.stops[f]; exTo = D.stops[g]; }
  })();
  var EX_KEY = { down: ['nagano', 'goryu', 'sta', 'snowpeak', 'happo', 'iwatake', 'shinden', 'tsugaike', 'norikura', 'cortina'],
                 up: ['cortina', 'tsugaike', 'shinden', 'iwatake', 'happo', 'snowpeak', 'sta', 'goryu', 'nagano', 'zenkoji'] };
  // Alpico's official stop pages (each has a map): https://www.alpico.co.jp/traffic/station/<slug>/
  var ALPICO_PAGE = { nagano: 'nagano_sta', metro: 'metropolitan', senmi: 'senmi', miasa: 'miasa_pokapokalandmae', sansan: 'sunsunpark_hakuba',
    escal: 'escal_plaza', goryu: 'hakuba_goryu', sta: 'hakuba_sta', snowpeak: 'snowpeak_landstation_hakuba', happo: 'hakuba_happo_bt',
    iwatake: 'hakuba_iwatake', shinden: 'iwatake_shinden', kirikubo: 'exp_kirikubo', ochikura: 'exp_ochikura', tsugaike: 'tsugaike_kogen',
    norikura: 'hakuba_norikura', cortina: 'hakuba_cortina', zenkoji: 'zenkoji_daimon' };
  // Alpico fares between Senmi / Miasa and the Hakuba stops (fare table, 2025/12/13 revision). Norikura and Cortina are
  // listed only from Nagano, and Zenkoji Daimon is not in the table, so no fare is shown for those pairs.
  var ALPICO_MID_FARE = { sansan: [700, 900], escal: [900, 900], goryu: [900, 900], sta: [1700, 1700], snowpeak: [1700, 1700], happo: [1700, 1700],
    shinden: [1700, 1700], iwatake: [1700, 1700], kirikubo: [1700, 1700], ochikura: [2100, 2100], tsugaike: [2100, 2100] };
  function alpicoFare(a, b) {
    var X = window.EXPRESS, nag = { nagano: 1, metro: 1 }, f = null;
    var other = nag[a] ? b : nag[b] ? a : null;
    if (other) { X.fares.forEach(function (r) { if (r[0].indexOf(other) >= 0) f = r[1]; }); return f; }
    var mid = { senmi: 0, miasa: 1 }, m = a in mid ? a : b in mid ? b : null, o = m === a ? b : a;
    if (m && ALPICO_MID_FARE[o]) return ALPICO_MID_FARE[o][mid[m]];
    return null;
  }
  var hhmm = function (t) { return t && t.length === 4 ? '0' + t : t; };
  var toMinX = function (t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; };
  // All buses between the chosen stops on the chosen date, from both companies (no time filter, no sort)
  function exHits(dir, from, to, date) {
    var X = window.EXPRESS, JJ = window.JAMJAM, out = [];
    var D = X.dirs.filter(function (d) { return d.id === dir; })[0], fi = D.stops.indexOf(from), ti = D.stops.indexOf(to);
    var aPair = fi >= 0 && ti > fi && D.flags[fi] !== 2 && D.flags[ti] !== 1, fare = aPair ? alpicoFare(from, to) : null;
    if (aPair) D.buses.forEach(function (b) { if (b.t[fi] && b.t[ti] && exRuns(b, date)) out.push({ op: 'a', b: b, dep: b.t[fi], arr: b.t[ti], fare: fare, free: b.type === 'd' || b.type === 'n' }); });
    var JD = jjDir(dir), ja = JD ? JD.stops.indexOf(jjKey(from)) : -1, jb = JD ? JD.stops.indexOf(jjKey(to)) : -1;
    var jPair = ja >= 0 && jb > ja && JD.flags[ja] !== 2 && JD.flags[jb] !== 1, jOn = !!JJ && date >= JJ.period[0] && date <= JJ.period[1];
    if (jPair && jOn) JD.buses.forEach(function (b) { out.push({ op: 'j', b: b, dep: b.t[ja], arr: b.t[jb], fare: JJ.fare, free: false, ja: ja, jb: jb }); });
    return { hits: out, aPair: aPair, jPair: jPair, jOn: jOn };
  }
  function exSortHits(hits, mode) {
    var key = {
      dep: function (x) { return toMinX(x.dep); }, arr: function (x) { return toMinX(x.arr); },
      dur: function (x) { return toMinX(x.arr) - toMinX(x.dep); }, fare: function (x) { return x.fare == null ? 1e9 : x.fare; }
    }[mode];
    return hits.slice().sort(function (a, b) { return key(a) - key(b) || toMinX(a.dep) - toMinX(b.dep); });
  }
  function exPassOp(x, op) {
    return op === 'all' || (op === 'free' ? x.free : op === 'rsv' ? !x.free : op === 'a' ? x.op === 'a' : x.op === 'j');
  }
  function renderExpress() {
    var X = window.EXPRESS, T = EXT[lang], JJ = window.JAMJAM;
    if (!X) return;
    var md = function (d) { return d.slice(0, 4) + '/' + +d.slice(5, 7) + '/' + +d.slice(8, 10); };
    var nDirect = function (id) { return X.dirs.filter(function (d) { return d.id === id; })[0].buses.filter(function (b) { return b.type === 'd'; }).length; };
    var sName = function (k) { return esc(X.stops[k][lang] || X.stops[k].en); };
    var SHORT = { snowpeak: 'Snow Peak', metro: 'Metropolitan', escal: { zh: '五龍 Escal', ja: 'エスカルプラザ', en: 'Escal Plaza' }, iwatake: { zh: '岩岳滑雪場', ja: '岩岳MR', en: 'Iwatake MR' }, miasa: { zh: '美麻', ja: '美麻', en: 'Miasa' }, sansan: { zh: 'Sansan Park', ja: 'サンサンパーク', en: 'Sansan Park' }, nagano: { zh: '長野站東口', ja: '長野駅東口', en: 'Nagano Sta.' } };
    var hName = function (k) { var v = SHORT[k]; return v ? esc(typeof v === 'string' ? v : v[lang]) : sName(k); };
    var jName = function (k) { return esc(JJ.stops[k][lang] || JJ.stops[k].en); };
    var uName = function (k) {
      if (k.indexOf('jj:') !== 0) return sName(k);
      var j = jjKey(k); return jName(j) + (j === 'h47' ? '' : esc(T.jjOnly));
    };
    var ext = function (href, label, cls) { return '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + href + '" target="_blank" rel="noopener">' + label + '</a>'; };
    var yen = function (n) { return '¥' + n.toLocaleString('en'); };
    var det = function (k, cls, summary, body) {
      return '<details class="card ' + cls + '" data-k="' + k + '"' + (exOpen[k] ? ' open' : '') + '><summary>' + summary + '</summary>' + body + '</details>';
    };
    var U = exStops(exDir), fu = U.stops.indexOf(exFrom);
    // ---- search card (top of the tab) ----
    var h = '<div class="card exq"><h2 class="exh2">' + esc(T.title) + '</h2><p class="exnote" style="margin:0 0 10px">' + esc(T.qBoth) + '</p>' +
      '<div class="seg exdirseg" role="group">' +
      [['down', T.qDown], ['up', T.qUp]].map(function (o) { return '<button type="button" data-exdir="' + o[0] + '" class="' + (exDir === o[0] ? 'on' : '') + '">' + esc(o[1]) + '</button>'; }).join('') +
      '</div><div class="expop"><span class="expoplbl">' + esc(T.popTitle) + '</span>' + EX_POPULAR.map(function (r) {
        var on = r[0] === exDir && r[1] === exFrom && r[2] === exTo;
        return '<button type="button" data-expop="' + r.join('|') + '" class="' + (on ? 'on' : '') + '">' + esc(EX_POPNAME[r[1]][lang]) + ' → ' + esc(EX_POPNAME[r[2]][lang]) + '</button>'; }).join('') +
      '</div><div class="exsel"><label>' + esc(T.qFrom) + '<select id="exFrom">' +
      U.stops.map(function (k, i) { return U.flags[i] === 2 || i === U.stops.length - 1 ? '' : '<option value="' + k + '"' + (k === exFrom ? ' selected' : '') + '>' + uName(k) + '</option>'; }).join('') +
      '</select></label><span class="exarrow">→</span><label>' + esc(T.qTo) + '<select id="exTo">' +
      U.stops.map(function (k, i) { return U.flags[i] === 1 || i <= fu ? '' : '<option value="' + k + '"' + (k === exTo ? ' selected' : '') + '>' + uName(k) + '</option>'; }).join('') +
      '</select></label></div>' +
      '<div class="exdaterow"><label>' + esc(T.qDate) + ' <input type="date" id="exDate" value="' + exDate + '" min="2026-12-01" max="2027-04-30"></label>' +
      '<label>' + esc(T.qTime) + ' <span class="timerow"><input type="time" id="exTime" step="300" value="' + exTime + '"' + (exAllDay ? ' disabled' : '') + '>' +
      '<button type="button" class="nowbtn" id="exNow">' + esc(T.qNow) + '</button></span></label>' +
      '<label class="chk"><input type="checkbox" id="exAllDay"' + (exAllDay ? ' checked' : '') + '> ' + esc(T.qAllDay) + '</label></div>' +
      '<div class="exctl2"><div class="seg exopseg" role="group">' +
      [['all', T.fAll], ['free', T.fFree2], ['rsv', T.fRsv2], ['a', T.fOpA], ['j', T.fOpJ]].map(function (o) {
        return '<button type="button" data-exop="' + o[0] + '" class="' + (exOp === o[0] ? 'on' : '') + '">' + esc(o[1]) + '</button>'; }).join('') +
      '</div><label class="exsort">' + esc(T.qSort) + ' <select id="exSort">' + EX_SORTS.map(function (k) {
        return '<option value="' + k + '"' + (exSort === k ? ' selected' : '') + '>' + esc(T.sorts[k]) + '</option>'; }).join('') + '</select></label>' +
      '<button type="button" class="copybtn">' + esc(t('copyLink')) + '</button></div>';
    var enName = function (k) { return k.indexOf('jj:') === 0 ? JJ.stops[jjKey(k)].en : X.stops[k].en; };
    trackOnce('express', exDir + exFrom + exTo, 'search_express', { direction: exDir, from_stop: enName(exFrom), to_stop: enName(exTo) });
    var inSeason = exDate >= X.period[0] && exDate <= X.period[1];
    var R = exHits(exDir, exFrom, exTo, exDate);
    var opHits = R.hits.filter(function (x) { return exPassOp(x, exOp); });
    var shown = exSortHits(opHits.filter(function (x) { return exAllDay || toMinX(x.dep) >= toMinX(exTime); }), exSort);
    // the stop line of one result: the company's own stop name, where it is, and its official map
    var stopLine = function (x, end) {
      var k = end ? exTo : exFrom, lbl = '<span class="exsl">' + esc(end ? T.qAlightAt : T.qBoardAt) + '</span>';
      if (x.op === 'j') {
        var s = JJ.stops[jjKey(k)];
        return '<div class="exstop">' + lbl + '<b>' + jName(jjKey(k)) + '</b>　' + esc(s.place[lang] || s.place.en) + '　' + ext(JJ.mapUrl(s.map, end), esc(T.qMap) + ' ↗') + '</div>';
      }
      return '<div class="exstop">' + lbl + '<b>' + sName(k) + '</b>' + (k === 'nagano' && !end ? '　' + esc(T.aNagano) : '') +
        (ALPICO_PAGE[k] ? '　' + ext('https://www.alpico.co.jp/traffic/station/' + ALPICO_PAGE[k] + '/', esc(T.qStopInfo) + ' ↗') : '') + '</div>';
    };
    var jn = jpNow(), jjDay = exDate === jn.date ? (jn.time >= '06:00' ? T.jjClosed : T.jjOpenToday) : '';
    var row = function (x) {
      var b = x.b, dur = (toMinX(x.arr) - toMinX(x.dep)) + ' ' + esc(T.qMin), j = x.op === 'j';
      var cls = j ? 'jj' : x.free ? 'free' : 'rsv';
      var tag = j ? '<span class="extag jj">' + esc(T.jjTag) + '</span>' : '<span class="extag ' + b.type + '">' + esc(T.type[b.type]) + '</span>';
      var fare = j ? esc(T.jjFare) : x.fare ? yen(x.fare) : esc(T.qFareNA);
      var book = j ? ext(b.book, esc('JAMJAM ' + T.qBook), 'exbook jj') : x.free ? '' : ext(X.links.reserve, esc('Alpico ' + T.qBook), 'exbook');
      return '<div class="exres ' + cls + '" data-op="' + x.op + '" data-no="' + (b.no || '') + '"><div class="exrt"><span class="t">' + hhmm(x.dep) + '</span><span class="arrow">→</span><span class="t">' + hhmm(x.arr) + '</span>' +
        (j ? '<span class="apx">' + esc(T.jjEst) + '</span>' : '') + '<span class="dur">' + dur + '</span>' + tag + '</div>' +
        '<div class="exrd"><span class="exop' + (j ? ' jj' : '') + '">' + (j ? 'JAMJAM Liner' : 'Alpico') + '</span>' +
          (j || !x.free ? '<b>' + esc(T.qRsv) + '</b>' : esc(T.qFree)) + (b.no ? '　' + esc(T.qBus) + ' ' + b.no : '') + '　<span class="exfare1">' + fare + '</span>' +
          (b.type === 's' ? '<br>' + esc(T.qSpecial) : '') + '</div>' +
        (j && jjDay ? '<div class="exwarn">' + esc(jjDay) + '</div>' : '') +
        stopLine(x, false) + stopLine(x, true) + (book ? '<div class="exbookrow">' + book + '</div>' : '') + '</div>';
    };
    if (!inSeason && !(R.jPair && R.jOn)) {
      h += '<div class="note">' + esc(T.qOff) + '</div>' + (exDate < X.period[0] ? '<button type="button" class="linkbtn" data-exgodate="' + X.period[0] + '">' + esc(T.qGo.replace('{d}', md(X.period[0]))) + '</button>' : '');
    } else if (!R.hits.length) {
      var jjDates = R.jPair && !R.jOn;
      h += '<div class="empty">' + esc(jjDates ? T.jjNotYet : T.qTryPlan) + ' ' +
        (jjDates && exDate < JJ.period[0] ? '<button type="button" class="linkbtn" data-exgodate="' + JJ.period[0] + '">' + esc(T.qGo.replace('{d}', md(JJ.period[0]))) + '</button>'
          : jjDates ? '' : '<button type="button" class="linkbtn" data-goto="plan">' + esc(T.rulePlan) + '</button>') + '</div>';
    } else if (!opHits.length) {
      var why = exOp === 'j' && !R.jPair ? T.jjNoPair : exOp === 'j' && !R.jOn ? T.jjNotYet : exOp === 'a' && !R.aPair ? T.aNoPair : T.qFilterNone;
      h += '<div class="empty">' + esc(why) + ' <button type="button" class="linkbtn" data-exop="all">' + esc(T.qClearFilter) + '</button></div>';
    } else if (!shown.length) {
      h += '<div class="empty">' + esc(T.qAfter.replace('{t}', exTime)) + ' <button type="button" class="linkbtn" data-exshowall="1">' + esc(T.qShowAll) + '</button>' +
        (exDate < X.period[1] ? ' <button type="button" class="linkbtn" data-exgodate="' + exNextDay(exDate) + '">' + esc(T.qNextDay.replace('{d}', md(exNextDay(exDate)))) + '</button>' : '') + '</div>';
    } else {
      h += '<div class="exqmeta">' + esc(T.qCount.replace('{n}', shown.length)) + (R.jPair && !R.jOn && exOp !== 'a' ? '　·　' + esc(T.jjNotYet) : '') + '</div>';
      if (exDate < jn.date) h += '<div class="note">' + esc(T.qPast) + ' <button type="button" class="linkbtn" data-exgodate="' + jn.date + '">' + esc(T.qToday) + '</button></div>';
      if (exSort === 'fare' && shown.some(function (x) { return x.op === 'j'; })) h += '<p class="exnote">' + esc(T.fareSortNote) + '</p>';
      var FIRST = 6;
      h += shown.slice(0, FIRST).map(row).join('');
      if (shown.length > FIRST) h += '<div class="exmore" hidden>' + shown.slice(FIRST).map(row).join('') + '</div><button type="button" class="morebtn exmorebtn">' + esc(T.qMore.replace('{n}', shown.length - FIRST)) + '</button>';
    }
    h += '<p class="exnote exttnote">' + esc(T.ttNote) + '</p></div>';
    // ---- notices, below the results ----
    h += '<div class="card exalert"><h3>' + esc(T.mustTitle) + '</h3><p class="exmustsub">' + esc(T.mustSub) + '</p><ul>' +
      T.must.map(function (m) { return '<li>' + m.replace('{d1}', nDirect('down')).replace('{d2}', nDirect('up')) + '</li>'; }).join('') +
      '</ul><h4>' + esc(T.rsvTitle) + '</h4><ul class="rules">' + T.rsv.map(function (r) { return '<li>' + r + '</li>'; }).join('') +
      '<li>' + esc(T.special) + '</li><li>' + T.on + '</li></ul>' +
      '<div class="exlinks">' + ext(X.links.reserve, esc(T.rsvBtn) + ' ↗', 'exbtn') + ext(X.links.official, esc(T.officialBtn) + ' ↗', 'exbtn ghost') +
      ext(X.links.english, esc(T.enBtn) + ' ↗', 'exbtn ghost') + '</div></div>';
    if (JJ) h += '<div class="card jjcard"><h3>' + esc(T.jjRulesTitle) + '</h3><ul class="rules">' + T.jjRules.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>' +
      '<p class="exbtns">' + ext(JJ.dirs[0].link, esc(T.jjBook) + ' ↗', 'exbtn jj') + '</p><p class="exnote">' + esc(T.jjSrc) + '</p></div>';
    h += det('lug', 'exlug', esc(T.lugTitle),
      '<h4>' + esc(T.lugOpA) + '</h4><ul class="rules">' + T.lugA.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>' +
      '<h4>' + esc(T.lugOpJ) + '</h4><ul class="rules">' + T.lugJ.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>' +
      '<p class="exnote">' + esc(T.lugSrc) + '</p>');
    h += det('fare', 'exfarecard', esc(T.fareTitle),
      '<div class="exfaregrid"><div class="exfarecol"><h4>' + esc(T.lugOpA) + '</h4><p class="exnote">' + esc(T.fareFrom) + '</p><table class="exfare"><tbody>' +
      X.fares.map(function (f) { return '<tr><td>' + f[0].map(sName).join('、') + '</td><td class="yen">¥' + f[1].toLocaleString('en') + '</td></tr>'; }).join('') +
      '</tbody></table><p class="exnote">' + esc(T.fareNote) + '</p></div>' +
      (JJ ? '<div class="exfarecol jj"><h4>' + esc(T.lugOpJ) + '</h4><p class="exnote">' + esc(T.jjFareFrom) + '</p><table class="exfare"><tbody><tr><td>' +
        ['h47', 'happo', 'gondola', 'tsugaikeA'].map(jName).join('、') + '</td><td class="yen">' + esc(T.jjFare) + '</td></tr></tbody></table></div>' : '') + '</div>');
    // Alpico full timetable
    var full = '<div class="exctl"><div class="seg" role="group">' +
      [['all', T.fAll], ['free', T.fFree], ['rsv', T.fRsv]].map(function (f) {
        return '<button type="button" data-exf="' + f[0] + '" class="' + (exFilter === f[0] ? 'on' : '') + '">' + esc(f[1]) + '</button>'; }).join('') +
      '</div><label class="chk"><input type="checkbox" id="exAll"' + (exAll ? ' checked' : '') + '> ' + esc(T.allStops) + '</label></div>';
    X.dirs.forEach(function (d) {
      var idx = d.stops.map(function (s, i) { return i; }).filter(function (i) { return exAll || EX_KEY[d.id].indexOf(d.stops[i]) >= 0; });
      var buses = d.buses.filter(function (b) {
        var free = b.type === 'd' || b.type === 'n';
        return exFilter === 'all' || (exFilter === 'free' ? free : !free);
      });
      full += '<h3 class="exdir">' + esc(d.id === 'down' ? T.down : T.up) + '</h3>';
      if (!buses.length) { full += '<div class="empty">' + esc(T.none) + '</div>'; return; }
      full += '<div class="ttscroll"><table class="tt ex"><thead><tr><th class="stop">' + esc(T.typeCol) + '</th>' +
        idx.map(function (i) {
          var f = d.flags[i];
          return '<th>' + hName(d.stops[i]) + (f ? '<span class="exfl">' + esc(f === 1 ? T.board : T.alight) + '</span>' : '') + '</th>'; }).join('') +
        '</tr></thead><tbody>' + buses.map(function (b) {
          var free = b.type === 'd' || b.type === 'n';
          return '<tr class="' + (free ? 'free' : 'rsv') + '"><td class="stop"><span class="extag ' + b.type + '">' + esc(T.type[b.type]) + '</span>' +
            (b.no ? '<small>' + esc(T.busNo) + ' ' + b.no + '</small>' : '') + '</td>' +
            idx.map(function (i) { return '<td>' + (hhmm(b.t[i]) || '<span class="no">—</span>') + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
    });
    full += '<p class="exnote">' + esc(T.special) + '</p><p class="exnote">' + esc(T.tableNote) + '</p>';
    h += det('full', 'exfull', 'Alpico ' + esc(T.fullTT), full);
    if (JJ) {
      var jt = '';
      JJ.dirs.forEach(function (d) {
        jt += '<h4>' + esc(d.id === 'down' ? T.jjDown : T.jjUp) + '</h4><div class="ttscroll"><table class="tt jjtt"><thead><tr><th>' + esc(T.jjBus) + '</th>' +
          d.stops.map(function (k, i) { return '<th>' + jName(k) + '<span class="exfl">' + esc(d.flags[i] === 1 ? T.board : T.alight) + '</span></th>'; }).join('') + '</tr></thead><tbody>' +
          d.buses.map(function (b) { return '<tr><td>' + ext(b.book, b.no + ' ↗') + '</td>' + b.t.map(function (x, i) { return '<td>' + hhmm(x) + (d.flags[i] === 2 ? '<small>' + esc(T.jjEst) + '</small>' : '') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      });
      h += det('jjfull', 'exfull jjfull', esc(T.jjTTTitle), jt + '<p class="exnote">' + esc(T.jjSrc) + '</p>');
    }
    h += '<div class="card exhead"><h3>' + esc(T.aboutTitle) + '</h3><p>' + esc(T.lead.replace('{p}', md(X.period[0]) + '～' + md(X.period[1]))) + '</p>' +
      '<button type="button" class="linkbtn" data-goto="plan">' + esc(T.rulePlan) + '</button></div>';
    h += '<p class="exsrc">' + esc(T.src.replace('{e}', X.edition.replace(/-/g, '/'))) + '</p>';
    $('#expressBody').innerHTML = h;
    syncUrl();
  }
  $('#expressBody').addEventListener('click', function (e) {
    var jk = e.target.closest('a[href*="jamjamliner.jp"]');
    if (jk && !/meetmap/.test(jk.href)) track('click_reserve', { operator: 'jamjam', place: jk.closest('.exres') ? 'result' : 'button', direction: exDir });
    var bk = e.target.closest('a[href*="highwaybus.com"]');
    if (bk) track('click_reserve', { operator: 'alpico', place: bk.closest('.exres') ? 'result' : 'button', direction: exDir, from_stop: exFrom, to_stop: exTo });
    var cp = e.target.closest('.copybtn'); if (cp) { copyLink(cp); return; }
    var mb = e.target.closest('.exmorebtn'); if (mb) { mb.previousElementSibling.hidden = false; mb.remove(); return; }
    var eg = e.target.closest('[data-exgodate]'); if (eg) { exDate = eg.getAttribute('data-exgodate'); exAllDay = exDate !== jpNow().date; renderExpress(); return; }
    var pop = e.target.closest('[data-expop]'); if (pop) { var pr = pop.getAttribute('data-expop').split('|'); exDir = pr[0]; exFrom = pr[1]; exTo = pr[2]; renderExpress(); return; }
    if (e.target.closest('[data-exshowall]')) { exAllDay = true; renderExpress(); return; }
    if (e.target.closest('#exNow')) { var n = jpNow(); exDate = n.date; exTime = n.time; exAllDay = false; renderExpress(); return; }
    var op = e.target.closest('[data-exop]'); if (op) { exOp = op.getAttribute('data-exop'); renderExpress(); return; }
    var f = e.target.closest('[data-exf]'); if (f) { exFilter = f.getAttribute('data-exf'); renderExpress(); return; }
    var dr = e.target.closest('[data-exdir]'); if (dr) {
      var nd = dr.getAttribute('data-exdir');
      if (nd !== exDir) {
        var S = exStops(nd), fi = S.stops.indexOf(exTo), ti = S.stops.indexOf(exFrom);
        var ok = fi >= 0 && ti > fi && S.flags[fi] !== 2 && S.flags[ti] !== 1;
        exDir = nd; exFrom = ok ? S.stops[fi] : EX_DEFAULT[nd][0]; exTo = ok ? S.stops[ti] : EX_DEFAULT[nd][1];
      }
      renderExpress(); return;
    }
    var g = e.target.closest('[data-goto]'); if (g) { showTab(g.getAttribute('data-goto')); window.scrollTo(0, 0); }
  });
  $('#expressBody').addEventListener('change', function (e) {
    var id = e.target.id;
    if (id === 'exAll') { exAll = e.target.checked; renderExpress(); }
    else if (id === 'exDate') { if (e.target.value) { exDate = e.target.value; if (exDate !== jpNow().date) exAllDay = true; } renderExpress(); }
    else if (id === 'exTime') { if (e.target.value) exTime = e.target.value; renderExpress(); }
    else if (id === 'exAllDay') { exAllDay = e.target.checked; renderExpress(); }
    else if (id === 'exSort') { exSort = e.target.value; renderExpress(); }
    else if (id === 'exFrom') {
      exFrom = e.target.value;
      var D = exStops(exDir), fi = D.stops.indexOf(exFrom);
      if (D.stops.indexOf(exTo) <= fi || D.flags[D.stops.indexOf(exTo)] === 1) {
        // keep the usual destination if it is still reachable, else the first allowed stop after the boarding stop
        var dflt = EX_DEFAULT[exDir][1], di = D.stops.indexOf(dflt);
        exTo = di > fi ? dflt : D.stops.filter(function (k, i) { return i > fi && D.flags[i] !== 1; })[0];
      }
      renderExpress();
    } else if (id === 'exTo') { exTo = e.target.value; renderExpress(); }
  });
  $('#expressBody').addEventListener('toggle', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (k) exOpen[k] = e.target.open; }, true);
  $('#lineDateOnly').checked = params.get('only') === '1';
  $('#lineDateOnly').addEventListener('change', renderLines);
  $('#results').addEventListener('change', function (e) { if (e.target.id === 'sortSel') { sortMode = e.target.value; renderPlan(); } });
  $('#results').addEventListener('click', function (e) {
    var cp = e.target.closest('.copybtn'); if (cp) { copyLink(cp); return; }
    var gd = e.target.closest('[data-godate]'); if (gd) { $('#date').value = gd.getAttribute('data-godate'); $('#allday').checked = true; renderAll(); return; }
    var b = e.target.closest('.morebtn'); if (!b) return;
    b.previousElementSibling.hidden = false; b.remove();
  });
  $('#planForm').addEventListener('submit', function (e) { e.preventDefault(); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="https://travelandbread.com"]');
    if (a) track('click_travelandbread', { place: a.className || 'link' });
  });
  applyLang();
  showTab(curTab);

  // When embedded in an iframe (e.g. a WordPress post), tell the host page our
  // height so its embed snippet can size the frame to fit. Only a number is sent.
  if (window.parent !== window) {
    document.documentElement.classList.add('embedded');
    var lastH = 0;
    var postH = function () {
      var h = Math.ceil(document.body.getBoundingClientRect().height);
      if (h !== lastH) { lastH = h; try { window.parent.postMessage({ hvHeight: h }, '*'); } catch (e) {} }
    };
    if (window.ResizeObserver) new ResizeObserver(postH).observe(document.body);
    window.addEventListener('load', postH); postH();
  }
})();
