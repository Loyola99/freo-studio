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
