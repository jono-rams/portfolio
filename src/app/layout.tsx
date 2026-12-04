import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import Script from 'next/script';
import GAnalytics from '@/components/analytics/Analytics';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ADSENSE_CLIENT_ID, ADSENSE_SCRIPT_SRC } from '@/config/monetization';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const GA_TRACKING_ID = process.env.GA_TRACKING_ID;

const THEME_INIT_SCRIPT = `
  (function () {
    try {
      var saved = localStorage.getItem('theme');
      document.documentElement.dataset.theme = saved === 'light' ? 'light' : 'dark';
    } catch (e) {
      document.documentElement.dataset.theme = 'dark';
    }
  })();
`;

export const metadata: Metadata = {
  title: 'Jonathan Rampersad | Software Engineer',
  description: 'Software engineering portfolio and browser-first web utilities by Jonathan Rampersad.',
  other: {
    'google-adsense-account': ADSENSE_CLIENT_ID,
  },
};

/**
 * Root application layout providing global typography, default dark theme initialization,
 * navigation, footer, and analytics.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable}`}
    >
      <body className="bg-background text-text-main font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {GA_TRACKING_ID && <GAnalytics />}
        <div className="flex flex-col min-h-dvh">
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_TRACKING_ID}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
        <Script
          id="google-adsense"
          strategy="afterInteractive"
          src={ADSENSE_SCRIPT_SRC}
          crossOrigin="anonymous"
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
