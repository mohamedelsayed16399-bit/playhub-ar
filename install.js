(function () {
  var btn = document.getElementById("installBtn");
  var deferred = null;
  var DISMISS_KEY = "playhub_install_dismissed";
  var wrap = null;
  function dismissed() {
    try { return localStorage.getItem(DISMISS_KEY) === "1"; } catch (e) { return false; }
  }
  function ensureWrap() {
    if (wrap || !btn) return wrap;
    wrap = document.createElement("div");
    wrap.id = "installWrap";
    btn.parentNode.insertBefore(wrap, btn);
    wrap.appendChild(btn);
    var close = document.createElement("button");
    close.id = "installClose";
    close.type = "button";
    close.textContent = "✕";
    close.setAttribute("aria-label", "إخفاء زر التثبيت");
    close.addEventListener("click", function () {
      try { localStorage.setItem(DISMISS_KEY, "1"); } catch (e) {}
      wrap.style.display = "none";
    });
    wrap.appendChild(close);
    return wrap;
  }
  function show() {
    if (dismissed()) return;
    var w = ensureWrap();
    if (w) w.style.display = "flex";
  }
  function hide() {
    if (wrap) wrap.style.display = "none";
    else if (btn) btn.style.display = "none";
  }
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    show();
  });
  if (btn) {
    btn.addEventListener("click", function () {
      if (deferred) {
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; hide(); });
      } else {
        alert("لتثبيت المنصة: من قائمة المتصفح اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».");
      }
    });
  }
  window.addEventListener("appinstalled", hide);
})();
