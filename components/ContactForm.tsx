'use client';

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState, useSyncExternalStore } from "react";
import { contactFieldLimits, contactHoneypotField } from "@/lib/contact";
import { buildLocalizedHref, type Lang } from "@/lib/i18n";
import { clearPcRequest, getStoredPcRequest, parsePcRequest, type PcRequest } from "@/lib/pcRequest";

type ContactFormProps = {
  lang: Lang;
};

const subscribeToNothing = () => () => {};

export default function ContactForm({ lang }: ContactFormProps) {
  const searchParams = useSearchParams();
  const [isSent, setIsSent] = useState(false);
  const storedRequest = useSyncExternalStore(subscribeToNothing, getStoredPcRequest, () => null);
  const activeRequest = searchParams.get("pcMode") === "simple" ? storedRequest : null;

  // The key restarts the form when the pc request becomes available or is cleared,
  // so the prefilled subject and message always match it.
  return (
    <ContactFormFields
      key={activeRequest ?? "empty"}
      lang={lang}
      pcRequest={parsePcRequest(activeRequest)}
      isSent={isSent}
      onSentChange={setIsSent}
    />
  );
}

type ContactFormFieldsProps = ContactFormProps & {
  pcRequest: PcRequest | null;
  isSent: boolean;
  onSentChange: (isSent: boolean) => void;
};

