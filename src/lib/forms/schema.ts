/**
 * Server-authoritative validation for the two public forms.
 *
 * The matching checks in the React components exist for usability only — they
 * run in the browser and are trivially bypassed, so every rule that actually
 * matters is enforced here as well. Hand-rolled rather than pulled from a
 * validation library to keep the project free of runtime dependencies.
 */

/** Upper bounds, applied before anything is stored or emailed. A request that
 *  exceeds them is rejected outright rather than truncated, so nobody is
 *  silently told their message was sent when half of it was discarded. */
const LIMITS = {
  name: 120,
  email: 254, // RFC 5321 maximum length for an address
  phone: 40,
  country: 80,
  topic: 80,
  message: 5000,
  programme: 120,
  availability: 500,
  background: 3000,
  timezone: 80,
  teacherPreference: 20,
} as const;

/** Deliberately permissive: the only thing worth checking here is the rough
 *  shape. Anything stricter starts rejecting valid, unusual addresses. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type FieldErrors<K extends string> = Partial<Record<K, string>>;

export type ValidationResult<T, K extends string> =
  | { ok: true; data: T }
  | { ok: false; errors: FieldErrors<K> };

export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

export interface ApplicationPayload {
  firstName: string;
  lastName: string;
  age: number;
  teacherPreference: string;
  email: string;
  phone: string;
  country: string;
  timezone: string;
  programme: string;
  availability: string;
  background: string;
}

export interface SubscriptionPayload {
  email: string;
}

export type SubscriptionField = "email" | "form";

export type EnquiryField = keyof EnquiryPayload | "consent" | "form";
export type ApplicationField = keyof ApplicationPayload | "consent" | "form";

/** Reads a field as a trimmed string.
 *
 *  Numbers are accepted and stringified — JSON callers naturally send `age: 11`
 *  rather than `"11"`, and rejecting that as "required" is both wrong and
 *  confusing. Objects, arrays and null become "" and then fail the required
 *  check, rather than reaching `.trim()` and throwing. */
function str(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return "";
}

/** Control characters have no place in a name or subject line and are a common
 *  vector for header injection once these values reach an email. Newlines are
 *  kept only for the free-text fields, which are handled separately. */
function isSingleLine(value: string): boolean {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    // C0 controls (CR and LF among them) and DEL. Ordinary spaces and
    // punctuation are untouched — they belong in names.
    if (code < 0x20 || code === 0x7f) return false;
  }
  return true;
}

function checkText(
  value: string,
  limit: number,
  { required = true, multiline = false, min = 0 } = {},
): string | undefined {
  if (!value) return required ? "This field is required." : undefined;
  if (value.length < min)
    return `Please give us at least ${min} characters so we can help.`;
  if (value.length > limit) return `Please keep this under ${limit} characters.`;
  if (!multiline && !isSingleLine(value)) return "Please remove line breaks.";
  return undefined;
}

export function validateEnquiry(
  input: unknown,
): ValidationResult<EnquiryPayload, EnquiryField> {
  if (typeof input !== "object" || input === null)
    return { ok: false, errors: { form: "Malformed request." } };

  const body = input as Record<string, unknown>;
  const errors: FieldErrors<EnquiryField> = {};

  const name = str(body.name);
  const email = str(body.email);
  const phone = str(body.phone);
  const topic = str(body.topic);
  const message = str(body.message);

  errors.name = checkText(name, LIMITS.name);
  errors.email = checkText(email, LIMITS.email);
  if (!errors.email && !EMAIL.test(email))
    errors.email = "Enter a valid email address.";
  errors.phone = checkText(phone, LIMITS.phone, { required: false });
  errors.topic = checkText(topic, LIMITS.topic);
  errors.message = checkText(message, LIMITS.message, {
    multiline: true,
    min: 20,
  });

  // Consent is a legal requirement, not a formality — it is what the privacy
  // policy relies on, so it is re-checked here and not taken on trust.
  if (body.consent !== true && body.consent !== "true")
    errors.consent = "Please tick this box to continue.";

  const cleaned = Object.fromEntries(
    Object.entries(errors).filter(([, v]) => v !== undefined),
  ) as FieldErrors<EnquiryField>;

  if (Object.keys(cleaned).length > 0) return { ok: false, errors: cleaned };
  return { ok: true, data: { name, email, phone, topic, message } };
}

