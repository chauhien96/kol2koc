import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-sans',
  display: 'swap',
});

const siteUrl = 'https://kol2koc.vn';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Kol2Koc — Nền tảng booking KOL & Influencer',
    template: '%s | Kol2Koc',
  },
  description:
    'Kol2Koc kết nối brand với KOL/Influencer đã xác thực số liệu. Tìm kiếm, so sánh và booking influencer phù hợp cho chiến dịch của bạn.',
  keywords: ['booking KOL', 'influencer marketing', 'KOC', 'thuê KOL', 'tìm influencer Việt Nam'],
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: siteUrl,
    siteName: 'Kol2Koc',
    title: 'Kol2Koc — Nền tảng booking KOL & Influencer',
    description:
      'Tìm kiếm, so sánh và booking KOL/Influencer đã xác thực số liệu thực tế cho chiến dịch của bạn.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kol2Koc — Nền tảng booking KOL & Influencer',
    description:
      'Tìm kiếm, so sánh và booking KOL/Influencer đã xác thực số liệu thực tế cho chiến dịch của bạn.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={inter.variable}>
      <body className="bg-paper font-sans text-ink-900 antialiased">{children}</body>
    </html>
  );
}
