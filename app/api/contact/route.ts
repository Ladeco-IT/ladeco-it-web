import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

import { contactFieldLimits, contactHoneypotField } from "@/lib/contact";
import { buildLocalizedHref, resolveLang, type Lang } from "@/lib/i18n";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const maxPcFieldLength = 2000;
const emailPattern = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;

const errorMessages = {
  nl: {
    required: "Vul alle velden in.",
    email: "Vul een geldig e-mailadres in.",
    tooLong: "Je bericht of een van de velden is te lang.",
    rateLimit: "Je hebt te veel berichten verstuurd. Probeer het over een minuut opnieuw.",
    failed: "Er ging iets mis bij het versturen. Probeer het later opnieuw of bel ons.",
  },
  en: {
    required: "Please fill in all fields.",
    email: "Please enter a valid email address.",
    tooLong: "Your message or one of the fields is too long.",
    rateLimit: "You have sent too many messages. Please try again in a minute.",
    failed: "Something went wrong while sending. Please try again later or call us.",
  },
};

type RateLimiter = {
  limit(options: { key: string }): Promise<{ success: boolean }>;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function readField(formData: FormData, field: string) {
  const value = formData.get(field);
  // Browsers submit line breaks as CRLF, which would count double towards the length limits.
  return typeof value === "string" ? value.replace(/\r\n/g, "\n").trim() : "";
}

// Single-line values end up in the mail subject, so they may not contain line breaks.
function readLine(formData: FormData, field: string) {
  return readField(formData, field).replace(/\s+/g, " ");
}

async function isRateLimited(request: NextRequest) {
  let limiter: RateLimiter | undefined;

  try {
    limiter = (getCloudflareContext().env as { CONTACT_RATE_LIMITER?: RateLimiter }).CONTACT_RATE_LIMITER;
  } catch {
    // No Cloudflare context, for example with `next start`.
  }

  if (!limiter) {
    return false;
  }

  try {
    const { success } = await limiter.limit({ key: request.headers.get("cf-connecting-ip") ?? "unknown" });
    return !success;
  } catch (error) {
    // Never lose a customer's message because the limiter itself fails.
    console.error("Contact rate limiter failed", error);
    return false;
  }
}

function successResponse(request: NextRequest, lang: Lang) {
  // A form submitted without JavaScript expects a page instead of JSON.
  if (request.headers.get("accept")?.includes("text/html")) {
    return new NextResponse(null, {
      status: 303,
      headers: { Location: buildLocalizedHref("/contact", "success=1", lang) },
    });
  }

  return NextResponse.json({ success: true });
}

export async function POST(request: NextRequest) {
  let formData: FormData;

  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: errorMessages.nl.required }, { status: 400 });
  }

  const lang = resolveLang(readField(formData, "lang"));
  const errors = errorMessages[lang];

  // Hidden field that only bots fill in. Pretend it worked so they don't adapt.
  if (readField(formData, contactHoneypotField)) {
    return successResponse(request, lang);
  }

  const name = readLine(formData, "name");
  const email = readLine(formData, "email");
  const subject = readLine(formData, "subject");
  const message = readField(formData, "message");

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: errors.required }, { status: 400 });
  }

  if (
    name.length > contactFieldLimits.name ||
    email.length > contactFieldLimits.email ||
    subject.length > contactFieldLimits.subject ||
    message.length > contactFieldLimits.message
  ) {
    return NextResponse.json({ error: errors.tooLong }, { status: 400 });
  }

  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: errors.email }, { status: 400 });
  }

  const readPcField = (field: string) => readLine(formData, field).slice(0, maxPcFieldLength);
  const pcProfile = readPcField("pcProfile");
  const pcLabel = readPcField("pcLabel");
  const pcTotal = readPcField("pcTotal");
  const pcExtras = readPcField("pcExtras");
  const pcExtrasLabel = readPcField("pcExtrasLabel");
  const pcComponents = readPcField("pcComponents");
  const pcComponentsLabel = readPcField("pcComponentsLabel");
  const pcApproval = readPcField("pcApproval");
  const pcOrderIntent = readPcField("pcOrderIntent");
  const pcMode = readPcField("pcMode");
  const isPcLead = Boolean(pcLabel || pcMode === "simple");
  const isOrderIntent = pcOrderIntent === "1";
  const approvalTag = pcApproval === "1" ? "AKKOORD" : "NOG TE BESPREKEN";
  const orderTag = isOrderIntent ? "BETAALLINK GEWENST" : "OFFERTETRAJECT";
  const subjectPrefix = isPcLead ? `[PC LEAD - ${approvalTag} - ${orderTag}] ` : "";

  const pcSummaryHtml = pcLabel
    ? `
              <div style="margin-top: 24px; padding: 18px; background: #fff7ed; border: 1px solid #fed7aa; border-radius: 12px; color: #7c2d12;">
                <p style="margin: 0 0 12px; font-weight: 700; color: #9a3412;">Gekozen pc-configuratie</p>
                <p style="margin: 0 0 8px;"><strong>Build:</strong> ${escapeHtml(pcLabel)}</p>
                <p style="margin: 0 0 8px;"><strong>Totaal:</strong> € ${escapeHtml(pcTotal || "onbekend")}</p>
                <p style="margin: 0 0 8px;"><strong>Extra hardware:</strong> ${escapeHtml(pcExtrasLabel || "Geen extra hardware-upgrades")}</p>
                <p style="margin: 0 0 8px;"><strong>Componenten:</strong> ${escapeHtml(pcComponentsLabel || "Niet opgegeven")}</p>
                <p style="margin: 0 0 8px;"><strong>Akkoord prijsindicatie:</strong> ${pcApproval === "1" ? "Ja" : "Nee"}</p>
                <p style="margin: 0 0 8px;"><strong>Bestellen + betaallink:</strong> ${isOrderIntent ? "Ja" : "Nee"}</p>
                <p style="margin: 0;"><strong>Interne codes:</strong> profiel ${escapeHtml(pcProfile || "n.v.t.")}, components ${escapeHtml(pcComponents || "geen")}, extras ${escapeHtml(pcExtras || "geen")}</p>
              </div>
      `
    : "";

  const pcSummaryText = pcLabel
    ? `\n\nPc-configuratie:\n- Build: ${pcLabel}\n- Totaal: € ${pcTotal || "onbekend"}\n- Extra hardware: ${pcExtrasLabel || "Geen extra hardware-upgrades"}\n- Componenten: ${pcComponentsLabel || "Niet opgegeven"}\n- Akkoord prijsindicatie: ${pcApproval === "1" ? "Ja" : "Nee"}\n- Bestellen + betaallink: ${isOrderIntent ? "Ja" : "Nee"}\n- Interne codes: profiel ${pcProfile || "n.v.t."}, components ${pcComponents || "geen"}, extras ${pcExtras || "geen"}`
    : "";

  if (await isRateLimited(request)) {
    return NextResponse.json({ error: errors.rateLimit }, { status: 429 });
  }

  if (!resend) {
    console.error("Contact mail not sent: RESEND_API_KEY is not set");
    return NextResponse.json({ error: errors.failed }, { status: 500 });
  }

  try {
    const from = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
    const to = isPcLead
      ? ["alessio@ladeco-it.com", "thibaut@ladeco-it.com"]
      : ["alessio@ladeco-it.com"];
    const { error } = await resend.emails.send({
      from: `Ladeco IT <${from}>`,
      to,
      replyTo: email,
      subject: `${subjectPrefix}Nieuw bericht van ${name}: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.5; background: #f3f4f6; padding: 24px;">
          <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e7eb; border-radius: 16px; overflow: hidden;">
            <div style="padding: 24px 24px 16px; background: #111827; color: #ffffff;">
              <h1 style="margin: 0; font-size: 20px; letter-spacing: -0.02em;">Nieuw contactbericht</h1>
              <p style="margin: 8px 0 0; color: #d1d5db; font-size: 14px;">Ladeco IT contactformulier</p>
            </div>
            <div style="padding: 24px;">
              <table role="presentation" style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px 0; vertical-align: top; width: 120px; font-weight: 700; color: #111827;">Naam</td>
                  <td style="padding: 10px 0; color: #4b5563;">${escapeHtml(name)}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; vertical-align: top; font-weight: 700; color: #111827;">E-mail</td>
                  <td style="padding: 10px 0; color: #4b5563;">${escapeHtml(email)}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; vertical-align: top; font-weight: 700; color: #111827;">Onderwerp</td>
                  <td style="padding: 10px 0; color: #4b5563;">${escapeHtml(subject)}</td>
                </tr>
              </table>
              <div style="margin-top: 24px; padding: 18px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 12px; color: #374151;">
                <p style="margin: 0 0 12px; font-weight: 700; color: #111827;">Bericht</p>
                <div style="white-space: pre-wrap;">${escapeHtml(message).replace(/\n/g, "<br />")}</div>
              </div>
              ${pcSummaryHtml}
            </div>
            <div style="padding: 16px 24px 24px; font-size: 12px; color: #6b7280; background: #f9fafb;">
              <p style="margin: 0;">Dit bericht is automatisch aangemaakt via het contactformulier van Ladeco IT.</p>
            </div>
          </div>
        </div>
      `,
      text: `Naam: ${name}\nE-mailadres: ${email}\nOnderwerp: ${subject}\n\nBericht:\n${message}${pcSummaryText}`,
    });

    if (error) {
      console.error("Contact mail not sent", error);
      return NextResponse.json({ error: errors.failed }, { status: 500 });
    }

    return successResponse(request, lang);
  } catch (error) {
    console.error("Contact mail not sent", error);
    return NextResponse.json({ error: errors.failed }, { status: 500 });
  }
}
