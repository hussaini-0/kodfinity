import type { Metadata } from "next";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects personal information.`,
  alternates: { canonical: "/privacy" },
};

// Template text: review with a legal adviser before relying on it.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains how {site.legalName} (&quot;we&quot;, &quot;us&quot;) collects, uses and protects personal
        information when you visit {site.url.replace("https://", "")} or contact us.
      </p>
      <div>
        <h2>Information we collect</h2>
        <ul>
          <li>Details you send through our enquiry form or by email, such as your name, company, email address and project information.</li>
          <li>Basic technical information your browser sends automatically, such as device type and pages visited, used to keep the site secure and working.</li>
        </ul>
      </div>
      <div>
        <h2>How we use it</h2>
        <ul>
          <li>To reply to your enquiry and discuss a potential project.</li>
          <li>To provide and improve our services, and to keep records of our communication.</li>
          <li>We do not sell your personal information or use it for unrelated marketing.</li>
        </ul>
      </div>
      <div>
        <h2>Service providers</h2>
        <p>
          We use trusted providers to host this website and handle email and form submissions. They process data only on
          our behalf and under appropriate safeguards.
        </p>
      </div>
      <div>
        <h2>Retention</h2>
        <p>We keep enquiry information only for as long as needed to respond and to maintain business records.</p>
      </div>
      <div>
        <h2>Your rights</h2>
        <p>
          You can ask to access, correct or delete the personal information we hold about you by emailing{" "}
          <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      </div>
      <div>
        <h2>Changes</h2>
        <p>We may update this policy from time to time. The date at the top shows when it was last revised.</p>
      </div>
    </LegalPage>
  );
}
