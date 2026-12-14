/* ==========================================================================
   app.js — بيرسم المشاريع من assets/data/projects.js ويشغّل الحركة
   ========================================================================== */
(function () {
  "use strict";

  var D = window.PORTFOLIO || { projects: [], tools: [], ticker: [] };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  // بيلف الكلمات اللاتينية في span معزول عشان علامات الترقيم العربية تفضل في مكانها
  function ltr(text) {
    return esc(text).replace(/(?<!&)([A-Za-z][A-Za-z0-9.+#\/-]*(?:\s+[A-Za-z0-9.+#\/-]+)*)/g, function (m) {
      return '<span class="ltr' + (m.indexOf(" ") === -1 ? " ltr-nw" : "") + '">' + m + "</span>";
    });
  }

  /* ---------------- أشكال بديلة للمشاريع اللي ملهاش سكرينشوت ---------------- */
  var BG = '<rect width="800" height="500" fill="#121110"/>';
  var CARD = 'fill="#1B1A18" stroke="rgba(222,205,182,.26)"';
  var SOFT = 'fill="rgba(222,205,182,.2)"';
  var SAND = 'fill="rgba(222,205,182,.45)"';
  var ACC = "#E07B3F";

  var ART = {
    asa:
      '<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مكتبة محاضرات وامتحان تفاعلي">' + BG +
      '<rect x="80" y="110" width="250" height="300" rx="18" ' + CARD + '/>' +
      '<rect x="105" y="142" width="120" height="12" rx="6" ' + SAND + '/>' +
      '<rect x="105" y="176" width="200" height="8" rx="4" ' + SOFT + '/>' +
      '<rect x="105" y="198" width="168" height="8" rx="4" ' + SOFT + '/>' +
      '<rect x="105" y="220" width="186" height="8" rx="4" ' + SOFT + '/>' +
      '<rect x="105" y="320" width="200" height="10" rx="5" fill="rgba(222,205,182,.12)"/>' +
      '<rect x="105" y="320" width="126" height="10" rx="5" fill="' + ACC + '"/>' +
      '<rect x="105" y="352" width="96" height="9" rx="4.5" ' + SOFT + '/>' +
      '<rect x="368" y="146" width="352" height="66" rx="14" ' + CARD + '/>' +
      '<circle cx="404" cy="179" r="10" fill="none" stroke="rgba(222,205,182,.4)" stroke-width="1.5"/>' +
      '<rect x="430" y="174" width="200" height="9" rx="4.5" ' + SOFT + '/>' +
      '<rect x="368" y="228" width="352" height="66" rx="14" fill="rgba(224,123,63,.10)" stroke="' + ACC + '" stroke-opacity=".55"/>' +
      '<circle cx="404" cy="261" r="10" fill="' + ACC + '"/>' +
      '<path d="M399 261l4 4 7-8" fill="none" stroke="#1a1310" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="430" y="256" width="168" height="9" rx="4.5" ' + SAND + '/>' +
      '<rect x="368" y="310" width="352" height="66" rx="14" ' + CARD + '/>' +
      '<circle cx="404" cy="343" r="10" fill="none" stroke="rgba(222,205,182,.4)" stroke-width="1.5"/>' +
      '<rect x="430" y="338" width="220" height="9" rx="4.5" ' + SOFT + '/>' +
      "</svg>",

    oppbot:
      '<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مصادر بتتجمع وتتصفّى وتتنشر على قناة">' + BG +
      '<g stroke="rgba(222,205,182,.22)" stroke-width="1.5" fill="none">' +
      '<path d="M556 126 C500 126 500 210 470 210"/><path d="M556 240 L470 240"/><path d="M556 354 C500 354 500 270 470 270"/></g>' +
      '<rect x="556" y="99" width="184" height="54" rx="12" ' + CARD + '/>' +
      '<rect x="574" y="118" width="86" height="7" rx="3.5" ' + SAND + '/>' +
      '<rect x="574" y="134" width="120" height="6" rx="3" ' + SOFT + '/>' +
      '<rect x="556" y="213" width="184" height="54" rx="12" ' + CARD + '/>' +
      '<rect x="574" y="232" width="104" height="7" rx="3.5" ' + SAND + '/>' +
      '<rect x="574" y="248" width="72" height="6" rx="3" ' + SOFT + '/>' +
      '<rect x="556" y="327" width="184" height="54" rx="12" ' + CARD + '/>' +
      '<rect x="574" y="346" width="94" height="7" rx="3.5" ' + SAND + '/>' +
      '<rect x="574" y="362" width="112" height="6" rx="3" ' + SOFT + '/>' +
      '<path d="M470 180 L400 240 L400 300 L370 300 L370 240 L300 180 Z" fill="rgba(224,123,63,.10)" stroke="' + ACC + '" stroke-opacity=".6" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<circle cx="430" cy="205" r="4" fill="' + ACC + '"/>' +
      '<circle cx="418" cy="235" r="4" fill="' + ACC + '" opacity=".8"/>' +
      '<circle cx="408" cy="265" r="4" fill="' + ACC + '" opacity=".6"/>' +
      '<path d="M400 300 L360 340" stroke="rgba(222,205,182,.25)" stroke-width="1.5" stroke-dasharray="4 5"/>' +
      '<rect x="120" y="318" width="240" height="56" rx="28" fill="#1B1A18" stroke="rgba(222,205,182,.3)"/>' +
      '<path d="M146 346 L176 346 M176 346 L166 336 M176 346 L166 356" stroke="' + ACC + '" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="192" y="340" width="110" height="8" rx="4" ' + SOFT + '/>' +
      '<g><path d="M420 96l6 12 12 6-12 6-6 12-6-12-12-6 12-6z" fill="' + ACC + '" opacity=".7"/></g>' +
      "</svg>",

    lisan:
      '<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="دفتر كلمات ومراجعة متباعدة">' + BG +
      '<g>' +
      '<rect x="120" y="86" width="30" height="9" rx="4.5" fill="' + ACC + '"/>' +
      '<rect x="158" y="86" width="30" height="9" rx="4.5" fill="' + ACC + '" opacity=".8"/>' +
      '<rect x="196" y="86" width="30" height="9" rx="4.5" fill="' + ACC + '" opacity=".6"/>' +
      '<rect x="234" y="86" width="30" height="9" rx="4.5" fill="' + ACC + '" opacity=".4"/>' +
      '<rect x="272" y="86" width="30" height="9" rx="4.5" fill="rgba(222,205,182,.18)"/>' +
      '<rect x="310" y="86" width="30" height="9" rx="4.5" fill="rgba(222,205,182,.18)"/>' +
      '<rect x="348" y="86" width="30" height="9" rx="4.5" fill="rgba(222,205,182,.18)"/>' +
      "</g>" +
      '<rect x="150" y="140" width="500" height="176" rx="18" ' + CARD + '/>' +
      '<rect x="182" y="176" width="210" height="15" rx="7.5" ' + SAND + '/>' +
      '<rect x="182" y="212" width="300" height="9" rx="4.5" ' + SOFT + '/>' +
      '<rect x="182" y="236" width="238" height="9" rx="4.5" ' + SOFT + '/>' +
      '<rect x="182" y="272" width="330" height="1.5" fill="rgba(222,205,182,.22)"/>' +
      '<rect x="182" y="256" width="2" height="22" fill="' + ACC + '"/>' +
      '<rect x="150" y="348" width="112" height="52" rx="12" fill="' + ACC + '"/>' +
      '<rect x="170" y="369" width="72" height="9" rx="4.5" fill="#1a1310" opacity=".55"/>' +
      '<rect x="278" y="348" width="112" height="52" rx="12" ' + CARD + '/>' +
      '<rect x="298" y="369" width="72" height="9" rx="4.5" ' + SOFT + '/>' +
      '<rect x="406" y="348" width="112" height="52" rx="12" ' + CARD + '/>' +
      '<rect x="426" y="369" width="72" height="9" rx="4.5" ' + SOFT + '/>' +
      '<rect x="534" y="348" width="112" height="52" rx="12" ' + CARD + '/>' +
      '<rect x="554" y="369" width="72" height="9" rx="4.5" ' + SOFT + '/>' +
      "</svg>",

    raddad:
      '<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="محادثة واتساب بيرد عليها البوت">' + BG +
      '<rect x="404" y="104" width="300" height="92" rx="20" ' + CARD + '/>' +
      '<path d="M704 196l16 20-24-4z" ' + CARD + '/>' +
      '<rect x="432" y="132" width="220" height="9" rx="4.5" ' + SAND + '/>' +
      '<rect x="432" y="156" width="164" height="9" rx="4.5" ' + SOFT + '/>' +
      '<rect x="136" y="232" width="330" height="108" rx="20" fill="rgba(224,123,63,.12)" stroke="' + ACC + '" stroke-opacity=".55"/>' +
      '<path d="M136 340l-18 22 26-6z" fill="' + ACC + '" fill-opacity=".35"/>' +
      '<rect x="166" y="262" width="248" height="9" rx="4.5" fill="rgba(224,123,63,.55)"/>' +
      '<rect x="166" y="286" width="196" height="9" rx="4.5" fill="rgba(224,123,63,.35)"/>' +
      '<rect x="166" y="310" width="120" height="9" rx="4.5" fill="rgba(224,123,63,.25)"/>' +
      '<circle cx="560" cy="360" r="42" fill="#1B1A18" stroke="rgba(222,205,182,.3)"/>' +
      '<path d="M560 336v14M560 370v14M536 360h14M570 360h14" stroke="' + ACC + '" stroke-width="2.5" stroke-linecap="round"/>' +
      '<circle cx="560" cy="360" r="9" fill="none" stroke="' + ACC + '" stroke-width="2"/>' +
      '<path d="M436 300 C470 300 480 330 512 340" stroke="rgba(222,205,182,.22)" stroke-width="1.5" fill="none" stroke-dasharray="4 5"/>' +
      "</svg>",

    neno:
      '<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="محادثة مع مساعد ذكي">' + BG +
      '<rect x="380" y="92" width="300" height="70" rx="18" ' + CARD + '/>' +
      '<rect x="406" y="118" width="200" height="8" rx="4" ' + SOFT + '/>' +
      '<rect x="406" y="136" width="140" height="8" rx="4" ' + SOFT + '/>' +
      '<rect x="120" y="184" width="380" height="104" rx="18" fill="rgba(224,123,63,.10)" stroke="' + ACC + '" stroke-opacity=".45"/>' +
      '<rect x="148" y="212" width="300" height="8" rx="4" fill="rgba(224,123,63,.45)"/>' +
      '<rect x="148" y="234" width="250" height="8" rx="4" fill="rgba(224,123,63,.3)"/>' +
      '<rect x="148" y="256" width="180" height="8" rx="4" fill="rgba(224,123,63,.22)"/>' +
      '<rect x="380" y="310" width="300" height="70" rx="18" ' + CARD + '/>' +
      '<rect x="406" y="336" width="160" height="8" rx="4" ' + SOFT + '/>' +
      '<rect x="406" y="354" width="220" height="8" rx="4" ' + SOFT + '/>' +
      '<rect x="120" y="410" width="52" height="30" rx="10" ' + CARD + '/>' +
      '<rect x="186" y="410" width="52" height="30" rx="10" ' + CARD + '/>' +
      '<rect x="252" y="410" width="52" height="30" rx="10" fill="' + ACC + '" fill-opacity=".8"/>' +
      '<rect x="318" y="410" width="52" height="30" rx="10" ' + CARD + '/>' +
      '<rect x="404" y="420" width="2" height="10" fill="' + ACC + '"><animate attributeName="opacity" values="1;0;1" dur="1.2s" repeatCount="indefinite"/></rect>' +
      "</svg>"
  };

  /* ---------------- رسم الكروت ---------------- */
  function projectCard(p, i) {
    var visual = p.image
      ? '<div class="pcard-visual has-img"><img src="' + esc(p.image) + '" alt="' + esc(p.title + " — " + p.tag) + '"' +
        (i < 2 ? ' loading="eager"' : ' loading="lazy"') + ' width="1320" height="822"></div>'
      : '<div class="pcard-visual has-art">' + (ART[p.art] || "") + "</div>";

    var links = "";
    if (p.live) links += '<a class="link-arrow" href="' + esc(p.live) + '" target="_blank" rel="noopener">زيارة الموقع <span aria-hidden="true">↗</span></a>';
    if (p.repo && !p.private) links += '<a class="link-arrow" href="' + esc(p.repo) + '" target="_blank" rel="noopener">الكود على GitHub <span aria-hidden="true">↗</span></a>';
    if (p.private) links += '<span class="badge-private">' +
      '<svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>' +
      '<b>Private</b></span>';

    var tech = (p.tech || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");

    return '' +
      '<article class="pcard" id="p-' + esc(p.id) + '" style="--offset:' + i * 10 + 'px">' +
        '<div class="pcard-top">' +
          '<span class="pcard-idx">' + esc(p.index) + "</span>" +
          '<span class="pcard-tag">' + esc(p.tag) + "</span>" +
        "</div>" +
        '<div class="pcard-main">' +
          '<div class="pcard-text">' +
            "<h3>" + esc(p.title) + "</h3>" +
            '<p class="pcard-desc">' + ltr(p.desc) + "</p>" +
            (p.note ? '<p class="pcard-note">' + ltr(p.note) + "</p>" : "") +
            '<ul class="chips">' + tech + "</ul>" +
            '<div class="pcard-links">' + links + "</div>" +
          "</div>" +
          visual +
        "</div>" +
      "</article>";
  }

  var stack = $("#projectStack");
  if (stack) {
    stack.innerHTML = (D.projects || []).map(projectCard).join("");
    var total = $("#workTotal");
    if (total) total.textContent = String((D.projects || []).length).padStart(2, "0");
  }

  var toolList = $("#toolList");
  if (toolList) {
    toolList.innerHTML = (D.tools || []).map(function (t) {
      return '' +
        '<div class="tool-row" data-reveal>' +
          '<span class="tool-idx">' + esc(t.index) + "</span>" +
          "<div>" +
            '<p class="tool-name">' + esc(t.name) + "</p>" +
            '<p class="tool-desc">' + ltr(t.desc) + "</p>" +
          "</div>" +
          '<span class="tool-note">' + esc(t.note || "") + "</span>" +
        "</div>";
    }).join("");
  }

  /* ---------------- الأرقام ---------------- */
  var projects = D.projects || [];
  var tools = D.tools || [];
  var statData = [
    { n: projects.length, label: "مشروع كامل" },
    { n: tools.length, label: "أداة صغيرة" },
    { n: projects.filter(function (p) { return p.repo; }).length, label: "كود على GitHub" },
    { n: projects.filter(function (p) { return p.live; }).length, label: "موقع لايف" }
  ];
  var statsEl = $("#stats");
  if (statsEl) {
    statsEl.innerHTML = statData.map(function (s) {
      return '<div class="stat" data-reveal><span class="stat-num mono" data-count="' + s.n + '">0</span>' +
        '<span class="stat-label">' + esc(s.label) + "</span></div>";
    }).join("");
  }
  var metaP = $("#metaProjects");
  if (metaP) metaP.textContent = String(projects.length + tools.length);

  /* ---------------- الشريط المتحرك ---------------- */
  var tick = $("#tickerTrack");
  if (tick) {
    var items = (D.ticker || []).map(function (t) {
      return '<span>' + esc(t) + '</span><span class="sep">+++</span>';
    }).join("");
    tick.innerHTML = items + items;
  }

  /* ---------------- الحركة ---------------- */
  var revealEls = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var sibs = el.parentElement ? Array.prototype.slice.call(el.parentElement.children).filter(function (c) { return c.hasAttribute("data-reveal"); }) : [];
        var i = Math.max(0, sibs.indexOf(el));
        el.style.transitionDelay = Math.min(i, 5) * 70 + "ms";
        el.classList.add("in");
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // عدّادات الأرقام
  var counters = $$("[data-count]");
  if (counters.length) {
    var runCount = function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10) || 0;
      if (reduce) { el.textContent = String(target); return; }
      var start = null, dur = 1100;
      var step = function (ts) {
        if (start === null) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ("IntersectionObserver" in window) {
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { runCount(e.target); io2.unobserve(e.target); }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (c) { io2.observe(c); });
    } else {
      counters.forEach(runCount);
    }
  }

  // هيدر + شريط التقدم
  var header = $("#siteHeader");
  var bar = $("#scrollBar");
  var docH = 1;
  var measure = function () { docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight); };
  measure();
  window.addEventListener("resize", measure);

  var cards = $$(".pcard");
  var counterEl = $("#workCounter");
  var desktop = window.matchMedia("(min-width: 901px)");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 12);
    if (bar) bar.style.width = Math.min(100, (y / docH) * 100) + "%";

    if (!reduce && desktop.matches && cards.length) {
      var top = 88;
      cards.forEach(function (card, i) {
        var next = cards[i + 1];
        if (!next) { card.style.transform = ""; return; }
        var r = card.getBoundingClientRect();
        var nr = next.getBoundingClientRect();
        var overlap = (r.bottom - nr.top) / Math.max(1, r.height);
        overlap = Math.max(0, Math.min(1, overlap));
        card.style.transform = "scale(" + (1 - overlap * 0.055).toFixed(4) + ")";
        card.style.opacity = String(1 - overlap * 0.35);
      });
      if (counterEl) {
        var best = 0, bestD = Infinity;
        cards.forEach(function (card, i) {
          var d = Math.abs(card.getBoundingClientRect().top - top);
          if (d < bestD) { bestD = d; best = i; }
        });
        counterEl.textContent = String(best + 1).padStart(2, "0");
      }
    } else if (cards.length) {
      cards.forEach(function (c) { c.style.transform = ""; c.style.opacity = ""; });
    }
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { onScroll(); ticking = false; });
  }, { passive: true });
  onScroll();

  // ميل الهيرو مع الماوس
  var heroVisual = $("#heroVisual");
  if (heroVisual && !reduce && window.matchMedia("(pointer:fine)").matches) {
    var win = heroVisual.querySelector(".win");
    heroVisual.addEventListener("mousemove", function (e) {
      var r = heroVisual.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      win.style.transform = "perspective(1500px) rotateY(" + (-7 + px * 8).toFixed(2) + "deg) rotateX(" + (3.5 - py * 6).toFixed(2) + "deg)";
    });
    heroVisual.addEventListener("mouseleave", function () { win.style.transform = ""; });
  }

  // أزرار مغناطيسية
  if (!reduce && window.matchMedia("(pointer:fine)").matches) {
    $$(".btn").forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / r.width;
        var y = (e.clientY - r.top - r.height / 2) / r.height;
        b.style.transform = "translate(" + (x * 7).toFixed(1) + "px," + (y * 6 - 2).toFixed(1) + "px)";
      });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    });
  }

  // المؤشر
  var cur = $("#cursor");
  if (cur && window.matchMedia("(pointer:fine)").matches && !reduce) {
    var cx = window.innerWidth / 2, cy = window.innerHeight / 2, tx = cx, ty = cy;
    document.addEventListener("mousemove", function (e) {
      tx = e.clientX; ty = e.clientY;
      cur.style.opacity = "1";
    });
    (function loop() {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      cur.style.transform = "translate(" + (cx - cur.offsetWidth / 2) + "px," + (cy - cur.offsetHeight / 2) + "px)";
      requestAnimationFrame(loop);
    })();
    $$("a, button").forEach(function (el) {
      el.addEventListener("mouseenter", function () { cur.classList.add("is-hover"); });
      el.addEventListener("mouseleave", function () { cur.classList.remove("is-hover"); });
    });
  } else if (cur) {
    cur.style.display = "none";
  }

  // قائمة الموبايل
  var menuBtn = $("#menuBtn");
  var menu = $("#mobileMenu");
  if (menuBtn && menu) {
    var setMenu = function (open) {
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menu.setAttribute("aria-hidden", open ? "false" : "true");
      menu.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    };
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") { setMenu(false); menuBtn.focus(); }
    });
  }

  /* ---------- عنوان الهيرو بعرض الشاشة ---------- */
  (function heroFit() {
    var title = document.getElementById("heroTitle");
    var line = document.getElementById("heroLine");
    if (!title || !line) return;
    function fit() {
      if (window.innerWidth < 901) { line.style.fontSize = ""; return; }
      line.style.fontSize = "100px";
      var range = document.createRange();
      range.selectNodeContents(line);
      var textW = range.getBoundingClientRect().width || 1;
      var target = title.clientWidth;
      var size = 100 * ((target - 2) / textW);
      size = Math.max(40, Math.min(215, size));
      line.style.fontSize = size.toFixed(1) + "px";
    }
    fit();
    var t;
    window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(fit, 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    window.addEventListener("load", fit);
  })();
})();
