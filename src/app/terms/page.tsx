import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Plugabyte and its connected software products and publishing tools.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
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
          Terms of Service
        </h1>
        <p className="text-sm text-neutral-400">Last updated: December 25, 2026</p>
      </div>

      <section className="space-y-4 text-sm md:text-base leading-relaxed text-neutral-300">
        <p>
          By accessing <strong>plugabyte.com</strong> or connecting a social media account to
          Plugabyte&rsquo;s publishing tools (including Postiz at{' '}
          <strong>postiz.plugabyte.com</strong>), you agree to these Terms of Service.
        </p>

        <h2 className="text-xl font-semibold text-white pt-4">1. Authorized Use</h2>
        <p>
          Our social media publishing tools are intended strictly for authorized brand and founder
          accounts managed by Plugabyte. You must comply with all applicable terms and policies of
          any connected third-party platform (including TikTok, Meta, LinkedIn, and X).
        </p>

        <h2 className="text-xl font-semibold text-white pt-4">2. Content Responsibility</h2>
        <p>
          Users who approve, schedule, or upload media and captions are solely responsible for the
          content published to connected accounts and for ensuring they hold the necessary rights to
          all uploaded media and text.
        </p>

        <h2 className="text-xl font-semibold text-white pt-4">3. Third-Party Services</h2>
        <p>
          Integrations rely on third-party APIs whose availability, permissions, and rate limits
          may change at any time. We are not responsible for outages, policy changes, or account
          actions taken by third-party platforms.
        </p>

        <h2 className="text-xl font-semibold text-white pt-4">4. Termination</h2>
        <p>
          You may disconnect any linked account or stop using the service at any time. We may
          suspend or revoke access if use violates these terms or applicable platform policies.
        </p>

        <h2 className="text-xl font-semibold text-white pt-4">5. Contact</h2>
        <p>
          Questions about these terms? Email{' '}
          <a href="mailto:irzum@plugabyte.com" className="underline text-white">
            irzum@plugabyte.com
          </a>
          .
        </p>
      </section>
    </main>
  );
}
