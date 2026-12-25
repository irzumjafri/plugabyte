import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Plugabyte and its connected software products and publishing tools.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen px-6 py-16 md:py-24 max-w-3xl mx-auto space-y-8 text-neutral-200">
      <div className="space-y-3">
        <Link
          href="/"
          className="text-sm font-mono uppercase tracking-wider text-neutral-400 hover:text-white transition-colors"
        >
          ← Back to Plugabyte
        </Link>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
          Privacy Policy
        </h1>
        <p className="text-sm text-neutral-400">Last updated: December 25, 2026</p>
      </div>

      <section className="space-y-4 text-sm md:text-base leading-relaxed text-neutral-300">
        <p>
          Plugabyte (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) builds software products and
          internal publishing tools operating at <strong>plugabyte.com</strong> and its subdomains.
          This Privacy Policy explains how we handle information when you visit our website or
          connect a third-party social media account to our publishing tools.
        </p>

        <h2 className="text-xl font-semibold text-white pt-4">1. Information We Collect</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Basic site analytics:</strong> Aggregated, privacy-respecting page view metrics
            used to understand site performance.
          </li>
          <li>
            <strong>Connected social accounts:</strong> When an authorized user links a social media
            account (such as X, Facebook, Instagram, LinkedIn, or TikTok) via OAuth, we store the
            minimum account profile metadata and OAuth access tokens required to schedule and
            publish content on that account&rsquo;s behalf.
          </li>
          <li>
            <strong>Contact details:</strong> Information you voluntarily send when contacting us
            by email or inquiry form.
          </li>
        </ul>

        <h2 className="text-xl font-semibold text-white pt-4">2. How We Use Information</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>To authenticate authorized accounts and publish or schedule approved content.</li>
          <li>To maintain, secure, and troubleshoot our software and integrations.</li>
          <li>To respond to inquiries and support requests.</li>
        </ul>

        <h2 className="text-xl font-semibold text-white pt-4">3. Data Sharing &amp; Storage</h2>
        <p>
          We do not sell, rent, or trade personal data or OAuth tokens to third parties. Tokens and
          account data are stored solely to operate the requested integration and are transmitted
          only to the respective platform APIs (for example, TikTok, Meta, LinkedIn, or X) when
          performing authorized actions.
        </p>

        <h2 className="text-xl font-semibold text-white pt-4">4. Revoking Access &amp; Deletion</h2>
        <p>
          You may revoke OAuth access at any time from your connected social platform&rsquo;s
          security settings or by disconnecting the channel inside Postiz. To request deletion of
          any stored data, email{' '}
          <a href="mailto:irzum@plugabyte.com" className="underline text-white">
            irzum@plugabyte.com
          </a>
          .
        </p>

        <h2 className="text-xl font-semibold text-white pt-4">5. Contact</h2>
        <p>
          Plugabyte — Dubai, UAE ·{' '}
          <a href="mailto:irzum@plugabyte.com" className="underline text-white">
            irzum@plugabyte.com
          </a>
        </p>
      </section>
    </main>
  );
}
