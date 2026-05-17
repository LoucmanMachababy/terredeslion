const SEGMENTS = [
  { label: "Terrain", value: 78, className: "bg-ocre" },
  { label: "Logistique", value: 14, className: "bg-savane" },
  { label: "Communication", value: 6, className: "bg-copper" },
  { label: "Administration", value: 2, className: "bg-ink-soft" },
];

const BADGES = [
  { title: "Comptes annuels publiés", sub: "Disponibles chaque année" },
  { title: "Reçu fiscal", sub: "66% de réduction d'impôt" },
  { title: "Association loi 1901", sub: "Statuts publics" },
];

export function Transparency() {
  return (
    <section className="bg-linen py-24 md:py-32 border-t border-ink/5">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Transparence</p>
            <h2 className="font-display mt-5 text-[clamp(2.2rem,4.5vw,3.4rem)] leading-[1.05] text-ink">
              Sur 1€ donné,
              <br />
              <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>
                78 centimes
              </em>{" "}
              vont au terrain.
            </h2>
            <p className="mt-6 text-[15.5px] leading-[1.7] text-ink-soft max-w-md">
              Nous publions chaque année la répartition exacte des dons reçus, projet
              par projet. Le sérieux n'est pas une promesse — c'est une preuve écrite.
            </p>
          </div>

          <div className="lg:col-span-7 lg:pt-4">
            <div className="space-y-4">
              {/* Barre segmentée */}
              <div className="flex h-3 w-full overflow-hidden rounded-sm">
                {SEGMENTS.map((s) => (
                  <span
                    key={s.label}
                    className={s.className}
                    style={{ width: `${s.value}%` }}
                    title={`${s.label} — ${s.value}%`}
                  />
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4 pt-2">
                {SEGMENTS.map((s) => (
                  <div key={s.label} className="flex items-center gap-3">
                    <span className={`${s.className} w-2 h-2 rounded-full`} />
                    <div>
                      <p className="text-[13px] text-ink font-medium">{s.label}</p>
                      <p className="text-[12px] text-ink-soft/65">{s.value}%</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-ink/10 grid grid-cols-1 md:grid-cols-3 gap-6">
                {BADGES.map((b) => (
                  <div key={b.title}>
                    <p className="font-display text-lg text-ink">{b.title}</p>
                    <p className="mt-1 text-[12.5px] text-ink-soft/70">{b.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
