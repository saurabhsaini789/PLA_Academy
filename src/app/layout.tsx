import type { Metadata } from 'next';
import './globals.css';
import { SITE_URL, pageMetadata } from '@/lib/site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  ...pageMetadata(
    'Performance and Learning Academy',
    'Communication, interview and career skills, plus training and learning design. Yamunanagar and online.',
  ),
  metadataBase: new URL(SITE_URL),
  keywords: 'corporate performance, instructional design, career coaching, leadership development, sales enablement, Saurabh Saini, professional training',
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
