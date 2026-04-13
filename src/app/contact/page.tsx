import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Hero, Section, SectionHeading } from "@/components/sections";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact et devis",
  description:
    "Contactez La Signature à Beaucaire par WhatsApp, téléphone ou email pour un devis de nettoyage professionnel ou particulier.",
};

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Contact"
        title="Un contact direct, sobre et rapide à activer."
        description="WhatsApp reste le canal privilégié pour les demandes de devis. Téléphone et email restent disponibles pour un premier échange."
        primaryCta={{ href: site.whatsappHref, label: "Ouvrir WhatsApp" }}
        secondaryCta={{ href: site.phoneHref, label: "Appeler" }}
      />

      <Section className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading
            eyebrow="Coordonnées"
            title="Expliquez le lieu, le besoin et le niveau d'urgence."
            description="Pour accélérer le devis, indiquez la commune, la surface approximative, la fréquence souhaitée et le type de nettoyage attendu."
          />
          <div className="mt-10 space-y-4 text-white/72">
            <div className="gold-frame rounded-[1.7rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-[#c7a24a]">
                Téléphone
              </p>
              <a
                href={site.phoneHref}
                className="mt-4 block font-serif text-3xl text-white"
              >
                {site.phoneDisplay}
              </a>
            </div>
            <div className="gold-frame rounded-[1.7rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-[#c7a24a]">
                Email
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-4 block break-all text-lg text-white"
              >
                {site.email}
              </a>
            </div>
            <div className="gold-frame rounded-[1.7rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-[#c7a24a]">
                Zone
              </p>
              <p className="mt-4 text-lg text-white">
                {site.location} et {site.serviceRadius}
              </p>
            </div>
          </div>
        </div>

        <ContactForm />
      </Section>
    </>
  );
}
