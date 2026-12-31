import PrivacyPage from "@/components/pages/PrivacyPage";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/privacy", "nl");

export default function Page() {
  return <PrivacyPage lang="nl" />;
}
