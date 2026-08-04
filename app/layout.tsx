import type { Metadata } from 'next'
import { Outfit, Merriweather } from 'next/font/google'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-sans',
})

const merriweather = Merriweather({
  weight: ['300', '400', '700'],
  subsets: ['latin'],
  variable: '--font-serif',
})

export const metadata: Metadata = {
  title: 'Liliana Atho - Your Global Bridge to Solutions',
  description: 'A conglomerate of service-driven companies committed to delivering high-quality, convenient, efficient, and value-for-money solutions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${outfit.variable} ${merriweather.variable} font-sans bg-background text-foreground`}>
        {children}
      </body>
    </html>
  )
}
