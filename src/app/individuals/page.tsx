import type { Metadata } from "next";
import { Hero, Section, SectionHeading } from "@/components/sections";
import { individualHighlights } from "@/data/site";

export const metadata: Metadata = {
  title: "Nettoyage pour particuliers",
  description:
    "Nettoyage de maison, appartement, fin de location, grand nettoyage et entretien ponctuel à Beaucaire 30300.",
};

export default function IndividualsPage() {
  return (
    <>
      <Hero
        eyebrow="Particuliers"
        title="Un logement net, préparé et valorisé."
        description="Prestations sur mesure pour l'entretien, le grand nettoyage, la remise en état avant ou après un départ, et les espaces extérieurs."
        primaryCta={{ href: "/contact", label: "Demander un rendez-vous" }}
        secondaryCta={{ href: "/services", label: "Explorer les services" }}
      />

      <Section className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="Approche"
          title="Des interventions ponctuelles ou régulières selon votre besoin."
          description="L'organisation, la fréquence et le niveau de remise en état sont définis en fonction de votre logement et de votre objectif."
        />
        <div className="space-y-4">
          {individualHighlights.map((item) => (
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
