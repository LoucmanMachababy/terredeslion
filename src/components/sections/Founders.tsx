import Image from "next/image";
import { photos } from "@/lib/media";

const FOUNDERS = [
  {
    name: "Moussa Ba",
    role: "Co-fondateur",
    photo: photos.founderMoussa,
    quote:
      "On ne voulait pas faire l'aumône. On voulait laisser quelque chose qui tienne après nous.",
  },
  {
    name: "Yassine Faïz",
    role: "Co-fondateur",
    photo: photos.founderYassine,
    quote:
      "Chaque mission part d'un visage, et finit par un autre visage. C'est ça, la trace.",
  },
];

const BUREAU = [
  {
    name: "Mustapha Tahourit",
    role: "Trésorier",
    photo: photos.treasurerMustapha,
    sub: "Suivi comptable et financier de l'association.",
  },
  {
    name: "Ayoub Amadid",
    role: "Secrétaire",
    photo: photos.secretaryAyoub,
    sub: "Coordination administrative, comptes-rendus, relations adhérents.",
  },
];

export function Founders() {
  return (
    <section className="bg-sand py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <header className="max-w-3xl mb-16">
          <p className="eyebrow">Fondateurs & bureau</p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-ink">
            Quatre visages,
            <br />
            une{" "}
            <em
              className="not-italic text-ocre"
              style={{ fontStyle: "italic" }}
            >
              promesse
            </em>
            .
          </h2>
        </header>

        {/* Co-fondateurs avec citations — sm: passe en split photo+texte, en-dessous tout en colonne */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-10 lg:gap-12">
          {FOUNDERS.map((f) => (
            <article
              key={f.name}
              className="flex flex-col sm:grid sm:grid-cols-5 gap-5 sm:gap-6 sm:items-stretch"
            >
              <figure className="sm:col-span-2 relative aspect-[3/4] overflow-hidden bg-ink/5 max-w-[280px] sm:max-w-none">
                <Image
                  src={f.photo}
                  alt={`Portrait de ${f.name}`}
                  fill
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 40vw, 25vw"
                  className="object-cover"
                />
              </figure>
              <div className="sm:col-span-3 flex flex-col justify-center">
                <p className="font-display text-[20px] sm:text-[22px] md:text-[24px] leading-[1.35] text-ink-soft">
                  <span className="text-ocre">«</span> {f.quote}{" "}
                  <span className="text-ocre">»</span>
                </p>
                <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-ink/10">
                  <p className="font-display text-xl sm:text-2xl text-ink">{f.name}</p>
                  <p className="text-[12px] uppercase tracking-[0.18em] text-ocre mt-1">
                    {f.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bureau */}
        <div className="mt-16 sm:mt-20 md:mt-24 pt-10 sm:pt-12 border-t border-ink/10">
          <p className="eyebrow mb-8 sm:mb-10">Bureau</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {BUREAU.map((m) => (
              <article
                key={m.name}
                className="flex flex-col sm:grid sm:grid-cols-5 gap-4 sm:gap-6 sm:items-center"
              >
                <figure className="sm:col-span-2 relative aspect-[3/4] overflow-hidden bg-ink/5 max-w-[240px] sm:max-w-none">
                  <Image
                    src={m.photo}
                    alt={`Portrait de ${m.name}`}
                    fill
                    sizes="(max-width: 640px) 240px, (max-width: 1024px) 40vw, 22vw"
                    className="object-cover object-top"
                  />
                </figure>
                <div className="sm:col-span-3">
                  <p className="font-display text-[20px] sm:text-[22px] md:text-[26px] leading-tight text-ink">
                    {m.name}
                  </p>
                  <p className="text-[12px] uppercase tracking-[0.18em] text-ocre mt-1.5">
                    {m.role}
                  </p>
                  <p className="mt-3 sm:mt-4 text-[14px] sm:text-[14.5px] leading-[1.65] text-ink-soft max-w-sm">
                    {m.sub}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
