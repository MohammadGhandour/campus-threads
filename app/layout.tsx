import { Geist, Geist_Mono, IBM_Plex_Sans } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";

const ibmPlexSans = IBM_Plex_Sans({ subsets: ['latin'], variable: '--font-sans' })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: {
    default: 'Campus Threads | Custom University Apparel',
    template: '%s | Campus Threads',
  },
  description: 'Design and shop custom hoodies, tees, caps, and accessories. Express your unique style with AI-powered design tools.',
  keywords: ['university apparel', 'custom clothing', 'student fashion', 'AI design', 'hoodies', 'tees', 'caps'],
  authors: [{ name: 'Campus Threads' }],
  creator: 'Campus Threads',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Campus Threads',
    title: 'Campus Threads | Custom University Apparel',
    description: 'Design and shop custom hoodies, tees, caps, and accessories.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Campus Threads | Custom University Apparel',
    description: 'Design and shop custom hoodies, tees, caps, and accessories.',
  },
}

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", ibmPlexSans.variable)}
    >
      <body>
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
