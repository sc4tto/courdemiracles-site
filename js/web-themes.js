/* WEB.01 — style preference only; never touches navigation or application state. */
(() => {
  "use strict";
  const key = "cdm.web.theme.v1";
  const choices = new Set(["originale", "ibrido", "speculative"]);
  const root = document.documentElement;
  const normalize = value => choices.has(value) ? value : "originale";
  function apply(value) {
    const theme = normalize(value);
    if (theme === "originale") root.removeAttribute("data-cdm-theme");
    else root.setAttribute("data-cdm-theme", theme);
    return theme;
  }
  let theme = "originale";
  try { theme = normalize(localStorage.getItem(key)); } catch (_) { /* preference optional */ }
  apply(theme);
  function init() {
    const select = document.getElementById("cdm-theme");
    if (!select) return;
    select.value = theme;
    select.closest(".cdm-theme-control").hidden = false;
    select.addEventListener("change", () => {
      theme = apply(select.value);
      select.value = theme;
      try { localStorage.setItem(key, theme); } catch (_) { /* still works in this page */ }
    });
    window.addEventListener("storage", event => {
      if (event.key !== key && event.key !== null) return;
      theme = apply(event.newValue);
      select.value = theme;
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
