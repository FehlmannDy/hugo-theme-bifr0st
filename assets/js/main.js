/* Double Face — main JS: mode switch, code copy,
   portfolio filter, emoji reactions. No dependencies. */

const MODE_KEY = "df-mode";

function currentMode() {
  return document.body.classList.contains("mode-pro") ? "pro" : "passion";
}

function setMode(mode) {
  document.body.classList.remove("mode-pro", "mode-passion");
  document.body.classList.add("mode-" + mode);
  localStorage.setItem(MODE_KEY, mode);
  // Keep the URL shareable without reloading the page
  const url = new URL(location.href);
  url.searchParams.set("mode", mode);
  history.replaceState(null, "", url);
}

function initToggle() {
  const toggle = document.getElementById("df-toggle");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    setMode(currentMode() === "pro" ? "passion" : "pro");
  });
}

function initCodeCopy() {
  document.querySelectorAll(".df-code").forEach((block) => {
    const btn = block.querySelector(".df-code__copy");
    const code = block.querySelector("pre code, pre");
    if (!btn || !code) return;
    btn.addEventListener("click", async () => {
      await navigator.clipboard.writeText(code.innerText);
      const label = btn.textContent;
      btn.textContent = btn.getAttribute("data-copied") || "Copied!";
      btn.classList.add("is-done");
      setTimeout(() => {
        btn.textContent = label;
        btn.classList.remove("is-done");
      }, 1600);
    });
  });
}

function initPortfolioFilter() {
  const grid = document.getElementById("df-project-grid");
  if (!grid) return;
  const buttons = document.querySelectorAll(".df-chip--filter");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
      const filter = btn.dataset.filter;
      grid.querySelectorAll(".df-card").forEach((card) => {
        const tags = (card.dataset.tags || "").split(",");
        card.hidden = filter !== "*" && !tags.includes(filter);
      });
    });
  });
}

/* Reactions: provider "local" (localStorage, per browser) or "lyket"
   (shared counters via api.lyket.dev, public key required). */
function initReactions() {
  const bar = document.querySelector(".df-reactions");
  if (!bar) return;
  const pageId = bar.dataset.pageId;
  const provider = bar.dataset.provider;
  const lyketKey = bar.dataset.lyketKey;

  bar.querySelectorAll(".df-reaction").forEach((btn, i) => {
    const countEl = btn.querySelector(".df-reaction__count");
    const id = `${pageId}-${i}`;

    if (provider === "lyket" && lyketKey) {
      const url = `https://api.lyket.dev/v1/clap-buttons/reactions/${id}`;
      const headers = { Authorization: `Bearer ${lyketKey}` };
      fetch(url, { headers })
        .then((r) => r.json())
        .then((d) => (countEl.textContent = d.data.attributes.total_claps))
        .catch(() => {});
      btn.addEventListener("click", () => {
        fetch(`${url}/press`, { method: "PUT", headers })
          .then((r) => r.json())
          .then((d) => (countEl.textContent = d.data.attributes.total_claps))
          .catch(() => {});
        btn.classList.add("is-pressed");
      });
    } else {
      const key = `df-react-${id}`;
      countEl.textContent = localStorage.getItem(key) || "0";
      btn.addEventListener("click", () => {
        const votedKey = `${key}-voted`;
        const voted = localStorage.getItem(votedKey) === "1";
        const next = parseInt(countEl.textContent, 10) + (voted ? -1 : 1);
        localStorage.setItem(key, next);
        localStorage.setItem(votedKey, voted ? "0" : "1");
        countEl.textContent = next;
        btn.classList.toggle("is-pressed", !voted);
      });
      if (localStorage.getItem(`${key}-voted`) === "1") btn.classList.add("is-pressed");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initToggle();
  initCodeCopy();
  initPortfolioFilter();
  initReactions();
});
