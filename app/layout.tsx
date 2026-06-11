import type { Metadata } from "next";
import { Geist, Bebas_Neue } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-geist",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: 'MSI Vector 16 HX AI — Power Engineered for What\'s Next',
  description: 'Intel Core Ultra 9 · RTX 5080 · 64GB RAM · 2TB SSD. The MSI Vector 16 HX AI redefines laptop performance for creators, gamers, engineers, and AI workloads.',
  openGraph: {
    title: 'MSI Vector 16 HX AI',
    description: 'Desktop-class power in a 16-inch platform.',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MSI Vector 16 HX AI',
    description: 'Power engineered for what\'s next.',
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
      className={`${geist.variable} ${bebasNeue.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#050505] text-white/90">
        {children}
      </body>
    </html>
  );
}
