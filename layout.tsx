import type { Metadata } from 'next'
import { Cormorant_Garamond, Outfit } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-serif',
})

const outfit = Outfit({
  weight: ['300', '400', '500'],
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'CardCost — Paper vs Flax NFC Business Card Calculator',
  description:
    'Calculate exactly how much your team spends on paper business cards and see how switching to Flax NFC cards reshapes that cost forever.',
  keywords: ['business card calculator', 'NFC card', 'Flax card', 'paper vs digital'],
  openGraph: {
    title: 'CardCost — Paper vs Flax NFC Calculator',
    description: 'See your exact savings in 30 seconds. No signup required.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  )
}
