import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  title: "La Terre des Lions — Association humanitaire",
  description:
    "De Vénissieux au Sénégal, nous transformons la solidarité en traces durables : un repas, un puits, une école, une vie.",
  metadataBase: new URL("https://laterredeslions.org"),
  openGraph: {
    title: "La Terre des Lions",
    description:
      "Association humanitaire — Solidarité, action, impact. Depuis 2020.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${fraunces.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-linen text-ink">
        {children}
      </body>
    </html>
  );
}
