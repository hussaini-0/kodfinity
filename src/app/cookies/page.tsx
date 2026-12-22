import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  path: "/cookies",
  title: "Cookie Policy",
  description: `${site.name} does not use cookies or tracking technology on this website.`,
});

const link = "text-text underline underline-offset-4 hover:text-muted";

// Keep this accurate: if you add analytics, chat widgets, embeds or ads, update this page
// and add a consent banner before those tools load.
export default function CookiesPage() {
  return (
    <LegalPage title="Cookie Policy">
      <p>
        Cookies are small files a website can store in your browser. This page explains what {site.legalName}&apos;s
        website stores on your device.
      </p>
      <div>
        <h2>The short version</h2>
        <p>
          This website does not set any cookies, and it does not use analytics, advertising or social media tracking.
          Our fonts are served from our own domain, so loading a page does not contact third-party font or tracking
          services.
        </p>
      </div>
      <div>
        <h2>Why there is no cookie banner</h2>
        <p>
          Consent banners are needed when a site uses non-essential cookies or trackers. Because we use none, there is
          nothing to accept or decline.
        </p>
      </div>
      <div>
        <h2>Our hosting provider</h2>
        <p>
          Our hosting provider records basic technical request data to deliver the site and protect it from abuse, as
          described in our{" "}
          <Link href="/privacy" className={link}>
            Privacy Policy
          </Link>
          . This does not involve cookies being stored in your browser.
        </p>
      </div>
      <div>
        <h2>If this changes</h2>
        <p>
          If we ever add tools that use cookies, we will update this page first and ask for your consent before any
          non-essential cookie is set.
        </p>
      </div>
      <div>
        <h2>Questions</h2>
        <p>
          Contact{" "}
          <a href={`mailto:${site.email}`} className={link}>
            {site.email}
          </a>
          .
        </p>
      </div>
    </LegalPage>
  );
}
