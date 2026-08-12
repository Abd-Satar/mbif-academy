"use client";

import { useCallback, useState } from "react";

export type SubmitStatus = "idle" | "submitting" | "success" | "error";

/** Field-level messages returned by the server when it rejects a submission.
 *  The server is authoritative, so these override whatever the browser
 *  thought was valid. */
export type ServerFieldErrors = Record<string, string>;

interface SubmitResult {
  ok: boolean;
  fieldErrors?: ServerFieldErrors;
}

const GENERIC_ERROR =
  "Something went wrong. Please try again, or email us directly.";

/**
 * Posts a form to its endpoint and tracks the request state.
 *
 * The caller passes the success message so each form can word its own
 * confirmation; everything else — network failure, validation rejection,
 * rate limiting, an unconfigured mail transport — is turned into a message
 * here so the forms stay presentational.
 */
export function useFormSubmit() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [message, setMessage] = useState("");

  const submit = useCallback(
    async (
      endpoint: string,
      payload: Record<string, unknown>,
      successMessage: string,
    ): Promise<SubmitResult> => {
      setStatus("submitting");
      setMessage("");

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (response.ok) {
          setStatus("success");
          setMessage(successMessage);
          return { ok: true };
        }

        // A 422 carries per-field messages; surface them against the fields
        // rather than as one opaque banner.
        if (response.status === 422) {
          const data = (await response.json().catch(() => null)) as {
            errors?: ServerFieldErrors;
          } | null;
          setStatus("error");
          setMessage("Please check the highlighted fields and try again.");
          return { ok: false, fieldErrors: data?.errors ?? {} };
        }

        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setStatus("error");
        setMessage(data?.error ?? GENERIC_ERROR);
        return { ok: false };
      } catch {
        // Thrown when the request never completed — offline, DNS failure,
        // a blocked request. There is no response to read.
        setStatus("error");
        setMessage(
          "We could not reach the server. Check your connection, or email us directly.",
        );
        return { ok: false };
      }
    },
    [],
  );

  const reset = useCallback(() => {
    setStatus("idle");
    setMessage("");
  }, []);

  return { status, message, submit, reset };
}
