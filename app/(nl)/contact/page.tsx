import ContactPage from "@/components/pages/ContactPage";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/contact", "nl");

export default function Page() {
  return <ContactPage lang="nl" />;
}
