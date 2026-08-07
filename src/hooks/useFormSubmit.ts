"use client";

import { useCallback, useState } from "react";

export type SubmitStatus = "idle" | "submitting" | "success" | "error";

/**
 * STUB SUBMISSION HANDLER.
 *
 * There is no backend wired up yet — this resolves after a short delay so the
 * UI can be demonstrated end to end. Replace the body of `submit` with a real
 * `fetch()` to your endpoint, and keep validating on the server: the
 * client-side checks in these forms are for usability only and are bypassable.
 */
export function useFormSubmit() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [message, setMessage] = useState("");

  const submit = useCallback(
    async (_payload: Record<string, FormDataEntryValue>, successMessage: string) => {
      setStatus("submitting");
      setMessage("");

      try {
        await new Promise((resolve) => setTimeout(resolve, 700));
        setStatus("success");
        setMessage(successMessage);
        return true;
      } catch {
        setStatus("error");
        setMessage("Something went wrong. Please try again, or email us directly.");
        return false;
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
