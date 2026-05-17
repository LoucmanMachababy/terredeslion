type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  align?: "left" | "center";
  variant?: "light" | "dark";
};

export function SectionHeader({ eyebrow, title, intro, align = "left", variant = "light" }: Props) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";
  const titleColor = variant === "dark" ? "text-linen" : "text-ink";
  const introColor = variant === "dark" ? "text-linen/70" : "text-ink-soft";
  const eyebrowColor = variant === "dark" ? "text-copper" : "text-ocre";

  return (
    <header className={`max-w-3xl mb-12 md:mb-16 ${alignClass}`}>
      {eyebrow && (
        <p className={`eyebrow ${eyebrowColor}`}>{eyebrow}</p>
      )}
      <h2 className={`font-display mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.05] ${titleColor}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-6 max-w-xl text-[17px] leading-[1.7] ${introColor} ${align === "center" ? "mx-auto" : ""}`}>
          {intro}
        </p>
      )}
    </header>
  );
}
