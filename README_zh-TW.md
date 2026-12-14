# 課簡 · 長江大學教務外掛

[简体中文](README.md) · [繁體中文](README_zh-TW.md) · [English](README_EN.md)

將長江大學 EAMS 教務課表匯入課簡，並在外掛首頁查看學籍、成績、培養計畫、學分進度和考試資訊。使用長江大學帳號，依教務系統提示完成 ATrust 閘道及統一身分驗證。需要能連線到學校教務系統的網路。

## 安裝與匯入課表

1. 在課簡的外掛市場搜尋「長江大學」，或從 [Releases](https://github.com/cursimple/YangtzU_course_plugin/releases) 下載 ZIP 後在外掛頁匯入。
2. 開啟課表中的「從教務系統匯入課表」，選擇長江大學並登入。
3. 進入正確學期的課表頁，核對課程、週次、節次與教室，再確認匯入。頁面有多份培養方案時，選好需要的課表並點選「上傳課表」。自動匯入持續等待時也可使用此入口。

## 外掛首頁

從已安裝的外掛卡片開啟「外掛主頁」。登入後可以查詢各個項目。自動查詢未能讀取完整結果時，可先在教務網頁選擇條件，再點選「儲存目前查詢」。每個帳號分別儲存上次成功的結果及時間，重新開啟時會讀取本機快取。快取經過加密，可在首頁清除。相容的課簡版本會在背景更新已登入帳號，離開首頁時已開始的查詢會繼續。登入失效時保存本機結果，重新登入後恢復查詢。

「外掛設定」提供午間課與晚間課顯示開關。開關適用於此外掛匯入且符合長江大學八行節次格式的課表。關閉後會隱藏空時段。有課時仍會顯示。舊課表符合條件時，可在外掛設定中確認來源後使用開關。

## 1.0.42 畫面截圖

以下是 1.0.42 的外掛首頁和成績查詢實拍，使用示例資料。這個版本將三語圖片放入外掛套件，離線時也能查看更新日誌的圖片。

<img src="plugin-packages/yangtzeu-eams/assets/releases/zh-TW/home.webp" alt="外掛首頁" width="250">
<img src="plugin-packages/yangtzeu-eams/assets/releases/zh-TW/grades.webp" alt="成績查詢" width="250">

## 本機建置與測試

```sh
npm ci
npm test
npm run pack
```

安裝用的 ZIP 與市場使用的 `manifest.json` 會輸出到 `dist/`。打包指令會把 `assets/releases/` 的截圖內嵌到外掛首頁，並重新計算校驗值。Windows 也可執行 `scripts/pack-plugin.ps1` 使用相同流程。

回報登入或匯入問題時，請提供課簡版本、外掛版本和發生問題的頁面，並移除姓名、學號等個人資訊。可在 [Issues](https://github.com/cursimple/YangtzU_course_plugin/issues) 回報。專案採用 [MIT 授權條款](LICENSE)。
