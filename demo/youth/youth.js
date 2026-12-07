/* 한빛청년회 데모 — 데이터는 모두 가상. 관리 화면에서 쓴 글은 이 브라우저(localStorage)에만 저장된다. */
(function () {
  var KEY = "hanbit-demo-posts";

  var BASE_POSTS = [
    { id: "b1", type: "활동", title: "가을 연탄 나눔 봉사 — 120가구에 전달", body: "회원 38명이 하루 동안 동네 어르신 댁에 연탄을 날랐습니다.", date: "2026-11-22", pic: "p6" },
    { id: "b2", type: "공지", title: "12월 정기총회 및 차기 회기 임원 선출 안내", body: "12월 13일(토) 오후 4시, 회관 2층 대회의실에서 열립니다.", date: "2026-11-18", pic: "p3" },
    { id: "b3", type: "활동", title: "청소년 진로 멘토링 데이", body: "지역 고등학생 60명과 직업별 소모임으로 진로 이야기를 나눴습니다.", date: "2026-10-25", pic: "p4" },
    { id: "b4", type: "행사", title: "한빛 가족 체육대회", body: "회원 가족 150명이 함께한 운동회. 줄다리기 우승은 홍보분과!", date: "2026-10-11", pic: "p1" },
    { id: "b5", type: "공지", title: "2026 하반기 신입 회원 모집", body: "만 20~45세 지역 청년이라면 누구나 지원할 수 있습니다.", date: "2026-09-01", pic: "p5" },
    { id: "b6", type: "활동", title: "하천 정화 플로깅", body: "한빛천 3km 구간을 걸으며 쓰레기 40봉지를 모았습니다.", date: "2026-08-30", pic: "p2" }
  ];

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; }
  }
  function save(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }
  function allPosts() {
    return load().map(function (p) { p.mine = true; return p; }).concat(BASE_POSTS)
      .sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(d) { var p = d.split("-"); return p[0] + "." + p[1] + "." + p[2]; }
  function tagClass(t) { return t === "공지" ? "tag notice" : "tag"; }

  /* 첫 화면 최근 소식 */
  var home = document.querySelector("[data-home-news]");
  if (home) {
    home.innerHTML = allPosts().slice(0, 3).map(function (p) {
      return '<article class="news-card"><div class="pic ' + esc(p.pic || "p3") + '"><span class="label">' + esc(p.type) + '</span></div><div class="body">' +
        '<span class="' + tagClass(p.type) + '">' + esc(p.type) + '</span>' + (p.mine ? ' <span class="tag new">방금 올림</span>' : "") +
        '<h3>' + esc(p.title) + '</h3><p>' + esc(p.body) + '</p><time datetime="' + esc(p.date) + '">' + fmt(p.date) + '</time></div></article>';
    }).join("");
  }

  /* 소식 게시판 + 분류 */
  var board = document.querySelector("[data-board]");
  if (board) {
    var current = "전체";
    var render = function () {
      var list = allPosts().filter(function (p) { return current === "전체" || p.type === current; });
      board.innerHTML = list.map(function (p) {
        return '<a class="row" href="#"><span class="' + tagClass(p.type) + '">' + esc(p.type) + '</span><span class="t">' + esc(p.title) +
          (p.mine ? ' <span class="tag new">방금 올림</span>' : "") + '</span><time datetime="' + esc(p.date) + '">' + fmt(p.date) + '</time></a>';
      }).join("") || '<p style="padding:20px 6px;color:#7e8696">글이 없습니다.</p>';
    };
    document.querySelectorAll("[data-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        current = b.getAttribute("data-filter");
        document.querySelectorAll("[data-filter]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        render();
      });
    });
    board.addEventListener("click", function (e) { if (e.target.closest("a.row")) e.preventDefault(); });
    render();
  }

  /* 조직도 회기 탭 */
  document.querySelectorAll("[data-year]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var y = btn.getAttribute("data-year");
      document.querySelectorAll("[data-year]").forEach(function (b) { b.setAttribute("aria-selected", String(b === btn)); });
      document.querySelectorAll("[data-org]").forEach(function (o) { o.hidden = o.getAttribute("data-org") !== y; });
    });
  });

  /* 가입 문의 (데모라 전송하지 않음) */
  var join = document.querySelector("[data-join]");
  if (join) {
    join.addEventListener("submit", function (e) {
      e.preventDefault();
      join.querySelector(".hint").textContent = "데모 사이트라 실제로 전송되지 않습니다. 실제 사이트에서는 담당자에게 알림이 갑니다.";
    });
  }

  /* 관리 화면: 글 올리기 */
  var form = document.querySelector("[data-admin-form]");
  if (form) {
    var mine = document.querySelector("[data-mine]");
    var toast = document.querySelector("[data-toast]");
    var today = new Date();
    var iso = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
    form.elements.date.value = iso;
    var renderMine = function () {
      var list = load();
      mine.innerHTML = list.length ? list.map(function (p) {
        return '<div><span><span class="' + tagClass(p.type) + '">' + esc(p.type) + '</span> ' + esc(p.title) + '</span><button type="button" data-del="' + esc(p.id) + '">지우기</button></div>';
      }).join("") : '<p class="sub">아직 올린 글이 없습니다.</p>';
    };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      if (!f.title.value.trim()) { toast.textContent = "제목을 적어 주세요."; return; }
      var list = load();
      list.unshift({ id: "m" + Date.now(), type: f.type.value, title: f.title.value.trim().slice(0, 60), body: f.body.value.trim().slice(0, 140) || "내용 없음", date: f.date.value || iso, pic: f.pic.value });
      save(list.slice(0, 10));
      form.reset(); f.date.value = iso;
      toast.innerHTML = '올렸습니다. <a href="index.html">홈</a>·<a href="news.html">소식</a>에서 바로 확인해 보세요.';
      renderMine();
    });
    mine.addEventListener("click", function (e) {
      var id = e.target.getAttribute && e.target.getAttribute("data-del");
      if (!id) return;
      save(load().filter(function (p) { return p.id !== id; }));
      renderMine();
    });
    renderMine();
  }
})();
