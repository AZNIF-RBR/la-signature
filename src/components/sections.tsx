import Link from "next/link";
import { ReactNode } from "react";
import { BrandLogo } from "@/components/brand-logo";

export function Hero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  aside,
}: {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: { href: string; label: string };
  secondaryCta: { href: string; label: string };
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(242,212,138,0.18),rgba(0,0,0,0)_24%),radial-gradient(circle_at_80%_12%,rgba(199,162,74,0.14),rgba(0,0,0,0)_20%),linear-gradient(135deg,#050505_10%,#0b0b0b_52%,#18130d_100%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f2d48a] to-transparent" />
      <div className="absolute top-22 left-0 h-px w-40 bg-gradient-to-r from-transparent via-[#f2d48a]/80 to-transparent blur-[1px]" />
      <div className="absolute right-0 bottom-24 h-px w-56 bg-gradient-to-l from-transparent via-[#f2d48a]/70 to-transparent blur-[1px]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-28">
        <div className="animate-enter-up">
          <p className="text-sm uppercase tracking-[0.35em] text-[#c7a24a]">
            {eyebrow}
          </p>
          <h1 className="gold-line mt-6 max-w-3xl font-serif text-5xl leading-none text-white sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
            {description}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href={primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-[#c7a24a] px-6 py-3 text-sm font-medium text-black transition hover:bg-[#f2d48a]"
            >
              {primaryCta.label}
            </Link>
            <Link
              href={secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-[#c7a24a]/60 hover:text-[#f2d48a]"
            >
              {secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="animate-enter-up-delayed animate-float-slow">
          {aside ?? (
            <div className="gold-frame rounded-[2.2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur">
              <div className="rounded-[1.9rem] border border-white/8 bg-[linear-gradient(160deg,rgba(14,14,14,0.98),rgba(7,7,7,0.92))] p-8">
                <p className="text-xs uppercase tracking-[0.5em] text-[#c7a24a]">
                  Signature privee
                </p>
                <div className="mt-14">
                  <BrandLogo className="inline-flex items-center" height={54} />
                  <p className="mt-3 max-w-xs text-sm leading-7 text-white/58">
                    Nettoyage premium pour les espaces qui demandent une
                    presentation irreprochable.
                  </p>
                </div>
                <div className="mt-16 grid gap-4 sm:grid-cols-2">
                  {[
                    { value: "Beaucaire", label: "Base" },
                    { value: "50 km", label: "Rayon" },
                    { value: "WhatsApp", label: "Contact" },
                    { value: "Sur devis", label: "Au-dela" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4"
                    >
                      <p className="font-serif text-2xl text-white">
                        {item.value}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.24em] text-white/45">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl animate-enter-up">
      <p className="text-sm uppercase tracking-[0.35em] text-[#c7a24a]">
        {eyebrow}
      </p>
      <h2 className="gold-line mt-4 font-serif text-4xl text-white sm:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-lg leading-8 text-white/68">{description}</p>
    </div>
  );
}

export function Section({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </section>
  );
}
