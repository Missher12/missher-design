/* Shared Light / Dark Atmospheric Glass Theme Switcher + Toast */
(function initSuiteTheme() {
  const saved = localStorage.getItem("et-theme");
  const initial = saved === "dark" || saved === "light" ? saved : "light";
  document.documentElement.setAttribute("data-theme", initial);

  function syncThemeButton() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.innerHTML = isDark
      ? `<span aria-hidden="true">☀</span><span>浅色纸感</span>`
      : `<span aria-hidden="true">☾</span><span>深海玻璃</span>`;
    btn.setAttribute("aria-pressed", String(isDark));
  }

  window.toggleSuiteTheme = function toggleSuiteTheme(forceTheme) {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = forceTheme || (current === "dark" ? "light" : "dark");
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("et-theme", next);
    syncThemeButton();
    window.dispatchEvent(new CustomEvent("et-theme-change", { detail: { theme: next } }));
  };

  let toastTimer = null;
  window.showSuiteToast = function showSuiteToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2200);
  };

  window.copySuiteText = async function copySuiteText(text, label = "已复制") {
    try {
      await navigator.clipboard.writeText(text);
      window.showSuiteToast(`✓ ${label}`);
    } catch {
      window.showSuiteToast("复制失败，请手动复制");
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    syncThemeButton();
    const btn = document.getElementById("themeToggle");
    if (btn) btn.addEventListener("click", () => window.toggleSuiteTheme());
  });
})();
