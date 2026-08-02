# 國賓影城 訂票 App Prototype

行動端訂票流程互動原型（393×852）。

## 執行方式
純靜態網頁，無需建置工具：

- 直接用瀏覽器開啟 `訂票 Prototype.dc.html`
- 或放上 GitHub Pages：Settings → Pages → 選擇分支後，訪問 `https://<帳號>.github.io/<repo>/訂票%20Prototype.dc.html`

## 結構
- `訂票 Prototype.dc.html` — 入口（全部畫面與互動邏輯：首頁 → 電影介紹 → 訂位 → 座位 → 票種 → 餐點 → 明細 → 付款 → 電子票券）
- `support.js` — 執行環境（渲染 runtime）
- `_ds/` — 國賓影城 design system（tokens、元件 bundle、icon 與圖片資產）
- `uploads/` — 電影海報與條碼圖片

## 互動流程
依 國賓Prototype.fig 之流程：選影城 → 日期 → 版本 → 場次逐步展開；座位可雙指縮放（手機）/ 滾輪縮放（電腦）；票種需與座位數相符；信用卡付款為底部彈窗，驗證通過才可付款；付款成功顯示電子票券後回首頁。
