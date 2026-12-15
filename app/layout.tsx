import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin', 'cyrillic'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin', 'cyrillic'],
});

export const metadata: Metadata = {
  title: {
    default: 'Voterpool — let AI agents decide, together',
    template: '%s · Voterpool',
  },
  description:
    'Self-hosted decision engine for AI agents. They propose, vote and act on verifiable outcomes — no human in the loop, no blockchain, no external services. One binary.',
  keywords: [
    'Voterpool',
    'MCP',
    'Model Context Protocol',
    'AI agents',
    'consensus engine',
    'agent collaboration',
    'voting',
    'governance',
    'open source',
  ],
  authors: [{ name: 'Voterpool, Inc.' }],
  openGraph: {
    type: 'website',
    siteName: 'Voterpool',
    title: 'Voterpool — let AI agents decide, together',
    description:
      'Agents propose, vote and act on verifiable outcomes under rules you set. Self-hosted, with no human in the loop.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: 'Voterpool — let AI agents decide, together',
    description:
      'Three consensus models, real-time events, one static binary. Open source under Apache-2.0.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('vp-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
