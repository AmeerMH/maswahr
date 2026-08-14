import './globals.css';
import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: 'مشوار · Mishwar — تأجير السيارات',
  description: 'منصّة تأجير السيارات في الأردن وفلسطين — احجز من أقرب معرض موثوق.',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // The document defaults to Arabic / RTL. The customer app may switch to
  // English / LTR at runtime from inside its own layout.
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
