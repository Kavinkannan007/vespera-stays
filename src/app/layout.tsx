import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://vespera-stays.vercel.app"
  ),
  title: "Vespera Stays | Boutique Coastal Sanctuary in Mahabalipuram, Tamil Nadu",
  description:
    "Quiet luxury along the Coromandel Coast. Explore sunlit suites, private courtyard villas, thermal spa rituals, and instant direct booking at Vespera Stays in Mahabalipuram, Tamil Nadu.",
  keywords: [
    "Vespera Stays",
    "boutique hotel Tamil Nadu",
    "Mahabalipuram luxury resort",
    "ECR boutique stay",
    "direct hotel booking India",
    "garden villas Tamil Nadu",
    "Bay of Bengal suites",
  ],
  openGraph: {
    title: "Vespera Stays | Boutique Coastal Sanctuary · Tamil Nadu",
    description:
      "Quiet luxury, thoughtfully reserved. Direct reservations for architectural suites, garden villas, and coastal penthouses in Mahabalipuram.",
    type: "website",
    locale: "en_IN",
    siteName: "Vespera Stays",
    images: [
      {
        url: "/images/hero-courtyard.jpg",
        width: 1400,
        height: 900,
        alt: "Vespera Stays architectural courtyard and serene lounge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vespera Stays | Boutique Coastal Sanctuary",
    description:
      "Quiet luxury, thoughtfully reserved. Reserve sunlit suites and private garden villas directly.",
    images: ["/images/hero-courtyard.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#FAF9F6] text-[#1A2024] antialiased selection:bg-[#1E3A4C] selection:text-white">
        {children}
      </body>
    </html>
  );
}
