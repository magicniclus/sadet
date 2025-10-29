import { Metadata } from 'next';

export interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  author: string;
  siteUrl: string;
  siteName: string;
  locale: string;
  type: string;
  image: string;
  twitterHandle?: string;
}

export const seoConfig: SEOConfig = {
  title: "SL Bâtiment - Gros Œuvre, Sol Dur & Plâtrerie en Île-de-France",
  description: "SL Bâtiment, entreprise spécialisée en gros œuvre, sols durs et plâtrerie. Devis gratuit en Île-de-France. Garantie décennale depuis 2018.",
  keywords: [
    "gros œuvre Île-de-France",
    "sol dur Paris",
    "plâtrerie région parisienne",
    "construction Île-de-France",
    "maçonnerie Paris",
    "carrelage Hauts-de-Seine",
    "cloisons Seine-Saint-Denis",
    "béton ciré Val-de-Marne",
    "chape Essonne",
    "devis gratuit",
    "SL Bâtiment",
    "travaux bâtiment",
    "garantie décennale",
    "entreprise SAS"
  ],
  author: "SL Bâtiment",
  siteUrl: "https://slbatiment.fr",
  siteName: "SL Bâtiment - Gros Œuvre & Plâtrerie",
  locale: "fr_FR",
  type: "website",
  image: "/og-image.jpg",
  twitterHandle: "@slbatiment"
};

export function generateMetadata(
  title?: string,
  description?: string,
  image?: string,
  url?: string
): Metadata {
  const metaTitle = title ? `${title} | ${seoConfig.siteName}` : seoConfig.title;
  const metaDescription = description || seoConfig.description;
  const metaImage = image || seoConfig.image;
  const metaUrl = url ? `${seoConfig.siteUrl}${url}` : seoConfig.siteUrl;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: seoConfig.keywords.join(', '),
    authors: [{ name: seoConfig.author }],
    creator: seoConfig.author,
    publisher: seoConfig.author,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(seoConfig.siteUrl),
    alternates: {
      canonical: metaUrl,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: metaUrl,
      siteName: seoConfig.siteName,
      images: [
        {
          url: metaImage,
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
      locale: seoConfig.locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: [metaImage],
      creator: seoConfig.twitterHandle,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: 'your-google-verification-code',
      yandex: 'your-yandex-verification-code',
      yahoo: 'your-yahoo-verification-code',
    },
  };
}

// Données structurées pour l'entreprise
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${seoConfig.siteUrl}#organization`,
  "name": "SL Bâtiment",
  "legalName": "Sadet Location",
  "url": seoConfig.siteUrl,
  "logo": `${seoConfig.siteUrl}/logo.png`,
  "image": `${seoConfig.siteUrl}/og-image.jpg`,
  "description": seoConfig.description,
  "founder": {
    "@type": "Person",
    "name": "Sadet Gundogdu"
  },
  "address": {
    "@type": "PostalAddress",
    "addressRegion": "Île-de-France",
    "addressCountry": "FR"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+33649096833",
    "contactType": "customer service",
    "email": "contact@slbatiment.fr",
    "availableLanguage": "French"
  },
  "areaServed": [
    {
      "@type": "AdministrativeArea",
      "name": "Paris"
    },
    {
      "@type": "AdministrativeArea", 
      "name": "Hauts-de-Seine"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Seine-Saint-Denis"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Val-de-Marne"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Seine-et-Marne"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Essonne"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Yvelines"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Val-d'Oise"
    }
  ],
  "serviceType": [
    "Gros œuvre",
    "Sol dur", 
    "Plâtrerie",
    "Construction",
    "Rénovation"
  ],
  "priceRange": "€€",
  "openingHours": "Mo-Fr 08:00-18:00",
  "sameAs": [
    `${seoConfig.siteUrl}`,
  ]
};

// Schema pour les services
export const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Construction Services",
  "provider": {
    "@id": `${seoConfig.siteUrl}#organization`
  },
  "areaServed": organizationSchema.areaServed,
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Services de construction",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Gros œuvre",
          "description": "Fondations, dalles béton, murs porteurs, cloisons, escaliers en béton"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service", 
          "name": "Sol dur",
          "description": "Pose de carrelage, béton ciré, chapes, ragréage"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service", 
          "name": "Plâtrerie",
          "description": "Pose de cloisons, doublages, plafonds suspendus, enduits de finition"
        }
      }
    ]
  }
};
