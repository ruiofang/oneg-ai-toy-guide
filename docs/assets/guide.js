"use strict";

const checks = Array.from(document.querySelectorAll("[data-check]"));
const checkCount = document.querySelector("#check-count");
const clearChecks = document.querySelector("#clear-checks");
const storageKey = "one-g-guide-checks-v1";

function loadChecks() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) {
      checks.forEach(check => { check.checked = saved.includes(check.dataset.check); });
    }
  } catch {
    // The checklist still works when site storage is blocked.
  }
}

function updateChecks(persist = true) {
  const complete = checks.filter(check => check.checked);
  checkCount.value = `${complete.length} / ${checks.length} 已完成`;
  clearChecks.hidden = complete.length === 0;
  if (persist) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(complete.map(check => check.dataset.check)));
    } catch {
      // The current page can still display the result.
    }
  }
}

loadChecks();
updateChecks(false);
checks.forEach(check => check.addEventListener("change", () => updateChecks()));
clearChecks.addEventListener("click", () => {
  checks.forEach(check => { check.checked = false; });
  updateChecks();
  checks[0].focus();
});

document.querySelectorAll("[data-copy]").forEach(button => {
  if (!navigator.clipboard?.writeText) return;
  button.hidden = false;
  const copyLabel = button.textContent;
  let resetLabel;
  button.addEventListener("click", async () => {
    const code = button.nextElementSibling.textContent;
    try {
      await navigator.clipboard.writeText(code.trim());
      button.textContent = "已复制";
    } catch {
      button.textContent = "请手动复制";
    }
    clearTimeout(resetLabel);
    resetLabel = setTimeout(() => { button.textContent = copyLabel; }, 1800);
  });
});

const chapterLinks = Array.from(document.querySelectorAll(".sidebar nav a"));
const chapters = chapterLinks.map(link => document.querySelector(link.hash));
let active = -1;
let queued = false;

function updateChapter() {
  let next = 0;
  chapters.forEach((chapter, index) => {
    if (chapter.getBoundingClientRect().top <= 155) next = index;
  });
  if (next !== active) {
    if (active >= 0) chapterLinks[active].removeAttribute("aria-current");
    chapterLinks[next].setAttribute("aria-current", "location");
    active = next;
  }
  queued = false;
}

addEventListener("scroll", () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(updateChapter);
}, { passive: true });
addEventListener("resize", updateChapter);
updateChapter();

// Reveal nested rollback and tool instructions before an anchor jumps to them.
function revealSection(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  for (let node = target; node; node = node.parentElement) {
    if (node.tagName === "DETAILS") node.open = true;
  }
}

document.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  revealSection(link.hash);
});
addEventListener("hashchange", () => revealSection(location.hash));
revealSection(location.hash);
