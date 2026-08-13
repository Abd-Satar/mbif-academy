/**
 * Reads a JSON request body with a hard cap on the bytes actually received.
 *
 * `content-length` is not sufficient on its own: it is client-supplied, and a
 * chunked request omits it entirely. Checking only that header lets a caller
 * stream a body of any size into memory simply by leaving it off. The cap here
 * is applied to the bytes as they arrive, and the stream is cancelled the
 * moment it is exceeded.
 */
export type BodyResult =
  | { ok: true; value: unknown }
  | { ok: false; reason: "too-large" | "malformed" };

export async function readJsonCapped(
  request: Request,
  maxBytes: number,
): Promise<BodyResult> {
  // Cheap rejection when the header is present and already over the limit;
  // saves reading the stream at all. Never trusted as the only check.
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declared) && declared > maxBytes)
    return { ok: false, reason: "too-large" };

  const body = request.body;
  if (!body) return { ok: false, reason: "malformed" };

  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;

      received += value.byteLength;
      if (received > maxBytes) {
        await reader.cancel().catch(() => {});
        return { ok: false, reason: "too-large" };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, reason: "malformed" };
  }

  const buffer = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    buffer.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return { ok: true, value: JSON.parse(new TextDecoder().decode(buffer)) };
  } catch {
    return { ok: false, reason: "malformed" };
  }
}
