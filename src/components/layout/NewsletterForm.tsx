"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useFormSubmit } from "@/hooks/useFormSubmit";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const { status, message, submit } = useFormSubmit();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");
    const result = await submit(
      "/api/newsletter",
      { email },
      "You're subscribed. Look out for our next update.",
    );

    if (result.ok) setEmail("");
    else if (result.fieldErrors?.email) setError(result.fieldErrors.email);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex flex-wrap gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          suppressHydrationWarning
          name="email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          placeholder="you@example.com"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "newsletter-error" : undefined}
          className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white/8 px-4 py-3 text-sm text-white placeholder:text-cream-100/40 transition-colors focus:border-cream-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-xl bg-cream-400 px-5 py-3 text-sm font-semibold text-primary-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream-300 disabled:pointer-events-none disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Subscribe"}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.p
            id="newsletter-error"
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-xs text-secondary-300"
          >
            {error}
          </motion.p>
        )}

        {status === "error" && !error && (
          <motion.p
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-xs text-secondary-300"
          >
            {message}
          </motion.p>
        )}

        {status === "success" && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-xs text-cream-400"
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
