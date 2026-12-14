/* BIOX pilot page — progressive enhancement only. The page is fully usable without JavaScript.
   No analytics, no cookies, no third-party scripts. Calendly is loaded only after an explicit click. */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.remove("no-js");
  var isAr = doc.lang === "ar";

  /* Mobile navigation */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    var close = function (returnFocus) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      if (returnFocus) toggle.focus();
    };
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      if (open) { close(false); } else { nav.classList.add("is-open"); toggle.setAttribute("aria-expanded", "true"); }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) close(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") close(true);
    });
  }

  /* Click-to-load Calendly scheduler (nothing is requested from Calendly until the visitor asks) */
  var loadBtn = document.getElementById("load-scheduler");
  var frameWrap = document.getElementById("scheduler-frame");
  if (loadBtn && frameWrap) {
    loadBtn.hidden = false;
    loadBtn.addEventListener("click", function () {
      var url = new URL(loadBtn.getAttribute("data-src"));
      url.searchParams.set("embed_type", "Inline");
      if (location.hostname) url.searchParams.set("embed_domain", location.hostname);
      var iframe = document.createElement("iframe");
      iframe.src = url.toString();
      iframe.title = loadBtn.getAttribute("data-frame-title");
      iframe.loading = "lazy";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      frameWrap.appendChild(iframe);
      frameWrap.hidden = false;
      loadBtn.remove();
      iframe.focus();
    });
  }

  /* "Try your own numbers" calculator for the illustrative savings example */
  var form = document.getElementById("try-form");
  var out = document.getElementById("try-output");
  if (form && out) {
    form.hidden = false;
    var fmt = function (n, d) {
      return new Intl.NumberFormat(isAr ? "ar-AE-u-nu-arab" : "en-AE", { maximumFractionDigits: d || 0 }).format(n);
    };
    var update = function () {
      var strips = Math.max(0, parseFloat(form.strips.value) || 0);
      var mins = Math.max(0, parseFloat(form.minutes.value) || 0);
      var rate = Math.max(0, parseFloat(form.rate.value) || 0);
      var hours = (strips * mins * 90) / 60;
      var value = hours * rate;
      out.innerHTML = isAr
        ? "خلال ٩٠ يومًا: <strong>" + fmt(hours, 1) + " ساعة</strong> من وقت الفريق، أي ما يعادل <strong>" + fmt(value) + " درهم</strong> من قيمة الوقت (مثال توضيحي، دون تكاليف التنفيذ)."
        : "Over 90 days: <strong>" + fmt(hours, 1) + " staff-hours</strong>, equivalent to <strong>AED " + fmt(value) + "</strong> in staff capacity (illustrative, excludes implementation costs).";
    };
    form.addEventListener("input", update);
    form.addEventListener("submit", function (e) { e.preventDefault(); update(); });
    update();
  }
})();
