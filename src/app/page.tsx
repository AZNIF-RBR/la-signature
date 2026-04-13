import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Hero, Section, SectionHeading } from "@/components/sections";
import { ServiceAreaMap } from "@/components/service-area-map";
import { services, site } from "@/data/site";

export default function HomePage() {
  const interiorServices = services.slice(1, 5);
  const exteriorServices = services.slice(5);

  return (
    <>
      <Hero
        eyebrow="Beaucaire 30300 • 50 km autour"
        title="Nettoyage premium pour lieux exigeants, professionnels comme particuliers."
        description="La Signature intervient avec une présentation sobre, un rendu soigné et un contact direct. Appartements, maisons, bureaux, commerces et remises en état sont traités avec le même niveau d'exigence."
        primaryCta={{ href: "/contact", label: "Demander un devis" }}
        secondaryCta={{ href: "/services", label: "Découvrir les prestations" }}
      />

      <Section>
        <SectionHeading
          eyebrow="L&apos;exigence du détail"
          title="Un rendu net, maîtrisé et discrètement luxueux."
          description="Chaque intervention est pensée pour laisser une impression immédiate de soin, de précision et de tenue. L'approche reste sobre, efficace et adaptée à la nature du lieu."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="gold-frame rounded-[2.2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-8">
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                "Finition soignée sur chaque surface",
                "Préparation avant état des lieux ou remise",
                "Nettoyage intérieur et extérieur sur demande",
                "Interventions ponctuelles ou annuelles",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-white/8 bg-black/40 p-5 text-white/72"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2.2rem] border border-[#c7a24a]/20 bg-[radial-gradient(circle_at_top,rgba(242,212,138,0.12),rgba(0,0,0,0)_40%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-8">
            <p className="text-xs uppercase tracking-[0.42em] text-[#c7a24a]">
              Positionnement
            </p>
            <p className="mt-8 font-serif text-4xl leading-tight text-white">
              Une présence premium pour les lieux qui doivent inspirer confiance
              dès le premier regard.
            </p>
            <p className="mt-6 leading-8 text-white/65">
              Interventions pour logements, bureaux, commerces et espaces
              extérieurs avec un niveau de présentation pensé pour la
              restitution, l&apos;accueil, la remise en état ou l&apos;entretien.
            </p>
          </div>
        </div>
      </Section>

      <Section className="border-y border-white/10">
        <SectionHeading
          eyebrow="Prestations"
          title="Des prestations claires, organisées comme une signature de service."
          description="Le site distingue le nettoyage intérieur et le nettoyage extérieur, avec des interventions précises et des demandes sur mesure."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <article className="gold-frame rounded-[2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-8">
            <p className="text-sm uppercase tracking-[0.32em] text-[#c7a24a]">
              Nettoyage intérieur
            </p>
            <div className="mt-8 space-y-4">
              {interiorServices.map((service) => (
                <div
                  key={service.title}
                  className="rounded-[1.5rem] border border-white/8 bg-black/35 p-5"
                >
                  <h3 className="font-serif text-3xl text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-white/65">{service.description}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="gold-frame rounded-[2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-8">
            <p className="text-sm uppercase tracking-[0.32em] text-[#c7a24a]">
              Nettoyage extérieur
            </p>
            <div className="mt-8 space-y-4">
              {exteriorServices.map((service) => (
                <div
                  key={service.title}
                  className="rounded-[1.5rem] border border-white/8 bg-black/35 p-5"
                >
                  <h3 className="font-serif text-3xl text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-white/65">{service.description}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Zone d'intervention"
          title="Un périmètre lisible, centré sur Beaucaire."
          description="Intervention dans un rayon de 50 km autour de Beaucaire, avec possibilité d'étendre le déplacement sur devis au-delà."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <ServiceAreaMap />
          <div className="space-y-4">
            {[
              "Base locale à Beaucaire pour garder un service fluide et réactif.",
              "Couverture directe de Beaucaire, Nîmes, Avignon, Arles et des communes voisines.",
              "Déplacement possible au-delà du rayon principal selon volume et devis.",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] px-6 py-6 text-white/72"
              >
                {item}
              </div>
            ))}
            <div className="rounded-[1.8rem] border border-[#c7a24a]/20 bg-[radial-gradient(circle_at_top,rgba(242,212,138,0.12),rgba(0,0,0,0)_42%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-8">
              <p className="text-xs uppercase tracking-[0.38em] text-[#c7a24a]">
                Vérification rapide
              </p>
              <p className="mt-4 font-serif text-3xl text-white">
                Une adresse à confirmer ?
              </p>
              <p className="mt-4 leading-8 text-white/65">
                Envoyez simplement votre commune et le type de lieu. La réponse
                peut être donnée rapidement par téléphone ou WhatsApp.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center justify-center rounded-full bg-[#c7a24a] px-5 py-3 text-sm font-medium text-black transition hover:bg-[#f2d48a]"
                >
                  Appeler
                </a>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/12 px-5 py-3 text-sm font-medium text-white transition hover:border-[#c7a24a]/60 hover:text-[#f2d48a]"
                >
                  Ouvrir WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="gold-frame rounded-[2.4rem] bg-[linear-gradient(135deg,rgba(199,162,74,0.14),rgba(255,255,255,0.03))] p-8 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#c7a24a]">
                Contact
              </p>
              <h2 className="mt-4 max-w-3xl font-serif text-4xl text-white sm:text-5xl">
                Un contact simple, direct et visible à tout moment.
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-white/70">
                Téléphone, email et WhatsApp restent accessibles en permanence.
                Le formulaire ci-contre permet de préparer une demande complète
                et exploitable dès le premier échange.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.6rem] border border-white/10 bg-black/25 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#c7a24a]">
                    Contact
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-3 block break-all text-lg text-white/80"
                  >
                    {site.email}
                  </a>
                </div>
                <div className="rounded-[1.6rem] border border-white/10 bg-black/25 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#c7a24a]">
                    Téléphone
                  </p>
                  <a
                    href={site.phoneHref}
                    className="mt-3 block font-serif text-3xl text-white"
                  >
                    {site.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#c7a24a] px-6 py-3 text-sm font-medium text-black transition hover:bg-[#f2d48a]"
                >
                  Ouvrir WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/12 px-6 py-3 text-sm font-medium text-white transition hover:border-[#c7a24a]/60 hover:text-[#f2d48a]"
                >
                  Voir la page contact
                </Link>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
