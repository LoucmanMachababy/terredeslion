import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "FAQ — La Terre des Lions",
  description:
    "Toutes les réponses sur le don, le bénévolat, le parrainage, la transparence financière de l'association.",
};

const SECTIONS = [
  {
    title: "Le don",
    items: [
      {
        q: "Comment se passe un don ?",
        a: "Vous choisissez un montant et une fréquence (ponctuel ou mensuel). Le paiement est sécurisé via HelloAsso. Le reçu fiscal est envoyé automatiquement par email.",
      },
      {
        q: "Mon don est-il déductible ?",
        a: "Oui, à 66% de réduction d'impôt sur le revenu, dans la limite de 20% du revenu imposable. Pour les entreprises, 60% dans la limite de 0,5% du chiffre d'affaires.",
      },
      {
        q: "Puis-je arrêter un don mensuel à tout moment ?",
        a: "Oui, sans aucune justification. Une simple demande par email à don@laterredeslions.org suffit. L'arrêt est effectif sous 5 jours.",
      },
      {
        q: "Comment savoir où va mon argent ?",
        a: "78% des dons vont directement aux projets terrain. Nous publions chaque année les comptes complets et la répartition projet par projet sur la page Transparence.",
      },
    ],
  },
  {
    title: "Le parrainage",
    items: [
      {
        q: "Comment fonctionne le parrainage ?",
        a: "Vous vous engagez à 30€ ou 50€ par mois. Nous vous attribuons un enfant identifié, vous recevez son dossier, et un suivi trimestriel par photos et nouvelles.",
      },
      {
        q: "Puis-je écrire à l'enfant que je parraine ?",
        a: "Oui, via l'association. Nous transmettons les courriers et veillons à la cohérence des échanges.",
      },
      {
        q: "Que devient l'enfant si j'arrête le parrainage ?",
        a: "Nous ré-attribuons à un autre parrain ou couvrons la transition sur fonds propres. Aucun parcours n'est interrompu.",
      },
    ],
  },
  {
    title: "Le bénévolat",
    items: [
      {
        q: "Faut-il être disponible toutes les semaines ?",
        a: "Non. Nous proposons des rôles réguliers (maraudes), ponctuels (logistique mensuelle), et événementiels (Ramadan, voyages). Vous choisissez selon votre temps.",
      },
      {
        q: "Comment se passe un voyage humanitaire ?",
        a: "Voyage organisé 2 à 3 fois par an, durée de 2 à 3 semaines. Les frais sont partiellement pris en charge par l'association selon le profil. Réunion préparatoire obligatoire.",
      },
      {
        q: "Y a-t-il un âge minimum pour être bénévole ?",
        a: "16 ans avec autorisation parentale pour les rôles à Lyon. 18 ans pour les voyages humanitaires.",
      },
    ],
  },
  {
    title: "L'association",
    items: [
      {
        q: "Quel est le statut juridique de l'association ?",
        a: "Association loi 1901, reconnue d'intérêt général. Statuts publics, comptes audités annuellement.",
      },
      {
        q: "Qui sont les fondateurs ?",
        a: "Moussa Ba et Yassine Faïz, tous deux originaires de Vénissieux. Ils ont fondé l'association en avril 2020 pendant le premier confinement.",
      },
      {
        q: "L'association est-elle religieuse ?",
        a: "Non. La Terre des Lions est une association humanitaire laïque, ouverte à tous. Certaines actions, comme le Ramadan solidaire, sont solidaires sans être confessionnelles.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Foire aux questions"
        title={
          <>
            Vos questions,
            <br />
            nos <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>réponses</em>.
          </>
        }
        intro="Tout ce qu'on nous demande le plus souvent, à propos du don, du bénévolat, du parrainage et de l'association."
        photo={photos.maraudeLyon}
        photoAlt="Bénévoles à Lyon"
        crumbs={[{ label: "Accueil", href: "/" }, { label: "FAQ" }]}
      />

      <section className="bg-linen py-20 md:py-28">
        <Container>
          <div className="space-y-20">
            {SECTIONS.map((section) => (
              <div
                key={section.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
              >
                <div className="lg:col-span-4">
                  <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] leading-tight text-ink sticky top-28">
                    {section.title}
                  </h2>
                </div>
                <div className="lg:col-span-8">
                  <ul className="divide-y divide-ink/10 border-t border-ink/15">
                    {section.items.map((item) => (
                      <li key={item.q} className="py-7">
                        <h3 className="font-display text-[20px] md:text-[22px] text-ink">
                          {item.q}
                        </h3>
                        <p className="mt-3 text-[15.5px] leading-[1.7] text-ink-soft max-w-2xl">
                          {item.a}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-20">
        <Container size="narrow" className="text-center">
          <p className="font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-ink">
            Votre question n'est pas ici ?
          </p>
          <p className="mt-3 text-[15px] text-ink-soft">
            Écrivez-nous à{" "}
            <a
              href="mailto:contact@laterredeslions.org"
              className="text-ocre link-underline"
            >
              contact@laterredeslions.org
            </a>
            , ou{" "}
            <Link href="/contact" className="text-ink link-underline">
              utilisez le formulaire
            </Link>
            .
          </p>
        </Container>
      </section>
    </SiteShell>
  );
}
