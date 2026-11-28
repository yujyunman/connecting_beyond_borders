# 新南向數位共學跨境合作計畫・策展島

互動地圖網站：台灣與泰國的六角格小島，標出 11 所夥伴學校，有高速公路、小汽車、桃園—曼谷航線，以及海洋動畫。

## 檔案

- `index.html`：整個網站（樣式和程式都在裡面）
- `data/taiwan.json`：台灣島的六角格資料
- `data/thailand.json`：泰國島的六角格資料
- `.nojekyll`：讓 GitHub Pages 直接提供檔案，不經過 Jekyll 處理

## 上架到 GitHub Pages

1. 登入 GitHub，按右上角「+」→「New repository」，輸入名稱（例如 `nsb-island`），選「Public」，按「Create repository」。
2. 在新 repository 頁面按「uploading an existing file」，把這個資料夾裡的所有檔案（含 `data` 資料夾）拖進去，按「Commit changes」。
   - `.nojekyll` 是隱藏檔，有些電腦看不到；沒上傳也能運作。
3. 到「Settings」→ 左側「Pages」，在「Build and deployment」選「Deploy from a branch」，Branch 選 `main`、資料夾選 `/ (root)`，按「Save」。
4. 等一到兩分鐘，頁面上方會出現網址，例如 `https://你的帳號.github.io/nsb-island/`。

之後要更新，只要在 repository 裡上傳新的 `index.html` 覆蓋即可。

## 靜態網站版本的功能

可以使用：地圖、學校旗子與標籤、區域縮放、高速公路與車流、輸入名字進入、自己的車子開到學校、飛往泰國、海洋動畫、學校視窗（校園位置、預設簡介、學校官網連結）。

需要另外接後端（例如 Firebase）才會有：多人同時在線互相看到、跨瀏覽者的點擊與到訪統計、上傳海報／校園地圖／影片、修改學校簡介。
