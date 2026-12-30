export const THEME_STORAGE_KEY = "driveyaar-theme";

export type ThemeMode = "dark" | "light";

export const DEFAULT_THEME: ThemeMode = "dark";

export function resolveTheme(stored: string | null): ThemeMode {
  return stored === "light" ? "light" : "dark";
}