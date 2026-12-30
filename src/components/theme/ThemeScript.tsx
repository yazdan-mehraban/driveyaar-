import { DEFAULT_THEME, THEME_STORAGE_KEY } from "@/lib/theme";

const inline = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var t=localStorage.getItem(k);var light=t==='light';var root=document.documentElement;root.classList.remove('dark','light');root.classList.add(light?'light':'dark');root.style.colorScheme=light?'light':'dark';}catch(e){document.documentElement.classList.add(${JSON.stringify(DEFAULT_THEME)});document.documentElement.style.colorScheme=${JSON.stringify(DEFAULT_THEME)};}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: inline }} suppressHydrationWarning />;
}