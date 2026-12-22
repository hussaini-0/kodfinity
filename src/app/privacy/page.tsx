import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects personal information, and how to request access or deletion.`,
});

const mail = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
const link = "text-text underline underline-offset-4 hover:text-muted";

// Plain-language template that matches how this site works today.
// Review with a legal adviser before relying on it, and update it if you add analytics, ads or new tools.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains what personal information {site.legalName} (&quot;we&quot;, &quot;us&quot;) collects
        through {site.url.replace("https://", "")}, why, and the choices you have. We collect as little as we need.
      </p>

      <div>
        <h2>Who we are</h2>
        <p>
          {site.legalName} is a product engineering and launch studio
          {site.location ? ` based in ${site.location}` : ""}. For any privacy question, contact{" "}
          <a href={mail("Privacy question")} className={link}>
            {site.email}
          </a>
          .
        </p>
      </div>

      <div>
        <h2>What we collect</h2>
        <ul>
          <li>
            <strong className="font-medium text-text">Enquiry form:</strong> your full name, company name (optional),
            email address, the service you need, estimated budget, preferred timeline and project description.
          </li>
          <li>
            <strong className="font-medium text-text">Emails you send us:</strong> your email address and whatever you
            choose to include.
          </li>
          <li>
            <strong className="font-medium text-text">Technical logs:</strong> our hosting provider automatically
            records basic request data (such as IP address, browser type and pages requested) to deliver the site and
            protect it from abuse.
          </li>
        </ul>
        <p className="mt-3">
          We do not use analytics, advertising trackers or social media pixels, and we do not ask for sensitive
          information. Please do not send passwords, payment details or other sensitive data through the form.
        </p>
      </div>

      <div>
        <h2>How we use it</h2>
        <ul>
          <li>To reply to your enquiry and discuss or prepare a proposal for your project.</li>
          <li>To deliver and support work we agree with you, and to keep business records.</li>
          <li>To keep the website secure and working.</li>
        </ul>
        <p className="mt-3">
          We rely on your request (steps before entering a contract) and our legitimate interest in running our
          business. We do not sell or rent personal information, and we do not use it for automated decision-making.
        </p>
      </div>

      <div>
        <h2>Who we share it with</h2>
        <p>Only service providers that help us run the site and our email, acting on our instructions:</p>
        <ul className="mt-3">
          <li>Vercel: website hosting.</li>
          <li>Cloudflare: domain, security and email forwarding.</li>
          <li>Google: email.</li>
          <li>Formspree: form delivery, if the enquiry form sends through it.</li>
        </ul>
        <p className="mt-3">
          These providers may process data outside your country. They are established companies that offer standard
          contractual safeguards for international transfers. We may also disclose information if the law requires it.
        </p>
      </div>

      <div>
        <h2>Cookies</h2>
        <p>
          This website does not set cookies or use tracking technology. See our{" "}
          <Link href="/cookies" className={link}>
            Cookie Policy
          </Link>
          .
        </p>
      </div>

      <div>
        <h2>How long we keep it</h2>
        <p>
          Enquiries that do not lead to a project are deleted when they are no longer needed, and no later than 24
          months after our last contact. Information about client projects is kept for as long as the relationship lasts
          and as required for legal, tax and accounting records.
        </p>
      </div>

      <div>
        <h2>Your rights</h2>
        <p>
          Depending on where you live, you can ask to access, correct, delete or export your personal information, or
          object to how we use it. You can also complain to your local data protection authority.
        </p>
      </div>

      <div>
        <h2>Requesting deletion or a copy of your data</h2>
        <p>
          Email{" "}
          <a href={mail("Data request")} className={link}>
            {site.email}
          </a>{" "}
          with the subject &quot;Data request&quot;, say what you would like us to do, and send it from the email
          address you used with us so we can confirm it is you. We will respond within 30 days and confirm once the
          request is complete. There is no charge.
        </p>
      </div>

      <div>
        <h2>Emails from us</h2>
        <p>
          We only email you about your enquiry or project. We do not add you to marketing lists. If we ever send other
          emails, each one will include a clear way to unsubscribe, and replying &quot;unsubscribe&quot; will always
          work.
        </p>
      </div>

      <div>
        <h2>Children</h2>
        <p>
          Our services are intended for businesses and are not directed at children. We do not knowingly collect
          information from anyone under 16. If you believe a child has sent us personal information, contact us and we
          will delete it.
        </p>
      </div>

      <div>
        <h2>Security</h2>
        <p>
          The site is served only over encrypted HTTPS connections, and access to enquiries is limited to the people who
          need it to respond.
        </p>
      </div>

      <div>
        <h2>Changes</h2>
        <p>If we change how we handle personal information, we will update this page and the date at the top.</p>
      </div>
    </LegalPage>
  );
}
