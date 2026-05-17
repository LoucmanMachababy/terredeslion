type Props = {
  children: React.ReactNode;
  attribution?: string;
  variant?: "light" | "dark";
};

export function PullQuote({ children, attribution, variant = "light" }: Props) {
  const text = variant === "dark" ? "text-linen" : "text-ink";
  const attr = variant === "dark" ? "text-linen/55" : "text-ink-soft/70";
  return (
    <figure className="my-12 md:my-16 max-w-3xl">
      <blockquote className={`font-display text-[26px] md:text-[34px] leading-[1.25] ${text}`}>
        <span className="text-ocre">«</span> {children} <span className="text-ocre">»</span>
      </blockquote>
      {attribution && (
        <figcaption className={`mt-5 text-[12px] uppercase tracking-[0.2em] ${attr}`}>
          — {attribution}
        </figcaption>
      )}
    </figure>
  );
}
