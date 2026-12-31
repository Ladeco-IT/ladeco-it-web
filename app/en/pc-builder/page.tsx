import PcBuilderExperience from "@/components/PcBuilderExperience";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/pc-builder", "en");

export default function Page() {
  return <PcBuilderExperience lang="en" />;
}
