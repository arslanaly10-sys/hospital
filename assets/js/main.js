/* BIOX pilot page — progressive enhancement only. The page is fully usable without JavaScript.
   No analytics, no cookies, no third-party scripts. Calendly is loaded only after an explicit click. */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.remove("no-js");
  var isAr = doc.lang === "ar";

  /* Full-screen mobile menu: focus stays inside while open, Esc closes, page behind does not scroll */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    var toggleText = toggle.querySelector(".nav-toggle-text");
    var labels = { open: isAr ? "إغلاق" : "Close", closed: toggleText ? toggleText.textContent : "Menu" };
    var isOpen = function () { return toggle.getAttribute("aria-expanded") === "true"; };
    var focusables = function () {
      return [].slice.call(nav.querySelectorAll("a[href], button")).filter(function (el) { return el.offsetParent !== null; });
    };
    var header = document.querySelector(".site-header");
    var setOpen = function (open, returnFocus) {
      if (open && header) doc.style.setProperty("--menu-top", Math.round(header.getBoundingClientRect().bottom) + "px");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (toggleText) toggleText.textContent = open ? labels.open : labels.closed;
      if (open) { var f = focusables(); if (f.length) f[0].focus(); }
      else if (returnFocus) { toggle.focus(); }
    };
    toggle.addEventListener("click", function () { setOpen(!isOpen(), true); });
    nav.addEventListener("click", function (e) { if (isOpen() && e.target.closest("a")) setOpen(false, false); });
    document.addEventListener("keydown", function (e) {
      if (!isOpen()) return;
      if (e.key === "Escape") { setOpen(false, true); return; }
      if (e.key !== "Tab") return;
      // cycle through the open menu plus the header controls that stay visible (language link, close button)
      var actions = [].slice.call(document.querySelectorAll(".header-actions a[href], .header-actions button"))
        .filter(function (el) { return el.offsetParent !== null; });
      var items = focusables().concat(actions);
      var first = items[0], last = items[items.length - 1];
      if (items.indexOf(document.activeElement) === -1) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    var mq = window.matchMedia("(min-width: 1181px)");
    var onMq = function () { if (mq.matches && isOpen()) setOpen(false, false); };
    if (mq.addEventListener) mq.addEventListener("change", onMq); else if (mq.addListener) mq.addListener(onMq);
  }

  /* Current-section highlight in the nav (by scroll position, so it is right after jumps and smooth scrolls) */
  var navLinks = [].slice.call(document.querySelectorAll('.nav-pill a[href^="#"]'));
  if (navLinks.length) {
    var targets = navLinks.map(function (a) { return { link: a, el: document.getElementById(a.getAttribute("href").slice(1)) }; })
      .filter(function (t) { return t.el; });
    var ticking = false;
    var updateCurrent = function () {
      ticking = false;
      var line = window.innerHeight * 0.4;
      var current = null;
      targets.forEach(function (t) { if (t.el.getBoundingClientRect().top <= line) current = t; });
      if (current && current.el.getBoundingClientRect().bottom < line) current = null;
      targets.forEach(function (t) {
        if (t === current) t.link.setAttribute("aria-current", "location"); else t.link.removeAttribute("aria-current");
      });
    };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(updateCurrent); } }, { passive: true });
    window.addEventListener("resize", updateCurrent);
    updateCurrent();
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
