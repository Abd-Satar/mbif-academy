"use client";

import { useState } from "react";
import Link from "next/link";
import { Field, CheckboxField, FormStatus } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { programmeOptions } from "@/lib/data";
import { HONEYPOT_FIELD } from "@/lib/forms/schema";

interface Values {
  firstName: string;
  lastName: string;
  age: string;
  teacherPreference: string;
  email: string;
  phone: string;
  country: string;
  timezone: string;
  programme: string;
  availability: string;
  background: string;
}

const initialValues: Values = {
  firstName: "",
  lastName: "",
  age: "",
  teacherPreference: "",
  email: "",
  phone: "",
  country: "",
  timezone: "",
  programme: "",
  availability: "",
  background: "",
};

const timezones = [
  "GMT / UTC",
  "Central European (UTC+1)",
  "East Africa (UTC+3)",
  "Gulf (UTC+4)",
  "Pakistan (UTC+5)",
  "South & East Asia (UTC+6 to +8)",
  "US Eastern (UTC−5)",
  "US Pacific (UTC−8)",
  "Other — I'll explain below",
];

export function ApplicationForm() {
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

    if (!values.firstName.trim()) next.firstName = "This field is required.";
    if (!values.lastName.trim()) next.lastName = "This field is required.";

    const age = Number(values.age);
    if (!values.age.trim()) next.age = "This field is required.";
    else if (!Number.isFinite(age) || age < 4 || age > 99)
      next.age = "Enter an age between 4 and 99.";

    if (!values.email.trim()) next.email = "This field is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email))
      next.email = "Enter a valid email address.";

    if (!values.phone.trim()) next.phone = "This field is required.";
    if (!values.country.trim()) next.country = "This field is required.";
    if (!values.programme) next.programme = "Please choose a programme.";
    if (!consent) next.consent = "Please tick this box to continue.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) {
      // Move focus to the first field with an error.
      const firstKey = Object.keys(errors)[0];
      if (firstKey) document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }

    const result = await submit(
      "/api/applications",
      { ...values, consent, [HONEYPOT_FIELD]: honeypot },
      "Application received. We'll email you within two working days to arrange your free assessment call.",
    );

    if (result.ok) {
      setValues(initialValues);
      setConsent(false);
      return;
    }

    if (result.fieldErrors) {
      setErrors((current) => ({ ...current, ...result.fieldErrors }));
    }
  }

  return (
    <div className="rounded-3xl border border-line bg-card p-7 shadow-soft sm:p-10">
      <form onSubmit={handleSubmit} noValidate>
        <div className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor="application-website">Leave this field empty</label>
          <input
            id="application-website"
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
          <Field label="Student's first name" name="firstName" required error={errors.firstName}>
            {(p) => (
              <input
                {...p}
                type="text"
                autoComplete="given-name"
                value={values.firstName}
                onChange={(e) => set("firstName", e.target.value)}
              />
            )}
          </Field>

          <Field label="Student's last name" name="lastName" required error={errors.lastName}>
            {(p) => (
              <input
                {...p}
                type="text"
                autoComplete="family-name"
                value={values.lastName}
                onChange={(e) => set("lastName", e.target.value)}
              />
            )}
          </Field>

          <Field label="Student's age" name="age" required error={errors.age}>
            {(p) => (
              <input
                {...p}
                type="number"
                min={4}
                max={99}
                value={values.age}
                onChange={(e) => set("age", e.target.value)}
              />
            )}
          </Field>

          <Field label="Teacher preference" name="teacherPreference">
            {(p) => (
              <select
                {...p}
                value={values.teacherPreference}
                onChange={(e) => set("teacherPreference", e.target.value)}
              >
                <option value="">No preference</option>
                <option value="female">Female teacher</option>
                <option value="male">Male teacher</option>
              </select>
            )}
          </Field>

          <Field label="Contact email" name="email" required error={errors.email}>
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

          <Field label="Phone or WhatsApp" name="phone" required error={errors.phone}>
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

          <Field label="Country of residence" name="country" required error={errors.country}>
            {(p) => (
              <input
                {...p}
                type="text"
                autoComplete="country-name"
                value={values.country}
                onChange={(e) => set("country", e.target.value)}
              />
            )}
          </Field>

          <Field label="Time zone" name="timezone">
            {(p) => (
              <select
                {...p}
                value={values.timezone}
                onChange={(e) => set("timezone", e.target.value)}
              >
                <option value="">Select your time zone</option>
                {timezones.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <Field
            label="Programme of interest"
            name="programme"
            required
            error={errors.programme}
            className="sm:col-span-2"
          >
            {(p) => (
              <select
                {...p}
                value={values.programme}
                onChange={(e) => set("programme", e.target.value)}
              >
                <option value="">Choose a programme</option>
                {programmeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
                <option value="unsure">Not sure — please advise</option>
              </select>
            )}
          </Field>

          <Field
            label="Preferred days and times"
            name="availability"
            className="sm:col-span-2"
          >
            {(p) => (
              <input
                {...p}
                type="text"
                placeholder="e.g. weekday evenings after 6pm, or Saturday mornings"
                value={values.availability}
                onChange={(e) => set("availability", e.target.value)}
              />
            )}
          </Field>

          <Field
            label="Current level and goals"
            name="background"
            className="sm:col-span-2"
          >
            {(p) => (
              <textarea
                {...p}
                rows={5}
                placeholder="Tell us what the student has studied already and what they hope to achieve."
                value={values.background}
                onChange={(e) => set("background", e.target.value)}
                className={`${p.className} resize-y`}
              />
            )}
          </Field>

          <div className="flex flex-col gap-4 sm:col-span-2">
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
              I consent to MBIF contacting me about this application and storing
              these details in line with the{" "}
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

        <div className="mt-8 flex flex-wrap gap-3">
          <Button type="submit" size="lg" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending…" : "Submit application"}
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Ask a question first
          </Button>
        </div>

        <FormStatus status={status} message={message} />
      </form>
    </div>
  );
}
