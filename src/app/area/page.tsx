import type { Metadata } from "next";
import { Hero, Section, SectionHeading } from "@/components/sections";
import { ServiceAreaMap } from "@/components/service-area-map";
import { nearbyAreas, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Zone d'intervention",
  description:
    "Entreprise de nettoyage basée à Beaucaire 30300 avec intervention dans un rayon de 50 km et déplacements complémentaires sur demande.",
};

export default function AreaPage() {
  return (
    <>
      <Hero
        eyebrow="Zone d'intervention"
        title="Une couverture locale maîtrisée, avec extension possible sur devis."
        description="La Signature se déplace principalement autour de Beaucaire pour garder un service fluide, réactif et simple à organiser."
        primaryCta={{ href: "/contact", label: "Vérifier ma zone" }}
        secondaryCta={{ href: "/services", label: "Voir les services" }}
      />

      <Section>
        <SectionHeading
          eyebrow="Couverture"
          title="Beaucaire, Nîmes, Avignon, Arles et 50 km autour."
          description={`Basée à ${site.location}, La Signature couvre en priorité les principales communes autour de Beaucaire, avec extension possible au-delà sur devis.`}
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <ServiceAreaMap />

          <div className="grid gap-4 sm:grid-cols-2">
            {nearbyAreas.map((area) => (
              <div
                key={area}
                className="gold-frame rounded-[1.7rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] px-6 py-6 text-center font-serif text-2xl text-white"
              >
                {area}
              </div>
            ))}
          </div>

          <div className="rounded-[2.2rem] border border-[#c7a24a]/20 bg-[radial-gradient(circle_at_top,rgba(242,212,138,0.12),rgba(0,0,0,0)_36%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-8 lg:col-span-2">
            <p className="text-xs uppercase tracking-[0.42em] text-[#c7a24a]">
              Mobilité
            </p>
            <p className="mt-8 font-serif text-4xl leading-tight text-white">
              Une base locale pour intervenir avec plus de souplesse et de
              réactivité.
            </p>
            <p className="mt-6 leading-8 text-white/65">
              Si votre adresse se situe au-delà du périmètre principal, une
              intervention reste possible sur devis selon la demande, le volume
              et le délai souhaité.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
