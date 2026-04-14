// ─── WRITING TABS (corrected)
document.addEventListener("DOMContentLoaded", () => {
  const writingNavItems = document.querySelectorAll(
    ".writing-nav-item[data-tab]",
  );
  writingNavItems.forEach((item) => {
    item.addEventListener("click", () => {
      writingNavItems.forEach((n) => n.classList.remove("active"));
      item.classList.add("active");
      const tab = item.getAttribute("data-tab");
      document.querySelectorAll(".writing-grid-panel").forEach((panel) => {
        panel.style.display = panel.id === "tab-" + tab ? "grid" : "none";
      });
    });
  });
});
