import AboutPage from "@/components/pages/AboutPage";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/about", "en");

export default function Page() {
  return <AboutPage lang="en" />;
}
