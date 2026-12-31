"use client";

import CookieConsent from "./CookieConsent";
import Footer from "./Footer";
import Header from "./Header";
import type { Lang } from "@/lib/i18n";

export default function AppShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header lang={lang} />
      <div className="mx-auto flex w-full max-w-7xl min-w-0 flex-1 flex-col px-4 pb-6 pt-0 sm:px-8 sm:pb-8 lg:px-12 lg:pb-10">
        <main className="min-w-0 flex-1 pt-6 sm:pt-8 lg:pt-10">{children}</main>
        <Footer lang={lang} />
      </div>
      <CookieConsent lang={lang} />
    </div>
  );
}
