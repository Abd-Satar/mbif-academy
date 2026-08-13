import { deliver, DeliveryNotConfiguredError } from "@/lib/forms/deliver";
import { clientKey, rateLimit } from "@/lib/forms/rate-limit";
import { readJsonCapped } from "@/lib/forms/request";
import { isBot, validateEnquiry } from "@/lib/forms/schema";

/** Never cached, and never prerendered — this only ever handles POSTs. */
export const dynamic = "force-dynamic";

/** A person sending several enquiries in a row is plausible; a script sending
 *  dozens is not. Generous enough that nobody legitimate will meet it. */
const LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 };

/** Anything larger is not a genuine enquiry. Enforced while the body is read,
 *  so the stream is abandoned as soon as the limit is passed. */
const MAX_BYTES = 16 * 1024;

export async function POST(request: Request) {
  const { allowed, retryAfter } = rateLimit(
    `enquiry:${clientKey(request)}`,
    LIMIT,
  );
  if (!allowed) {
    return Response.json(
      { error: "Too many messages. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  // Enforced on the bytes actually received, not on a header the caller
  // controls and a chunked request omits entirely.
  const read = await readJsonCapped(request, MAX_BYTES);
  if (!read.ok) {
    return read.reason === "too-large"
      ? Response.json({ error: "Message too large." }, { status: 413 })
      : Response.json({ error: "Malformed request." }, { status: 400 });
  }
  const body = read.value;

  // Answered exactly like a success so a bot cannot tell it was caught.
  if (isBot(body)) return Response.json({ ok: true }, { status: 200 });

  const result = validateEnquiry(body);
  if (!result.ok)
    return Response.json({ errors: result.errors }, { status: 422 });

  try {
    await deliver({ kind: "enquiry", data: result.data });
  } catch (error) {
    if (error instanceof DeliveryNotConfiguredError) {
      return Response.json(
        { error: "Our contact form is not available right now." },
        { status: 503 },
      );
    }
    // The message may quote the payload, so only the type is logged.
    console.error(
      "[forms] enquiry delivery failed:",
      error instanceof Error ? error.name : "unknown error",
    );
    return Response.json({ error: "Could not send your message." }, { status: 502 });
  }

  return Response.json({ ok: true }, { status: 200 });
}
