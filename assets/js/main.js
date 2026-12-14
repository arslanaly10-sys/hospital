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

  /* Pilot timeline progress: adapted from Aceternity UI's Timeline component (ui.aceternity.com/components/timeline,
     used under the Aceternity licence for end products). Ported from React + Motion to plain JS: the fill height follows
     scroll progress through the list, opacity fades in over the first 10%, and each stage marker fills once reached.
     Offsets are tuned for a short list ("start 75%" to "end 55%" instead of "start 10%" to "end 50%").
     Skipped under reduced motion; without JS the static timeline is unchanged. */
  var timeline = document.querySelector(".timeline");
  if (timeline && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    var fill = document.createElement("span");
    fill.className = "timeline-fill";
    fill.setAttribute("aria-hidden", "true");
    timeline.appendChild(fill);
    var stages = [].slice.call(timeline.children).filter(function (el) { return el.tagName === "LI"; });
    var remPx = parseFloat(getComputedStyle(doc).fontSize) || 16;
    var tlTicking = false;
    var drawTimeline = function () {
      tlTicking = false;
      var vh = window.innerHeight, r = timeline.getBoundingClientRect();
      var track = Math.max(0, r.height - 2.4 * remPx); // track runs from 0.8rem to 1.6rem above the bottom
      var p = (0.75 * vh - r.top) / Math.max(r.height - 0.2 * vh, 1);
      p = Math.min(1, Math.max(0, p));
      fill.style.height = (p * track).toFixed(1) + "px";
      fill.style.opacity = Math.min(1, p / 0.1).toFixed(2);
      var reach = 0.8 * remPx + p * track;
      stages.forEach(function (li) {
        var dot = li.offsetTop + 0.35 * remPx + 0.42 * remPx; // marker centre
        li.classList.toggle("is-reached", p > 0 && dot <= reach + 1);
      });
    };
    window.addEventListener("scroll", function () { if (!tlTicking) { tlTicking = true; requestAnimationFrame(drawTimeline); } }, { passive: true });
    window.addEventListener("resize", drawTimeline);
    drawTimeline();
  }

  /* Data path beam: Animated Beam from Magic UI (github.com/magicuidesign/magicui, MIT, Copyright (c) Magic UI),
     ported from React + Motion to plain JS: a faint path plus a gradient beam with the original stop layout
     (bright head, fading tail) travelling along it. Adapted for short links between boxes: each link has its own
     gradient running edge to edge and the links fire in sequence, so one pulse travels monitor to record.
     Plays once when the diagram comes into view instead of looping, lighting each box as the pulse arrives, follows reading direction (right to left
     in Arabic, top to bottom when stacked), and is skipped under reduced motion. */
  var flow = document.querySelector("[data-flow]");
  if (flow && "ResizeObserver" in window) {
    var NS = "http://www.w3.org/2000/svg";
    var nodes = [].slice.call(flow.querySelectorAll(".flow-node"));
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "flow-svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    var defs = document.createElementNS(NS, "defs");
    svg.appendChild(defs);
    var links = [];
    for (var n = 0; n < nodes.length - 1; n++) {
      var grad = document.createElementNS(NS, "linearGradient");
      grad.setAttribute("id", "flow-beam-" + n);
      grad.setAttribute("gradientUnits", "userSpaceOnUse");
      // original stop layout: bright head at the leading edge, body colour at 32.5%, fading tail
      [["0", "#0b7268", "0"], ["0", "#0b7268", "1"], ["32.5%", "#19a08f", "1"], ["100%", "#3cc9b4", "0"]].forEach(function (st) {
        var stop = document.createElementNS(NS, "stop");
        stop.setAttribute("offset", st[0]); stop.setAttribute("stop-color", st[1]); stop.setAttribute("stop-opacity", st[2]);
        grad.appendChild(stop);
      });
      defs.appendChild(grad);
      var base = document.createElementNS(NS, "path");
      base.setAttribute("stroke", "#0b7268"); base.setAttribute("stroke-opacity", "0.3");
      base.setAttribute("stroke-width", "2"); base.setAttribute("stroke-linecap", "round"); base.setAttribute("fill", "none");
      var beam = base.cloneNode();
      beam.setAttribute("stroke", "url(#flow-beam-" + n + ")"); beam.setAttribute("stroke-opacity", "1");
      beam.setAttribute("stroke-width", "2.5");
      svg.appendChild(base); svg.appendChild(beam);
      links.push({ a: nodes[n], b: nodes[n + 1], base: base, beam: beam, grad: grad, k: 0 });
    }
    flow.insertBefore(svg, flow.firstChild);
    // position the band of one link: k = 0 parked before the link, k = 1 fully past it
    var setBand = function (l, k) {
      l.k = k;
      var band = l.len * 0.7, lead = l.s + l.dir * ((l.len + band) * k - 2), tail = lead - l.dir * band;
      var o = l.axis === "x" ? ["x1", "x2", "y1", "y2"] : ["y1", "y2", "x1", "x2"];
      l.grad.setAttribute(o[0], lead); l.grad.setAttribute(o[1], tail);
      l.grad.setAttribute(o[2], l.cross); l.grad.setAttribute(o[3], l.cross);
    };
    var layoutFlow = function () {
      var c = flow.getBoundingClientRect();
      svg.setAttribute("width", c.width); svg.setAttribute("height", c.height);
      svg.setAttribute("viewBox", "0 0 " + c.width + " " + c.height);
      links.forEach(function (l) {
        var a = l.a.getBoundingClientRect(), b = l.b.getBoundingClientRect();
        var ax = a.left - c.left, ay = a.top - c.top, bx = b.left - c.left, by = b.top - c.top;
        var horizontal = Math.abs((bx + b.width / 2) - (ax + a.width / 2)) >= Math.abs((by + b.height / 2) - (ay + a.height / 2));
        var sx, sy, ex, ey;
        if (horizontal) {
          var rtl = bx < ax; // Arabic reads right to left
          sx = rtl ? ax : ax + a.width; ex = rtl ? bx + b.width : bx;
          sy = ey = ay + a.height / 2;
          l.axis = "x"; l.s = sx; l.dir = rtl ? -1 : 1; l.len = Math.abs(ex - sx); l.cross = sy;
        } else {
          sx = ex = ax + Math.min(a.width, b.width) / 2;
          sy = ay + a.height; ey = by;
          l.axis = "y"; l.s = sy; l.dir = 1; l.len = Math.abs(ey - sy); l.cross = sx;
        }
        var d = "M " + sx + "," + sy + " L " + ex + "," + ey;
        l.base.setAttribute("d", d); l.beam.setAttribute("d", d);
        setBand(l, l.k);
      });
    };
    new ResizeObserver(layoutFlow).observe(flow);
    layoutFlow();
    var motionOk = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (motionOk && "IntersectionObserver" in window) {
      var inOut = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
      var playBeam = function () {
        var start = null, each = 1100, step = 950; // one link at a time, overlapping slightly
        var light = function (el) { el.classList.add("is-lit"); setTimeout(function () { el.classList.remove("is-lit"); }, 700); };
        light(links[0].a);
        var frame = function (now) {
          if (start === null) start = now;
          var t = now - start, done = true;
          links.forEach(function (l, i) {
            var k = Math.min(1, Math.max(0, (t - i * step) / each));
            if (k < 1) done = false;
            var e = inOut(k);
            setBand(l, e);
            // the box lights as the pulse head arrives at it
            if (!l.arrived && (l.len + l.len * 0.7) * e - 2 >= l.len) { l.arrived = true; light(l.b); }
          });
          if (!done) requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      };
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { io.disconnect(); playBeam(); }
      }, { threshold: 0.6 });
      io.observe(flow);
    }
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
    /* Count-up on change: count mode of the CountUp component from React Bits
       (github.com/DavidHDev/react-bits, Copyright (c) 2026 David Haz, MIT + Commons Clause; see assets/js/LICENSE-react-bits.md).
       Ported to plain JS: same easing (cubic-bezier .33,1,.68,1), screen readers get only the final sentence,
       the moving digits are hidden from them, and reduced motion jumps straight to the result. */
    var bezier = function (x1, y1, x2, y2) {
      var at = function (t, a, b) { return 3 * a * t * (1 - t) * (1 - t) + 3 * b * t * t * (1 - t) + t * t * t; };
      return function (x) {
        if (x <= 0 || x >= 1) return x <= 0 ? 0 : 1;
        var lo = 0, hi = 1, t = x;
        for (var i = 0; i < 24; i++) { t = (lo + hi) / 2; if (at(t, x1, x2) < x) lo = t; else hi = t; }
        return at(t, y1, y2);
      };
    };
    var ease = bezier(0.33, 1, 0.68, 1);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var countUp = function (el, to, digits, wrap) {
      var from = el._value == null ? to : el._value;
      if (el._raf) cancelAnimationFrame(el._raf);
      el._value = to;
      if (reduce || from === to) { el.textContent = wrap(fmt(to, digits)); return; }
      var start = null, duration = 650;
      var step = function (now) {
        if (start === null) start = now;
        var k = Math.min(1, (now - start) / duration);
        el.textContent = wrap(fmt(from + (to - from) * ease(k), digits));
        if (k < 1) el._raf = requestAnimationFrame(step); else el._raf = null;
      };
      el._raf = requestAnimationFrame(step);
    };
    var wrapHours = function (n) { return isAr ? n + " ساعة" : n + "\u00a0staff\u2011hours"; };
    var wrapValue = function (n) { return isAr ? n + " درهم" : "AED\u00a0" + n; };
    out.innerHTML = '<span class="visually-hidden"></span><span aria-hidden="true">' + (isAr
      ? 'خلال ٩٠ يومًا: <strong class="count"></strong> من وقت الفريق، أي ما يعادل <strong class="count"></strong> من قيمة الوقت (مثال توضيحي، دون تكاليف التنفيذ).'
      : 'Over 90 days: <strong class="count"></strong>, equivalent to <strong class="count"></strong> in staff capacity (illustrative, excludes implementation costs).') + "</span>";
    var srText = out.firstChild;
    var nums = out.querySelectorAll(".count");
    var update = function () {
      var strips = Math.max(0, parseFloat(form.strips.value) || 0);
      var mins = Math.max(0, parseFloat(form.minutes.value) || 0);
      var rate = Math.max(0, parseFloat(form.rate.value) || 0);
      var hours = (strips * mins * 90) / 60;
      var value = hours * rate;
      srText.textContent = isAr
        ? "خلال ٩٠ يومًا: " + fmt(hours, 1) + " ساعة من وقت الفريق، أي ما يعادل " + fmt(value) + " درهم من قيمة الوقت (مثال توضيحي، دون تكاليف التنفيذ)."
        : "Over 90 days: " + fmt(hours, 1) + " staff-hours, equivalent to AED " + fmt(value) + " in staff capacity (illustrative, excludes implementation costs).";
      countUp(nums[0], hours, 1, wrapHours);
      countUp(nums[1], value, 0, wrapValue);
    };
    form.addEventListener("input", update);
    form.addEventListener("submit", function (e) { e.preventDefault(); update(); });
    update();
  }
})();
