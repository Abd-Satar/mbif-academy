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
 * Configure with an environment variable in `.env.local` (never commit it).
 * `FORMS_DELIVERY` takes a comma-separated list, so a submission can go to
 * several places at once:
 *
 *     FORMS_DELIVERY=resend,sheet
 *     RESEND_API_KEY=...
 *     FORMS_TO_EMAIL=Buferlostricker4show@yahoo.com
 *     SHEET_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
 *
 * With more than one transport, the submission counts as delivered if any of
 * them succeeds — a parent is not told their application failed when it did
 * reach the inbox. Failures of the others are logged.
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

/** No third party gets to hold a visitor's request open indefinitely. */
const TIMEOUT_MS = 10_000;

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
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) {
    // The body may echo the payload, so only the status is surfaced.
    throw new Error(`Resend rejected the message (${response.status}).`);
  }
}

/** One row per submission. Keys become the sheet's column headers, so the
 *  order here is the column order and should stay stable. */
function rowFor(submission: Submission): Record<string, string> {
  const base = {
    receivedAt: new Date().toISOString(),
    type: submission.kind,
  };

  if (submission.kind === "subscription")
    return { ...base, email: submission.data.email };

  if (submission.kind === "enquiry")
    return {
      ...base,
      name: submission.data.name,
      email: submission.data.email,
      phone: submission.data.phone,
      topic: submission.data.topic,
      message: submission.data.message,
    };

  return {
    ...base,
    student: `${submission.data.firstName} ${submission.data.lastName}`,
    age: String(submission.data.age),
    programme: submission.data.programme,
    teacherPreference: submission.data.teacherPreference,
    email: submission.data.email,
    phone: submission.data.phone,
    country: submission.data.country,
    timezone: submission.data.timezone,
    availability: submission.data.availability,
    background: submission.data.background,
  };
}

/**
 * Appends a row to a Google Sheet through an Apps Script web app.
 *
 * Deliberately not the Sheets API: that needs a service account, an OAuth
 * dance and a client library. A bound Apps Script published as a web app is a
 * single URL and no dependencies. See `docs/google-sheet-webhook.gs`.
 */
async function sendToSheet(submission: Submission): Promise<void> {
  const url = process.env.SHEET_WEBHOOK_URL;
  if (!url) throw new DeliveryNotConfiguredError();

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      // Apps Script web apps must be published as publicly reachable, so a
      // shared secret is what stops anyone who finds the URL writing rows.
      secret: process.env.SHEET_WEBHOOK_SECRET ?? "",
      ...rowFor(submission),
    }),
    // Apps Script answers with a redirect to googleusercontent.com.
    redirect: "follow",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok)
    throw new Error(`Sheet webhook rejected the row (${response.status}).`);
}

type Transport = "resend" | "sheet";

const SENDERS: Record<Transport, (s: Submission) => Promise<void>> = {
  resend: sendWithResend,
  sheet: sendToSheet,
};

function configuredTransports(): Transport[] {
  return (process.env.FORMS_DELIVERY ?? "")
    .split(",")
    .map((name) => name.trim().toLowerCase())
    .filter(Boolean)
    .map((name) => {
      if (!(name in SENDERS))
        throw new Error(`Unknown FORMS_DELIVERY transport: ${name}`);
      return name as Transport;
    });
}

/**
 * Delivers a submission, or throws.
 *
 * Throwing matters: the route turns a failure into an error response, so a
 * visitor is never shown a success message for something that was not sent.
 */
export async function deliver(submission: Submission): Promise<void> {
  const transports = configuredTransports();

  if (transports.length === 0) {
    if (process.env.NODE_ENV === "development") {
      // Development only, and deliberately not the payload: an application
      // contains a child's name and age, which should not sit in logs.
      console.info(
        `[forms] ${submission.kind} accepted — no transport configured, nothing sent.`,
      );
      return;
    }
    throw new DeliveryNotConfiguredError();
  }

  const results = await Promise.allSettled(
    transports.map((name) => SENDERS[name](submission)),
  );

  const failed = results.flatMap((result, i) =>
    result.status === "rejected" ? [{ name: transports[i]!, result }] : [],
  );

  // Every transport failed: nothing recorded the submission, so the route must
  // report an error rather than thank the visitor for something lost.
  if (failed.length === transports.length) {
    const reasons = failed.map(({ result }) => result.reason);
    // A genuine failure is more informative than a missing-configuration one,
    // and maps to a different status. Only report "not configured" when that
    // is true of every transport, rather than of whichever was listed first.
    const real = reasons.find(
      (reason) => !(reason instanceof DeliveryNotConfiguredError),
    );
    const chosen = real ?? reasons[0];
    throw chosen instanceof Error
      ? chosen
      : new Error("All delivery transports failed.");
  }

  // Otherwise it landed somewhere. Note what did not, without the payload.
  for (const { name, result } of failed) {
    console.error(
      `[forms] ${submission.kind} delivered, but the "${name}" transport failed:`,
      result.reason instanceof Error ? result.reason.name : "unknown error",
    );
  }
}
