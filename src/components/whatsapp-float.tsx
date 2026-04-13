import { site } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Contacter La Signature sur WhatsApp"
      className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-3 rounded-full border border-[#c7a24a]/40 bg-black px-4 py-3 text-sm text-white shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition hover:-translate-y-1 hover:border-[#c7a24a] hover:bg-[#c7a24a] hover:text-black sm:right-6 sm:bottom-6"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c7a24a] text-base text-black">
        W
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
