# 白馬谷接駁巴士時刻表 / Hakuba Valley Shuttle Bus Timetable 2026-27

純靜態網頁（HTML + JS，無需伺服器程式），中文 / 日本語 / English 切換。

- **路線查詢**：選擇上車站、下車站、日期與時間（可按「現在」），列出直達班次與一次轉乘方案。上車站依區域分組（Echoland・美空野、白馬八方巴士總站周邊、JR 白馬站・八方口・瑞穗、和田野…），滑雪場以 ⛷ 粗體標示；主要站點（Echoland SPICY、白馬八方巴士總站、JR 白馬站）與滑雪場都有快速按鈕，可一鍵設為上車站或下車站。
- **各路線時刻表**：14 條路線（V, N, T, E, I, H, R, F, G, L, O, GO, KN, HAS）的完整時刻表，可只顯示指定日期行駛的班次。
- **票價・資訊**：票價、運行期間、電話、計程車、全山共通票說明。

## 上架到網站

**最簡單：**只上傳 `dist/hakuba-bus.html`（單一檔案，已內含 CSS / JS / 資料），各平台做法見 [`dist/上架說明.md`](dist/上架說明.md)。重新打包：`python3 tools/bundle.py`。

或上傳分開的檔案：

把下列檔案原封不動上傳到網站的任一資料夾（例如 `/hakuba-bus/`）即可：

```
index.html
assets/style.css
assets/app.js
assets/data.js
```

或用 iframe 嵌入既有頁面：

```html
<iframe src="/hakuba-bus/index.html?lang=zh" style="width:100%;height:900px;border:0" loading="lazy"></iframe>
```

網址參數：`lang=zh|ja|en`、`tab=plan|lines|info`、`line=V`、`date=2027-01-15`。

## 規則說明

- 免費滑雪場接駁巴士（N, T, E, I, H, R, F, G, L, O, GO）原則上僅限住宿 ↔ 滑雪場，不可在免費接駁之間轉乘，因此轉乘方案只列出包含付費路線 V / KN 的組合，轉乘至少預留 3 分鐘。
- ▲ 僅上車、● 僅下車；F / G 線只公布起點發車時間，途經站顯示「依發車時間」。
- V2 依日期區分 全班次 / ● / ★ 班次。
- HAS 為無時刻表循環接駁（16:00–23:00 約每 10 分鐘）。

資料轉換流程見 [`tools/README.md`](tools/README.md)。時刻表僅供參考，以官方公告為準。
