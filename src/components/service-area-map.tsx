const cities = [
  { name: "Avignon", x: 32, y: 26 },
  { name: "Beaucaire", x: 50, y: 46, featured: true },
  { name: "Arles", x: 31, y: 60 },
  { name: "Nîmes", x: 69, y: 53 },
];

export function ServiceAreaMap() {
  return (
    <div className="gold-frame overflow-hidden rounded-[2.2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-4 sm:p-6">
      <div className="relative overflow-hidden rounded-[1.8rem] border border-white/8 bg-[radial-gradient(circle_at_50%_45%,rgba(199,162,74,0.16),rgba(0,0,0,0)_28%),linear-gradient(180deg,rgba(10,10,10,0.96),rgba(5,5,5,0.96))] px-4 py-6 sm:px-6">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:44px_44px] opacity-35" />
        <div className="absolute left-[14%] top-[18%] h-32 w-32 rounded-full bg-[#c7a24a]/10 blur-3xl" />
        <div className="absolute right-[10%] bottom-[14%] h-28 w-28 rounded-full bg-[#f2d48a]/10 blur-3xl" />

        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-[#c7a24a]">
                Rayon d&apos;intervention
              </p>
              <h3 className="mt-3 font-serif text-3xl text-white sm:text-4xl">
                50 km autour de Beaucaire
              </h3>
            </div>
            <div className="rounded-full border border-[#c7a24a]/35 bg-black/35 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/72">
              Sur devis au-delà
            </div>
          </div>

          <div className="relative mt-6 aspect-[1.2/1] overflow-hidden rounded-[1.6rem] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))]">
            <svg
              viewBox="0 0 100 82"
              className="h-full w-full"
              aria-label="Carte stylisée de la zone d'intervention autour de Beaucaire"
              role="img"
            >
              <defs>
                <radialGradient id="radiusGlow" cx="50%" cy="48%" r="44%">
                  <stop offset="0%" stopColor="#f2d48a" stopOpacity="0.28" />
                  <stop offset="60%" stopColor="#f2d48a" stopOpacity="0.09" />
                  <stop offset="100%" stopColor="#f2d48a" stopOpacity="0" />
                </radialGradient>
              </defs>

              <path
                d="M11 16C20 10 30 8 38 10C46 12 57 12 66 9C75 6 88 11 92 22C96 33 94 45 89 54C84 63 76 74 62 75C48 76 39 71 27 72C15 73 7 65 6 53C5 41 3 25 11 16Z"
                fill="rgba(255,255,255,0.03)"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="0.6"
              />
              <circle cx="50" cy="46" r="24" fill="url(#radiusGlow)" />
              <circle
                cx="50"
                cy="46"
                r="24"
                fill="none"
                stroke="rgba(242,212,138,0.75)"
                strokeWidth="0.7"
                strokeDasharray="1.8 1.6"
              />
              <circle
                cx="50"
                cy="46"
                r="16"
                fill="none"
                stroke="rgba(242,212,138,0.25)"
                strokeWidth="0.45"
              />

              {cities.map((city) => (
                <g key={city.name}>
                  <circle
                    cx={city.x}
                    cy={city.y}
                    r={city.featured ? "1.9" : "1.15"}
                    fill={city.featured ? "#f2d48a" : "#e7d4a0"}
                  />
                  {city.featured ? (
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r="3.6"
                      fill="none"
                      stroke="rgba(242,212,138,0.48)"
                      strokeWidth="0.55"
                    />
                  ) : null}
                  <text
                    x={city.x + 2.4}
                    y={city.y - 1.4}
                    fill={city.featured ? "#fff7df" : "rgba(255,255,255,0.82)"}
                    fontSize={city.featured ? "4.1" : "3.2"}
                    fontFamily="var(--font-sans)"
                    letterSpacing="0.04em"
                  >
                    {city.name}
                  </text>
                </g>
              ))}
            </svg>

            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap gap-3 text-xs uppercase tracking-[0.28em] text-white/60">
              <span className="rounded-full border border-white/10 bg-black/30 px-3 py-2">
                Beaucaire
              </span>
              <span className="rounded-full border border-white/10 bg-black/30 px-3 py-2">
                Avignon
              </span>
              <span className="rounded-full border border-white/10 bg-black/30 px-3 py-2">
                Arles
              </span>
              <span className="rounded-full border border-white/10 bg-black/30 px-3 py-2">
                Nîmes
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
