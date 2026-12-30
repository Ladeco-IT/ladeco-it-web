import type { Metadata } from "next";

import { resolveLang } from "@/lib/i18n";
import { siteName, socialImage } from "@/lib/seo";

const company = {
  name: "Ladeco-IT, Alessio Depreytere",
  address: "President Rooseveltplein 14 bus 51, 8500 Kortrijk",
};

const title = "Privacyverklaring";
const description = "Lees welke gegevens Ladeco IT verwerkt via deze website, waarom, hoelang en welke rechten je hebt.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: `${title} | ${siteName}`,
    description,
    url: "/privacy",
    images: [{ url: socialImage, width: 1200, height: 630, alt: siteName }],
  },
};

const linkClass = "underline! underline-offset-4 hover:text-[color:var(--accent)]";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

const mailLink = (
  <a href="mailto:info@ladeco-it.com" className={linkClass}>
    info@ladeco-it.com
  </a>
);

const phoneLink = (
  <a href="tel:+32478228626" className={linkClass}>
    +32 478 22 86 26
  </a>
);

type Section = { title: string; body: React.ReactNode };

const sectionsNl: Section[] = [
  {
    title: "Wie zijn wij?",
    body: (
      <>
        <p>
          {company.name}, is verantwoordelijk voor de verwerking van je gegevens via deze website.
        </p>
        <ul>
          <li>Adres: {company.address}</li>
          <li>Btw-nummer: BE 1038.797.150</li>
          <li>E-mail: {mailLink}</li>
          <li>Telefoon: {phoneLink}</li>
        </ul>
      </>
    ),
  },
  {
    title: "Als je ons contacteert",
    body: (
      <>
        <p>
          Via het contactformulier krijgen we je naam, e-mailadres, onderwerp en bericht. Kom je van de PC Builder, dan
          krijgen we ook je budget, het gebruik, je extra wensen en of je een betaallink wilt.
        </p>
        <p>
          We gebruiken die gegevens om je vraag te beantwoorden en eventueel een offerte te maken. Dat doen we omdat het
          nodig is om op jouw vraag een overeenkomst voor te bereiden, of omdat we er een gerechtvaardigd belang bij
          hebben om vragen te beantwoorden. Zonder deze gegevens kunnen we je niet antwoorden.
        </p>
        <p>
          Je bericht wordt ons per e-mail bezorgd. De website zelf bewaart het niet in een databank. We houden
          je bericht niet langer bij dan nodig is om je vraag te behandelen. Daarna verwijderen we het. Word je klant,
          dan bewaren we facturen en boekhoudkundige stukken zolang de wet dat verplicht.
        </p>
      </>
    ),
  },
  {
    title: "Beveiliging en werking van de website",
    body: (
      <p>
        Bij elk bezoek verwerkt onze hostingpartner technische gegevens, zoals je IP-adres, browser en de bezochte
        pagina. Je IP-adres gebruiken we ook om te beperken hoeveel berichten iemand per minuut kan versturen. Dat doen
        we vanuit ons gerechtvaardigd belang om de website te laten werken en misbruik te voorkomen. Technische
        logbestanden worden maar korte tijd bewaard.
      </p>
    ),
  },
  {
    title: "Cookies",
    body: (
      <>
        <p>
          Alleen als je toestemming geeft, laden we Google Analytics en Google Ads. Daarmee meten we bezoeken en zien we
          of onze advertenties werken. Google krijgt dan onder meer je IP-adres, gegevens over je toestel en de adressen
          van de pagina&apos;s die je bezoekt. Wat je invult in de PC Builder of het contactformulier, sturen we niet
          naar Google.
        </p>
        <ul>
          <li><strong>_ga</strong> en <strong>_ga_*</strong> (Google Analytics): herkennen je bezoek, maximaal 2 jaar.</li>
          <li><strong>_gcl_au</strong> (Google Ads): meet of advertenties werken, maximaal 90 dagen.</li>
        </ul>
        <p>
          Je cookiekeuze bewaren we in je eigen browser. Na zes maanden vragen we het opnieuw. Ook je keuzes uit de PC
          Builder staan tijdelijk in je browser, tot je het formulier verstuurt of het tabblad sluit. Daar is geen
          toestemming voor nodig, want zonder werkt dit niet. Je kunt je toestemming altijd intrekken via &quot;Cookie-instellingen&quot; onderaan elke pagina. We
          verwijderen dan de cookies van Google.
        </p>
      </>
    ),
  },
  {
    title: "Wie krijgt je gegevens?",
    body: (
      <>
        <p>We verkopen je gegevens niet. We werken wel met deze partijen:</p>
        <ul>
          <li><strong>Cloudflare</strong>: hosting en beveiliging van de website.</li>
          <li><strong>Resend</strong>: bezorgt de berichten uit het contactformulier.</li>
          <li><strong>Microsoft</strong> (Outlook): onze mailboxen.</li>
          <li>
            <strong>Google</strong>: statistieken en advertenties, alleen met je toestemming. Lees{" "}
            <ExternalLink href="https://policies.google.com/technologies/partner-sites?hl=nl">hoe Google gegevens gebruikt</ExternalLink>.
          </li>
        </ul>
        <p>
          Deze partijen kunnen gegevens verwerken buiten de Europese Economische Ruimte, onder meer in de Verenigde
          Staten. Dat gebeurt met de waarborgen die de GDPR vraagt, zoals standaardcontractbepalingen.
        </p>
      </>
    ),
  },
  {
    title: "Jouw rechten",
    body: (
      <>
        <p>
          Je mag je gegevens inkijken, laten verbeteren of verwijderen, de verwerking laten beperken, bezwaar maken en je
          gegevens laten overdragen. Toestemming die je gaf, kun je altijd intrekken. Mail naar {mailLink} en we
          antwoorden binnen een maand.
        </p>
        <p>
          Ben je niet tevreden, dan kun je een klacht indienen bij de{" "}
          <ExternalLink href="https://www.gegevensbeschermingsautoriteit.be">Gegevensbeschermingsautoriteit</ExternalLink>.
        </p>
      </>
    ),
  },
];

