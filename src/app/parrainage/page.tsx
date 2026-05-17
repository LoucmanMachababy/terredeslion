import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { photos } from "@/lib/media";
import { HELLOASSO } from "@/lib/links";

export const metadata: Metadata = {
  title: "Parrainer un orphelin — La Terre des Lions",
  description:
    "30 € par mois pour soutenir un enfant — éducation, soins, foyer. Relation directe, suivi trimestriel.",
};

const STEPS = [
  {
    title: "Vous choisissez un engagement",
    body: "30€ ou 50€ par mois, prélevés automatiquement. Sans engagement de durée minimum — vous restez libre.",
  },
  {
    title: "On vous attribue un enfant",
    body: "Sa situation a été documentée par notre équipe. Vous recevez un dossier complet : prénom, âge, parcours, école.",
  },
  {
    title: "Vous suivez son parcours",
    body: "Quatre rapports par an, photos et nouvelles, possibilité d'écrire à l'enfant via l'association.",
  },
];

const FAQ = [
  {
    q: "Comment l'argent est-il utilisé ?",
    a: "Les fonds couvrent la scolarisation (frais d'inscription, fournitures, uniformes), les soins médicaux, et une part de l'alimentation et du logement. Tout est suivi et documenté.",
  },
  {
    q: "Puis-je rencontrer l'enfant que je parraine ?",
    a: "Oui, lors d'un voyage organisé par l'association. Pour préserver la dignité de l'enfant, nous évitons les visites individuelles spontanées.",
  },
  {
    q: "Que se passe-t-il si je ne peux plus continuer ?",
    a: "Vous pouvez arrêter à tout moment. Nous ré-attribuons l'enfant à un autre parrain ou couvrons la transition sur fonds propres pour ne jamais interrompre son parcours.",
  },
  {
    q: "Le parrainage est-il déductible ?",
    a: "Oui, comme tout don à l'association : 66% de réduction d'impôt. Reçu fiscal envoyé en début d'année suivante.",
  },
];

export default function ParrainagePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Parrainage"
        title={
          <>
            Trente euros,
            <br />
            un <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>visage</em>.
          </>
        }
        intro="Le parrainage est l'engagement le plus direct. Pas de plateforme, pas d'intermédiaire — vous soutenez un enfant identifié, et l'association tient la relation."
        photo={photos.childGirlHijab}
        photoAlt="Portrait d'une enfant bénéficiaire"
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "S'engager", href: "/s-engager" },
          { label: "Parrainage" },
        ]}
      />

      <section className="bg-linen py-20 md:py-28">
        <Container>
          <div className="max-w-3xl">
            <p className="eyebrow">Comment ça fonctionne</p>
            <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-ink">
              Trois étapes,
              <br />
              une <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>relation</em>.
            </h2>
          </div>

          <ol className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t-2 border-ocre pt-6">
                <p className="font-display text-[clamp(3rem,6vw,4.5rem)] leading-none text-ocre">
                  0{i + 1}
                </p>
                <h3 className="mt-4 font-display text-[24px] text-ink leading-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Photo + chiffres */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={photos.orphanageGroup}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink-night/65" />
        </div>
        <Container className="relative py-20 md:py-28">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 md:gap-x-8 text-linen">
            {[
              { v: "15", l: "enfants parrainés / mois" },
              { v: "30€", l: "engagement minimum" },
              { v: "4", l: "rapports envoyés / an" },
              { v: "100%", l: "des fonds vers l'enfant" },
            ].map((s, i) => (
              <div
                key={s.l}
                className={`md:px-6 ${i > 0 ? "md:border-l md:border-linen/15" : ""}`}
              >
                <p className="font-display text-[clamp(2.5rem,5vw,3.6rem)] leading-none text-linen">
                  {s.v}
                </p>
                <p className="mt-3 text-[12px] uppercase tracking-[0.16em] text-linen/70">
                  {s.l}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-sand py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Questions fréquentes</p>
              <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-ink">
                Vos questions,
                <br />
                nos <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>réponses</em>.
              </h2>
              <Link
                href="/faq"
                className="mt-6 inline-block text-[13px] uppercase tracking-[0.18em] text-ink link-underline"
              >
                Toutes les FAQ
              </Link>
            </div>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-ink/10">
                {FAQ.map((item) => (
                  <li key={item.q} className="py-6">
                    <h3 className="font-display text-[20px] md:text-[22px] text-ink">
                      {item.q}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft">
                      {item.a}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ink-night text-linen py-20 md:py-28">
        <Container className="text-center">
          <h2 className="font-display text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.05] max-w-2xl mx-auto">
            Vous voulez{" "}
            <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>commencer</em> ?
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href={HELLOASSO.parrainageOrphelin} variant="primary" arrow>
              Démarrer un parrainage
            </Button>
            <Button href="/contact" variant="outline" arrow>
              Poser une question
            </Button>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
