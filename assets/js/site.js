/* ==========================================================
   AWA日誌 — 共用頁首／頁尾、文章列表分頁、文章頁資訊
   文章資料來自 assets/js/posts.js（window.POSTS）
   ========================================================== */
(function () {
  "use strict";

  var SITE_NAME = "AWA日誌";

  // 主題設定：slug 要與 posts.js 裡的 category 相同
  var CATEGORIES = [
    { slug: "food",       name: "漫遊食味", page: "food.html",       color: "#c0582f", desc: "走到哪吃到哪，記錄街角小館與餐桌上的滋味。" },
    { slug: "reading",    name: "閱讀隨筆", page: "reading.html",    color: "#3d6e8f", desc: "讀過的書、劃過的句子，以及闔上書之後的想法。" },
    { slug: "games",      name: "電玩時光", page: "games.html",      color: "#7a4fa3", desc: "從紅白機到新世代主機，玩遊戲的那些時光。" },
    { slug: "fifty-plus", name: "50+日常", page: "fifty-plus.html", color: "#4c8a5a", desc: "過了五十歲之後，生活裡的小事與新發現。" },
    { slug: "digital",    name: "數位生活", page: "digital.html",    color: "#2f7f86", desc: "3C 器材、好用軟體與數位工具的使用心得。" }
  ];

  var body = document.body;
  var ROOT = body.getAttribute("data-root") || "";
  var POSTS = (window.POSTS || []).slice().sort(function (a, b) {
    return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
  });

  function catBySlug(slug) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].slug === slug) return CATEGORIES[i];
    }
    return { slug: slug, name: slug, page: "index.html", color: "", desc: "" };
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function fmtDate(d) {
    var p = String(d).split("-");
    if (p.length !== 3) return esc(d);
    return p[0] + " 年 " + parseInt(p[1], 10) + " 月 " + parseInt(p[2], 10) + " 日";
  }

  // 站內相對路徑加上 ROOT；外部網址不變
  function url(path) {
    return /^(https?:)?\/\//.test(path) || path.charAt(0) === "/" ? path : ROOT + path;
  }

  /* ---------- 深色／淺色模式 ---------- */

  var ICON_MOON = '<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var ICON_SUN = '<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  function isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function setupThemeToggle(btn) {
    function sync() {
      var label = isDark() ? "切換為淺色模式" : "切換為深色模式";
      btn.setAttribute("aria-label", label);
      btn.title = label;
    }
    btn.addEventListener("click", function () {
      var dark = !isDark();
      if (dark) document.documentElement.setAttribute("data-theme", "dark");
      else document.documentElement.removeAttribute("data-theme");
      try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
      sync();
    });
    sync();
  }

  /* ---------- 頁首／頁尾 ---------- */

  function renderHeader() {
    var el = document.getElementById("site-header");
    if (!el) return;
    var current = body.getAttribute("data-category") || "";
    var isHome = body.getAttribute("data-page") === "home";

    var items = '<li><a href="' + url("index.html") + '"' + (isHome ? ' aria-current="page"' : "") + ">首頁</a></li>";
    CATEGORIES.forEach(function (c) {
      items += '<li><a href="' + url(c.page) + '"' + (current === c.slug ? ' aria-current="page"' : "") + ">" + esc(c.name) + "</a></li>";
    });

    el.className = "site-header";
    el.innerHTML =
      '<div class="container">' +
        '<a class="brand" href="' + url("index.html") + '">' + esc(SITE_NAME) + '<span class="brand-dot"></span></a>' +
        '<nav class="site-nav" id="site-nav" aria-label="主選單"><ul>' + items + "</ul></nav>" +
        '<div class="header-actions">' +
          '<button class="theme-toggle" type="button">' + ICON_MOON + ICON_SUN + "</button>" +
          '<button class="nav-toggle" type="button" aria-label="選單" aria-expanded="false" aria-controls="site-nav">☰</button>' +
        "</div>" +
      "</div>";

    setupThemeToggle(el.querySelector(".theme-toggle"));

    var btn = el.querySelector(".nav-toggle");
    var nav = el.querySelector(".site-nav");
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "✕" : "☰";
    });
  }

  function renderFooter() {
    var el = document.getElementById("site-footer");
    if (!el) return;
    el.className = "site-footer";
    el.innerHTML = '<div class="container"><p>© ' + new Date().getFullYear() + " " + esc(SITE_NAME) + "</p></div>";
  }

  /* ---------- 主題頁標題 ---------- */

  function renderCategoryHero() {
    var el = document.getElementById("category-hero");
    var slug = body.getAttribute("data-category");
    if (!el || !slug) return;
    var c = catBySlug(slug);
    var count = POSTS.filter(function (p) { return p.category === slug; }).length;
    el.style.setProperty("--cat", c.color);
    el.innerHTML =
      '<span class="eyebrow">主題</span>' +
      "<h1>" + esc(c.name) + "</h1>" +
      "<p>" + esc(c.desc) + "　共 " + count + " 篇文章</p>";
    document.title = c.name + "｜" + SITE_NAME;
  }

  function renderShortcuts() {
    var el = document.getElementById("cat-shortcuts");
    if (!el) return;
    el.innerHTML = CATEGORIES.map(function (c) {
      return '<li><a href="' + url(c.page) + '" style="--cat:' + c.color + '">' + esc(c.name) + "</a></li>";
    }).join("");
  }

  /* ---------- 文章列表＋分頁 ---------- */

  // 縮圖為底，疊上標題（上）與主題（下）
  function cardHTML(p) {
    var c = catBySlug(p.category);
    return (
      '<article class="card" style="--cat:' + c.color + '">' +
        '<a class="card-link" href="' + url(p.url) + '">' +
          '<div class="card-thumb">' +
            '<img src="' + esc(url(p.thumbnail)) + '" alt="" loading="lazy">' +
            '<div class="card-overlay">' +
              '<h2 class="card-title">' + esc(p.title) + "</h2>" +
              '<span class="card-cat">' + esc(c.name) + "</span>" +
            "</div>" +
          "</div>" +
          '<div class="card-body">' +
            '<time class="card-date" datetime="' + esc(p.date) + '">' + fmtDate(p.date) + "</time>" +
            '<p class="card-excerpt">' + esc(p.excerpt) + "</p>" +
          "</div>" +
        "</a>" +
      "</article>"
    );
  }

  // 產生頁碼：1 … 4 5 [6] 7 8 … 20
  function pageNumbers(cur, total) {
    var set = {}, out = [], i;
    [1, total, cur - 2, cur - 1, cur, cur + 1, cur + 2].forEach(function (n) {
      if (n >= 1 && n <= total) set[n] = true;
    });
    var nums = Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
    for (i = 0; i < nums.length; i++) {
      if (i > 0 && nums[i] - nums[i - 1] > 1) out.push(null);
      out.push(nums[i]);
    }
    return out;
  }

  function pageHref(n) {
    var params = new URLSearchParams(location.search);
    if (n <= 1) params.delete("page"); else params.set("page", n);
    var q = params.toString();
    return location.pathname + (q ? "?" + q : "");
  }

  function paginationHTML(cur, total) {
    if (total <= 1) return "";
    var h = "";
    h += cur > 1
      ? '<a href="' + pageHref(cur - 1) + '" rel="prev" aria-label="上一頁">‹ 上一頁</a>'
      : '<span class="disabled">‹ 上一頁</span>';
    pageNumbers(cur, total).forEach(function (n) {
      if (n === null) h += '<span class="gap">…</span>';
      else if (n === cur) h += '<span aria-current="page">' + n + "</span>";
      else h += '<a href="' + pageHref(n) + '">' + n + "</a>";
    });
    h += cur < total
      ? '<a href="' + pageHref(cur + 1) + '" rel="next" aria-label="下一頁">下一頁 ›</a>'
      : '<span class="disabled">下一頁 ›</span>';
    return h;
  }

  function renderList() {
    var list = document.getElementById("post-list");
    if (!list) return;
    var slug = body.getAttribute("data-category") || "";
    var pageSize = parseInt(list.getAttribute("data-page-size"), 10) || 9;
    var posts = slug ? POSTS.filter(function (p) { return p.category === slug; }) : POSTS;

    var total = Math.max(1, Math.ceil(posts.length / pageSize));
    var cur = parseInt(new URLSearchParams(location.search).get("page"), 10) || 1;
    cur = Math.min(Math.max(cur, 1), total);

    if (!posts.length) {
      list.className = "";
      list.innerHTML = '<p class="empty">這裡還沒有文章，敬請期待。</p>';
      return;
    }

    var slice = posts.slice((cur - 1) * pageSize, cur * pageSize);
    list.innerHTML = slice.map(function (p) { return cardHTML(p); }).join("");

    var pager = document.getElementById("pagination");
    if (pager) pager.innerHTML = paginationHTML(cur, total);

    var label = document.getElementById("list-label");
    if (label && total > 1) label.textContent += "（第 " + cur + " / " + total + " 頁）";
  }

  /* ---------- 文章頁 ---------- */

  function renderPost() {
    if (body.getAttribute("data-page") !== "post") return;
    var file = decodeURIComponent(location.pathname.split("/").pop());
    var idx = -1;
    for (var i = 0; i < POSTS.length; i++) {
      if (POSTS[i].url.split("/").pop() === file) { idx = i; break; }
    }
    if (idx < 0) return;

    var p = POSTS[idx];
    var c = catBySlug(p.category);
    document.title = p.title + "｜" + SITE_NAME;

    var head = document.getElementById("post-header");
    if (head) {
      head.innerHTML =
        '<div class="breadcrumb"><a href="' + url("index.html") + '">首頁</a> ／ <a href="' + url(c.page) + '">' + esc(c.name) + "</a></div>" +
        '<div class="post-meta"><a class="chip" style="--cat:' + c.color + '" href="' + url(c.page) + '">' + esc(c.name) + "</a>" +
        '<time datetime="' + esc(p.date) + '">' + fmtDate(p.date) + "</time></div>" +
        '<h1 class="post-title">' + esc(p.title) + "</h1>" +
        (p.thumbnail ? '<div class="post-cover"><img src="' + esc(url(p.thumbnail)) + '" alt=""></div>' : "");
    }

    // 同主題的上一篇（較新）／下一篇（較舊）
    var same = POSTS.filter(function (x) { return x.category === p.category; });
    var j = same.indexOf(p);
    var newer = same[j - 1], older = same[j + 1];
    var nav = document.getElementById("post-nav");
    if (nav && (newer || older)) {
      nav.className = "post-nav";
      nav.innerHTML =
        (older ? '<a class="prev" href="' + url(older.url) + '"><small>‹ 較舊的文章</small><strong>' + esc(older.title) + "</strong></a>" : "") +
        (newer ? '<a class="next" href="' + url(newer.url) + '"><small>較新的文章 ›</small><strong>' + esc(newer.title) + "</strong></a>" : "");
    }
  }

  /* ---------- 回到頂端 ---------- */

  function setupBackToTop() {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "back-to-top";
    btn.setAttribute("aria-label", "回到頂端");
    btn.title = "回到頂端";
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.appendChild(btn);

    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });

    function update() {
      btn.classList.toggle("show", window.scrollY > 400);
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  renderHeader();
  renderFooter();
  renderShortcuts();
  renderCategoryHero();
  renderList();
  renderPost();
  setupBackToTop();
})();
