import Link from "next/link";
import Image from "next/image";
import { SOCIALS } from "@/lib/links";

const COLS = [
  {
    title: "Association",
    links: [
      { href: "/notre-histoire", label: "Notre histoire" },
      { href: "/equipe", label: "Fondateurs & équipe" },
      { href: "/transparence", label: "Transparence" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Actions",
    links: [
      { href: "/nos-actions/france", label: "France" },
      { href: "/nos-actions/afrique", label: "Afrique" },
      { href: "/impact", label: "Impact" },
      { href: "/reportages", label: "Reportages" },
      { href: "/evenements", label: "Événements" },
    ],
  },
  {
    title: "S'engager",
    links: [
      { href: "/faire-un-don", label: "Faire un don" },
      { href: "/benevolat", label: "Devenir bénévole" },
      { href: "/partenariats", label: "Devenir partenaire" },
      { href: "/parrainage", label: "Parrainer un orphelin" },
    ],
  },
  {
    title: "Légal",
    links: [
      { href: "/mentions-legales", label: "Mentions légales" },
      { href: "/confidentialite", label: "Confidentialité" },
      { href: "/recu-fiscal", label: "Reçu fiscal" },
      { href: "/faq", label: "FAQ" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink-night text-linen mt-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-10">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <Image
                src="/logo.png"
                alt="La Terre des Lions"
                width={140}
                height={48}
                className="h-10 w-auto invert opacity-90"
              />
            </div>
            <p className="font-display text-2xl leading-snug text-linen/90 max-w-sm">
              Une terre. Des lions. Une promesse tenue.
            </p>
            <p className="mt-6 text-[13px] text-linen/55 leading-relaxed max-w-sm">
              Association humanitaire née à Vénissieux en 2020. Nous transformons la
              solidarité en traces durables, en France et en Afrique de l'Ouest.
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {COLS.map((col) => (
              <div key={col.title}>
                <h4 className="eyebrow text-copper mb-5">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[13.5px] text-linen/75 hover:text-linen link-underline"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-linen/10 flex flex-col md:flex-row gap-6 md:items-center justify-between">
          <p className="text-[12px] text-linen/45 tracking-wide">
            © {new Date().getFullYear()} La Terre des Lions — Association loi 1901 ·
            Tous droits réservés
          </p>
          <div className="flex items-center gap-5 text-[12px] text-linen/55 uppercase tracking-[0.18em]">
            <a
              href={SOCIALS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-linen"
            >
              Instagram
            </a>
            <span className="opacity-40">·</span>
            <a
              href={SOCIALS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-linen"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
