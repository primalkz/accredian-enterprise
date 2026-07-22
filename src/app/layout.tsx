import type { Metadata } from "next";
import { Hanken_Grotesk, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

// Editorial grotesk pairing: Schibsted carries the display voice, Hanken
// carries body and UI. Both variable; hierarchy comes from weight and
// size, never from a third family.
const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Accredian Enterprise | Corporate training that shows its numbers",
  description:
    "Corporate training programs in Leadership, Tech & Data, Fintech, Product, Operations and Generative AI. 10,000+ professionals trained across 200+ sessions.",
  openGraph: {
    title: "Accredian Enterprise",
    description:
      "Corporate training in Leadership, Tech & Data, Fintech, Product, Operations and Generative AI, from the team behind India's top institute-partnered programs.",
    url: "https://enterprise.accredian.com",
    siteName: "Accredian Enterprise",
    type: "website",
    images: [{ url: "/img/corporate-big-hero-v4.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Accredian Enterprise",
    description:
      "Corporate training that shows its numbers: 10,000+ professionals trained across 200+ sessions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${schibsted.variable} ${hanken.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
