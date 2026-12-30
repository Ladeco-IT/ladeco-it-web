export type Lang = "nl" | "en";

export function resolveLang(value: string | string[] | null | undefined): Lang {
  const normalized = Array.isArray(value) ? value[0] : value;

  return normalized === "en" ? "en" : "nl";
}

export function buildLocalizedHref(
  pathname: string,
  currentSearchParams: string,
  lang: Lang,
) {
  const params = new URLSearchParams(currentSearchParams);

  if (lang === "nl") {
    params.delete("lang");
  } else {
    params.set("lang", lang);
  }

  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}
