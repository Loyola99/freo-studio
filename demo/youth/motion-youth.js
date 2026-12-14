/* 한빛청년회 데모 — 움직임 설정 (공통 엔진: ../../assets/motion.js) */
(function () {
  var M = window.Motion;
  if (!M) return;
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  M.scroll(".y-header");

  /* 첫 화면: 줄마다 떠오르는 제목, 버튼 차례로 */
  var hero = document.querySelector(".y-hero .wrap");
  if (hero) M.intro(Array.prototype.slice.call(hero.children), 0.15, 0.12);
  else {
    var first = document.querySelector("main .y-eyebrow");
    if (first) M.intro([first, first.nextElementSibling, document.querySelector("main .y-lead")].filter(Boolean), 0.1, 0.1);
  }
  M.ready();

  /* 숫자 카운트업 */
  $$(".stats strong").forEach(function (el) { el.setAttribute("data-count", ""); M.observe(el, "m-rv"); });
  M.reveal(".stats > div", "m-rv", true);

  /* 섹션 제목·소식·일정·앨범 */
  M.reveal(".y-sec .y-eyebrow, .y-sec .y-title, .y-sec .y-lead, .y-more", "m-rv");
  M.reveal(".news-grid > .news-card", "m-rv", true);
  M.reveal(".schedule li", "m-left", true);
  M.reveal(".album figure", "m-zoom", 3);
  M.reveal(".join > div", "m-left");
  M.reveal(".join form", "m-right");

  /* 소개 페이지 */
  M.reveal(".greet .portrait", "m-mask");
  M.reveal(".greet > div:last-child > *", "m-rv", true);
  M.reveal(".history li", "m-left", true);
  M.reveal(".org:not([hidden]) .person", "m-zoom", true);

  /* 탭을 바꾸면 새 명단이 차례로 나타나게 */
  $$("[data-year]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (M.reduce) return;
      var o = document.querySelector('.org[data-org="' + b.getAttribute("data-year") + '"]');
      if (o) pop(o.querySelectorAll(".person"));
    });
  });

  /* 게시판: 처음과 분류를 바꿀 때마다 줄이 차례로 */
  var board = document.querySelector("[data-board]");
  if (board && !M.reduce) {
    pop(board.children);
    new MutationObserver(function () { pop(board.children); }).observe(board, { childList: true });
  }

  /* 관리 화면 */
  M.reveal(".admin .panel", "m-rv", true);
  var mine = document.querySelector("[data-mine]");
  if (mine && !M.reduce) {
    var n = mine.children.length;
    new MutationObserver(function () {
      if (mine.children.length > n && mine.firstElementChild) pop([mine.firstElementChild]);
      n = mine.children.length;
    }).observe(mine, { childList: true });
  }

  function pop(list) {
    Array.prototype.forEach.call(list, function (el, i) {
      el.classList.remove("m-pop");
      void el.offsetWidth;
      el.style.setProperty("--i", Math.min(i, 10));
      el.classList.add("m-pop");
    });
  }

  /* 첫 화면 장식 원: 스크롤에 따라 살짝 회전·이동 */
  var deco = document.querySelector(".y-hero .deco");
  if (deco && !M.reduce) {
    var t = false;
    addEventListener("scroll", function () {
      if (t) return; t = true;
      requestAnimationFrame(function () {
        var y = Math.min(scrollY, 900);
        deco.style.setProperty("--py", (y * 0.25).toFixed(1) + "px");
        deco.style.setProperty("--pr", (y * 0.06).toFixed(2) + "deg");
        t = false;
      });
    }, { passive: true });
  }
})();
