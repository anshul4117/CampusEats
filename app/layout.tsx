import type React from "react"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import ClientLayout from "@/app/client-layout"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <title>CampusEats - Eats. Energize. Excel.</title>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><rect x='2' y='2' width='36' height='36' rx='8' ry='8' fill='%2322c55e' opacity='0.1' stroke='%2322c55e' strokeWidth='2'/><g fill='none' stroke='%2322c55e' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'><line x1='20' y1='28' x2='20' y2='10'/><line x1='12' y1='10' x2='12' y2='20'/><circle cx='12' cy='24' r='2' fill='%2322c55e'/><line x1='20' y1='8' x2='20' y2='22'/><circle cx='20' cy='26' r='2' fill='%2322c55e'/><line x1='28' y1='10' x2='28' y2='20'/><circle cx='28' cy='24' r='2' fill='%2322c55e'/></g></svg>"
        />
        <style>{`
          @supports (font-variation-settings: normal) {
            :root {
              font-family: 'Geist', sans-serif;
            }
          }
        `}</style>
      </head>
      <body className={`font-sans antialiased`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}

export const metadata = {
      generator: 'v0.app'
    };
