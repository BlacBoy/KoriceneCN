import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
  description: "How Koricene Creator Network collects, uses and protects your personal data under UK GDPR.",
};

const h2 = "mt-10 text-2xl font-extrabold";
const p = "mt-4 leading-relaxed text-ink/80";
const ul = "mt-4 list-disc space-y-2 pl-6 leading-relaxed text-ink/80";
const a = "font-medium text-cobalt underline underline-offset-2 hover:text-coral-deep";

export default function Privacy() {
  return (
    <>
      <Header />
      <main id="main" className="container-x max-w-3xl py-16 md:py-20">
        <h1 className="text-4xl font-extrabold sm:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-sm font-medium text-ink/60">Last Updated: December 2026</p>

        <p className={p}>
          Koricene Creator Network is committed to protecting and respecting your privacy in accordance with the UK General
          Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.
        </p>
        <p className={p}>
          This privacy policy explains what personal data we collect through our website{" "}
          <a href="https://www.koricenecn.com" className={a}>www.koricenecn.com</a>, why we collect it, our lawful basis for
          using it, how long we keep it, and your rights, including how to ask us to delete your data.
        </p>

        <h2 className={h2}>1. Who We Are (Data Controller)</h2>
        <p className={p}>
          For the purposes of UK data protection law, Koricene Creator Network is the data controller responsible for your
          personal data.
        </p>
        <ul className={ul}>
          <li>Contact Email: <a href="mailto:hello@koricenecn.com" className={a}>hello@koricenecn.com</a></li>
          {site.legal.companyName ? (
            <>
              <li>Company: {site.legal.companyName}{site.legal.companyNumber && ` (company no. ${site.legal.companyNumber})`}</li>
              {site.legal.registeredAddress && <li>Registered Address: {site.legal.registeredAddress}</li>}
            </>
          ) : (
            <li>Registered Location: United Kingdom</li>
          )}
        </ul>

        <h2 className={h2}>2. What Personal Data We Collect</h2>
        <p className={p}>
          When you apply to join our creator network, register interest, or contact us through our website, we collect and
          process the following information:
        </p>
        <ul className={ul}>
          <li>TikTok Handle / Username</li>
          <li>What you tell us you hope to achieve by joining (the free-text answer in our application form)</li>
          <li>Your email address and the contents of your message, if you email us</li>
          <li>
            Basic technical data (such as your IP address and browser type) that our website host and email provider process
            automatically to deliver the website, keep it secure and send us your application
          </li>
        </ul>
        <p className={p}>
          Please do not include sensitive information (for example about your health or beliefs) in the free-text box. You must be
          18 or over to apply. When you tap &ldquo;Apply to join&rdquo;, the application itself continues on TikTok, which handles
          your data under its own privacy policy.
        </p>

        <h2 className={h2}>3. Why We Collect Your Data &amp; Our Lawful Basis</h2>
        <p className={p}>
          Under UK GDPR, we must have a valid lawful basis to use your personal data. We process your information for the
          following purposes:
        </p>
        <ul className={ul}>
          <li>
            <strong>Reviewing Creator Applications (Legitimate Interests / Pre-Contractual Steps):</strong> To evaluate
            whether your TikTok profile and goals align with our network and current brand campaigns.
          </li>
          <li>
            <strong>Matching Campaign Opportunities (Legitimate Interests):</strong> To match your profile and audience size
            with relevant brand sponsorships, TikTok LIVE/Shop initiatives, or network events.
          </li>
          <li>
            <strong>Communicating With You (Consent / Legitimate Interests):</strong> To respond to your application, send
            campaign invitations, and share relevant network updates via TikTok or email.
          </li>
        </ul>
        <p className={p}>
          We do not sell or rent your personal data to third-party data brokers. We only share limited, relevant details
          (such as your TikTok handle and public profile details) with prospective brand partners when pitching you for campaigns
          you are eligible for.
        </p>

        <h2 className={h2}>4. Who We Share Your Data With</h2>
        <p className={p}>
          We use trusted service providers (&ldquo;processors&rdquo;) who handle data only on our instructions: our website host
          (Vercel) and our email delivery provider (Resend), which send your application to our inbox. These providers may process
          data outside the UK, including in the United States. Where they do, we rely on appropriate safeguards required by UK data
          protection law, such as the UK International Data Transfer Addendum or an adequacy arrangement.
        </p>

        <h2 className={h2}>5. Creators Featured on Our Website</h2>
        <p className={p}>
          Creators who work with us may be featured on this website with their name, TikTok handle, photo and a short biography.
          We do this with the creator&rsquo;s permission. A featured creator can ask us to update or remove their profile at any time
          by emailing <a href="mailto:hello@koricenecn.com" className={a}>hello@koricenecn.com</a>, and we will remove it promptly.
        </p>

        <h2 className={h2}>6. How Long We Keep Your Information</h2>
        <p className={p}>We only retain your personal data for as long as necessary to fulfil the purposes we collected it for:</p>
        <ul className={ul}>
          <li>
            <strong>Active Network Creators:</strong> If you join Koricene Creator Network, we keep your records for as long
            as you remain an active creator with us so we can manage campaigns and communications.
          </li>
          <li>
            <strong>Applicants &amp; Inactive Contacts:</strong> If your application is unsuccessful or you become inactive,
            we retain your details for 3 months in case suitable opportunities open up later, after which your data is
            securely and permanently deleted.
          </li>
        </ul>

        <h2 className={h2}>7. Your Rights Under UK Data Protection Law</h2>
        <p className={p}>Under UK GDPR, you have specific rights regarding your personal data, including the right to:</p>
        <ul className={ul}>
          <li>Access a copy of the personal data we hold about you.</li>
          <li>Rectify any inaccurate or incomplete information.</li>
          <li>Erase (&ldquo;Right to be Forgotten&rdquo;) your personal data from our records.</li>
          <li>Restrict or Object to how we process your data.</li>
          <li>Withdraw Consent at any time where we rely on consent to contact you.</li>
        </ul>

        <h2 className={h2}>8. How to Request Deletion of Your Data</h2>
        <p className={p}>You can ask us to delete your personal information at any time:</p>
        <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed text-ink/80">
          <li>
            Email us at <a href="mailto:hello@koricenecn.com" className={a}>hello@koricenecn.com</a> with the subject line
            &ldquo;Data Deletion Request&rdquo;.
          </li>
          <li>Include the TikTok handle you submitted when signing up so we can verify and locate your record.</li>
        </ol>
        <p className={p}>
          We will acknowledge your request and permanently delete your information within 30 days (one calendar month), as
          required under UK GDPR.
        </p>

        <h2 className={h2}>9. Complaints</h2>
        <p className={p}>
          If you have any concerns about how we handle your personal data, please contact us first at{" "}
          <a href="mailto:hello@koricenecn.com" className={a}>hello@koricenecn.com</a> so we can resolve the issue. You also
          have the right to lodge a complaint with the UK&rsquo;s data protection regulator, the Information Commissioner&rsquo;s
          Office (ICO), at{" "}
          <a href="https://ico.org.uk/" target="_blank" rel="noopener noreferrer" className={a}>ico.org.uk</a>.
        </p>

        <Link href="/" className="btn btn-ghost mt-12">Back to home</Link>
      </main>
      <Footer />
    </>
  );
}
