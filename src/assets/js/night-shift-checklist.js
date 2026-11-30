const storageKey = "wealthandscrubs:night-shift-checklist:v1";

export function restoreCheckedIds(serialized, allowedIds) {
  if (!serialized || serialized.length > 2000) return [];
  try {
    const saved = JSON.parse(serialized);
    if (saved?.version !== 1 || !Array.isArray(saved.checked)) return [];
    const allowed = new Set(allowedIds);
    return [...new Set(saved.checked.filter(id => typeof id === "string" && allowed.has(id)))];
  } catch {
    return [];
  }
}

function initializeChecklist(root) {
  const items = [...root.querySelectorAll("[data-checklist-item]")];
  const ids = items.map(item => item.dataset.checklistItem);
  let persistent = true;
  let saved;
  try {
    saved = localStorage.getItem(storageKey);
  } catch {
    persistent = false;
  }
  const restored = new Set(restoreCheckedIds(saved, ids));
  for (const item of items) item.checked = restored.has(item.dataset.checklistItem);

  function render() {
    const checked = items.filter(item => item.checked).length;
    root.querySelector("progress").value = checked;
    root.querySelector("[data-checklist-count]").textContent = `${checked} of ${items.length} complete`;
    root.querySelector("[data-checklist-storage]").textContent = persistent
      ? "Checklist choices stay on this browser."
      : "Progress lasts for this visit only; browser storage is unavailable.";
  }

  root.addEventListener("change", (event) => {
    if (!event.target.matches("[data-checklist-item]")) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ version: 1, checked: items.filter(item => item.checked).map(item => item.dataset.checklistItem) }));
      persistent = true;
    } catch {
      persistent = false;
    }
    render();
  });

  root.querySelector("[data-checklist-reset]").addEventListener("click", () => {
    for (const item of items) item.checked = false;
    try {
      localStorage.removeItem(storageKey);
      persistent = true;
    } catch {
      persistent = false;
    }
    render();
  });

  if (matchMedia("(min-width: 761px)").matches) {
    for (const category of root.querySelectorAll("details")) category.open = true;
  }
  root.querySelector("[data-checklist-tools]").hidden = false;
  render();
}

if (typeof document !== "undefined") {
  for (const root of document.querySelectorAll("[data-night-checklist]")) initializeChecklist(root);
}
