import type { Metadata } from 'next'
import { Inter, Montserrat, Open_Sans } from 'next/font/google'
import '@/styles/globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['400', '500', '600', '700', '800'],
})

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-opensans',
  weight: ['400', '500', '600', '700'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'FFI - Future Founders Institute | Startup Lab for School Students',
  description: 'Build the Startup Mindset. Lead Tomorrow\'s World. FFI brings real-world entrepreneurship workshops to school students across India. Learn from founders, driven by ideas.',
  keywords: 'entrepreneurship program school students, startup workshop India, FFI certificate, business skills teenagers',
  authors: [{ name: 'FFI Team' }],
  creator: 'Cookdin Pvt Ltd',
  publisher: 'Cookdin Pvt Ltd',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://futurefounders.cookdin.in',
    title: 'FFI - Future Founders Institute',
    description: 'Empowering school students with entrepreneurship skills and startup exposure',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'FFI - Future Founders Institute',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FFI - Future Founders Institute',
    description: 'Build the Startup Mindset. Lead Tomorrow\'s World.',
    images: ['/twitter-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#050816" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={`${montserrat.variable} ${openSans.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  )
}
