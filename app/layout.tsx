import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Instrument_Serif } from "next/font/google";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from "@vercel/speed-insights/next"
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";
import BackgroundStickers from "@/components/background-stickers";


const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "anuzx",
  description: "Focused on building robust backends & resilient systems",
  openGraph: {
    title: "anuzx",
    description: "Focused on building robust backends & resilient systems",
    url: "", // Update to your actual URL if different
    siteName: "anuzx",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "anuzx",
    description: "Focused on building robust backends & resilient systems",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>{/* 🛠 Important for dark mode */}
      <body
        className={`${instrumentSerif.className} page-surface antialiased transition-colors duration-300 [--pattern-fg:var(--color-neutral-200)]`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Analytics />
          <SpeedInsights />
          <BackgroundStickers />
          <Navbar />
          <main className="relative z-10 min-h-screen">{children}</main>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
