export type Lang = "nl" | "en";

export function resolveLang(value: string | string[] | null | undefined): Lang {
  const normalized = Array.isArray(value) ? value[0] : value;

  return normalized === "en" ? "en" : "nl";
}

// "/en/about" -> "/about". Dutch pages have no prefix.
export function stripLangPrefix(pathname: string) {
  return pathname.replace(/^\/en(?=\/|$)/, "") || "/";
}

// Takes the path without language prefix: ("/about", "", "en") -> "/en/about".
export function buildLocalizedHref(pathname: string, currentSearchParams: string, lang: Lang) {
  const params = new URLSearchParams(currentSearchParams);
  // Left over from the old ?lang=en addresses.
  params.delete("lang");

  const path = lang === "nl" ? pathname : pathname === "/" ? "/en" : `/en${pathname}`;
  const query = params.toString();
  return query ? `${path}?${query}` : path;
}
