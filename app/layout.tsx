import type { Metadata, Viewport } from 'next';
import { displayFont, codeFont } from '@/lib/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Omkar Dhakane — Full-Stack & Applied AI Engineer',
  description:
    'Portfolio of Omkar Dhakane (OmkarD09), Computer Engineering student in Mumbai building full-stack platforms, deterministic AI systems, and open-source developer tools.',
  authors: [{ name: 'Omkar Dhakane', url: 'https://github.com/OmkarD09' }],
  creator: 'Omkar Dhakane',
  keywords: [
    'Omkar Dhakane',
    'OmkarD09',
    'Full-Stack Engineer',
    'Applied AI',
    'Mumbai',
    'SwasthyaVaani',
    'Docket',
    'Resilify',
    'JanTrack Mumbai',
    'TrailScribe',
    'CashNudge',
    'OWASP Nest',
    'Accord Project APAP',
  ],
  openGraph: {
    title: 'Omkar Dhakane — Full-Stack & Applied AI Engineer',
    description:
      'Projects, hackathon achievements, leadership, and open-source contributions verified from Omkar Dhakane’s resumes and public GitHub repositories.',
    siteName: 'omkar.dev',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Omkar Dhakane — Full-Stack & Applied AI Engineer',
    description:
      'Full-stack platforms, deterministic AI systems, hackathons, and open-source contributions.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#0E0F10',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Omkar Dhakane',
    alternateName: 'OmkarD09',
    jobTitle: 'Computer Engineering Student & Full-Stack / AI Developer',
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: "MGM's College of Engineering and Technology, University of Mumbai",
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Navi Mumbai',
      addressRegion: 'MH',
      addressCountry: 'IN',
    },
    sameAs: [
      'https://github.com/OmkarD09',
      'https://linkedin.com/in/omkardhakane',
      'https://x.com/OmkarD09',
      'https://www.instagram.com/heyrakmo/',
    ],
  };

  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${codeFont.variable} dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-[100dvh] bg-carbon text-bone font-body antialiased selection:bg-lime selection:text-carbon">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-lime focus:text-carbon focus:font-semibold"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