export function validateApplication(
  input: unknown,
): ValidationResult<ApplicationPayload, ApplicationField> {
  if (typeof input !== "object" || input === null)
    return { ok: false, errors: { form: "Malformed request." } };

  const body = input as Record<string, unknown>;
  const errors: FieldErrors<ApplicationField> = {};

  const firstName = str(body.firstName);
  const lastName = str(body.lastName);
  const email = str(body.email);
  const phone = str(body.phone);
  const country = str(body.country);
  const timezone = str(body.timezone);
  const programme = str(body.programme);
  const availability = str(body.availability);
  const background = str(body.background);
  const teacherPreference = str(body.teacherPreference);

  errors.firstName = checkText(firstName, LIMITS.name);
  errors.lastName = checkText(lastName, LIMITS.name);
  errors.email = checkText(email, LIMITS.email);
  if (!errors.email && !EMAIL.test(email))
    errors.email = "Enter a valid email address.";
  errors.phone = checkText(phone, LIMITS.phone);
  errors.country = checkText(country, LIMITS.country);
  errors.programme = checkText(programme, LIMITS.programme);
  errors.timezone = checkText(timezone, LIMITS.timezone, { required: false });
  errors.availability = checkText(availability, LIMITS.availability, {
    required: false,
    multiline: true,
  });
  errors.background = checkText(background, LIMITS.background, {
    required: false,
    multiline: true,
  });

  if (teacherPreference && !["female", "male"].includes(teacherPreference))
    errors.teacherPreference = "Choose one of the available options.";

  // The age bound is the same one the form advertises. It is enforced here
  // because this is a child's record and a nonsense age would go unnoticed.
  const age = Number(str(body.age));
  if (!str(body.age)) errors.age = "This field is required.";
  else if (!Number.isInteger(age) || age < 4 || age > 99)
    errors.age = "Enter an age between 4 and 99.";

  if (body.consent !== true && body.consent !== "true")
    errors.consent = "Please tick this box to continue.";

  const cleaned = Object.fromEntries(
    Object.entries(errors).filter(([, v]) => v !== undefined),
  ) as FieldErrors<ApplicationField>;

  if (Object.keys(cleaned).length > 0) return { ok: false, errors: cleaned };

  return {
    ok: true,
    data: {
      firstName,
      lastName,
      age,
      teacherPreference,
      email,
      phone,
      country,
      timezone,
      programme,
      availability,
      background,
    },
  };
}

export function validateSubscription(
  input: unknown,
): ValidationResult<SubscriptionPayload, SubscriptionField> {
  if (typeof input !== "object" || input === null)
    return { ok: false, errors: { form: "Malformed request." } };

  const email = str((input as Record<string, unknown>).email);
  const problem = checkText(email, LIMITS.email);
  if (problem) return { ok: false, errors: { email: problem } };
  if (!EMAIL.test(email))
    return { ok: false, errors: { email: "Enter a valid email address." } };

  return { ok: true, data: { email } };
}

/**
 * Bots fill in every field they can see, including ones positioned off-screen.
 * A submission with this field populated is discarded — but answered with a
 * normal success response, so the bot has nothing to learn from the difference.
 */
export const HONEYPOT_FIELD = "website";

export function isBot(input: unknown): boolean {
  if (typeof input !== "object" || input === null) return false;
  return str((input as Record<string, unknown>)[HONEYPOT_FIELD]).length > 0;
}
