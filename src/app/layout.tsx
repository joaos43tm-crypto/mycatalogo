import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { createClient } from '@/utils/supabase/server'
import { Analytics } from '@vercel/analytics/next'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Catálogo Inteligente",
  description: "Faça seus pedidos pelo WhatsApp",
};

import { headers } from "next/headers";

import { ThemeProvider } from "@/components/ThemeProvider";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let storeTheme = 'teal'
  let adminTheme = 'teal'

  let currentTheme = 'teal'

  try {
    const headersList = await headers()
    const pathname = headersList.get('x-pathname') || ''
    const isAdmin = pathname.startsWith('/admin')

    const supabase = await createClient()
    const { data } = await supabase.from('settings').select('theme, admin_theme').limit(1).single()

    if (data) {
      storeTheme = data.theme || 'teal'
      adminTheme = data.admin_theme || 'teal'
      currentTheme = isAdmin ? adminTheme : storeTheme
    }
  } catch (e) {
    console.error('Error fetching theme', e)
  }

  return (
    <html
      lang="pt-BR"
      data-theme={currentTheme}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider storeTheme={storeTheme} adminTheme={adminTheme} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
