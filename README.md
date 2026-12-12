# 白馬巴士時刻表 / Hakuba Bus Timetable 2026-27

https://bus.travelandbread.com — 免費的白馬交通查詢工具，中文 / 日本語 / English。純靜態網頁（HTML + JS，沒有伺服器程式），由 GitHub Pages 發布。

## 功能

- **路線查詢**：白馬谷接駁巴士 14 條路線（V, N, T, E, I, H, R, F, G, L, O, GO, KN, HAS）。選上車站、下車站、日期與時間，列出直達班次與一次轉乘方案。主要站點與滑雪場有一鍵按鈕。
- **各路線時刻表**：每條路線的完整時刻表，可只顯示指定日期行駛的班次。
- **票價・資訊**：票價、運行期間、電話、計程車、全山共通票。
- **長野⇄白馬**：Alpico 交通與 JAMJAM Liner 兩家高速巴士合併查詢（去程 / 回程、上下車地點、日期、出發時間、篩選、排序），每班列出公司、實際站牌與地圖、票價、是否需預約與預約連結。

所有日期、時間與「現在」都以日本時間（JST）計算。時刻表僅供參考，不是即時空位資訊，以官方公告為準。

## 查詢規則

- 免費滑雪場接駁巴士原則上只限住宿 ↔ 滑雪場，不能在免費接駁之間轉乘；轉乘方案一定包含付費路線（V 或 KN）。
- 轉乘至少 5 分鐘；10 分鐘以內標示「轉乘時間緊迫」；等候超過 60 分鐘的方案只在沒有其他選擇時列出。
- 「僅上車」「僅下車」依官方時刻表標示。F / G 線只公布起點時間，途經站以起點時間估算並標示。
- V2 部分班次只在特定日期行駛，時刻表在班次編號下寫出行駛日期；查詢只列出當天行駛的班次。
- HAS 為無固定時刻的循環接駁（16:00–23:00 約每 10 分鐘）。
- Alpico「特定日」班次：12/12–3/22 的週六、週日、國定假日，以及 12/29–1/3 每天。JAMJAM Liner 全部班次需在乘車當天 6:00 前預約，抵達時間為官方預估。

## 網址參數

三種語言各有一頁：`/`（中文，也是 x-default）、`/ja/`、`/en/`，由 `tools/prerender.js` 產生，各有自己的 title、description、H1、canonical、hreflang 與文字版時刻表。`?lang=zh|ja|en` 仍可用，在正式網站會轉到對應頁面（單一檔案版則在頁內切換）。其他參數：`tab=plan|lines|info|express`、`from`、`to`、`date`、`time`、`all=1`、`sort`、`line`、`sub`、`only=1`；長野⇄白馬：`exdir=down|up`、`exfrom`、`exto`、`exdate`、`extime`、`exall=1`、`exf=all|free|rsv|a|j`、`exsort=dep|arr|dur|fare`。網頁上的「複製查詢連結」會帶上目前所有條件。

## 檔案

| 檔案 | 內容 |
|---|---|
| `index.html`、`ja/index.html`、`en/index.html` | 中文、日文、英文頁面：SEO 標籤與文字版時刻表由 `tools/prerender.js` 產生（`ja/`、`en/` 不要手改） |
| `assets/app.js` | 介面與查詢程式、三語文字 |
| `assets/style.css` | 樣式 |
| `assets/data.js` | 白馬谷接駁巴士資料（由 `tools/` 從官方 PDF 產生，不要手改） |
| `assets/express.js` | Alpico 長野⇄白馬（由 `tools/alpico_*.py` 從官方 PDF 產生） |
| `assets/jamjam.js` | JAMJAM Liner 8 班、站牌與預約連結（依官網手動整理） |
| `dist/` | 單一檔案版（Google Sites、WordPress 用）與上架說明 |
| `tests/` | 自動化測試 |

## 更新與測試

1. 更新資料：見 [`tools/README.md`](tools/README.md)（新雪季的步驟也在那裡）。
2. 重建：`node tools/prerender.js` → `python3 tools/stamp.py` → `python3 tools/bundle.py`。
3. 提交後執行 `bash tests/run.sh`（需要 Node 與 Playwright Chromium），全部顯示 `ok` 才發布。

GitHub Pages 從 `claude/amazing-mayer-9myx83` 分支發布，推上這個分支就會上線；測試版本請放在其他分支。
