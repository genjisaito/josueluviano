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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Josue Luviano - Senior Software Engineer",
  description:
    "Portfolio of Josue Luviano, Senior Software Engineer specializing in scalable web applications, distributed systems, and AI-powered products.",
  generator: "Next.js",
  openGraph: {
    title: "Josue Luviano - Senior Software Engineer",
    description: "Scalable web platforms, distributed systems, and production AI engineering.",
    type: "website",
    images: [{ url: "/og.png", width: 1672, height: 939, alt: "Josue Luviano portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Josue Luviano - Senior Software Engineer",
    description: "Scalable web platforms, distributed systems, and production AI engineering.",
    images: ["/og.png"],
  },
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
