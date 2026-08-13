import { deliver, DeliveryNotConfiguredError } from "@/lib/forms/deliver";
import { clientKey, rateLimit } from "@/lib/forms/rate-limit";
import { readJsonCapped } from "@/lib/forms/request";
import { isBot, validateSubscription } from "@/lib/forms/schema";

export const dynamic = "force-dynamic";

const LIMIT = { limit: 3, windowMs: 60 * 60 * 1000 };

const MAX_BYTES = 4 * 1024;

export async function POST(request: Request) {
  const { allowed, retryAfter } = rateLimit(
    `newsletter:${clientKey(request)}`,
    LIMIT,
  );
  if (!allowed) {
    return Response.json(
      { error: "Too many attempts. Please try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  // Enforced on the bytes actually received, not on a header the caller
  // controls and a chunked request omits entirely.
  const read = await readJsonCapped(request, MAX_BYTES);
  if (!read.ok) {
    return read.reason === "too-large"
      ? Response.json({ error: "Request too large." }, { status: 413 })
      : Response.json({ error: "Malformed request." }, { status: 400 });
  }
  const body = read.value;

  if (isBot(body)) return Response.json({ ok: true }, { status: 200 });

  const result = validateSubscription(body);
  if (!result.ok)
    return Response.json({ errors: result.errors }, { status: 422 });

  try {
    await deliver({ kind: "subscription", data: result.data });
  } catch (error) {
    if (error instanceof DeliveryNotConfiguredError) {
      return Response.json(
        { error: "Subscriptions are not available right now." },
        { status: 503 },
      );
    }
    console.error(
      "[forms] subscription delivery failed:",
      error instanceof Error ? error.name : "unknown error",
    );
    return Response.json({ error: "Could not subscribe you." }, { status: 502 });
  }

  return Response.json({ ok: true }, { status: 200 });
}
