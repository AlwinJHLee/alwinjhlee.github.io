/* 在頁面繪製前套用使用者選擇的佈景（預設淺色），避免閃爍。須放在 <head> 內。 */
(function () {
  try {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  } catch (e) {}
})();
