import { deliver, DeliveryNotConfiguredError } from "@/lib/forms/deliver";
import { clientKey, rateLimit } from "@/lib/forms/rate-limit";
import { readJsonCapped } from "@/lib/forms/request";
import { isBot, validateApplication } from "@/lib/forms/schema";

export const dynamic = "force-dynamic";

/** Tighter than the enquiry form: a household might apply for two or three
 *  children in one sitting, but no more than that. */
const LIMIT = { limit: 3, windowMs: 30 * 60 * 1000 };

const MAX_BYTES = 32 * 1024;

export async function POST(request: Request) {
  const { allowed, retryAfter } = rateLimit(
    `application:${clientKey(request)}`,
    LIMIT,
  );
  if (!allowed) {
    return Response.json(
      { error: "Too many applications. Please try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  // Enforced on the bytes actually received, not on a header the caller
  // controls and a chunked request omits entirely.
  const read = await readJsonCapped(request, MAX_BYTES);
  if (!read.ok) {
    return read.reason === "too-large"
      ? Response.json({ error: "Application too large." }, { status: 413 })
      : Response.json({ error: "Malformed request." }, { status: 400 });
  }
  const body = read.value;

  if (isBot(body)) return Response.json({ ok: true }, { status: 200 });

  const result = validateApplication(body);
  if (!result.ok)
    return Response.json({ errors: result.errors }, { status: 422 });

  try {
    await deliver({ kind: "application", data: result.data });
  } catch (error) {
    if (error instanceof DeliveryNotConfiguredError) {
      return Response.json(
        { error: "Our application form is not available right now." },
        { status: 503 },
      );
    }
    // This payload contains a child's name and age. Nothing from it is logged.
    console.error(
      "[forms] application delivery failed:",
      error instanceof Error ? error.name : "unknown error",
    );
    return Response.json(
      { error: "Could not submit your application." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true }, { status: 200 });
}
