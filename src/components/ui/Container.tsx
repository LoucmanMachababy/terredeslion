type Props = {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
  as?: "div" | "section" | "article" | "header" | "main";
};

const sizes = {
  narrow: "max-w-[920px]",
  default: "max-w-[1400px]",
  wide: "max-w-[1500px]",
} as const;

export function Container({ children, className = "", size = "default", as: Tag = "div" }: Props) {
  return (
    <Tag className={`mx-auto ${sizes[size]} px-6 lg:px-10 ${className}`}>
      {children}
    </Tag>
  );
}
