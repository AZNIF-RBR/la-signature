"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/brand-logo";
import { navigation, site } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <BrandLogo
          href="/"
          priority
          className="flex shrink-0 items-center"
          height={50}
        />

        <nav className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  active
                    ? "bg-[#c7a24a] text-black"
                    : "text-white/80 hover:bg-white/8 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="rounded-full border border-[#c7a24a]/30 bg-white/4 px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-white/58">
            Contact
          </span>
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-[0.25em] text-white/45">
              Téléphone
            </p>
            <a
              href={site.phoneHref}
              className="text-sm text-white transition hover:text-[#f2d48a]"
            >
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:hidden lg:px-8">
        <div className="mb-3 flex items-center justify-between rounded-[1.2rem] border border-white/10 bg-white/4 px-4 py-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">
              Contact
            </p>
            <p className="mt-1 text-sm text-white">Téléphone</p>
          </div>
          <a href={site.phoneHref} className="font-serif text-2xl text-white">
            {site.phoneDisplay}
          </a>
        </div>

        <nav className="flex gap-2 overflow-x-auto">
          {navigation.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
                  active
                    ? "border-[#c7a24a] bg-[#c7a24a] text-black"
                    : "border-white/10 bg-white/5 text-white/80"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
