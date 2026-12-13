# 投資工具

與 `wealth-dashboard` 分開的靜態公開工具網站。免登入；個人試算輸入只留在目前瀏覽器頁面。

## 本機開啟

直接開啟 `index.html`，或使用任何靜態檔案伺服器。台股 ETF 回測需瀏覽器可連線到證交所 API；美股退稅查詢需可連線至目前設定的唯讀 Apps Script 服務。

## 頁面

- 首頁的「複利試算」卡片：點擊後開啟獨立試算頁
- `etf-backtest.html`：上市 ETF 歷史回測與重大事件對照
- `etf-tax/`：免登入 ETF 歷史退稅比例查詢
- `dividend-calculator.html`：台股/美股配息估算
- `etf-dividend-months.html`：依圖片與後續補充建立的唯讀 ETF 配息月份表；近一年配息率取自 ETF 雷達公開資料。新增或修改 ETF 時更新 `etf-dividend-months.js`、遞增 HTML 中的腳本版本參數，再部署
- `compound-calculator.html`：複利試算

功能盤點、搬移界線與待確認風險見 [MIGRATION_PLAN.md](MIGRATION_PLAN.md)。
