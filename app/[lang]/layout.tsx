import { Geist_Mono, Inter, Space_Grotesk } from "next/font/google"
import { notFound } from "next/navigation"

import "../globals.css"
import { isLocale, locales } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const spaceGroteskHeading = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata = {
  title: "Isabella Alvarado | Frontend Engineer",
  description:
    "Simple portfolio with resume data, selected work, and direct contact links.",
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ lang: string }>
}>) {
  const { lang } = await params

  if (!isLocale(lang)) {
    notFound()
  }

  return (
    <html
      lang={lang}
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable,
        spaceGroteskHeading.variable
      )}
    >
      <body className="min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  )
}