function ContactFormFields({ lang, pcRequest, isSent, onSentChange }: ContactFormFieldsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"idle" | "error">("idle");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSimpleModeRequest = pcRequest !== null;
  const pcSimpleBudget = pcRequest?.budget || "";
  const pcSimpleUse = pcRequest?.useCase || "";
  const pcSimpleNotes = pcRequest?.notes || "";
  const success = searchParams.get("success") === "1";
  const [subjectValue, setSubjectValue] = useState(() =>
    isSimpleModeRequest
      ? lang === "nl"
        ? "Aanvraag eenvoudige pc-configuratiehulp"
        : "Simple PC configuration help request"
      : ""
  );
  const [messageValue, setMessageValue] = useState(() =>
    isSimpleModeRequest
      ? lang === "nl"
        ? `Hallo,

Ik wil graag eenvoudige hulp bij het samenstellen van een pc.
- Richtbudget: € ${pcSimpleBudget || "onbekend"}
- Gebruik: ${pcSimpleUse || "niet opgegeven"}
- Extra wensen: ${pcSimpleNotes || "geen"}

Mijn vragen of voorkeuren:
`
        : `Hello,

I would like simple help with building a PC.
- Target budget: € ${pcSimpleBudget || "unknown"}
- Use case: ${pcSimpleUse || "not provided"}
- Extra preferences: ${pcSimpleNotes || "none"}

My questions or preferences:
`
      : ""
  );

  const copy = lang === "nl"
    ? {
        successTitle: "Bedankt voor je bericht!",
        successText: "We nemen snel contact met je op.",
        errorTitle: "Versturen mislukt",
        simpleBudgetLabel: "Richtbudget",
        simpleUseLabel: "Gebruik",
        simpleNotesLabel: "Extra wensen",
        name: "Naam",
        namePlaceholder: "Jouw naam",
        email: "E-mailadres",
        subject: "Onderwerp",
        subjectPlaceholder: "Waar gaat je bericht over?",
        message: "Bericht",
        messagePlaceholder: "Vertel ons wat je nodig hebt...",
        submit: isSubmitting ? "Versturen..." : "Verstuur bericht",
        genericError: "Er ging iets mis bij het versturen van je bericht.",
      }
    : {
        successTitle: "Thanks for your message!",
        successText: "We will get back to you soon.",
        errorTitle: "Sending failed",
        simpleBudgetLabel: "Target budget",
        simpleUseLabel: "Use case",
        simpleNotesLabel: "Extra preferences",
        name: "Name",
        namePlaceholder: "Your name",
        email: "Email address",
        subject: "Subject",
        subjectPlaceholder: "What is your message about?",
        message: "Message",
        messagePlaceholder: "Tell us what you need...",
        submit: isSubmitting ? "Sending..." : "Send message",
        genericError: "Something went wrong while sending your message.",
      };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");
    onSentChange(false);
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || copy.genericError);
      }

      form.reset();
      setSubjectValue("");
      setMessageValue("");
      // Drop the pc-builder choices so the next message starts clean.
      clearPcRequest();
      router.replace(buildLocalizedHref("/contact", "", lang), { scroll: false });
      onSentChange(true);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : copy.genericError);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    // action/method are the fallback for a submit before JavaScript has loaded.
    <form action="/api/contact" method="post" onSubmit={handleSubmit} className="panel-soft p-6 sm:p-7">
      {(isSent || (success && status === "idle" && !isSubmitting)) && (
        <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
          <p className="text-sm font-semibold">{copy.successTitle}</p>
          <p className="mt-1 text-sm">{copy.successText}</p>
        </div>
      )}

      {status === "error" && (
        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-900">
          <p className="text-sm font-semibold">{copy.errorTitle}</p>
          <p className="mt-1 text-sm">{message}</p>
        </div>
      )}

      <div className="space-y-5">
        {isSimpleModeRequest ? (
          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 text-sm leading-6 text-[color:var(--muted)]">
            <p className="font-semibold text-[color:var(--foreground)]">{lang === "nl" ? "Eenvoudige pc-configuratiehulp" : "Simple PC configuration help"}</p>
            <p className="mt-2">{copy.simpleBudgetLabel}: € {pcSimpleBudget || (lang === "nl" ? "onbekend" : "unknown")}</p>
            <p className="mt-1">{copy.simpleUseLabel}: {pcSimpleUse || (lang === "nl" ? "niet opgegeven" : "not provided")}</p>
            <p className="mt-1">{copy.simpleNotesLabel}: {pcSimpleNotes || (lang === "nl" ? "geen" : "none")}</p>
          </div>
        ) : null}

        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-[color:var(--foreground)]">
            {copy.name}
          </label>
          <input
            id="name"
            name="name"
            maxLength={contactFieldLimits.name}
            type="text"
            required
            className="mt-3 w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-3 text-sm text-[color:var(--foreground)] outline-none transition focus:border-[color:var(--accent)]"
            placeholder={copy.namePlaceholder}
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[color:var(--foreground)]">
            {copy.email}
          </label>
          <input
            id="email"
            name="email"
            maxLength={contactFieldLimits.email}
            type="email"
            required
            className="mt-3 w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-3 text-sm text-[color:var(--foreground)] outline-none transition focus:border-[color:var(--accent)]"
            placeholder="naam@voorbeeld.com"
          />
        </div>
        <div>
          <label htmlFor="subject" className="block text-sm font-semibold text-[color:var(--foreground)]">
            {copy.subject}
          </label>
          <input
            id="subject"
            name="subject"
            maxLength={contactFieldLimits.subject}
            type="text"
            required
            value={subjectValue}
            onChange={(event) => setSubjectValue(event.target.value)}
            className="mt-3 w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-3 text-sm text-[color:var(--foreground)] outline-none transition focus:border-[color:var(--accent)]"
            placeholder={copy.subjectPlaceholder}
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-[color:var(--foreground)]">
            {copy.message}
          </label>
          <textarea
            id="message"
            name="message"
            maxLength={contactFieldLimits.message}
            rows={6}
            required
            value={messageValue}
            onChange={(event) => setMessageValue(event.target.value)}
            className="mt-3 w-full rounded-[1.25rem] border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-3 text-sm text-[color:var(--foreground)] outline-none transition focus:border-[color:var(--accent)]"
            placeholder={copy.messagePlaceholder}
          />
        </div>
        {/* Honeypot: invisible to visitors, only bots fill this in. */}
        <div className="hidden" aria-hidden="true">
          <input type="text" name={contactHoneypotField} tabIndex={-1} autoComplete="off" />
        </div>
        <input type="hidden" name="lang" value={lang} />
        <input type="hidden" name="pcMode" value={pcRequest ? "simple" : ""} />
        <input type="hidden" name="pcOrderIntent" value={pcRequest?.wantsPaymentLink ? "1" : "0"} />
        <p className="text-sm leading-6 text-[color:var(--muted)]">
          {lang === "nl" ? "We gebruiken je gegevens om je vraag te beantwoorden." : "We use your data to answer your question."}{" "}
          <Link
            href={buildLocalizedHref("/privacy", "", lang)}
            className="underline! underline-offset-4 hover:text-[color:var(--accent)]"
          >
            {lang === "nl" ? "Lees onze privacyverklaring" : "Read our privacy policy"}
          </Link>
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-[color:var(--foreground)] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {copy.submit}
        </button>
      </div>
    </form>
  );
}
