# 山歌實驗室｜客語歌詞與聲音創作

純前端客語歌曲創作原型，使用 HTML、CSS、JavaScript 製作，可用瀏覽器直接開啟，也可透過 Docker/Nginx 部署至 Render Web Service。

## 功能

- 依漢字、客語拼音、華語、英語、日語或韓語欄位搜尋詞卡，切換四縣腔／海陸腔標註。
- 使用瀏覽器 Web Speech API 朗讀詞卡漢字；此功能使用華語合成語音，不代表客語發音。
- 隨機組合主題、曲風和情緒，產生段落引導與韻腳靈感。
- 編輯並複製歌詞草稿與英文 Style Prompt，並顯示複製成功提示。
- 響應式版面，支援桌面和手機瀏覽。

## 本機開啟

直接以瀏覽器開啟 `index.html`。若瀏覽器限制剪貼簿，請透過本機靜態伺服器開啟頁面再使用複製功能。

## Render 部署（Docker Web Service）

網站程式位於 GitHub Repository 的 `客語/` 子資料夾；Docker 設定檔放在 repository 根目錄，因此 Render 可使用預設根目錄建置：

1. Runtime 選擇 **Docker**，Root Directory 留空（repository 根目錄）。
2. Dockerfile Path 設為 `Dockerfile`（或 `./Dockerfile`）。
3. 保留 Render 提供的 `PORT` 環境變數（預設 10000）。
4. 部署包含根目錄 `Dockerfile` 與 `nginx.conf.template` 的最新 commit。

Dockerfile 會將 `客語/index.html`、`客語/css/` 和 `客語/js/` 複製至 Nginx 網頁目錄。Nginx 官方映像啟動時會以 Render 的 `PORT` 環境變數產生監聽設定。

也可以在 Render 建立 **Static Site**，將 Publish Directory 設為 `客語`，不需 Build Command。

## 詞彙資料說明

`js/data.js` 的詞卡是原型種子資料，羅馬拼音和腔調標註仍須由客語母語者或可靠辭典複核。日語、韓語欄是語意聯想，並非客語的日韓音譯。歌詞輸出採創作引導句，不冒稱自動生成的標準客語歌詞。

## 目錄

- `index.html`：頁面結構
- `css/style.css`：視覺樣式與響應式排版
- `js/data.js`：詞卡、靈感、曲風資料
- `js/app.js`：搜尋、抽卡、語音與複製互動
- Repository 根目錄的 `Dockerfile`、`nginx.conf.template`：Render Docker Web Service 設定
