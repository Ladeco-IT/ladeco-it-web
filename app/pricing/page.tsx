import type { Metadata } from "next";

import ServicePricing from "@/components/ServicePricing";
import { resolveLang } from "@/lib/i18n";
import { defaultKeywords, siteName, socialImage } from "@/lib/seo";

const title = "Prijzen";
const description =
  "Bekijk de tarieven van Ladeco IT voor diagnose, Windows-installatie, data-overzet, pc-assemblage, netwerkinterventies en computeronderhoud.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/pricing",
  },
  keywords: [...defaultKeywords, "IT tarieven", "prijs computerherstel", "prijs pc-assemblage"],
  openGraph: {
    title: `${title} | ${siteName}`,
    description,
    url: "/pricing",
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteName}`,
    description,
    images: [socialImage],
  },
};

export default async function PricingPage({ searchParams }: { searchParams?: Promise<{ lang?: string }> }) {
    const resolvedSearchParams = await searchParams;
    const lang = resolveLang(resolvedSearchParams?.lang);

    return (
        <main className="space-y-16">
            <ServicePricing lang={lang} />
        </main>
    );
}