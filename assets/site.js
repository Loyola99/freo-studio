// 카카오톡 ID 복사 버튼
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = document.getElementById(btn.dataset.copy)?.textContent?.trim() ?? ""
    const status = btn.closest("section, footer")?.querySelector(".copied")
    try {
      await navigator.clipboard.writeText(text)
      if (status) status.textContent = `카카오톡 ID "${text}" 를 복사했습니다. 카카오톡 친구 추가에서 ID로 검색해 주세요.`
    } catch {
      if (status) status.textContent = `복사하지 못했습니다. 카카오톡 ID: ${text}`
    }
  })
})

// 복사 버튼: 눌렀다는 것을 버튼 자체로도 보여 줌
document.querySelectorAll("[data-copy]").forEach((btn) => {
  const label = btn.textContent
  btn.addEventListener("click", () => {
    btn.classList.add("is-done")
    btn.textContent = "복사됨 ✓"
    clearTimeout(btn._t)
    btn._t = setTimeout(() => { btn.classList.remove("is-done"); btn.textContent = label }, 2200)
  })
})

// 화면 움직임 (assets/motion.js)
if (window.Motion) {
  const M = window.Motion
  M.scroll(".site-header")

  // 첫 화면: 메인과 사례 상세 상단
  const hero = document.querySelector(".hero .wrap, .case-hero .wrap")
  if (hero) M.intro([...hero.children])
  M.ready()

  // 구역 제목
  M.reveal("main section:not(.hero):not(.case-hero) .eyebrow:not(.case .eyebrow)")
  M.reveal("main .section-title, main .section-lead")

  // 카드·목록은 차례대로
  M.reveal(".grid > .card", "m-rv", 4)
  M.reveal(".steps > li", "m-rv", true)
  M.reveal(".facts > div", "m-rv", true)
  M.reveal(".stack > li", "m-zoom", true)
  M.reveal(".cost-list > li", "m-rv", true)
  M.reveal(".tbl-wrap, .cost-note, .notice, .award, .detail-frame, .detail-note, .ext-link")

  // 제작 사례 카드: 화면은 가림막이 걷히듯, 글은 위로
  document.querySelectorAll(".case").forEach((c) => {
    M.observe(c, "m-rv")
    M.observe(c.querySelector(".shot"), "m-mask")
  })

  // 사례 상세: 큰 화면 캡처, 좌우 배치, 사진 묶음
  M.reveal(".big-shot", "m-mask")
  document.querySelectorAll(".feature-row").forEach((r) => {
    const flip = r.classList.contains("flip")
    M.observe(r.querySelector(".text"), flip ? "m-right" : "m-left")
    M.observe(r.querySelector(".figure"), flip ? "m-left" : "m-right")
  })
  M.reveal(".phones > .figure, .highlights > .figure", "m-rv", true)
  M.reveal(".gallery > .figure", "m-zoom", true)
  M.reveal(".videos > *", "m-rv", true)
  M.reveal(".contact .kakao", "m-zoom")
}
