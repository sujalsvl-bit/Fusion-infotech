import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { LocalBusinessSchema } from "@/components/LocalBusinessSchema";
import { seoMeta, SITE_URL, company } from "@/content/site-content";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2D3A49",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: seoMeta.home.title,
  description: seoMeta.home.description,
  keywords: [
    "OFC contractor Surat",
    "telecom infrastructure company Gujarat",
    "FTTH installation",
    "HDD contractor",
    "fiber maintenance",
    "Fusion Infotech",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: company.name,
    title: seoMeta.home.title,
    description: seoMeta.home.description,
    url: SITE_URL,
    images: [
      {
        url: "/images/og-logo.png",
        width: 512,
        height: 512,
        alt: `${company.name} logo`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: seoMeta.home.title,
    description: seoMeta.home.description,
    images: ["/images/og-logo.png"],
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#1D2733] text-ink-dark selection:bg-cyan-fiber/25">
        <LocalBusinessSchema />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-sm focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="w-full min-w-0 bg-surface-light overflow-x-clip">
          {children}
        </main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
