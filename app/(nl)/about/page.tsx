import AboutPage from "@/components/pages/AboutPage";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/about", "nl");

export default function Page() {
  return <AboutPage lang="nl" />;
}
