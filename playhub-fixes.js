/* ملعب — إصلاحات 2026-12-27 (ملف جديد يُحمَّل بعد سكربت الصفحة الرئيسي)
   بحث بالمرادفات وتحمل الأخطاء، حفظ البحث/التبويب، Escape/Forward،
   مشاركة رابط ملعب، إخفاء لقطة ثانية مطابقة، مؤشر تبويبات. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var openedViaClick = false;

  function norm(s) {
    return String(s || "").toLowerCase()
      .replace(/[ً-ٰٟ]/g, "")
      .replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/[^a-z0-9\u0600-\u06ff ]/g, " ")
      .replace(/\s+/g, " ").trim();
  }
  var SYN = {
    "قران": ["مصحف", "تفسير"], "القرآن": ["مصحف"], "مصحف": ["قران"],
    "مسحبه": ["مسبحه"], "سبحه": ["مسبحه"], "tasbeh": ["tasbeeh", "مسبحه"],
    "tasbeeh": ["مسبحه"], "اذان": ["مؤذن", "مواقيت"], "صلاه": ["اذان", "مواقيت"],
    "كوره": ["كرة", "football"], "عربيه": ["سيارة", "car"], "فلوس": ["مصاريف", "مال"],
    "مصروف": ["مصاريف"], "تاريخ": ["حكايات", "مصر"], "زومبي": ["zombie", "الموتى"]
  };
  function editDist(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    if (Math.abs(m - n) > 2) return 99;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i-1][j]+1, d[i][j-1]+1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    return d[m][n];
  }
  function fuzzyMatches(q) {
    var nq = norm(q).replace(/^ال/, "");
    var terms = [nq].concat((SYN[nq] || SYN[q] || []).map(norm));
    var C = window.CATALOG || [];
    return C.filter(function (d) {
      var hay = norm(d.name + " " + d.repo + " " + d.catLabel + " " + d.desc);
      if (terms.some(function (t) { return t && hay.indexOf(t) >= 0; })) return true;
      return hay.split(" ").some(function (w) {
        return w.length >= 4 && nq.length >= 4 && editDist(w.replace(/^ال/, ""), nq) <= 2;
      });
    });
  }
  function enhanceSearch() {
    var q = $("q"); if (!q || !q.value.trim()) return;
    var grid = $("grid"); if (!grid || grid.children.length) return;
    var list = fuzzyMatches(q.value.trim());
    if (!list.length || typeof window.card !== "function") return;
    grid.innerHTML = list.map(window.card).join("");
    if (typeof window.bindCards === "function") window.bindCards();
    var empty = $("empty"); if (empty) empty.hidden = true;
    var rc = $("resCount"); if (rc) rc.textContent = list.length + " مشروع (بحث تقريبي/مرادفات)";
  }

  /* حفظ البحث والتبويب */
  try {
    var savedQ = localStorage.getItem("playhub-q");
    var savedTab = localStorage.getItem("playhub-tab");
    if (!location.hash && savedTab && savedTab !== "all") {
      var tb = document.querySelector('#tabs [data-tab="' + savedTab + '"]');
      if (tb) tb.click();
    }
    if (savedQ) { var qi = $("q"); if (qi) { qi.value = savedQ; qi.dispatchEvent(new Event("input", { bubbles: true })); } }
  } catch (e) {}
  document.addEventListener("input", function (e) {
    if (e.target && e.target.id === "q") {
      try { localStorage.setItem("playhub-q", e.target.value); } catch (err) {}
      setTimeout(enhanceSearch, 0);
    }
  });
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-tab]");
    if (t) { try { localStorage.setItem("playhub-tab", t.getAttribute("data-tab")); } catch (err) {} setTimeout(tabIndicator, 0); }
    var o = e.target.closest && e.target.closest("[data-open]");
    if (o) { openedViaClick = true; setTimeout(hideDupShot, 0); }
  }, true);

  /* مؤشر تبويبات: إخفاء التدرج عند عدم الفيض + إظهار النشط */
  function tabIndicator() {
    var tabs = $("tabs"); if (!tabs) return;
    tabs.classList.toggle("no-overflow", tabs.scrollWidth <= tabs.clientWidth + 1);
    var on = tabs.querySelector(".tab.on");
    if (on && tabs.scrollWidth > tabs.clientWidth) on.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  window.addEventListener("resize", tabIndicator);
  setTimeout(tabIndicator, 0);

  /* إخفاء «لقطة ثانية» مطابقة للأولى (arena-online-v2 / tank-war-3d) */
  function hideDupShot() {
    var repo = decodeURIComponent(location.hash.slice(1));
    if (repo !== "arena-online-v2" && repo !== "tank-war-3d") return;
    var figs = document.querySelectorAll("#dwrap .gallery figure");
    if (figs.length > 1) figs[1].style.display = "none";
  }

  /* Escape + Forward + رجوع بلا كسر سجل التصفح */
  function detailOpen() { var d = $("detail"); return d && d.classList.contains("open"); }
  function closeViaHistory() {
    if (openedViaClick && location.hash) history.back();
    else {
      var d = $("detail"); if (d) d.classList.remove("open");
      document.body.style.overflow = "";
      try { history.replaceState({}, "", location.pathname + location.search); } catch (e) {}
    }
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && detailOpen()) closeViaHistory();
  });
  document.addEventListener("click", function (e) {
    if (e.target && e.target.id === "backBtn") { e.preventDefault(); e.stopPropagation(); closeViaHistory(); }
  }, true);
  window.addEventListener("popstate", function () {
    var repo = location.hash.length > 1 ? decodeURIComponent(location.hash.slice(1)) : "";
    if (repo && !detailOpen() && typeof window.openDetail === "function") {
      /* Forward: إعادة فتح التفاصيل دون دفع حالة جديدة */
      var orig = history.pushState;
      history.pushState = function () {};
      try { window.openDetail(repo); } finally { history.pushState = orig; }
      setTimeout(hideDupShot, 0);
    }
  });

  /* مشاركة رابط صفحة ملعب لا رابط المشروع */
  document.addEventListener("click", function (e) {
    if (!e.target || e.target.id !== "shareBtn") return;
    e.preventDefault(); e.stopPropagation();
    var repo = decodeURIComponent(location.hash.slice(1));
    var url = location.origin + location.pathname + (repo ? "#" + repo : "");
    var title = document.title;
    function done() {
      var t = $("toast");
      if (t) { t.textContent = "اتنسخ رابط صفحة ملعب"; t.hidden = false; t.style.display = "block";
        clearTimeout(t._h); t._h = setTimeout(function () { t.style.display = "none"; }, 2600); }
    }
    if (navigator.share) navigator.share({ title: title, url: url }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(done).catch(done);
    else done();
  }, true);
})();
