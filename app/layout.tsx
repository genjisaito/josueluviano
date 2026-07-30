import type React from "react"
import type { Metadata } from "next"
import { Outfit, Syne } from "next/font/google"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Josue Luviano - Senior Full-Stack Developer",
  description:
    "Portfolio of Josue Luviano, Senior Full-Stack Developer specializing in scalable web applications and AI-powered solutions.",
  generator: "Next.js",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${syne.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
