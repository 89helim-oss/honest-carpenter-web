import './globals.css';
import SITE from '@/site.config';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { siteGraph } from '@/lib/schema';
import { DEFAULT_OG } from '@/lib/meta';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | 서울·경기 ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  keywords: ['반셀프 인테리어', '목수팀', '합판 인테리어', '다찌 제작', '방음 시공', '상업공간 인테리어', '서울 경기 인테리어'],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: { siteName: SITE.name, locale: 'ko_KR', type: 'website', images: [DEFAULT_OG] },
  twitter: { card: 'summary_large_image' },
  verification: {
    google: SITE.verification.google || undefined,
    other: SITE.verification.naver ? { 'naver-site-verification': SITE.verification.naver } : undefined,
  },
  formatDetection: { telephone: false },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#f5f0e6' };

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css"
        />
      </head>
      <body>
        <a className="skip" href="#main">본문 바로가기</a>
        <JsonLd data={siteGraph()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
