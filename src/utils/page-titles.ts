export const pageTitles: Record<string, string> = {
  "/": "Home",
  "/chi-siamo": "Chi siamo",
  "/cosa-facciamo": "Cosa facciamo",
  "/contatti": "Contatti",
};

export function getPageTitle(pathname: string): string {
  const rawBase = import.meta.env.BASE_URL || "/";
  const base = rawBase === "/" ? "" : rawBase.replace(/\/+$/, "");

  let normalized = pathname;
  if (base && normalized.startsWith(base)) {
    normalized = normalized.slice(base.length) || "/";
  }

  if (normalized.length > 1) {
    normalized = normalized.replace(/\/+$/, "");
  }

  return pageTitles[normalized] ?? "Página";
}