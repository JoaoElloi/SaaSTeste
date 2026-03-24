import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FreelanceOS — Know Exactly What to Charge',
  description:
    'Calculate your ideal freelance rate and generate a client-ready contract in under 60 seconds.',
  keywords: ['freelance', 'pricing calculator', 'contract generator', 'freelancer tools'],
  openGraph: {
    title: 'FreelanceOS',
    description: 'Calculate your ideal freelance rate and generate a client-ready contract in seconds.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        {children}
      </body>
    </html>
  );
}
