import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Safeguarding",
  description:
    "How Maj'mahul Bahrain International Foundation keeps children safe in online lessons: staff checks, lesson conduct, reporting concerns and who to contact.",
};

export default function SafeguardingPage() {
  return (
    <LegalPage
      title="Safeguarding"
      description="Every class is taught online. These are the rules we hold ourselves to, and what to do if something concerns you."
      breadcrumb="Safeguarding"
    >
      <h2>Our commitment</h2>
      <p>
        The Foundation teaches children as well as adults, entirely over video.
        The welfare of a child is more important than any lesson, any timetable
        and any fee. Every person who teaches for us accepts that before they
        take a class.
      </p>
      <p>
        The person responsible for safeguarding at the Foundation is{" "}
        <mark>[name of designated safeguarding lead]</mark>, who can be reached
        at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>

      <h2>Who teaches</h2>
      <ul>
        <li>
          Every teacher is interviewed and gives a live teaching demonstration
          before they are engaged.
        </li>
        <li>
          Every teacher provides references and completes a background check
          appropriate to where they live —{" "}
          <mark>[state the specific check required, e.g. DBS or local
          equivalent]</mark>.
        </li>
        <li>
          Teachers are briefed on this policy and confirm they have read it.
        </li>
      </ul>

      <h2>How online lessons are run</h2>
      <ul>
        <li>
          <strong>Lessons are not private by default.</strong> A parent or
          guardian may sit in on any lesson involving their child, at any time,
          without arranging it in advance.
        </li>
        <li>
          Teachers use the Foundation&apos;s accounts for lessons and messages.
          Teachers do not contact students on personal accounts, personal phone
          numbers or private social media.
        </li>
        <li>
          Lessons take place at agreed times through the arranged joining link.
        </li>
        <li>
          Recording is <mark>[state the policy: whether lessons are recorded,
          who may request a recording, how long recordings are kept and who can
          see them]</mark>.
        </li>
        <li>
          Teachers dress and speak appropriately, and lessons are taught from a
          suitable, neutral setting.
        </li>
      </ul>

      <h2>What we ask of parents</h2>
      <ul>
        <li>
          Enrol your child yourself if they are under 16, and use your own
          contact details for their place.
        </li>
        <li>
          Set your child up somewhere in the home where a lesson can be
          overheard, rather than behind a closed door.
        </li>
        <li>
          Tell us anything that would help us teach your child safely and well
          — for example a medical need or an additional learning need.
        </li>
      </ul>

      <h2>Raising a concern</h2>
      <p>
        If anything about a lesson, a teacher or another student worries you,
        tell us. You do not need to be certain, and you will not be treated as
        a nuisance for raising something that turns out to be nothing.
      </p>
      <p>
        Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> and
        put <strong>Safeguarding</strong> in the subject line so it is picked up
        immediately. You can also call or message{" "}
        <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
          {siteConfig.phone}
        </a>
        .
      </p>
      <p>
        We aim to acknowledge a safeguarding concern the same day. What happens
        next: <mark>[describe the process — who reviews it, what records are
        kept, when a teacher is suspended pending review, and the timescale for
        an outcome]</mark>.
      </p>

      <h2>When we must involve others</h2>
      <p>
        If we believe a child is at risk of harm, we will pass the matter to the
        appropriate authorities in the child&apos;s country. We will normally
        tell the parent or guardian that we are doing so, unless doing so would
        put the child at greater risk. We cannot promise to keep such a concern
        confidential, and we will not.
      </p>

      <h2>If you are unhappy with our response</h2>
      <p>
        Write to <mark>[name or role of the person who handles escalations]</mark>{" "}
        at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. You can
        also raise a concern directly with{" "}
        <mark>[the relevant authority in your country]</mark> at any point — you
        do not have to come to us first.
      </p>

      <h2>Related</h2>
      <p>
        See our <Link href="/privacy">privacy policy</Link> for how we handle
        information about children, and our{" "}
        <Link href="/terms">terms of study</Link> for the conduct expected in
        class.
      </p>
    </LegalPage>
  );
}
