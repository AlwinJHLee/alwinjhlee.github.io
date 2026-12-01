/* ==========================================================
   AWA日誌 — 文章清單
   新增文章時，在下方陣列加入一筆資料即可（順序不拘，網站會依日期由新到舊排列）。

   title     文章標題
   date      日期，格式 YYYY-MM-DD
   category  主題：food（漫遊食味）、reading（閱讀隨筆）、games（電玩時光）、
             fifty-plus（50+日常）、digital（數位生活）
   thumbnail 縮圖路徑（相對於網站根目錄），建議 16:10，例如 1200x750
   excerpt   列表上顯示的說明文字
   url       文章網址（相對於網站根目錄）
   ========================================================== */
window.POSTS = [
  {"title": "清晨六點的寛來順", "date": "2026-11-28", "category": "food", "thumbnail": "assets/img/posts/2026-11-28-kaohsiung-breakfast.svg", "excerpt": "天還沒全亮，高雄的寛來順已經熱氣蒸騰。一杯熱豆漿配上剛出爐的燒餅油條，是港都早晨最踏實的中式早餐。", "url": "posts/2026-11-28-kaohsiung-breakfast.html"},
  {"title": "手機照片備份，我最後選了這個方法", "date": "2026-11-24", "category": "digital", "thumbnail": "assets/img/posts/2026-11-24-phone-backup.svg", "excerpt": "家裡相簿越來越大，雲端空間一直不夠用。試過幾種做法之後，整理出一套簡單、便宜又安心的備份流程。", "url": "posts/2026-11-24-phone-backup.html"},
  {"title": "重新打開塵封的紅白機", "date": "2026-11-20", "category": "games", "thumbnail": "assets/img/posts/2026-11-20-retro-console.svg", "excerpt": "在儲藏室找到小時候的紅白機，接上電視居然還能動。熟悉的開機畫面一出現，三十年前的午後彷彿就在眼前。", "url": "posts/2026-11-20-retro-console.html"},
  {"title": "慢讀《小王子》：大人也需要的童話", "date": "2026-11-15", "category": "reading", "thumbnail": "assets/img/posts/2026-11-15-slow-reading.svg", "excerpt": "年輕時讀覺得是童話，這次重讀卻一路畫線。關於馴服、責任與看不見的重要事物，每一句都像寫給現在的自己。", "url": "posts/2026-11-15-slow-reading.html"},
  {"title": "五十歲開始的晨走習慣", "date": "2026-11-10", "category": "fifty-plus", "thumbnail": "assets/img/posts/2026-11-10-morning-walk.svg", "excerpt": "從每天走二十分鐘開始，三個月下來不只體力變好，也認識了公園裡一群可愛的晨走夥伴。", "url": "posts/2026-11-10-morning-walk.html"},
  {"title": "山城客家小館的一頓午餐", "date": "2026-11-03", "category": "food", "thumbnail": "assets/img/posts/2026-11-03-hakka-lunch.svg", "excerpt": "藏在老街巷弄裡的客家小館，薑絲大腸、客家小炒與梅干扣肉，每道都是阿婆數十年的手藝。", "url": "posts/2026-11-03-hakka-lunch.html"},
  {"title": "種田遊戲為什麼讓人停不下來", "date": "2026-10-28", "category": "games", "thumbnail": "assets/img/posts/2026-10-28-cozy-farming.svg", "excerpt": "播種、澆水、等待收成，看似單調的循環卻讓人一玩就是一整晚。聊聊我最近沉迷的幾款療癒系遊戲。", "url": "posts/2026-10-28-cozy-farming.html"},
  {"title": "電子書閱讀器用了一年的心得", "date": "2026-10-21", "category": "digital", "thumbnail": "assets/img/posts/2026-10-21-e-reader.svg", "excerpt": "從紙本書轉向電子書閱讀器，一開始有點不習慣，一年後卻再也回不去。分享使用上的優缺點與小技巧。", "url": "posts/2026-10-21-e-reader.html"},
  {"title": "散文集裡的生活溫度", "date": "2026-10-14", "category": "reading", "thumbnail": "assets/img/posts/2026-10-14-essay-collection.svg", "excerpt": "最近讀了幾本散文集，作者們寫的都是小事：一頓飯、一次搬家、一段遠行，卻讓人讀得眼眶發熱。", "url": "posts/2026-10-14-essay-collection.html"},
  {"title": "五十二歲，我開始學吉他", "date": "2026-10-06", "category": "fifty-plus", "thumbnail": "assets/img/posts/2026-10-06-learning-guitar.svg", "excerpt": "手指痛、和弦按不好、節奏老是跟不上。但每週一次的課，成了生活裡最期待的時光。", "url": "posts/2026-10-06-learning-guitar.html"},
  {"title": "夜市裡的老味道巡禮", "date": "2026-09-29", "category": "food", "thumbnail": "assets/img/posts/2026-09-29-night-market.svg", "excerpt": "蚵仔煎、藥燉排骨、古早味紅茶。這次不追網紅攤，專找開了二十年以上的老攤子。", "url": "posts/2026-09-29-night-market.html"},
  {"title": "那些年一起熬夜的角色扮演遊戲", "date": "2026-09-18", "category": "games", "thumbnail": "assets/img/posts/2026-09-18-rpg-memories.svg", "excerpt": "回想學生時代破關的那幾款經典角色扮演遊戲，劇情、音樂與存檔前的緊張感，都是難忘的回憶。", "url": "posts/2026-09-18-rpg-memories.html"}
];
