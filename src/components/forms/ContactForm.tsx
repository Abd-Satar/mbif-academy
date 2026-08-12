"use client";

import { useState } from "react";
import Link from "next/link";
import { Field, CheckboxField, FormStatus } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { HONEYPOT_FIELD } from "@/lib/forms/schema";

interface Values {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

const initialValues: Values = {
  name: "",
  email: "",
  phone: "",
  topic: "",
  message: "",
};

const topics = [
  "Admissions & applications",
  "Existing student — timetable change",
  "Existing student — teacher or progress",
  "Financial assistance",
  "Teaching vacancies",
  "Safeguarding concern",
  "Something else",
];

export function ContactForm() {
  const [values, setValues] = useState<Values>(initialValues);
  const [consent, setConsent] = useState(false);
  // Hidden from people, visible to bots — see HONEYPOT_FIELD.
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof Values | "consent", string>>>({});
  const { status, message, submit } = useFormSubmit();

  function set<K extends keyof Values>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate() {
    const next: Partial<Record<keyof Values | "consent", string>> = {};

    if (!values.name.trim()) next.name = "This field is required.";

    if (!values.email.trim()) next.email = "This field is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email))
      next.email = "Enter a valid email address.";

    if (!values.topic) next.topic = "Please choose a topic.";

    if (!values.message.trim()) next.message = "This field is required.";
    else if (values.message.trim().length < 20)
      next.message = "Please give us at least 20 characters so we can help.";

    if (!consent) next.consent = "Please tick this box to continue.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    const result = await submit(
      "/api/enquiries",
      { ...values, consent, [HONEYPOT_FIELD]: honeypot },
      "Thank you — your message has reached us. We reply within two working days.",
    );

    if (result.ok) {
      setValues(initialValues);
      setConsent(false);
      return;
    }

    // The server is authoritative: show whatever it rejected, even where the
    // browser considered the field valid.
    if (result.fieldErrors) {
      setErrors((current) => ({ ...current, ...result.fieldErrors }));
    }
  }

  return (
    <div className="rounded-3xl border border-line bg-card p-7 shadow-soft sm:p-9">
      <h2 className="font-display text-2xl font-bold text-ink">
        Send us a message
      </h2>
      <p className="mt-2 text-sm text-ink/70">
        Fields marked with an asterisk are required.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7">
        <div className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            suppressHydrationWarning
            name={HONEYPOT_FIELD}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name" name="name" required error={errors.name}>
            {(p) => (
              <input
                {...p}
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(e) => set("name", e.target.value)}
              />
            )}
          </Field>

          <Field label="Email address" name="email" required error={errors.email}>
            {(p) => (
              <input
                {...p}
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => set("email", e.target.value)}
              />
            )}
          </Field>

          <Field label="Phone or WhatsApp" name="phone">
            {(p) => (
              <input
                {...p}
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => set("phone", e.target.value)}
              />
            )}
          </Field>

          <Field label="What is this about?" name="topic" required error={errors.topic}>
            {(p) => (
              <select
                {...p}
                value={values.topic}
                onChange={(e) => set("topic", e.target.value)}
              >
                <option value="">Choose a topic</option>
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <Field
            label="Your message"
            name="message"
            required
            error={errors.message}
            className="sm:col-span-2"
          >
            {(p) => (
              <textarea
                {...p}
                rows={6}
                placeholder="Tell us a little about what you need — the more detail, the faster we can help."
                value={values.message}
                onChange={(e) => set("message", e.target.value)}
                className={`${p.className} resize-y`}
              />
            )}
          </Field>

          <div className="sm:col-span-2">
            <CheckboxField
              name="consent"
              checked={consent}
              onChange={(v) => {
                setConsent(v);
                if (errors.consent) setErrors((e) => ({ ...e, consent: undefined }));
              }}
              required
              error={errors.consent}
            >
              I consent to MBIF storing these details in order to reply to my
              enquiry, in line with the{" "}
              <Link
                href="/privacy"
                className="font-semibold text-secondary-600 underline dark:text-secondary-300"
              >
                privacy policy
              </Link>
              .
            </CheckboxField>
          </div>
        </div>

        <Button type="submit" size="lg" className="mt-8" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Send message"}
        </Button>

        <FormStatus status={status} message={message} />
      </form>
    </div>
  );
}
