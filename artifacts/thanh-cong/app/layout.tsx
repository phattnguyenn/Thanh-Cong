import type { Metadata } from 'next'
import { Be_Vietnam_Pro, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PopupSystem from '@/components/PopupSystem'

const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-urbanist',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-sometype',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    template: '%s | Trung Tâm Lái Xe Thành Công',
    default: 'Trung Tâm Đào Tạo & Sát Hạch Lái Xe Thành Công — TP.HCM',
  },
  description:
    'Trung tâm đào tạo lái xe uy tín 15+ năm tại TP.HCM. Tỷ lệ đậu sát hạch trên 92%. Đào tạo hạng B tự động, B cơ khí, C1. Trụ sở chính: 1184 Nguyễn Văn Tạo, Hiệp Phước. Chi nhánh: 160 Nguyễn Văn Cừ, P. Cầu Ông Lãnh, TP. Hồ Chí Minh.',
  keywords: [
    'học lái xe TPHCM',
    'sát hạch GPLX',
    'bằng lái B1 B2 C1',
    'trung tâm Thành Công',
    'đào tạo lái xe Hiệp Phước',
    'học lái xe Cầu Ông Lãnh',
  ],
  openGraph: {
    title: 'Trung Tâm Đào Tạo & Sát Hạch Lái Xe Thành Công',
    description:
      'Trung tâm đào tạo lái xe uy tín 15+ năm tại TP.HCM. Tỷ lệ đậu sát hạch trên 92%.',
    type: 'website',
    locale: 'vi_VN',
    siteName: 'Trung Tâm Lái Xe Thành Công',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trung Tâm Đào Tạo & Sát Hạch Lái Xe Thành Công',
    description: 'Trung tâm đào tạo lái xe uy tín 15+ năm tại TP.HCM.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'DrivingSchool',
  name: 'Trung Tâm Đào Tạo và Sát Hạch Lái Xe Thành Công',
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: '1184 Nguyễn Văn Tạo, Ấp 31',
      addressLocality: 'Hiệp Phước',
      addressRegion: 'TP. Hồ Chí Minh',
      addressCountry: 'VN',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: '160 Nguyễn Văn Cừ',
      addressLocality: 'Phường Cầu Ông Lãnh',
      addressRegion: 'TP. Hồ Chí Minh',
      addressCountry: 'VN',
    },
  ],
  telephone: '+840867741919',
  email: 'dangkyhoc@trungtamthanhcong.vn',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '1200',
    bestRating: '5',
  },
  foundingDate: '2009-02-27',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg-primary text-text-muted font-body antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <PopupSystem />
      </body>
    </html>
  )
}
