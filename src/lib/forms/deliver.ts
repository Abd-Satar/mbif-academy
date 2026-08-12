import type {
  ApplicationPayload,
  EnquiryPayload,
  SubscriptionPayload,
} from "./schema";

// This module reads secrets from `process.env` and must never reach the
// browser. It is imported only by route handlers, which are server-only by
// definition. (The `server-only` package would enforce that at build time; it
// is not a dependency here, so the rule is kept by convention.)

/**
 * ── WHERE SUBMISSIONS GO ────────────────────────────────────────────────────
 *
 * Everything else in this pipeline is finished; this is the one seam that has
 * to be plugged into a real service. Implement `send` below and the forms work
 * end to end.
 *
 * The rest of the app does not care how delivery happens, so swapping Resend
 * for SMTP, a Google Sheet or a database touches this file alone.
 *
 * Configure with an environment variable in `.env.local` (never commit it):
 *
 *     FORMS_DELIVERY=resend
 *     RESEND_API_KEY=...
 *     FORMS_TO_EMAIL=Buferlostricker4show@yahoo.com
 *
 * Until `FORMS_DELIVERY` is set, submissions are NOT delivered. In development
 * they are logged so the flow can be exercised; in production the endpoint
 * returns 503 and the visitor is told to email directly. It never reports
 * success for a message that went nowhere.
 */

export type Submission =
  | { kind: "enquiry"; data: EnquiryPayload }
  | { kind: "application"; data: ApplicationPayload }
  | { kind: "subscription"; data: SubscriptionPayload };

export class DeliveryNotConfiguredError extends Error {
  constructor() {
    super("No FORMS_DELIVERY transport is configured.");
    this.name = "DeliveryNotConfiguredError";
  }
}

function subjectFor(submission: Submission): string {
  if (submission.kind === "subscription") return "Newsletter subscription";
  if (submission.kind === "enquiry")
    return `Website enquiry — ${submission.data.topic}`;
  return `Application — ${submission.data.firstName} ${submission.data.lastName} (${submission.data.programme})`;
}

/** Plain text rather than HTML: nothing here needs formatting, and it removes
 *  any question of escaping visitor-supplied content into markup. */
function bodyFor(submission: Submission): string {
  if (submission.kind === "subscription")
    return `Email: ${submission.data.email}`;

  const rows: [string, string][] =
    submission.kind === "enquiry"
      ? [
          ["Name", submission.data.name],
          ["Email", submission.data.email],
          ["Phone", submission.data.phone || "—"],
          ["Topic", submission.data.topic],
          ["Message", `\n${submission.data.message}`],
        ]
      : [
          ["Student", `${submission.data.firstName} ${submission.data.lastName}`],
          ["Age", String(submission.data.age)],
          ["Programme", submission.data.programme],
          ["Teacher preference", submission.data.teacherPreference || "No preference"],
          ["Email", submission.data.email],
          ["Phone", submission.data.phone],
          ["Country", submission.data.country],
          ["Time zone", submission.data.timezone || "—"],
          ["Availability", submission.data.availability || "—"],
          ["Background", `\n${submission.data.background || "—"}`],
        ];

  return rows.map(([label, value]) => `${label}: ${value}`).join("\n");
}

async function sendWithResend(submission: Submission): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.FORMS_TO_EMAIL;
  const from = process.env.FORMS_FROM_EMAIL ?? "onboarding@resend.dev";
  if (!apiKey || !to) throw new DeliveryNotConfiguredError();

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      // So a reply from the inbox goes to the visitor, not to the sending
      // service. The address has already been validated server-side.
      reply_to: submission.data.email,
      subject: subjectFor(submission),
      text: bodyFor(submission),
    }),
  });

  if (!response.ok) {
    // The body may echo the payload, so only the status is surfaced.
    throw new Error(`Resend rejected the message (${response.status}).`);
  }
}

/**
 * Delivers a submission, or throws.
 *
 * Throwing matters: the route turns a failure into an error response, so a
 * visitor is never shown a success message for something that was not sent.
 */
export async function deliver(submission: Submission): Promise<void> {
  const transport = process.env.FORMS_DELIVERY;

  switch (transport) {
    case "resend":
      return sendWithResend(submission);

    case undefined:
    case "":
      if (process.env.NODE_ENV === "development") {
        // Development only, and deliberately not the payload: an application
        // contains a child's name and age, which should not sit in logs.
        console.info(
          `[forms] ${submission.kind} accepted — no transport configured, nothing sent.`,
        );
        return;
      }
      throw new DeliveryNotConfiguredError();

    default:
      throw new Error(`Unknown FORMS_DELIVERY transport: ${transport}`);
  }
}
