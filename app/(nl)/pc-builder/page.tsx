import PcBuilderExperience from "@/components/PcBuilderExperience";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/pc-builder", "nl");

export default function Page() {
  return <PcBuilderExperience lang="nl" />;
}
