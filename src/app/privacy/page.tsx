import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Maj'mahul Bahrain International Foundation collects, uses and protects personal information submitted through this website, including information about children.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      description="What we collect, why we collect it, and what you can ask us to do with it."
      breadcrumb="Privacy"
    >
      <h2>Who we are</h2>
      <p>
        {siteConfig.name} (&ldquo;the Foundation&rdquo;, &ldquo;we&rdquo;) is an
        online academy teaching the Qur&apos;an and the classical Arabic
        disciplines. We are responsible for the personal information collected
        through this website.
      </p>
      <p>
        The Foundation is registered as{" "}
        <mark>[legal entity name and registration number]</mark> in{" "}
        <mark>[country]</mark>. For anything about your information, contact us
        at{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>

      <h2>What we collect</h2>
      <p>We only collect what you send us. There are two forms on this site.</p>
      <h3>Enquiry form</h3>
      <ul>
        <li>Your name</li>
        <li>Your email address</li>
        <li>Your phone or WhatsApp number, if you provide one</li>
        <li>The subject of your enquiry and the message you write</li>
      </ul>
      <h3>Application form</h3>
      <ul>
        <li>
          <strong>The student&apos;s first name, last name and age.</strong>{" "}
          Where the student is a child, this is information about a child and we
          treat it accordingly — see &ldquo;Children&apos;s information&rdquo;
          below.
        </li>
        <li>A teacher preference, if you state one</li>
        <li>A contact email address and phone number</li>
        <li>Country of residence and time zone</li>
        <li>
          The programme of interest, preferred days and times, and anything you
          tell us about the student&apos;s background and goals
        </li>
      </ul>
      <p>
        We do not ask for payment details through this website, and you should
        never send them to us by email.
      </p>

      <h2>Why we use it</h2>
      <ul>
        <li>To reply to your enquiry</li>
        <li>
          To assess the student&apos;s level, arrange the free assessment call
          and place them in a suitable class
        </li>
        <li>To administer a place once a student is enrolled</li>
        <li>
          To contact you about the student&apos;s progress, attendance and
          timetable
        </li>
      </ul>
      <p>
        We do not use your information for advertising, we do not build profiles
        of visitors, and <strong>we never sell personal information</strong>.
      </p>
      <p>
        Our lawful basis for handling this information is{" "}
        <mark>[to confirm — typically consent for enquiries and
        performance of a contract once a student enrols]</mark>.
      </p>

      <h2>Children&apos;s information</h2>
      <p>
        Applicants under 16 must be enrolled by a parent or guardian, and it is
        the parent or guardian who completes the application form. We collect a
        child&apos;s name and age only because we need them to place the child
        in a class of the right level and to keep an accurate register.
      </p>
      <p>
        A child&apos;s information is never used for marketing. It is visible
        only to the people who need it to teach or administer their place. See
        our <Link href="/safeguarding">safeguarding policy</Link> for how we
        protect children in lessons.
      </p>

      <h2>Who can see it</h2>
      <p>
        Enquiries and applications are seen by the small number of people who
        run admissions and teaching at the Foundation. We share information
        outside the Foundation only where:
      </p>
      <ul>
        <li>
          we use a service to operate the site or handle email — currently{" "}
          <mark>[list the hosting and email providers actually used]</mark>
        </li>
        <li>
          we are required to by law, or where there is a safeguarding concern
          that means we must pass information to the appropriate authorities
        </li>
      </ul>

      <h2>How long we keep it</h2>
      <p>
        Enquiries that do not lead to an application are deleted after{" "}
        <mark>[retention period]</mark>. Records for enrolled students are kept
        for <mark>[retention period]</mark> after they leave the academy, so we
        can confirm what was studied and issue certificates.
      </p>

      <h2>Cookies and tracking</h2>
      <p>
        <strong>This site sets no advertising or analytics cookies.</strong> We
        do not track you across other websites.
      </p>
      <p>
        The site stores one item in your browser&apos;s local storage, called{" "}
        <code>mbif-theme</code>, which remembers whether you chose the light or
        dark appearance. It contains no personal information and never leaves
        your device. Clearing your browser data removes it.
      </p>

      <h2>Where your information is held</h2>
      <p>
        Our students are in several countries, so information may be handled in{" "}
        <mark>[country or region]</mark>. Where information moves between
        countries we take steps to see that it remains protected.
      </p>

      <h2>Your rights</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>tell you what information we hold about you or your child</li>
        <li>correct anything that is wrong</li>
        <li>delete information we no longer need to keep</li>
        <li>stop using it for a particular purpose</li>
        <li>send you a copy of what you gave us</li>
      </ul>
      <p>
        Write to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{" "}
        and we will respond within <mark>[time period]</mark>. If you are not
        satisfied with our response you can complain to{" "}
        <mark>[the relevant supervisory authority]</mark>.
      </p>

      <h2>Changes</h2>
      <p>
        If we change this policy we will update the date at the top of this
        page, and tell enrolled families directly where the change is
        significant.
      </p>
    </LegalPage>
  );
}
