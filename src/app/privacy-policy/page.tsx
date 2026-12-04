import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { GUMROAD_SUPPORT_URL } from '@/config/monetization';

export const metadata: Metadata = {
  title: 'Privacy Policy | Jonathan Rampersad',
  description:
    'Privacy policy detailing advertising, analytics, cookies, and contact data handling on jono-rams.work.',
};

/**
 * Privacy Policy page supporting Google AdSense policy compliance and visitor transparency.
 */
export default function PrivacyPolicyPage() {
  return (
    <article className="pt-28 pb-24 sm:pt-36">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <header className="max-w-2xl pb-12 border-b border-line">
          <h1 className="font-display text-[clamp(2.5rem,5vw,3.75rem)] font-bold tracking-[-0.04em] leading-[1.02] text-text-main">
            Privacy policy
          </h1>
          <p className="text-[length:var(--text-body)] text-text-secondary mt-4 max-w-[60ch]">
            How information, cookies, analytics, and advertising are handled on jono-rams.work.
          </p>
          <p className="text-[length:var(--text-sm)] text-text-secondary mt-3 tabular-nums">
            Last updated: December 3, 2026
          </p>
        </header>

        <div className="mt-12 max-w-[65ch] space-y-10 text-[length:var(--text-body)] text-text-secondary leading-[1.75]">
          <section className="space-y-3">
            <h2 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.15] text-text-main">
              Overview
            </h2>
            <p>
              This privacy policy explains what data is collected when you visit jono-rams.work and
              its companion browser utilities hosted on subdomains of jono-rams.work. This portfolio
              is operated by Jonathan Rampersad.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.15] text-text-main">
              Google AdSense and advertising cookies
            </h2>
            <p>
              This site uses Google AdSense to display advertisements. Third-party vendors,
              including Google, use cookies to serve ads based on a visitor&apos;s prior visits to
              this website or other websites on the internet.
            </p>
            <p>
              Google&apos;s use of advertising cookies enables it and its partners to serve ads to
              visitors based on their visits to this site and other sites across the web. You may
              opt out of personalized advertising at any time through{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-accent hover:text-accent-hover transition-colors duration-200 underline underline-offset-4"
              >
                <span>Google Ads Settings</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>{' '}
              or opt out of third-party vendor cookies for personalized advertising via{' '}
              <a
                href="https://optout.aboutads.info/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-accent hover:text-accent-hover transition-colors duration-200 underline underline-offset-4"
              >
                <span>aboutads.info</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.15] text-text-main">
              Analytics and site performance
            </h2>
            <p>
              To understand traffic patterns and keep pages fast, jono-rams.work uses Google
              Analytics, Vercel Analytics, and Vercel Speed Insights. These services collect
              aggregated usage information such as pages viewed, browser type, device category, and
              page load metrics.
            </p>
            <p>
              Theme preference (dark or light mode) is stored locally in your browser via{' '}
              <code>localStorage</code> and is never transmitted to a server.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.15] text-text-main">
              Contact form and spam protection
            </h2>
            <p>
              When you submit a message through the{' '}
              <Link
                href="/contact"
                className="text-accent hover:text-accent-hover transition-colors duration-200 underline underline-offset-4"
              >
                Contact page
              </Link>
              , your name, email address, subject, and message are delivered via Resend so I can
              reply to your inquiry. The form uses Cloudflare Turnstile to prevent automated spam.
              Contact details are used solely to respond to your message and are not sold or shared
              for marketing.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.15] text-text-main">
              External links and optional support
            </h2>
            <p>
              This portfolio links to external services including GitHub, LinkedIn, companion
              browser tools on subdomains of jono-rams.work, and an optional{' '}
              <a
                href={GUMROAD_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-accent hover:text-accent-hover transition-colors duration-200 underline underline-offset-4"
              >
                <span>Gumroad support page</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              . Payments and checkout information on Gumroad are handled directly by Gumroad under
              its own privacy policy.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.15] text-text-main">
              Contact
            </h2>
            <p>
              If you have questions about this policy or wish to request deletion of a message you
              submitted, email{' '}
              <a
                href="mailto:jonathan@jono-rams.work"
                className="text-accent hover:text-accent-hover transition-colors duration-200 underline underline-offset-4"
              >
                jonathan@jono-rams.work
              </a>{' '}
              or use the{' '}
              <Link
                href="/contact"
                className="text-accent hover:text-accent-hover transition-colors duration-200 underline underline-offset-4"
              >
                contact form
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
