import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { site } from "@/data/site";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "La Signature | Nettoyage premium à Beaucaire",
    template: "%s | La Signature",
  },
  description:
    "Entreprise de nettoyage premium à Beaucaire 30300 pour professionnels et particuliers. Nettoyage intérieur, fin de location, post-chantier et entretien régulier.",
  keywords: [
    "nettoyage Beaucaire",
    "entreprise de nettoyage Beaucaire",
    "nettoyage professionnel Beaucaire",
    "nettoyage fin de location Beaucaire",
    "nettoyage post chantier Beaucaire",
  ],
  openGraph: {
    title: "La Signature",
    description:
      "Nettoyage premium à Beaucaire et dans un rayon de 50 km pour professionnels et particuliers.",
    locale: "fr_FR",
    siteName: "La Signature",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    languages: {
      "fr-FR": "/",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "CleaningService",
    name: site.name,
    description: site.description,
    areaServed: site.serviceRadius,
    email: site.email,
    telephone: site.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Beaucaire",
      postalCode: "30300",
      addressCountry: "FR",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phoneDisplay,
      contactType: "customer service",
      availableLanguage: ["French"],
    },
  };

  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen bg-[#050505] text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <div className="relative flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <WhatsAppFloat />
        </div>
      </body>
    </html>
  );
}
