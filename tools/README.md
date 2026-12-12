# 資料轉換流程 / Data pipeline

從官方 PDF 時刻表重新產生 `assets/data.js`（PDF 改版時使用）：

```bash
pip install pymupdf
python3 tools/extract.py 26-27-New-Timetable_v2.pdf /tmp/lines.json
python3 tools/parse.py   /tmp/lines.json /tmp/blocks.json   # 依表頭座標切出每張表
python3 tools/build.py   /tmp/blocks.json /tmp/raw.json     # 組成每一班車與站點
python3 tools/finalize.py /tmp/raw.json assets/data.js      # 合併路線資訊與中文站名
python3 tools/verify.py   /tmp/lines.json /tmp/raw.json      # 檢查：PDF 每個時間都在資料中、找出異常車程
```

- `build.py` 的 `MAP` 以表頭座標對應路線（如 `T1`）；PDF 版面變動時需更新。
- 路線名稱、運行期間、票價、電話、注意事項寫在 `finalize.py`。
- 站點區域分組在 `areas.json`（`ski` 為滑雪場，順序即滑雪場按鈕順序）。
- 日文路線名稱、票價、注意事項、區域名稱在 `ja.json`（日文站名直接取自 PDF）。
- 中文站名在 `zh.json`（新站名未翻譯時會顯示日文）。

After changing anything in `assets/`, run, in this order:

1. `node tools/prerender.js` — writes the Chinese texts and the plain-HTML text timetable (for search engines and AI crawlers that do not run JavaScript) into `index.html`. Uses the preinstalled Playwright.
2. `python3 tools/stamp.py` — adds `?v=` version stamps so visitors never get an old cached file.
3. `python3 tools/bundle.py` — writes the single-file copies in `dist/` (without the text timetable).

`assets/jamjam.js` holds the JAMJAM Liner buses (8 buses, 40 times, checked against jamjamliner.jp), each stop's actual location and map page, the boarding / alighting rule per direction, and each bus's booking page. When the season changes, update `sitemap.xml` (`lastmod`) too.

## Alpico Nagano ↔ Hakuba express bus (專區)

Source: the winter timetable PDF on https://www.alpico.co.jp/traffic/express/nagano_hakuba/ (not committed).

    python3 tools/alpico_extract.py winter_tt.pdf winter.json
    python3 tools/alpico_build.py winter.json assets/express.js

Bus types come from the PDF's text colours (green = reservation, blue = direct, no reservation,
black = no reservation); the column table in `alpico_build.py` must be re-checked whenever the PDF changes.
