import React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, Cairo } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"], 
  variable: "--font-sans",
  display: "swap",
})

const cairo = Cairo({ 
  subsets: ["arabic", "latin"], 
  variable: "--font-arabic",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Khaled Issam | Mobile & Web Applications Developer",
  description:
    "Mobile and web developer building apps, web systems and websites. خالد عصام - مطور تطبيقات موبايل ومواقع ويب",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
      {
        url: "/favicon.ico",
        sizes: "any",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${cairo.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