const sectionsEn: Section[] = [
  {
    title: "Who are we?",
    body: (
      <>
        <p>
          {company.name}, is responsible for processing your data through this website.
        </p>
        <ul>
          <li>Address: {company.address}, Belgium</li>
          <li>VAT number: BE 1038.797.150</li>
          <li>Email: {mailLink}</li>
          <li>Phone: {phoneLink}</li>
        </ul>
      </>
    ),
  },
  {
    title: "When you contact us",
    body: (
      <>
        <p>
          Through the contact form we receive your name, email address, subject and message. If you come from the PC
          Builder, we also receive your budget, use case, extra preferences and whether you want a payment link.
        </p>
        <p>
          We use this data to answer your question and prepare a quote if needed. We do so because it is necessary to
          prepare an agreement at your request, or because we have a legitimate interest in answering questions. Without
          this data we cannot reply.
        </p>
        <p>
          Your message is delivered to us by email. The website itself does not store it in a database. We do
          not keep your message longer than needed to handle your question. After that we delete it. If you become
          a customer, we keep invoices and accounting records for as long as the law requires.
        </p>
      </>
    ),
  },
  {
    title: "Security and operation of the website",
    body: (
      <p>
        On every visit our hosting partner processes technical data, such as your IP address, browser and the page you
        visit. We also use your IP address to limit how many messages someone can send per minute. We do this based on our
        legitimate interest in keeping the website running and preventing abuse. Technical logs are only kept for a short
        time.
      </p>
    ),
  },
  {
    title: "Cookies",
    body: (
      <>
        <p>
          We only load Google Analytics and Google Ads if you give consent. We use them to measure visits and see whether
          our ads work. Google then receives, among other things, your IP address, information about your device and the
          addresses of the pages you visit. We do not send what you enter in the PC Builder or the contact form to
          Google.
        </p>
        <ul>
          <li><strong>_ga</strong> and <strong>_ga_*</strong> (Google Analytics): recognise your visit, up to 2 years.</li>
          <li><strong>_gcl_au</strong> (Google Ads): measures whether ads work, up to 90 days.</li>
        </ul>
        <p>
          We store your cookie choice in your own browser and ask again after six months. Your PC Builder choices are also
          kept in your browser temporarily, until you send the form or close the tab. This does not require consent,
          because these features do not work without it.
          You can withdraw your consent at any time via &quot;Cookie settings&quot; at the bottom of every page. We then
          delete the Google cookies.
        </p>
      </>
    ),
  },
  {
    title: "Who receives your data?",
    body: (
      <>
        <p>We do not sell your data. We do work with these parties:</p>
        <ul>
          <li><strong>Cloudflare</strong>: hosting and security of the website.</li>
          <li><strong>Resend</strong>: delivers the messages from the contact form.</li>
          <li><strong>Microsoft</strong> (Outlook): our mailboxes.</li>
          <li>
            <strong>Google</strong>: statistics and ads, only with your consent. Read{" "}
            <ExternalLink href="https://policies.google.com/technologies/partner-sites?hl=en">how Google uses data</ExternalLink>.
          </li>
        </ul>
        <p>
          These parties may process data outside the European Economic Area, including in the United States. This happens
          with the safeguards required by the GDPR, such as standard contractual clauses.
        </p>
      </>
    ),
  },
  {
    title: "Your rights",
    body: (
      <>
        <p>
          You may access, correct or delete your data, restrict its processing, object to it and have it transferred. You
          can withdraw any consent you gave at any time. Email {mailLink} and we will reply within one month.
        </p>
        <p>
          If you are not satisfied, you can file a complaint with the{" "}
          <ExternalLink href="https://www.dataprotectionauthority.be">Belgian Data Protection Authority</ExternalLink>.
        </p>
      </>
    ),
  },
];

export default async function PrivacyPage({ searchParams }: { searchParams?: Promise<{ lang?: string }> }) {
  const resolvedSearchParams = await searchParams;
  const lang = resolveLang(resolvedSearchParams?.lang);
  const sections = lang === "nl" ? sectionsNl : sectionsEn;

  return (
    <div className="max-w-3xl space-y-10">
      <div className="space-y-4">
        <p className="eyebrow">Privacy</p>
        <h1 className="headline text-4xl sm:text-5xl">
          {lang === "nl" ? "Wat we met je gegevens doen." : "What we do with your data."}
        </h1>
        <p className="text-sm text-[color:var(--muted)]">
          {lang === "nl" ? "Laatst bijgewerkt: 31 december 2026" : "Last updated: 31 December 2026"}
        </p>
      </div>

      {sections.map((section) => (
        <section
          key={section.title}
          className="space-y-3 text-base leading-7 text-[color:var(--muted)] [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5"
        >
          <h2 className="text-xl font-semibold text-[color:var(--foreground)]">{section.title}</h2>
          {section.body}
        </section>
      ))}
    </div>
  );
}
