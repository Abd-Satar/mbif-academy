import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms of Study",
  description:
    "The terms on which Maj'mahul Bahrain International Foundation offers a place: enrolment, attendance, conduct in class, and use of course materials.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of study"
      description="What you can expect from us, and what we ask of you in return."
      breadcrumb="Terms"
    >
      <h2>These terms</h2>
      <p>
        These terms apply between {siteConfig.name} (&ldquo;the
        Foundation&rdquo;, &ldquo;we&rdquo;) and the person holding a place
        (&ldquo;the student&rdquo;). Where the student is under 16, they apply
        to the parent or guardian who enrolled them.
      </p>
      <p>
        They are governed by the law of <mark>[jurisdiction]</mark>.
      </p>

      <h2>Getting a place</h2>
      <ul>
        <li>
          Applying does not by itself secure a place. Every applicant has a free
          assessment call first, so we can judge the right starting level.
        </li>
        <li>
          A place is confirmed once we have agreed a timetable with you and
          told you so directly.
        </li>
        <li>
          We may decline an application, or a particular class, where we cannot
          teach the student well — for example where no suitable level is
          running.
        </li>
      </ul>

      <h2>What we provide</h2>
      <ul>
        <li>
          Live teaching, online, at the agreed times, by a teacher qualified in
          the discipline.
        </li>
        <li>
          A published syllabus for the course, and honest reporting on how the
          student is actually progressing.
        </li>
        <li>
          Reasonable notice if a teacher is unavailable, and a replacement
          session or substitute teacher where we can arrange one.
        </li>
      </ul>

      <h2>Attendance</h2>
      <ul>
        <li>
          Classes are small, so an absence is noticed. Tell us in advance when a
          student cannot attend.
        </li>
        <li>
          A student who misses more than a third of a term may be asked to
          restart it, so that they are not carried through material they have
          not covered.
        </li>
        <li>
          Rescheduling is <mark>[state the notice required and any limit on how
          often a session may be moved]</mark>.
        </li>
      </ul>

      <h2>Conduct</h2>
      <p>
        Adab is part of the curriculum, not separate from it. We expect students
        to be punctual, prepared, and courteous to their teacher and
        classmates. We expect the same of our teachers towards students.
      </p>
      <p>
        We may end a place, without notice where the matter is serious, if a
        student or a parent behaves abusively towards a teacher or another
        student, or disrupts teaching persistently after being asked to stop.
      </p>

      <h2>Course materials</h2>
      <p>
        Materials we supply are for the student&apos;s own study. Please do not
        republish or redistribute them. Recordings of lessons, where provided,
        are for the student&apos;s revision and must not be shared or posted
        publicly — they contain other people&apos;s children.
      </p>

      <h2>Ending a place</h2>
      <ul>
        <li>
          You may withdraw a student at any time by telling us in writing at{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </li>
        <li>
          If a course is not the right fit within the first two weeks, we will
          move the student to a different class or level until it is.
        </li>
        <li>
          We may withdraw a place on the conduct grounds above, or where we can
          no longer teach the student appropriately.
        </li>
      </ul>

      <h2>If something goes wrong</h2>
      <p>
        Tell us. Email{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> and we will
        acknowledge it within two working days. Anything touching the safety or
        welfare of a child is handled under our{" "}
        <Link href="/safeguarding">safeguarding policy</Link> instead, and is
        treated as urgent.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms. The date at the top of this page shows when
        they last changed, and we will tell enrolled families directly where a
        change is significant.
      </p>

      <h2>Related</h2>
      <p>
        See our <Link href="/privacy">privacy policy</Link> for what we do with
        your information.
      </p>
    </LegalPage>
  );
}
