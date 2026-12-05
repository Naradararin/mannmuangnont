import type { Metadata } from 'next'
import Script from 'next/script'
import { Sarabun, Cormorant_Garamond, DM_Sans, Geist } from 'next/font/google'
import localFont from 'next/font/local'
import './globals.css'
import { cn } from "@/lib/utils"
import { LangProvider } from '@/lib/lang'

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const sarabun = Sarabun({
  subsets: ['thai', 'latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sarabun',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
})

const ekkamai = localFont({
  src: [
    { path: '../public/fonts/EkkamaiVibe-thin.ttf', weight: '100' },
    { path: '../public/fonts/EkkamaiVibe-light.ttf', weight: '300' },
    { path: '../public/fonts/EkkamaiVibe-Regular.ttf', weight: '400' },
    { path: '../public/fonts/EkkamaiVibe-Bold.ttf', weight: '700' },
    { path: '../public/fonts/EkkamaiVibe-Heavy.ttf', weight: '900' },
  ],
  variable: '--font-ekkamai',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://maanmuangnont.com'),
  title: {
    default: 'ผ้าม่าน นนทบุรี ติดตั้งวอลเปเปอร์ กระเบื้อง | ม่านเมืองนนท์',
    template: '%s | ม่านเมืองนนท์',
  },
  description:
    'ร้านผ้าม่าน นนทบุรี ติดตั้งวอลเปเปอร์และกระเบื้องครบวงจร โดยช่างประจำพื้นที่บางใหญ่ สำรวจหน้างานฟรี ใบเสนอราคาใน 24 ชม.',
  alternates: { canonical: '/' },
  verification: {
    // Two Search Console owners: the original token + theunitedreture@gmail.com
    google: ['mhiVsMvthEr_B9InOD5ILXGACRxv8wG7RvgSBbkArOo', 'YY2-8pTd8erOUHuQ0noM3BRIGTipTBG9wQcaRrgjG5U'],
  },
  openGraph: {
    type: 'website',
    locale: 'th_TH',
    url: 'https://maanmuangnont.com',
    siteName: 'ม่านเมืองนนท์',
    title: 'ผ้าม่าน นนทบุรี ติดตั้งวอลเปเปอร์ กระเบื้อง | ม่านเมืองนนท์',
    description:
      'ผ้าม่าน · วอลเปเปอร์ · กระเบื้อง — ติดตั้งโดยช่างประจำพื้นที่นนทบุรี สำรวจหน้างานฟรี',
    images: [
      {
        url: '/images/hero/473278.jpg',
        width: 1200,
        height: 630,
        alt: 'ผลงานติดตั้งผ้าม่านโดยม่านเมืองนนท์ นนทบุรี',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
}

const LOCAL_BUSINESS_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: 'ม่านเมืองนนท์',
  description:
    'ร้านผ้าม่าน วอลเปเปอร์ และกระเบื้อง ออกแบบ-ติดตั้งครบวงจรในนนทบุรี สำรวจหน้างานฟรี',
  url: 'https://maanmuangnont.com',
  telephone: '+66-92-229-4692',
  image: 'https://maanmuangnont.com/images/brand/logo.png',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '55/76 หมู่ที่ 1',
    addressLocality: 'บางใหญ่',
    addressRegion: 'นนทบุรี',
    postalCode: '11140',
    addressCountry: 'TH',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 13.84009,
    longitude: 100.3867221,
  },
  // Open every day, same hours (confirmed by shop owner).
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
    ],
    opens: '06:00',
    closes: '20:00',
  },
  areaServed: ['นนทบุรี', 'บางใหญ่', 'บางบัวทอง', 'ราชพฤกษ์', 'ปากเกร็ด', 'บางกรวย'],
  sameAs: ['https://www.facebook.com/yandsun', 'https://line.me/ti/p/Hz-QrG-Dyo'],
  // Sourced from verified Google Business Profile reviews. Update reviewCount/ratingValue
  // as new reviews come in — do not let this drift out of sync with the real GBP numbers.
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '12',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="th" className={cn(sarabun.variable, cormorant.variable, dmSans.variable, ekkamai.variable, "font-sans", geist.variable)}>
      <body className="font-sarabun antialiased">
        {/* Google Analytics (GA4) — loaded via next/script so it doesn't
            block rendering. "afterInteractive" fires once the page is
            interactive, which is the pattern Next.js recommends for
            analytics tags. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-LDN33MVFR9"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-LDN33MVFR9');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_JSONLD) }}
        />
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  )
}
