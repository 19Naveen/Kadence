/** Light/dark theme: the choice lives in localStorage; index.html applies it before first paint. */
export type ThemeChoice = "system" | "light" | "dark";

const KEY = "kadence.theme";
const media = () => window.matchMedia("(prefers-color-scheme: dark)");

export function getTheme(): ThemeChoice {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}

function apply(choice: ThemeChoice) {
  const dark = choice === "dark" || (choice === "system" && media().matches);
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
}

export function setTheme(choice: ThemeChoice) {
  try { localStorage.setItem(KEY, choice); } catch { /* storage unavailable */ }
  apply(choice);
}

// Follow the OS setting while the choice is "system".
if (typeof window !== "undefined") {
  media().addEventListener("change", () => { if (getTheme() === "system") apply("system"); });
}
