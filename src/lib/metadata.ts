Berikut adalah contoh file metadata config yang lengkap dan production-ready untuk project ai-landing-page menggunakan Next.js 14 Metadata API:
```typescript
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: '%s | AI Landing Page',
    default: 'Selamat Datang',
  },
  description: 'Landing page untuk startup AI dengan harga dan daftar tunggu',
  keywords: ['AI', 'Startup', 'Landing Page', 'Harga', 'Daftar Tunggu'],
  openGraph: {
    title: 'AI Landing Page',
    description: 'Landing page untuk startup AI dengan harga dan daftar tunggu',
    url: 'https://ai-landing-page.com',
    siteName: 'AI Landing Page',
    images: [
      {
        url: 'https://ai-landing-page.com/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ai_landing_page',
    creator: '@ai_landing_page',
  },
  robots: {
    index: true,
    follow: true,
    maxImagePreview: 'large',
    maxVideoPreview: 'large',
  },
  alternates: [
    {
      lang: 'id',
      href: 'https://ai-landing-page.com',
    },
    {
      lang: 'en',
      href: 'https://ai-landing-page.com/en',
    },
  ],
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'AI Landing Page',
      url: 'https://ai-landing-page.com',
      logo: 'https://ai-landing-page.com/logo.png',
      sameAs: ['https://www.facebook.com/ai.landing.page', 'https://twitter.com/ai_landing_page'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'AI Landing Page',
      url: 'https://ai-landing-page.com',
      potentialAction: {
        '@type': 'JoinAction',
        name: 'Daftar Tunggu',
        target: 'https://ai-landing-page.com/waitlist',
      },
    },
  ],
};
```
Catatan:

* `title.template` digunakan untuk membuat template judul halaman yang dapat diisi dengan judul halaman yang sesuai.
* `openGraph.images` digunakan untuk menentukan gambar yang akan ditampilkan di media sosial ketika halaman dibagikan.
* `twitter.card` digunakan untuk menentukan jenis kartu yang akan ditampilkan di Twitter ketika halaman dibagikan.
* `robots.maxImagePreview` dan `robots.maxVideoPreview` digunakan untuk menentukan ukuran preview gambar dan video yang dapat ditampilkan di hasil pencarian.
* `alternates` digunakan untuk menentukan versi alternatif dari halaman yang sama dalam bahasa yang berbeda.
* `jsonLd` digunakan untuk menentukan struktur data yang dapat dibaca oleh mesin pencari dan lain-lain. Dalam contoh ini, kita menggunakan jenis `Organization` dan `WebSite` untuk menentukan informasi tentang startup dan halaman web.