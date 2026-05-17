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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        scrolled
          ? "bg-linen/90 backdrop-blur-md border-b border-ink/5"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 md:h-[72px]">
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label="La Terre des Lions — Accueil"
          >
            <Image
              src="/logo.png"
              alt=""
              width={140}
              height={48}
              priority
              className={`w-auto transition-all duration-300 ${
                scrolled ? "h-9" : "h-10"
              }`}
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] tracking-wide link-underline transition-colors duration-200 ${
                  scrolled ? "text-ink-soft hover:text-ink" : "text-linen hover:text-linen"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button href="/faire-un-don" variant="primary">
              Faire un don
            </Button>
          </div>

          <button
            type="button"
            className={`md:hidden p-2 -mr-2 ${scrolled ? "text-ink" : "text-linen"}`}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-linen border-t border-ink/5">
          <nav className="px-6 py-6 flex flex-col gap-4">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-ink text-lg font-display"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4">
              <Button href="/faire-un-don" variant="primary" className="w-full justify-center">
                Faire un don
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
