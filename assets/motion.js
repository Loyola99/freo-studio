/* 공통 모션 엔진 — 화면에 들어올 때 등장, 첫 화면 연출, 숫자 카운트업, 스크롤 진행 바.
   - JS가 꺼져 있으면 아무 효과 없이 내용이 그대로 보인다 (m-js 클래스가 있을 때만 숨김).
   - '동작 줄이기' 설정을 켠 사용자에게는 효과 없이 바로 보여 준다.
   - 등장이 끝나면 임시 클래스를 지워, 원래 hover 전환 효과가 그대로 살아 있게 한다. */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var M = (window.Motion = { reduce: reduce });
  if (!reduce) root.classList.add("m-js");

  function countUp(el) {
    var m = (el.textContent || "").match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!m) return;
    var to = parseFloat(m[2].replace(/,/g, "")), dec = (m[2].split(".")[1] || "").length, t0 = null, dur = 1300;
    var fmt = function (n) { return m[1] + (dec ? n.toFixed(dec) : Math.round(n).toLocaleString("ko-KR")) + m[3]; };
    el.textContent = fmt(0);
    requestAnimationFrame(function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      el.textContent = fmt(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step); else el.textContent = fmt(to);
    });
  }

  function show(el) {
    if (el.hasAttribute("data-count")) countUp(el);
    el.classList.add("m-in");
    var i = parseFloat(el.style.getPropertyValue("--i")) || 0;
    setTimeout(function () {
      el.classList.remove("m-rv", "m-left", "m-right", "m-zoom", "m-mask", "m-in");
      el.style.removeProperty("--i");
    }, 1500 + i * 90);
  }

  var io = !reduce && "IntersectionObserver" in window
    ? new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
      }, { rootMargin: "0px 0px -8% 0px" })
    : null;

  /* 하나의 요소를 등장 대상으로 등록. type: m-rv(위로) m-left m-right m-zoom m-mask */
  M.observe = function (el, type, i) {
    if (!el || el.__m) return;
    el.__m = true;
    if (!io) { if (el.hasAttribute("data-count") && !reduce) countUp(el); return; }
    el.classList.add(type || "m-rv");
    if (i != null) el.style.setProperty("--i", i);
    io.observe(el);
  };
  /* 선택자 전체 등록. 같은 부모 안에서 순서대로 지연(stagger) */
  M.reveal = function (sel, type, stagger) {
    document.querySelectorAll(sel).forEach(function (el) {
      var i = null;
      if (stagger) { i = 0; var s = el; while ((s = s.previousElementSibling)) i++; if (typeof stagger === "number") i = i % stagger; }
      M.observe(el, type, i);
    });
  };

  /* 첫 화면 연출: 요소에 순서대로 지연을 주고, 페이지가 그려지면 m-ready */
  M.intro = function (items, start, gap) {
    var d = start || 0.1;
    items.forEach(function (el) {
      if (!el || reduce) return;
      if (el.matches("h1, .m-split")) d += M.splitLines(el, d) * 0.12;
      else { el.classList.add("m-hi"); el.style.setProperty("--d", d.toFixed(2) + "s"); d += gap || 0.12; }
    });
  };
  /* 제목을 <br> 기준으로 줄마다 나눠, 줄별로 밀려 올라오게 */
  M.splitLines = function (h, d) {
    if (reduce || h.__split) return 0;
    h.__split = true;
    var parts = h.innerHTML.split(/<br\s*\/?>/i);
    h.innerHTML = parts.map(function (p, k) {
      return '<span class="m-ln"><span style="--d:' + ((d || 0.1) + k * 0.12).toFixed(2) + 's">' + p.trim() + "</span></span>";
    }).join("");
    h.classList.add("m-lines");
    return parts.length;
  };

  /* 스크롤 진행 바 + 헤더 그림자 */
  M.scroll = function (headerSel) {
    var hd = headerSel && document.querySelector(headerSel), bar = null;
    if (!reduce) { bar = document.createElement("div"); bar.className = "m-progress"; bar.setAttribute("aria-hidden", "true"); document.body.appendChild(bar); }
    var ticking = false;
    function run() {
      var y = window.scrollY, max = root.scrollHeight - innerHeight;
      if (hd) hd.classList.toggle("m-scrolled", y > 8);
      if (bar) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
      ticking = false;
    }
    addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    run();
  };

  M.ready = function () {
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add("m-ready"); }); });
  };
})();
