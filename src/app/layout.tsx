import type { Metadata } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://commercialconnective.com.au"),
  title: {
    default: "Commercial Connective | Property Tools & Advisory",
    template: "%s | Commercial Connective",
  },
  description:
    "Free commercial property calculators and advisory tools for Australian landlords, tenants, and investors.",
  keywords: [
    "commercial property",
    "rent calculator",
    "CPI review",
    "investment yield",
    "Australia",
    "commercial lease",
  ],
  authors: [{ name: "Commercial Connective" }],
  openGraph: {
    title: "Commercial Connective | Property Tools & Advisory",
    description:
      "Free commercial property calculators and advisory tools for Australian landlords, tenants, and investors.",
    type: "website",
    locale: "en_AU",
    siteName: "Commercial Connective",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU">
      <body
        className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
