import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";

type Variant = "primary" | "outline" | "ghost";

type Props = {
  href: string;
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
  arrow?: boolean;
  /** Force l'ouverture dans un nouvel onglet (sinon auto-détecté pour les URLs externes) */
  external?: boolean;
};

const styles: Record<Variant, string> = {
  primary:
    "bg-ocre text-linen hover:bg-ocre-deep shadow-[0_8px_24px_-12px_rgba(138,58,18,0.45)] hover:shadow-[0_14px_30px_-12px_rgba(138,58,18,0.55)] hover:-translate-y-px",
  outline:
    "border border-linen/40 text-linen hover:border-linen hover:bg-linen/5 backdrop-blur-sm",
  ghost: "text-ink hover:text-ocre",
};

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
  arrow = false,
  external,
}: Props) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  const classNames = `group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium tracking-wide rounded-sm transition-all duration-200 ease-out ${styles[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
      )}
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classNames}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classNames}>
      {content}
    </Link>
  );
}
