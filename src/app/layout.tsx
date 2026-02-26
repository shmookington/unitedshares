import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/whatsapp-button";
import CookieConsent from "@/components/cookie-consent";
import AnalyticsScripts from "@/components/analytics";


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "United Shares | Real Estate & Investments",
  description: "Vertically integrated real estate development, brokerage, and investment solutions. 12+ years, 41+ team members, 14+ active projects worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <AnalyticsScripts />
      <body
        className={`${inter.variable} ${playfairDisplay.variable} antialiased bg-white text-navy font-sans`}
      >
        {children}

        <WhatsAppButton />
        <CookieConsent />
      </body>
    </html>
  );
}
