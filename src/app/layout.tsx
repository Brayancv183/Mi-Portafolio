import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { SkipToContent } from "@/components/SkipToContent";
import LightRays from "@/components/LightRays";
import { SettingsProvider } from "@/contexts/SettingsContext";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const SITE_URL = "https://brayanchaux.dev";

export const metadata: Metadata = {
  title: "Brayan Chaux | Ingeniero de Software",
  description:
    "Portafolio profesional de Brayan Chaux - Estudiante de Ingenieria de Software, desarrollador fullstack. Creador de Al Son del Huila.",
  keywords: [
    "Brayan Chaux",
    "desarrollador",
    "ingeniero de software",
    "portfolio",
    "fullstack",
    "React",
    "Next.js",
    "Neiva",
    "Huila",
  ],
  authors: [{ name: "Brayan Chaux" }],
  creator: "Brayan Chaux",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: SITE_URL,
    siteName: "Brayan Chaux - Portfolio",
    title: "Brayan Chaux | Ingeniero de Software",
    description:
      "Portafolio profesional de Brayan Chaux - Estudiante de Ingenieria de Software, desarrollador fullstack. Creador de Al Son del Huila.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Brayan Chaux - Ingeniero de Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brayan Chaux | Ingeniero de Software",
    description:
      "Portafolio profesional de Brayan Chaux - Estudiante de Ingenieria de Software, desarrollador fullstack.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Brayan Chaux",
  jobTitle: "Estudiante de Ingenieria de Software & Desarrollador Fullstack",
  url: SITE_URL,
  sameAs: [
    "https://github.com/Brayancv183",
    "https://linkedin.com/in/brayan-chaux-villarreal-16166a416",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Neiva",
    addressRegion: "Huila",
    addressCountry: "CO",
  },
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Laravel",
    "Flutter",
    "Fullstack Development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-black">
        <SettingsProvider>
          <SmoothScroll>
            <SkipToContent />
            <ScrollProgress />
            
            {/* LightRays Background Global */}
            <div className="fixed inset-0 z-0 pointer-events-none">
              <LightRays
                raysOrigin="top-center"
                raysColor="#ffffff"
                raysSpeed={0.3}
                lightSpread={0.4}
                rayLength={1.2}
                followMouse={true}
                mouseInfluence={0.08}
                pulsating={false}
                fadeDistance={1.0}
                saturation={0.6}
              />
            </div>

            <Navbar />
            <main id="main-content" className="flex-1 relative z-10">{children}</main>
            <Footer />
            <BackToTop />
          </SmoothScroll>
        </SettingsProvider>
      </body>
    </html>
  );
}
