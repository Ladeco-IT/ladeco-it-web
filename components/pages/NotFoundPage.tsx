import Link from "next/link";

import { buildLocalizedHref, type Lang } from "@/lib/i18n";

export default function NotFoundPage({ lang }: { lang: Lang }) {
  return (
    <div className="max-w-3xl space-y-6">
      <p className="eyebrow">404</p>
      <h1 className="headline text-4xl sm:text-5xl">
        {lang === "nl" ? "Deze pagina bestaat niet." : "This page does not exist."}
      </h1>
      <Link href={buildLocalizedHref("/", "", lang)} className="story-link inline-flex">
        {lang === "nl" ? "Naar de homepagina" : "Go to the home page"}
      </Link>
    </div>
  );
}
