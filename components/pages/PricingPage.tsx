import ServicePricing from "@/components/ServicePricing";
import type { Lang } from "@/lib/i18n";

export default function PricingPage({ lang }: { lang: Lang }) {
  return (
    <main className="space-y-16">
      <ServicePricing lang={lang} />
    </main>
  );
}
