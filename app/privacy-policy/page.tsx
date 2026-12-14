import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { formatAddress } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects information across our website and mobile apps.`,
  path: "/privacy-policy",
});

/**
 * Company-wide privacy policy covering this website and our Android & iOS apps.
 * This is a template: have it reviewed, and make sure it matches the SDKs, permissions
 * and data each app actually uses, before linking it from your store listings.
 */
const LAST_UPDATED = "December 1, 2026";

type Section = { id: string; title: string; body: React.ReactNode };

const email = site.contact.email;

const sections: Section[] = [
  {
    id: "introduction",
    title: "1. Introduction",
    body: (
      <>
        <p>
          This Privacy Policy explains how {site.name} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) collects,
          uses and protects information when you visit our website or use any of our mobile applications for Android
          and iOS (together, the &quot;Services&quot;).
        </p>
        <p>By using our Services, you agree to the practices described in this policy.</p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "2. Information We Collect",
    body: (
      <>
        <p>
          <strong>Information you give us.</strong> When you contact us, for example through our contact form or by
          email, we receive your name, email address and the content of your message.
        </p>
        <p>
          <strong>Information collected automatically.</strong> Our apps and website may collect non-personal
          technical information such as device model, operating system version, app version, language, approximate
          region, crash logs and anonymous usage statistics.
        </p>
        <p>
          <strong>Advertising identifiers.</strong> Apps that show ads may use your device&apos;s advertising
          identifier (such as Google Advertising ID or Apple&apos;s IDFA, where you allow it) to show and measure
          ads.
        </p>
        <p>
          <strong>Content on your device.</strong> Files, photos, documents and other content you create or open in
          our apps are processed on your device. We do not upload this content to our servers unless a feature
          clearly says so and you choose to use it.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "3. How We Use Information",
    body: (
      <ul>
        <li>To provide, maintain and improve our apps and website</li>
        <li>To fix bugs, prevent crashes and improve performance</li>
        <li>To understand which features are useful, using aggregated analytics</li>
        <li>To show advertising that helps keep many of our apps free</li>
        <li>To reply to your questions and support requests</li>
        <li>To meet legal obligations and protect our users and Services</li>
      </ul>
    ),
  },
  {
    id: "third-party-services",
    title: "4. Third-Party Services",
    body: (
      <>
        <p>
          Our Services may use trusted third-party providers that collect information under their own privacy
          policies, including:
        </p>
        <ul>
          <li>Google AdMob (advertising)</li>
          <li>Google Firebase, including Analytics and Crashlytics (analytics and crash reporting)</li>
          <li>Google Play Services and Apple App Store services (distribution, purchases and subscriptions)</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </>
    ),
  },
  {
    id: "permissions",
    title: "5. App Permissions",
    body: (
      <p>
        Our apps only request device permissions that a feature needs, such as camera access for scanning or
        storage access for saving files. You can allow or deny permissions, and change them at any time in your
        device settings.
      </p>
    ),
  },
  {
    id: "your-choices",
    title: "6. Your Choices and Rights",
    body: (
      <>
        <p>
          You can limit ad personalisation or reset your advertising ID in your device settings, and on iOS you can
          decide whether apps may track you. Where required, our apps ask for your consent before showing
          personalised ads.
        </p>
        <p>
          Depending on where you live (for example under GDPR in Europe or India&apos;s Digital Personal Data
          Protection Act), you may have the right to access, correct or delete your personal information. To make a
          request, email us at <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "7. Children's Privacy",
    body: (
      <p>
        Our Services are not directed to children under 13, and we do not knowingly collect personal information
        from children. If you believe a child has provided us with personal information, please contact us and we
        will delete it.
      </p>
    ),
  },
  {
    id: "data-security",
    title: "8. Data Security and Retention",
    body: (
      <p>
        We use reasonable technical and organisational measures to protect information. We keep personal
        information only as long as needed for the purposes in this policy, and anonymous analytics data only as
        long as it is useful for improving our Services.
      </p>
    ),
  },
  {
    id: "changes",
    title: "9. Changes to This Policy",
    body: (
      <p>
        We may update this Privacy Policy from time to time. The &quot;Last updated&quot; date at the top shows when
        it last changed. Continuing to use our Services after an update means you accept the revised policy.
      </p>
    ),
  },
  {
    id: "contact",
    title: "10. Contact Us",
    body: (
      <p>
        If you have any questions about this Privacy Policy, email us at <a href={`mailto:${email}`}>{email}</a>,
        write to us at {formatAddress(site.contact.address)}, or use our <Link href="/contact">contact form</Link>.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        breadcrumb="Privacy Policy"
        label="Legal"
        title="Privacy Policy"
        highlight="Policy"
        description={`Last updated: ${LAST_UPDATED}`}
      />

      <section className="section">
        <div className="container grid max-w-5xl gap-12 lg:grid-cols-[220px_1fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-32">
              <p className="text-sm font-semibold uppercase tracking-wider text-heading">On this page</p>
              <ul className="mt-4 space-y-2.5 border-l border-gray-200 text-sm">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l border-transparent pl-4 transition-colors hover:border-primary hover:text-primary">
                      {s.title.replace(/^\d+\.\s/, "")}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="space-y-12 text-[16px] leading-[1.8] [&_a]:font-medium [&_a]:text-primary [&_a]:hover:underline [&_li]:pl-1 [&_p+p]:mt-4 [&_p+ul]:mt-4 [&_strong]:text-heading [&_ul+p]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-primary">
            {sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
                <h2 id={`${s.id}-title`} className="mb-4 text-2xl font-bold tracking-tight">
                  {s.title}
                </h2>
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
