import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { navigation, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <BrandLogo href="/" className="inline-flex items-center" height={44} />
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/65">
            Service de nettoyage premium pour professionnels et particuliers a
            Beaucaire et jusqu&apos;a 50 km autour.
          </p>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-[#c7a24a]">
            Navigation
          </p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/75">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-[#c7a24a]">
            Contact
          </p>
          <div className="mt-4 space-y-3 text-sm text-white/75">
            <p>{site.location}</p>
            <a href={site.phoneHref} className="block hover:text-white">
              {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="block hover:text-white">
              {site.email}
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full border border-[#c7a24a]/40 px-4 py-2 text-white transition hover:border-[#c7a24a] hover:bg-[#c7a24a] hover:text-black"
            >
              Ecrire sur WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
