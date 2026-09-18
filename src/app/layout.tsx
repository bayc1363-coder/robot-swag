import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google"

import { SiteShell } from "@/components/layout/site-shell"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: {
    default: "Robot Swag — Fashion for machines entering human spaces",
    template: "%s · Robot Swag",
  },
  description:
    "Robot-worn fashion and accessories for humanoid machines entering human spaces. Fun, sharp, slightly futuristic.",
  icons: { icon: "/logo.svg" },
}
export const viewport: Viewport = {
  themeColor: "#07080C",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${space.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  )
}