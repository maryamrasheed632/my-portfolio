import './globals.css'
import type { ReactNode } from 'react'


import Header from '@/components/header'
import Footer from '@/components/footer'

export const metadata = {
  title: 'My Portfolio',
  description: 'Portfolio built with Next.js 15, Tailwind & TypeScript'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  )
}