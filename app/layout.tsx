import type { Metadata } from "next";
import "./globals.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import Script from "next/script";

export const metadata: Metadata = {
  title: "SL Batiment - Gros Œuvre, Sol Dur & Plâtrerie en Île-de-France",
  description: "SL Batiment, entreprise spécialisée en gros œuvre, sol dur et plâtrerie. Intervention en Île-de-France. Devis gratuit et expertise professionnelle pour tous vos projets de construction.",
  keywords: "gros œuvre Île-de-France, sol dur Paris, plâtrerie région parisienne, maçonnerie générale, construction bâtiment, artisan maçon, carrelage, béton ciré, cloisons placo, SL Batiment, devis gratuit, travaux construction, rénovation bâtiment",
  authors: [{ name: "SL Batiment" }],
  creator: "SL Batiment",
  publisher: "SL Batiment",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://slbatiment.fr"),
  alternates: {
    canonical: "https://slbatiment.fr",
  },
  openGraph: {
    title: "SL Batiment - Gros Œuvre, Sol Dur & Plâtrerie en Île-de-France",
    description: "SL Batiment, entreprise spécialisée en gros œuvre, sol dur et plâtrerie. Intervention en Île-de-France. Devis gratuit et expertise professionnelle.",
    url: "https://slbatiment.fr",
    siteName: "SL Batiment - Gros Œuvre & Plâtrerie",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SL Batiment - Gros Œuvre, Sol Dur & Plâtrerie en Île-de-France",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SL Batiment - Gros Œuvre, Sol Dur & Plâtrerie",
    description: "Entreprise en Île-de-France. Gros œuvre, sol dur, plâtrerie. Devis gratuit.",
    images: ["/og-image.jpg"],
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/icon.png" sizes="any" />
        <link rel="shortcut icon" href="/favicon.png" />
        
        {/* Google tag (gtag.js) - New */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=AW-11128083735" strategy="afterInteractive" />
        <Script id="google-analytics-new" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-11128083735');
          `}
        </Script>

      </head>
      <body className="antialiased" suppressHydrationWarning>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
