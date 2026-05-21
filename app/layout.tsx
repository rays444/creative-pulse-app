import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: "Africa's Creative Pulse | Creative Pulse Agency",
  description:
    "Campaign portfolio for the Department of Creative Arts, Theatre, Film and Media Studies — Kenyatta University",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="grain" />
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
