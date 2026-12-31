import type { Metadata, MetadataRoute } from "next";

import { buildLocalizedHref, type Lang } from "@/lib/i18n";
import { siteName, siteUrl, socialImage } from "@/lib/seo";

type PageCopy = { title: string; description: string; keywords: string[] };

type Page = Record<Lang, PageCopy> & {
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

const defaultKeywords: Record<Lang, string[]> = {
  nl: [
    "Ladeco IT",
    "computerassemblage",
    "softwareontwikkeling",
    "netwerkondersteuning",
    "IT service",
    "computerherstel",
    "computer support",
  ],
  en: [
    "Ladeco IT",
    "computer assembly",
    "software development",
    "network support",
    "IT service",
    "computer repair",
    "computer support",
  ],
};

// Every public page, keyed by its path without language prefix.
export const pages = {
  "/": {
    nl: {
      title: siteName,
      description:
        "Ladeco IT verzorgt computerassemblage, softwareontwikkeling en netwerkondersteuning op kantoor en bij je thuis.",
      keywords: [],
    },
    en: {
      title: siteName,
      description:
        "Ladeco IT provides computer assembly, software development and network support at the office and at your home.",
      keywords: [],
    },
    changeFrequency: "weekly",
    priority: 1,
  },
  "/about": {
    nl: {
      title: "Over ons",
      description: "Leer hoe Ladeco IT werkt: eerlijk advies, praktische uitvoering en service die verder helpt.",
      keywords: ["over Ladeco IT", "IT bedrijf", "lokale IT service"],
    },
    en: {
      title: "About us",
      description:
        "Learn how Ladeco IT works: honest advice, practical execution and service that helps you move forward.",
      keywords: ["about Ladeco IT", "IT company", "local IT service"],
    },
    changeFrequency: "monthly",
    priority: 0.8,
  },
  "/pc-builder": {
    nl: {
      title: "PC Builder",
      description: "Geef je budget en gebruiksdoel door, en wij zoeken de beste pc-configuratie op maat.",
      keywords: ["pc builder", "gaming pc prijzen", "computer configurator"],
    },
    en: {
      title: "PC Builder",
      description: "Share your budget and use case, and we find the best tailored PC configuration.",
      keywords: ["pc builder", "gaming pc prices", "computer configurator"],
    },
    changeFrequency: "weekly",
    priority: 0.9,
  },
  "/pricing": {
    nl: {
      title: "Prijzen",
      description:
        "Bekijk de tarieven van Ladeco IT voor diagnose, Windows-installatie, data-overzet, pc-assemblage, netwerkinterventies en computeronderhoud.",
      keywords: ["IT tarieven", "prijs computerherstel", "prijs pc-assemblage"],
    },
    en: {
      title: "Pricing",
      description:
        "See Ladeco IT's rates for diagnostics, Windows installation, data transfer, PC assembly, on-site network support and computer maintenance.",
      keywords: ["IT rates", "computer repair price", "PC assembly price"],
    },
    changeFrequency: "monthly",
    priority: 0.8,
  },
  "/contact": {
    nl: {
      title: "Contact",
      description: "Neem contact op met Ladeco IT voor een vraag, advies of een offerte op maat.",
      keywords: ["contact IT", "offerte IT", "computer service"],
    },
    en: {
      title: "Contact",
      description: "Contact Ladeco IT for a question, advice or a custom quote.",
      keywords: ["contact IT", "IT quote", "computer service"],
    },
    changeFrequency: "monthly",
    priority: 0.8,
  },
  "/privacy": {
    nl: {
      title: "Privacyverklaring",
      description:
        "Lees welke gegevens Ladeco IT verwerkt via deze website, waarom, hoelang en welke rechten je hebt.",
      keywords: [],
    },
    en: {
      title: "Privacy policy",
      description:
        "Read which data Ladeco IT processes through this website, why, for how long and which rights you have.",
      keywords: [],
    },
    changeFrequency: "yearly",
    priority: 0.3,
  },
} satisfies Record<string, Page>;

export type PagePath = keyof typeof pages;

export function pageUrl(path: PagePath, lang: Lang) {
  const localizedPath = buildLocalizedHref(path, "", lang);
  return localizedPath === "/" ? siteUrl : `${siteUrl}${localizedPath}`;
}

// The hreflang links that tell search engines which addresses are translations.
export function languageAlternates(path: PagePath) {
  return {
    nl: pageUrl(path, "nl"),
    en: pageUrl(path, "en"),
    "x-default": pageUrl(path, "nl"),
  };
}

export function pageMetadata(path: PagePath, lang: Lang): Metadata {
  const { title, description, keywords } = pages[path][lang];
  const socialTitle = title === siteName ? siteName : `${title} | ${siteName}`;

  return {
    title,
    description,
    keywords: [...defaultKeywords[lang], ...keywords],
    alternates: {
      canonical: pageUrl(path, lang),
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "website",
      siteName,
      locale: lang === "nl" ? "nl_BE" : "en_GB",
      alternateLocale: lang === "nl" ? "en_GB" : "nl_BE",
      title: socialTitle,
      description,
      url: pageUrl(path, lang),
      images: [{ url: socialImage, width: 1200, height: 630, alt: siteName }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage],
    },
  };
}

// Shared by both root layouts.
export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/logo.png",
  },
};
