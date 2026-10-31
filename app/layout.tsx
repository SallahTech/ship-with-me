import type { Metadata } from "next"
import { IBM_Plex_Sans, IBM_Plex_Mono, Big_Shoulders_Stencil_Display } from "next/font/google"
import "./globals.css"

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
})

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
})

const stencil = Big_Shoulders_Stencil_Display({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-stencil",
  display: "swap",
})

export const metadata: Metadata = {
  title: "SallahTech — Ship With Me",
  description:
    "SallahTech: freelance software development for founders who need a working product, not a slide deck. React, Next.js, Node — built clean, shipped fast.",
  applicationName: "SallahTech",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`dark ${plexSans.variable} ${plexMono.variable} ${stencil.variable}`}>
      <body>{children}</body>
    </html>
  )
}
