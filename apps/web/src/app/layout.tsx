import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/Providers'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'AI Freight Manager | TMS + CRM dla spedycji',
  description: 'AI-powered TMS i CRM dla małych biur spedycyjnych. Automatyzuj dispatch, optymalizuj marże, zarządzaj flotą.',
  keywords: ['TMS', 'CRM', 'spedycja', 'transport', 'logistyka', 'AI', 'dispatch', 'flota'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}