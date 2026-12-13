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
    sessionStorage.setItem("theme", root.dataset.theme);
  } catch {
    // The theme still works if browser storage is disabled.
  }
});

function enableCopy(button, text) {
  const label = button.textContent;
  let timeout;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text());
      button.textContent = "Copied";
    } catch {
      button.textContent = "Copy failed";
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      button.textContent = label;
    }, 1800);
  });
}

const copyLink = document.querySelector("#copy-link");
if (copyLink && navigator.clipboard) {
  copyLink.hidden = false;
  enableCopy(copyLink, () => document.querySelector('link[rel="canonical"]').href);
}

for (const block of document.querySelectorAll("pre")) {
  block.tabIndex = 0;
  if (!navigator.clipboard) continue;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Copy code";
  button.setAttribute("aria-live", "polite");
  enableCopy(button, () => block.textContent);

  const wrapper = document.createElement("div");
  wrapper.className = "snippet";
  block.replaceWith(wrapper);
  wrapper.append(button, block);
}
