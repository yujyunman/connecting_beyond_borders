# 新南向數位共學跨境合作計畫・策展島

互動地圖網站：台灣、泰國、越南、澳洲的六角格小島，標出 11 所夥伴學校，有高速公路、小汽車、桃園出發的國際航線與海洋動畫。

網址：https://yujyunman.github.io/connecting_beyond_borders/

## 檔案

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 整個網站 |
| `data/taiwan.json`、`data/thailand.json`、`data/vietnam.json`、`data/australia.json` | 各島的六角格資料 |
| `firebase-config.js` | Firebase 設定（填好後就會啟用多人功能） |
| `database.rules.json` | Realtime Database 安全規則 |
| `storage.rules` | Cloud Storage 安全規則（只有要上傳檔案時才需要） |

`firebase-config.js` 還沒填的時候，網站會以靜態模式運作：地圖、車子、飛往泰國都能用，但不會多人同步。

## 接上 Firebase（約 15 分鐘）

### 1. 建立專案
1. 到 https://console.firebase.google.com ，按「新增專案」，取個名字（例如 `nsb-island`）。Google Analytics 可以不開。
2. 專案建好後，在「專案總覽」按網頁圖示 `</>` 新增網頁應用程式，暱稱隨意，**不用**勾選 Firebase Hosting。
3. 畫面會顯示一段 `firebaseConfig = { apiKey: ..., ... }`，先留著，第 5 步會用到。

### 2. 開啟登入方式
1. 左側「建構」→「Authentication」→「開始使用」。
2. 「登入方式」分頁：啟用 **匿名**，再啟用 **Google**（支援電子郵件選你的信箱）。
3. 「設定」分頁 →「授權網域」→「新增網域」：輸入 `yujyunman.github.io`。

### 3. 建立 Realtime Database
1. 左側「建構」→「Realtime Database」→「建立資料庫」。
2. 位置建議選 **新加坡（asia-southeast1）**，離台灣最近；安全規則先選「鎖定模式」。
3. 到「規則」分頁，把 `database.rules.json` 的內容整段貼上，把 `EDITOR_EMAIL_1` 換成你的 Google 信箱，按「發布」。
   - 有多位編輯者時寫成：`(auth.token.email === 'a@gmail.com' || auth.token.email === 'b@gmail.com')`

### 4. （選用）檔案上傳
直接上傳海報、校園地圖、影片檔需要 Cloud Storage，而 Cloud Storage 現在必須升級到 Blaze（即付即用）方案；Blaze 方案仍有免費用量。
不升級也沒關係：編輯者可以貼上圖片網址，影片則貼 YouTube 連結，網站會直接嵌入播放。
如果要開啟上傳：升級 Blaze →「建構」→「Storage」→「開始使用」→ 把 `storage.rules` 貼到「規則」（同樣換掉信箱）→ 在 `firebase-config.js` 把 `NSB_STORAGE` 改成 `true`。

### 5. 填寫 firebase-config.js
在 GitHub 打開 `firebase-config.js`，按鉛筆圖示編輯，把第 1 步那段設定的值填進去，並在 `NSB_EDITORS` 填入編輯者信箱（要和規則裡的一樣），按「Commit changes」。一兩分鐘後網站就會更新。

```js
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "nsb-island.firebaseapp.com",
  databaseURL: "https://nsb-island-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "nsb-island",
  storageBucket: "nsb-island.firebasestorage.app",
  appId: "1:...:web:...",
};
window.NSB_EDITORS = ["your.name@gmail.com"];
window.NSB_STORAGE = false;
```

`apiKey` 是公開的識別碼，放在網站上是正常的；資料的安全由第 3 步的規則保護。

## 接上 Firebase 後的功能

- 每位訪客輸入名字後，車子會出現在所有人的地圖上，不用登入任何帳號（背後使用匿名登入）。
- 「瀏覽統計」會記錄所有訪客：目前在線、今日到訪、累計到訪、最高同時在線、各校點擊次數（每個瀏覽器算一位訪客）。
- 編輯者在「瀏覽統計」視窗按「編輯者登入」，用 Google 帳號登入後，可以在學校視窗編輯簡介、貼上海報與校園地圖網址、加入 YouTube 影片。
