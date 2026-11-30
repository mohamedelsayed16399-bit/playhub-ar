(function () {
  var btn = document.getElementById("installBtn");
  var deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    if (btn) btn.style.display = "block";
  });
  if (btn) {
    btn.addEventListener("click", function () {
      if (deferred) {
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; btn.style.display = "none"; });
      } else {
        alert("لتثبيت المنصة: من قائمة المتصفح اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».");
      }
    });
  }
  window.addEventListener("appinstalled", function () { if (btn) btn.style.display = "none"; });
})();
