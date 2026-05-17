import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Contact — La Terre des Lions",
  description: "Une question, une proposition, un projet ? Notre équipe répond sous 48h.",
};

const CHANNELS = [
  {
    title: "Don & parrainage",
    sub: "don@laterredeslions.org",
    body: "Question sur un don, problème de prélèvement, attestation fiscale.",
  },
  {
    title: "Bénévolat",
    sub: "benevolat@laterredeslions.org",
    body: "Candidature spontanée, missions ponctuelles, voyages humanitaires.",
  },
  {
    title: "Partenariats",
    sub: "partenariats@laterredeslions.org",
    body: "Entreprises, fondations, institutions. Réponse sous 7 jours.",
  },
  {
    title: "Presse & média",
    sub: "presse@laterredeslions.org",
    body: "Interviews, photos, kit média, reportages terrain.",
  },
];

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Écrivez-nous,
            <br />
            on <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>répond</em>.
          </>
        }
        intro="Toutes les sollicitations reçoivent une réponse personnelle sous 48h. Pas de boîte vocale, pas de formulaire-piège."
        photo={photos.standRecruit}
        photoAlt="Stand de l'association"
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-linen py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Formulaire */}
            <div className="lg:col-span-7">
              <p className="eyebrow">Formulaire</p>
              <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-ink">
                Quelques mots,
                <br />
                on s'occupe du <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>reste</em>.
              </h2>

              <form className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field label="Prénom" name="firstname" />
                <Field label="Nom" name="lastname" />
                <Field label="Email" name="email" type="email" full />
                <SelectField
                  label="Sujet"
                  name="subject"
                  options={CHANNELS.map((c) => c.title)}
                  full
                />
                <TextAreaField label="Votre message" name="message" full />
                <div className="md:col-span-2">
                  <Button href="#" variant="primary" arrow>
                    Envoyer le message
                  </Button>
                </div>
              </form>
            </div>

            {/* Canaux */}
            <aside className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-ink/10">
              <p className="eyebrow">Selon votre demande</p>
              <ul className="mt-8 space-y-7">
                {CHANNELS.map((c) => (
                  <li key={c.title} className="border-b border-ink/10 pb-5">
                    <h3 className="font-display text-[20px] text-ink">{c.title}</h3>
                    <a
                      href={`mailto:${c.sub}`}
                      className="mt-1 block text-[13px] text-ocre link-underline"
                    >
                      {c.sub}
                    </a>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                      {c.body}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-10 p-6 bg-sand">
                <p className="font-display text-[20px] text-ink leading-tight">
                  Adresse postale
                </p>
                <p className="mt-3 text-[13.5px] text-ink-soft leading-relaxed">
                  La Terre des Lions
                  <br />
                  Vénissieux — Métropole de Lyon
                  <br />
                  France
                </p>
                <Link
                  href="/faq"
                  className="mt-5 inline-block text-[13px] font-medium text-ink link-underline"
                >
                  Voir aussi notre FAQ
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}

function Field({
  label,
  name,
  type = "text",
  full,
}: {
  label: string;
  name: string;
  type?: string;
  full?: boolean;
}) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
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
  full,
}: {
  label: string;
  name: string;
  full?: boolean;
}) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="text-[12px] uppercase tracking-[0.18em] text-ink-soft/70">
        {label}
      </span>
      <textarea
        name={name}
        rows={6}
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
