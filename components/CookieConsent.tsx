"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useSyncExternalStore } from "react";

import {
  getConsent,
  getServerConsent,
  getServerSettingsOpen,
  getSettingsOpen,
  saveConsent,
  subscribeToConsent,
} from "@/lib/consent";
import { buildLocalizedHref, type Lang } from "@/lib/i18n";

const googleTagId = "AW-18315148229";

const copy = {
  nl: {
    title: "Mogen we cookies gebruiken?",
    text: "Met jouw toestemming plaatsen Google Analytics en Google Ads cookies om bezoeken te meten en te zien of onze advertenties werken. Ze blijven maximaal 2 jaar bewaard. Weiger je, dan werkt de site gewoon verder en laden we niets van Google.",
    change: "Je kunt je keuze altijd wijzigen via \"Cookie-instellingen\" onderaan de pagina.",
    privacy: "Lees onze privacyverklaring",
    accept: "Accepteren",
    decline: "Weigeren",
    current: { granted: "Je huidige keuze: geaccepteerd.", denied: "Je huidige keuze: geweigerd." },
  },
  en: {
    title: "May we use cookies?",
    text: "With your consent, Google Analytics and Google Ads place cookies to measure visits and see whether our ads work. They are kept for up to 2 years. If you decline, the site keeps working and we load nothing from Google.",
    change: "You can change your choice at any time via \"Cookie settings\" at the bottom of the page.",
    privacy: "Read our privacy policy",
    accept: "Accept",
    decline: "Decline",
    current: { granted: "Your current choice: accepted.", denied: "Your current choice: declined." },
  },
};

export default function CookieConsent({ lang }: { lang: Lang }) {
  const consent = useSyncExternalStore(subscribeToConsent, getConsent, getServerConsent);
  const isSettingsOpen = useSyncExternalStore(subscribeToConsent, getSettingsOpen, getServerSettingsOpen);
  const bannerRef = useRef<HTMLElement>(null);
  const text = copy[lang];

  useEffect(() => {
    // Only move focus when the visitor opened the banner, not on page load.
    if (isSettingsOpen) bannerRef.current?.focus();
  }, [isSettingsOpen]);

  // Both choices look the same on purpose: declining must be as easy as accepting.
  const buttonClass =
    "inline-flex flex-1 cursor-pointer items-center justify-center rounded-full bg-[color:var(--foreground)] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 sm:flex-none";

  return (
    <>
      {consent === "granted" ? (
        <>
          <Script id="google-tag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                ad_storage: 'granted',
                ad_user_data: 'granted',
                ad_personalization: 'granted',
                analytics_storage: 'granted'
              });
              gtag('js', new Date());
              gtag('config', '${googleTagId}');
            `}
          </Script>
          <Script
            id="google-tag"
            src={`https://www.googletagmanager.com/gtag/js?id=${googleTagId}`}
            strategy="afterInteractive"
          />
        </>
      ) : null}

      {consent === "unset" || isSettingsOpen ? (
        <section
          ref={bannerRef}
          tabIndex={-1}
          aria-labelledby="cookie-consent-title"
          className="panel fixed inset-x-4 bottom-4 z-50 mx-auto max-h-[calc(100dvh-2rem)] max-w-3xl overflow-y-auto p-5 shadow-[0_20px_60px_rgba(47,41,36,0.22)]! outline-none sm:p-6"
        >
          <h2 id="cookie-consent-title" className="text-lg font-semibold text-[color:var(--foreground)]">
            {text.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{text.text}</p>
          <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
            {text.change}{" "}
            <Link
              href={buildLocalizedHref("/privacy", "", lang)}
              className="underline! underline-offset-4 hover:text-[color:var(--accent)]"
            >
              {text.privacy}
            </Link>
          </p>
          {consent === "granted" || consent === "denied" ? (
            <p className="mt-2 text-sm font-semibold text-[color:var(--foreground)]">{text.current[consent]}</p>
          ) : null}
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => saveConsent("denied")} className={buttonClass}>
              {text.decline}
            </button>
            <button type="button" onClick={() => saveConsent("granted")} className={buttonClass}>
              {text.accept}
            </button>
          </div>
        </section>
      ) : null}
    </>
  );
}
