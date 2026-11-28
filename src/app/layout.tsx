import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nakhla — Dubai’s Finest Date Palms",
  description:
    "Premium date palm trees cultivated, curated and delivered across Dubai and the UAE. Hand-selected Phoenix dactylifera specimens for private villas, estates, resorts and public landscapes.",
  keywords: [
    "date palm trees",
    "Dubai date palms",
    "Phoenix dactylifera",
    "palm nursery Dubai",
    "luxury landscaping UAE",
    "Medjool palms",
  ],
  authors: [{ name: "Nakhla Date Palm House" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Nakhla — Dubai’s Finest Date Palms",
    description:
      "Premium date palm trees cultivated, curated and delivered across Dubai and the UAE.",
    type: "website",
    locale: "en_AE",
    siteName: "Nakhla Date Palm House",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nakhla — Dubai’s Finest Date Palms",
    description:
      "Premium date palm trees cultivated, curated and delivered across Dubai and the UAE.",
  },
};

export const viewport: Viewport = {
  themeColor: "#123D2A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${manrope.variable} antialiased bg-background text-foreground font-sans`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
