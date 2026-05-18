"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { MenuIcon, CloseIcon } from "@/components/ui/Icons";

const NAV = [
  { href: "/notre-histoire", label: "Notre histoire" },
  { href: "/nos-actions", label: "Nos actions" },
  { href: "/impact", label: "Impact" },
  { href: "/reportages", label: "Reportages" },
  { href: "/evenements", label: "Événements" },
  { href: "/s-engager", label: "S'engager" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloquer le scroll du body quand le drawer mobile est ouvert
  useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        scrolled || open
          ? "bg-linen/95 backdrop-blur-md border-b border-ink/5"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-14 sm:h-16 lg:h-[72px]">
          <Link
            href="/"
            className="flex items-center gap-3 group flex-shrink-0"
            aria-label="La Terre des Lions — Accueil"
          >
            <Image
              src="/logo.png"
              alt=""
              width={140}
              height={48}
              priority
              className={`w-auto transition-all duration-300 ${
                scrolled || open ? "h-8 sm:h-9" : "h-9 sm:h-10"
              }`}
            />
          </Link>

          {/* Nav desktop — passe à lg: pour éviter le wrap sur tablettes */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] tracking-wide link-underline transition-colors duration-200 whitespace-nowrap ${
                  scrolled ? "text-ink-soft hover:text-ink" : "text-linen hover:text-linen"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block flex-shrink-0">
            <Button href="/faire-un-don" variant="primary">
              Faire un don
            </Button>
          </div>

          {/* Burger mobile — visible jusqu'à lg */}
          <button
            type="button"
            className={`lg:hidden p-2 -mr-2 transition-colors ${
              scrolled || open ? "text-ink" : "text-linen"
            }`}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile drawer — couvre l'écran sous le header */}
      {open && (
        <div className="lg:hidden bg-linen border-t border-ink/5 max-h-[calc(100svh-3.5rem)] overflow-y-auto">
          <nav className="px-5 sm:px-6 py-6 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-ink text-lg font-display py-3 border-b border-ink/10 last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-6">
              <Button
                href="/faire-un-don"
                variant="primary"
                className="w-full justify-center"
              >
                Faire un don
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
