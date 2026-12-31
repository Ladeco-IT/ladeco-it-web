import ContactPage from "@/components/pages/ContactPage";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/contact", "en");

export default function Page() {
  return <ContactPage lang="en" />;
}
