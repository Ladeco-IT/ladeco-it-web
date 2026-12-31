import PricingPage from "@/components/pages/PricingPage";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/pricing", "nl");

export default function Page() {
  return <PricingPage lang="nl" />;
}
