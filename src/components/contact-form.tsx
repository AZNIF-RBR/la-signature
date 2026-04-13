"use client";

import { FormEvent, useState } from "react";
import { site } from "@/data/site";

const initialState = {
  name: "",
  company: "",
  phone: "",
  email: "",
  city: "",
  propertyType: "",
  service: "",
  surface: "",
  timeframe: "",
  message: "",
  consent: false,
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const lines = [
      "Bonjour La Signature,",
      "",
      `Nom: ${form.name}`,
      `Entreprise: ${form.company || "Non precise"}`,
      `Telephone: ${form.phone}`,
      `Email: ${form.email}`,
      `Commune: ${form.city || "Non precisee"}`,
      `Type de lieu: ${form.propertyType || "Non precise"}`,
      `Service souhaite: ${form.service || "A definir"}`,
      `Surface / volume: ${form.surface || "Non precise"}`,
      `Delai souhaite: ${form.timeframe || "A definir"}`,
      "",
      form.message,
    ];

    const href = `${site.whatsappHrefBase}${encodeURIComponent(
      lines.join("\n"),
    )}`;

    window.open(href, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setForm(initialState);
  };

  return (
    <div className="gold-frame rounded-[2.2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur sm:p-8">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.42em] text-[#c7a24a]">
          Demande de devis
        </p>
        <p className="mt-4 font-serif text-4xl text-white">
          Décrire le besoin avec précision.
        </p>
        <p className="mt-4 max-w-2xl text-white/62">
          Renseignez les éléments essentiels du lieu et de l&apos;intervention.
          Le bouton prépare ensuite la demande avec toutes les informations dans
          WhatsApp.
        </p>
      </div>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm text-white/70">Nom</span>
            <input
              name="name"
              required
              value={form.name}
              onChange={(event) =>
                setForm((current) => ({ ...current, name: event.target.value }))
              }
              className="w-full rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#c7a24a]"
              placeholder="Votre nom"
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm text-white/70">Entreprise</span>
            <input
              name="company"
              value={form.company}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  company: event.target.value,
                }))
              }
              className="w-full rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#c7a24a]"
              placeholder="Nom de société si besoin"
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm text-white/70">Téléphone</span>
            <input
              name="phone"
              required
              type="tel"
              value={form.phone}
              onChange={(event) =>
                setForm((current) => ({ ...current, phone: event.target.value }))
              }
              className="w-full rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#c7a24a]"
              placeholder="06 00 00 00 00"
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm text-white/70">Email</span>
            <input
              name="email"
              required
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm((current) => ({ ...current, email: event.target.value }))
              }
              className="w-full rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#c7a24a]"
              placeholder="vous@exemple.fr"
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm text-white/70">Commune</span>
            <input
              name="city"
              required
              value={form.city}
              onChange={(event) =>
                setForm((current) => ({ ...current, city: event.target.value }))
              }
              className="w-full rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#c7a24a]"
              placeholder="Beaucaire, Nîmes, Avignon..."
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm text-white/70">Type de lieu</span>
            <select
              name="propertyType"
              required
              value={form.propertyType}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  propertyType: event.target.value,
                }))
              }
              className="w-full rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-white outline-none transition focus:border-[#c7a24a]"
            >
              <option value="">Sélectionner</option>
              <option value="Appartement">Appartement</option>
              <option value="Maison">Maison</option>
              <option value="Bureau">Bureau</option>
              <option value="Commerce">Commerce</option>
              <option value="Location saisonnière">Location saisonnière</option>
              <option value="Autre">Autre</option>
            </select>
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm text-white/70">Prestation souhaitée</span>
            <select
              name="service"
              required
              value={form.service}
              onChange={(event) =>
                setForm((current) => ({ ...current, service: event.target.value }))
              }
              className="w-full rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-white outline-none transition focus:border-[#c7a24a]"
            >
              <option value="">Sélectionner</option>
              <option value="Nettoyage intérieur">Nettoyage intérieur</option>
              <option value="Après déménagement">Après déménagement</option>
              <option value="Préparation état des lieux">
                Préparation état des lieux
              </option>
              <option value="Fin de chantier">Fin de chantier</option>
              <option value="Entretien ponctuel ou annuel">
                Entretien ponctuel ou annuel
              </option>
              <option value="Terrasses et extérieurs">
                Terrasses et extérieurs
              </option>
              <option value="Prestation sur mesure">Prestation sur mesure</option>
            </select>
          </label>
          <label className="space-y-2">
            <span className="text-sm text-white/70">Surface / volume</span>
            <input
              name="surface"
              value={form.surface}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  surface: event.target.value,
                }))
              }
              className="w-full rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#c7a24a]"
              placeholder="Ex. 120 m², 4 pièces, terrasse 30 m²"
            />
          </label>
        </div>

        <label className="space-y-2">
          <span className="text-sm text-white/70">Délai souhaité</span>
          <input
            name="timeframe"
            value={form.timeframe}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                timeframe: event.target.value,
              }))
            }
            className="w-full rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#c7a24a]"
            placeholder="Urgent, cette semaine, date précise..."
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm text-white/70">Message</span>
          <textarea
            name="message"
            required
            rows={5}
            value={form.message}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                message: event.target.value,
              }))
            }
            className="w-full rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#c7a24a]"
            placeholder="Décrivez le besoin, les contraintes d'accès, la fréquence et toute information utile pour le devis."
          />
        </label>

        <label className="flex items-start gap-3 rounded-[1.4rem] border border-white/10 bg-black/25 px-4 py-4 text-sm text-white/68">
          <input
            name="consent"
            type="checkbox"
            required
            checked={form.consent}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                consent: event.target.checked,
              }))
            }
            className="mt-0.5 h-4 w-4 rounded border-white/20 bg-black/50 accent-[#c7a24a]"
          />
          <span>
            J&apos;accepte d&apos;être recontacté pour cette demande de devis.
          </span>
        </label>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-full bg-[#c7a24a] px-6 py-3 text-sm font-medium text-black transition hover:bg-[#f2d48a]"
        >
          Demander mon devis
        </button>
      </form>

      <p className="mt-4 text-sm text-white/55">
        Contact principal: WhatsApp. Vous pouvez aussi écrire à{" "}
        <a href={`mailto:${site.email}`} className="text-[#f2d48a]">
          {site.email}
        </a>
        .
      </p>

      {submitted ? (
        <p className="mt-3 text-sm text-[#f2d48a]">
          La demande a été préparée dans WhatsApp avec vos informations.
        </p>
      ) : null}
    </div>
  );
}
