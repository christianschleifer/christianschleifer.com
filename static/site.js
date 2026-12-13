const root = document.documentElement;
const toggle = document.querySelector("#theme");
const systemTheme = matchMedia("(prefers-color-scheme: dark)");

function updateToggle() {
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : systemTheme.matches;
  toggle.setAttribute("aria-pressed", String(dark));
}

toggle.hidden = false;
updateToggle();
systemTheme.addEventListener("change", updateToggle);
toggle.addEventListener("click", () => {
  root.dataset.theme = toggle.getAttribute("aria-pressed") === "true"
    ? "light"
    : "dark";
  updateToggle();
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    // The theme still works if browser storage is disabled.
  }
});

for (const block of document.querySelectorAll("pre")) {
  block.tabIndex = 0;
  if (!navigator.clipboard) continue;

  const button = document.createElement("button");
  button.className = "copy";
  button.textContent = "Copy";
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(block.textContent);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Copy failed";
    }
    setTimeout(() => { button.textContent = "Copy"; }, 1500);
  });
  const wrapper = document.createElement("div");
  wrapper.className = "snippet";
  block.replaceWith(wrapper);
  wrapper.append(block, button);
}
