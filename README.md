# AWA日誌

靜態部落格，直接部署在 GitHub Pages，不需要任何建置工具。

## 檔案結構

```
index.html              首頁（所有文章，由新到舊分頁）
food.html               漫遊食味
reading.html            閱讀隨筆
games.html              電玩時光
fifty-plus.html         50+日常
digital.html            數位生活
posts/                  文章（每篇一個 HTML 檔）
posts/_template.html    新文章範本
assets/js/posts.js      文章清單（標題、日期、主題、縮圖、說明、網址）
assets/js/site.js       頁首選單、分頁、主題設定
assets/css/style.css    樣式
assets/img/posts/       文章縮圖
```

## 新增一篇文章

1. 複製 `posts/_template.html`，改名為 `posts/2026-12-05-my-post.html`，修改標題與內文。
2. 把縮圖放到 `assets/img/posts/`（建議 16:10，例如 1200×750 的 jpg）。縮圖只需要純圖片，不要放文字——列表上的主題與標題會自動疊在圖片下半部。
3. 在 `assets/js/posts.js` 加入一筆：

```js
{"title": "文章標題", "date": "2026-12-05", "category": "food", "thumbnail": "assets/img/posts/2026-12-05-my-post.jpg", "excerpt": "列表上顯示的說明文字", "url": "posts/2026-12-05-my-post.html"},
```

`category` 可用：`food`、`reading`、`games`、`fifty-plus`、`digital`。
清單順序不拘，網站會自動依日期由新到舊排列，首頁與主題頁也會自動分頁。

## 其他設定

- 每頁文章數：修改各頁面 `<div id="post-list" data-page-size="9">` 的數字。
- 深色／淺色模式：預設淺色，頁首右上角按鈕可切換，選擇會記在瀏覽器中。顏色定義在 `style.css` 的 `:root`（淺色）與 `:root[data-theme="dark"]`（深色）。
- 主題名稱、說明文字、代表色：修改 `assets/js/site.js` 最上方的 `CATEGORIES`。
- 目前 `posts/` 裡的 12 篇是範例文章，可直接刪除（記得同時刪掉 `posts.js` 中對應的資料與縮圖）。

## 本機預覽

第一次使用先安裝套件：

```
npm install
```

之後每次預覽：

```
npm start
```

瀏覽器會自動開啟 http://localhost:3000 。修改任何 HTML、CSS、JS 或圖片後，頁面會自動重新整理。按 `Ctrl + C` 停止。

（也可以不用 npm，直接用瀏覽器打開 `index.html`。）
