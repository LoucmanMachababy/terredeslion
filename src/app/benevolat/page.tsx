import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Devenir bénévole — La Terre des Lions",
  description:
    "Rejoindre les maraudes, la logistique, ou une mission terrain. Pas d'engagement minimum, juste un cap commun.",
};

const ROLES = [
  {
    title: "Maraude — Vénissieux & Lyon",
    sub: "Tous les samedis soirs",
    body:
      "Préparer les barquettes, faire la tournée, écouter. C'est le rôle le plus tenu : il demande de la régularité, mais la régularité est ce qui fait la différence pour les personnes rencontrées.",
  },
  {
    title: "Logistique & cuisine",
    sub: "Une à deux après-midis par mois",
    body:
      "Préparer les colis, cuisiner pour les maraudes, organiser les distributions du Ramadan. Idéal si vous avez peu de temps mais voulez aider concrètement.",
  },
  {
    title: "Mission terrain Afrique",
    sub: "Voyages organisés 2 à 3 fois par an",
    body:
      "Rejoindre une équipe partant superviser un projet (école, puits, distribution). Engagement de deux à trois semaines, frais partiellement pris en charge selon le profil.",
  },
  {
    title: "Compétences & expertise",
    sub: "Selon votre savoir-faire",
    body:
      "Communication, photo, vidéo, droit, comptabilité, médical, logistique, traduction. Toute compétence trouve un usage si elle est offerte avec sincérité.",
  },
];

export default function BenevolatPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Bénévolat"
        title={
          <>
            Donnez du <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>temps</em>.
            <br />
            On l'utilise bien.
          </>
        }
        intro="Une heure ou deux semaines. Régulier ou ponctuel. À Lyon, en cuisine, ou sur le terrain. Le bénévolat n'a qu'une règle : tenir la promesse qu'on s'est faite ensemble."
        photo={photos.maraudePrep}
        photoAlt="Bénévoles en maraude"
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "S'engager", href: "/s-engager" },
          { label: "Bénévolat" },
        ]}
      />

      <section className="bg-linen py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow">Ce qu'on cherche</p>
              <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-ink">
                Quatre rôles,
                <br />
                <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>une</em> exigence commune.
              </h2>
              <p className="mt-6 text-[16px] leading-[1.7] text-ink-soft max-w-md">
                Quel que soit votre rôle, on attend la même chose : être là quand
                vous avez dit que vous y seriez. Le reste, on l'apprend ensemble.
              </p>
              <div className="mt-10">
                <Button href="#postuler" variant="primary" arrow>
                  Rejoindre l'équipe
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              {ROLES.map((r, i) => (
                <article
                  key={r.title}
                  className="border-t border-ink/15 pt-6"
                >
                  <p className="font-display text-[10px] uppercase tracking-[0.2em] text-ocre">
                    0{i + 1}
                  </p>
                  <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="font-display text-[24px] md:text-[26px] text-ink">
                      {r.title}
                    </h3>
                    <p className="text-[12px] uppercase tracking-[0.16em] text-ink-soft/65">
                      {r.sub}
                    </p>
                  </div>
                  <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft max-w-2xl">
                    {r.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Formulaire de candidature */}
      <section id="postuler" className="bg-sand py-20 md:py-28">
        <Container size="narrow">
          <p className="eyebrow">Postuler</p>
          <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-ink">
            On vous{" "}
            <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>recontacte</em>{" "}
            sous 7 jours.
          </h2>

          <form className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field label="Prénom" name="firstname" />
            <Field label="Nom" name="lastname" />
            <Field label="Email" name="email" type="email" />
            <Field label="Téléphone" name="phone" type="tel" />
            <SelectField
              label="Rôle qui vous intéresse"
              name="role"
              options={ROLES.map((r) => r.title)}
              full
            />
            <TextAreaField
              label="Votre message"
              name="message"
              placeholder="Parlez-nous de vous, vos disponibilités, ce qui vous motive."
              full
            />
            <div className="md:col-span-2 mt-2">
              <Button href="#" variant="primary" arrow>
                Envoyer ma candidature
              </Button>
              <p className="mt-4 text-[12px] text-ink-soft/65 max-w-md">
                Vos données ne sont utilisées que pour cet échange. Voir notre{" "}
                <Link href="/confidentialite" className="link-underline text-ink-soft">
                  politique de confidentialité
                </Link>
                .
              </p>
            </div>
          </form>
        </Container>
      </section>

      {/* Photo full bleed pour conclure */}
      <section className="relative h-[55svh] overflow-hidden">
        <Image
          src={photos.maraudeFountain}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink-night/55" />
        <Container className="relative h-full flex items-center">
          <p className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-linen max-w-2xl">
            « Le bénévolat n'est pas un sacrifice.
            <br />
            C'est un{" "}
            <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>privilège</em>{" "}
            qu'on partage. »
          </p>
        </Container>
      </section>
    </SiteShell>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-[12px] uppercase tracking-[0.18em] text-ink-soft/70">
        {label}
      </span>
      <input
        type={type}
        name={name}
        className="mt-2 w-full px-4 py-3.5 border border-ink/15 bg-linen text-[15px] text-ink outline-none focus:border-ocre transition-colors"
      />
    </label>
  );
}

function TextAreaField({
  label,
  name,
  placeholder,
  full,
}: {
  label: string;
  name: string;
  placeholder?: string;
  full?: boolean;
}) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="text-[12px] uppercase tracking-[0.18em] text-ink-soft/70">
        {label}
      </span>
      <textarea
        name={name}
        rows={5}
        placeholder={placeholder}
        className="mt-2 w-full px-4 py-3.5 border border-ink/15 bg-linen text-[15px] text-ink outline-none focus:border-ocre transition-colors resize-none"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  full,
}: {
  label: string;
  name: string;
  options: string[];
  full?: boolean;
}) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="text-[12px] uppercase tracking-[0.18em] text-ink-soft/70">
        {label}
      </span>
      <select
        name={name}
        className="mt-2 w-full px-4 py-3.5 border border-ink/15 bg-linen text-[15px] text-ink outline-none focus:border-ocre transition-colors appearance-none"
      >
        <option value="">— Sélectionnez —</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
