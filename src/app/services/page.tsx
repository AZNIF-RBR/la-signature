import type { Metadata } from "next";
import { Hero, Section, SectionHeading } from "@/components/sections";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Services de nettoyage à Beaucaire",
  description:
    "Nettoyage intérieur, fin de location, avant état des lieux, post-chantier, entretien annuel et nettoyage extérieur à Beaucaire.",
};

export default function ServicesPage() {
  const interiorServices = services.slice(1, 5);
  const exteriorServices = services.slice(5);

  return (
    <>
      <Hero
        eyebrow="Prestations"
        title="Une collection de prestations pensées comme un service signature."
        description="Interventions premium pour le nettoyage intérieur et extérieur, avec une exécution soignée et une présentation nette jusque dans les détails."
        primaryCta={{ href: "/contact", label: "Parler de votre besoin" }}
        secondaryCta={{ href: "/area", label: "Voir la zone" }}
      />

      <Section>
        <SectionHeading
          eyebrow="Nettoyage intérieur"
          title="Des remises en état nettes, lisibles et rassurantes."
          description="Chaque prestation intérieure vise un rendu propre, précis et présentable, que ce soit pour un départ, une inspection ou un entretien régulier."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {interiorServices.map((service, index) => (
            <article
              key={service.title}
              className="gold-frame rounded-[2.15rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-8"
            >
              <p className="text-sm uppercase tracking-[0.28em] text-[#c7a24a]">
                0{index + 1}
              </p>
              <h2 className="mt-5 font-serif text-4xl text-white">
                {service.title}
              </h2>
              <p className="mt-4 text-lg leading-8 text-white/68">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="border-y border-white/10">
        <SectionHeading
          eyebrow="Nettoyage extérieur"
          title="Des extérieurs propres qui prolongent l&apos;image du lieu."
          description="Terrasses, zones d&apos;accès et demandes spécifiques sont traitées avec la même exigence de présentation."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            {exteriorServices.map((service, index) => (
              <article
                key={service.title}
                className="gold-frame rounded-[2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-8"
              >
                <p className="text-sm uppercase tracking-[0.28em] text-[#c7a24a]">
                  0{index + interiorServices.length + 1}
                </p>
                <h2 className="mt-5 font-serif text-4xl text-white">
                  {service.title}
                </h2>
                <p className="mt-4 text-lg leading-8 text-white/68">
                  {service.description}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-[2.2rem] border border-[#c7a24a]/20 bg-[radial-gradient(circle_at_top,rgba(242,212,138,0.12),rgba(0,0,0,0)_36%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-8">
            <p className="text-xs uppercase tracking-[0.42em] text-[#c7a24a]">
              Ligne de service
            </p>
            <p className="mt-8 font-serif text-4xl leading-tight text-white">
              Une prestation propre ne se voit pas seulement. Elle se ressent
              dans l&apos;impression générale du lieu.
            </p>
            <p className="mt-6 leading-8 text-white/65">
              Intérieur, extérieur, intervention ponctuelle ou entretien annuel:
              l&apos;approche reste sobre, élégante et orientée résultat.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
