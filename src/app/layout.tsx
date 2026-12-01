import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Libre_Baskerville, Manrope } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

/* Display face — used only on the home hero headline. */
const baskerville = Libre_Baskerville({
  variable: "--font-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  alternates: {
    canonical: "/",
  },
  title: "The Palm Trees — Dubai’s Finest Date Palms",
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
  authors: [{ name: "The Palm Trees" }],
  icons: {
    icon: [{ url: "/logo.webp", type: "image/webp" }],
  },
  openGraph: {
    title: "The Palm Trees – Dubai’s Finest Date Palms",
    description:
      "Premium date palm trees cultivated, curated and delivered across Dubai and the UAE.",
    url: SITE.url,
    type: "website",
    locale: "en_AE",
    siteName: "The Palm Trees",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Palm Trees — Dubai’s Finest Date Palms",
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
        className={`${cormorant.variable} ${baskerville.variable} ${manrope.variable} antialiased bg-background text-foreground font-sans`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
