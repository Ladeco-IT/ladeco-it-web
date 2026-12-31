import PricingPage from "@/components/pages/PricingPage";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/pricing", "en");

export default function Page() {
  return <PricingPage lang="en" />;
}
