import HomePage from "@/components/pages/HomePage";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/", "en");

export default function Page() {
  return <HomePage lang="en" />;
}
