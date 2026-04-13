import type { Metadata } from "next";
import { Hero, Section, SectionHeading } from "@/components/sections";
import { professionalHighlights } from "@/data/site";

export const metadata: Metadata = {
  title: "Nettoyage pour professionnels",
  description:
    "Services de nettoyage pour bureaux, commerces, locations et espaces professionnels à Beaucaire et alentours.",
};

export default function ProfessionalsPage() {
  return (
    <>
      <Hero
        eyebrow="Professionnels"
        title="Des locaux propres qui renforcent votre image."
        description="La Signature intervient auprès des entreprises, commerces et gestionnaires de biens avec une approche fiable, discrète et qualitative."
        primaryCta={{ href: "/contact", label: "Obtenir un devis" }}
        secondaryCta={{ href: "/services", label: "Voir les prestations" }}
      />

      <Section className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="Usage"
          title="Une offre adaptée aux contraintes terrain."
          description="Préparation avant ouverture, entretien régulier, remise en état entre deux occupations ou nettoyage avant visite et inspection."
        />
        <div className="space-y-4">
          {professionalHighlights.map((item) => (
            <div
              key={item}
              className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 text-white/75"
            >
              {item}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
