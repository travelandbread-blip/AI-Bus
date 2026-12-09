(function () {
  'use strict';
  var TT = window.TT;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // ---------- i18n ----------
  var I18N = {
    zh: {
      credit: '由 長野玩家・旅行麵包 Travel & Bread 整理製作',
      showMore: '顯示其餘 {n} 班 ▾',
      about: '關於 Travel & Bread →',
      title: '白馬谷接駁巴士 時刻表', subtitle: 'Hakuba Valley Shuttle Bus 2026-27・轉乘查詢',
      tabPlan: '路線查詢', tabLines: '各路線時刻表', tabInfo: '票價・資訊', tabAbout: '關於我們', aboutTitle: '長野玩家・旅行麵包 Travel & Bread', aboutText: '這個時刻表由長野玩家・旅行麵包整理製作，希望幫助大家在白馬順利搭車、玩得開心。更多長野與白馬的旅遊資訊，歡迎到我們的網站。', aboutBtn: '前往 Travel & Bread 網站 →',
      from: '上車站', to: '下車站', date: '日期', departAfter: '出發時間（之後）', allDay: '顯示全天',
      choose: '— 請選擇車站 —', now: '現在', arrS: '到', depS: '發', skiPick: '點選下方站點設為：', hubLbl: '主要站點', skiLbl2: '⛷ 滑雪場', skiFrom: '上車站', skiTo: '下車站', tagFrom: '上車', tagTo: '下車', skiGroup: '⛷ 滑雪場', skiTag: '滑雪場', direct: '直達班次', transfer: '轉乘方案', freq: '循環接駁',
      noResult: '這一天沒有符合條件的班次。', pickBoth: '請選擇上車站與下車站。', same: '上車站與下車站相同。',
      noService: '這一天沒有行駛中的路線（運行期間約為 2026/12/12～2027/3/31）。',
      board: '上車', alight: '下車', min: '分', xferAt: '在此轉乘，等候 {m} 分',
      approx: '依發車時間', approxTip: '只標示起點發車時間，請提早候車',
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
      dayOff: '本日不行駛', notRun: '此日期無行駛'
    },
    ja: {
      credit: '長野玩家・旅行麵包（Travel & Bread）作成',
      showMore: '残り {n} 便を表示 ▾',
      about: 'Travel & Bread について →',
      title: '白馬バレー シャトルバス 時刻表', subtitle: 'Hakuba Valley Shuttle Bus 2026-27・乗換検索',
      tabPlan: '乗換検索', tabLines: '路線別時刻表', tabInfo: '運賃・案内', tabAbout: '私たちについて', aboutTitle: '長野玩家・旅行麵包 Travel & Bread', aboutText: 'この時刻表は長野玩家・旅行麵包（Travel & Bread）が作成しました。白馬でのバス移動に役立てば幸いです。長野・白馬の旅行情報は私たちのウェブサイトへどうぞ。', aboutBtn: 'Travel & Bread のサイトへ →',
      from: '乗車バス停', to: '降車バス停', date: '日付', departAfter: '出発時刻（以降）', allDay: '終日表示',
      choose: '— バス停を選択 —', now: '現在', arrS: '着', depS: '発', skiPick: '下のバス停をタップして設定：', hubLbl: '主要バス停', skiLbl2: '⛷ スキー場', skiFrom: '乗車', skiTo: '降車', tagFrom: '乗車', tagTo: '降車', skiGroup: '⛷ スキー場', skiTag: 'スキー場', direct: '直通便', transfer: '乗換ルート', freq: '循環シャトル',
      noResult: 'この日は条件に合う便がありません。', pickBoth: '乗車・降車バス停を選択してください。', same: '乗車と降車のバス停が同じです。',
      noService: 'この日は運行している路線がありません（運行期間はおおむね 2026/12/12～2027/3/31）。',
      board: '乗車', alight: '降車', min: '分', xferAt: 'ここで乗換、待ち時間 {m} 分',
      approx: '発車時刻目安', approxTip: '始発の出発時刻のみ記載。早めにお待ちください',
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
      dayOff: '本日運休', notRun: 'この日は運行しません'
    },
    en: {
      credit: 'Made by Travel & Bread (長野玩家・旅行麵包)',
      showMore: 'Show {n} more ▾',
      about: 'About Travel & Bread →',
      title: 'Hakuba Valley Shuttle Bus', subtitle: 'Timetable 2026-27 · Journey planner',
      tabPlan: 'Journey', tabLines: 'Timetables', tabInfo: 'Fares & Info', tabAbout: 'About Us', aboutTitle: 'Travel & Bread (長野玩家・旅行麵包)', aboutText: 'This timetable was put together by Travel & Bread to help you get around Hakuba by bus. For more travel tips on Nagano and Hakuba, visit our website.', aboutBtn: 'Visit Travel & Bread →',
      from: 'From', to: 'To', date: 'Date', departAfter: 'Depart after', allDay: 'Whole day',
      choose: '— Select a stop —', now: 'Now', arrS: 'arr.', depS: 'dep.', skiPick: 'Tap a stop below to set it as:', hubLbl: 'Main stops', skiLbl2: '⛷ Ski resorts', skiFrom: 'From', skiTo: 'To', tagFrom: 'From', tagTo: 'To', skiGroup: '⛷ Ski resorts', skiTag: 'Ski resort', direct: 'Direct services', transfer: 'With a transfer', freq: 'Continuous shuttle',
      noResult: 'No matching services on this day.', pickBoth: 'Please choose both stops.', same: 'Boarding and alighting stops are the same.',
      noService: 'No lines run on this date (season is roughly 2026/12/12 – 2027/3/31).',
      board: 'Board', alight: 'Alight', min: 'min', xferAt: 'Transfer here, wait {m} min',
      approx: 'after', approxTip: 'Only the first departure time is published — wait early',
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
      dayOff: 'Not running today', notRun: 'Not running on this date'
    }
  };
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var lang = (I18N[store.get('hvLang')] && store.get('hvLang')) || (I18N[window.HV_LANG] && window.HV_LANG) || ((function (n) { n = (n || '').toLowerCase(); return n.indexOf('zh') === 0 ? 'zh' : n.indexOf('ja') === 0 ? 'ja' : 'en'; })(navigator.language));
  var params = new URLSearchParams(location.search);
  if (I18N[params.get('lang')]) lang = params.get('lang');
  function t(k, vars) {
    var s = I18N[lang][k]; if (s == null) s = k;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.replace('{' + v + '}', vars[v]); });
    return s;
  }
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
  var MIN_XFER = 3;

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
    xfer.sort(function (a, b) { return a.arr - b.arr || b.dep - a.dep; });
    var kept = [];
    xfer.forEach(function (x) {
      var dominated = direct.some(function (d) { return d.arr != null && d.dep >= x.dep && d.arr <= x.arr; }) ||
        kept.some(function (y) { return y.dep >= x.dep && y.arr <= x.arr; });
      if (!dominated) kept.push(x);
    });
    var sortFn = function (a, b) { return a.dep - b.dep || (a.arr || 9999) - (b.arr || 9999); };
    direct.sort(sortFn); kept.sort(sortFn);
    var freq = TT.freq.filter(function (f) {
      var r = routeById[f.l];
      return f.stops.indexOf(from) >= 0 && f.stops.indexOf(to) >= 0 && inRange(date, r.period[0], r.period[1]);
    });
    if (after != null) {
      var f1 = function (x) { return x.dep >= after; };
      return { direct: direct.filter(f1), xfer: kept.filter(f1), freq: freq, hiddenDirect: direct.length - direct.filter(f1).length, totalActive: active.length };
    }
    return { direct: direct, xfer: kept, freq: freq, hiddenDirect: 0, totalActive: active.length };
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
      '<div class="lt">' + arrTxt + '</div><div class="ls">' + stopHtml(b[0]) + ' <small>' + esc(stopAlt(b[0])) + '</small></div>';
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
      if (n === 0 && x.legs.length > 1) h += '<div class="leg" style="border:0;padding-top:0;margin-top:0"><div class="xf">⇄ ' + t('xferAt', { m: x.wait }) + '</div></div>';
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
    var h = '';
    if (!res.totalActive) { out.innerHTML = '<div class="note">' + t('noService') + '</div>'; return; }
    if (res.freq.length) {
      h += '<div class="sectitle">' + t('freq') + '</div>';
      res.freq.forEach(function (f) {
        var r = routeById[f.l];
        h += '<div class="itin"><div class="sum">' + badge(f.l) + '<b>' + esc(L(r)) + '</b></div><div class="leg" style="grid-template-columns:1fr">' +
          t('every', { n: f.every, a: f.from, b: f.to }) + (r.fare ? ' · ' + esc(L(r.fare)) : '') + '</div></div>';
      });
    }
    h += '<div class="sectitle">' + t('direct') + '</div>';
    if (res.direct.length) h += listHtml(res.direct);
    else h += '<div class="empty">' + (res.hiddenDirect ? t('laterDay') : t('noResult')) + '</div>';
    if (res.xfer.length) {
      h += '<div class="sectitle">' + t('transfer') + '</div><div class="note info">' + t('xferNote') + '</div>' + listHtml(res.xfer.slice(0, 12));
    }
    var usesFree = res.direct.concat(res.xfer).some(function (x) { return x.legs.some(function (l) { return routeById[l.tr.l].cat === 'free'; }); });
    if (!res.direct.length && !res.xfer.length && !res.hiddenDirect) h += '<div class="note info">' + t('noneHint') + '</div>';
    else if (usesFree) h += '<div class="note info">' + t('freeNote') + '</div>';
    out.innerHTML = h;
  }
  // Show the first few buses; the rest sit behind a "show more" button so the
  // page (and an embedded frame) stays short.
  var SHOW_FIRST = 4;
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
  }

  // ---------- timetables ----------
  var curLine = params.get('line') || 'V', curSub = null;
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
    if (curLine === 'HAS') {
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
  var curTab = ['plan', 'lines', 'info', 'about'].indexOf(params.get('tab')) >= 0 ? params.get('tab') : 'plan';
  function applyLang() {
    document.documentElement.lang = { zh: 'zh-Hant', ja: 'ja', en: 'en' }[lang];
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('.lang button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-lang') === lang); });
    document.title = { zh: '白馬谷接駁巴士時刻表 2026-27｜Hakuba Valley Shuttle Bus', ja: '白馬バレー シャトルバス時刻表 2026-27', en: 'Hakuba Valley Shuttle Bus Timetable 2026-27' }[lang];
    fillStops(); renderAll();
  }
  function showTab(id) {
    curTab = id;
    $$('.tabs button').forEach(function (b) { var on = b.getAttribute('data-tab') === id; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    $$('.panel').forEach(function (p) { p.hidden = p.id !== 'tab-' + id; });
    renderAll();
  }
  function renderAll() {
    if (curTab === 'plan') { renderPlan(); renderSkiChips(); }
    else if (curTab === 'lines') renderLines();
    else if (curTab === 'info') renderInfo();
    syncUrl();
  }
  function syncUrl() {
    var q = new URLSearchParams();
    q.set('lang', lang); q.set('tab', curTab);
    if ($('#from').value !== '') q.set('from', $('#from').value);
    if ($('#to').value !== '') q.set('to', $('#to').value);
    q.set('date', $('#date').value);
    if (curTab === 'lines') q.set('line', curLine);
    try { history.replaceState(null, '', '?' + q.toString() + location.hash); } catch (e) {}
  }
  function todayStr() { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }

  // init
  var today = todayStr();
  $('#date').value = params.get('date') || today;
  var now = new Date();
  $('#time').value = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  $('#allday').checked = $('#date').value !== today;
  fillStops();
  if (params.get('from')) $('#from').value = params.get('from');
  if (params.get('to')) $('#to').value = params.get('to');

  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { lang = b.getAttribute('data-lang'); store.set('hvLang', lang); applyLang(); }); });
  $$('.tabs button').forEach(function (b) { b.addEventListener('click', function () { showTab(b.getAttribute('data-tab')); }); });
  ['#from', '#to', '#time', '#allday'].forEach(function (s) { $(s).addEventListener('change', renderAll); });
  $('#date').addEventListener('change', function () { if ($('#date').value !== today) $('#allday').checked = true; renderAll(); });
  $('#nowBtn').addEventListener('click', function () {
    var d = new Date(); today = todayStr();
    $('#date').value = today;
    $('#time').value = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    $('#allday').checked = false; renderAll();
  });
  $('#skiChips').addEventListener('click', pickChip);
  $('#hubChips').addEventListener('click', pickChip);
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
  $('#lineDateOnly').addEventListener('change', renderLines);
  $('#results').addEventListener('click', function (e) {
    var b = e.target.closest('.morebtn'); if (!b) return;
    b.previousElementSibling.hidden = false; b.remove();
  });
  $('#planForm').addEventListener('submit', function (e) { e.preventDefault(); });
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
