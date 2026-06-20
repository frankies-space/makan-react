"use client";

import { useState } from "react";
import { MenuIcon } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { LanguageToggle } from "@/components/language-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { key: "about" as const, href: "#over-ons" },
  { key: "services" as const, href: "#diensten" },
  { key: "mission" as const, href: "#missie" },
  { key: "quality" as const, href: "#kwaliteit" },
  { key: "datacenters" as const, href: "#datacenters" },
  { key: "contact" as const, href: "#contact" },
];

export function SiteHeader() {
  const { t } = useLanguage();
  const [hovered, setHovered] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2 font-semibold tracking-tight shrink-0">
          <div
            className="relative h-8 w-8 shrink-0"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <img
              src="/logo.png"
              alt="MAKAN Engineering"
              className={`absolute inset-0 h-8 w-8 rounded object-contain transition-opacity duration-300 ${hovered ? "opacity-0" : "opacity-100"}`}
            />
            <video
              src="/logo-anim-2.mp4"
              autoPlay
              loop
              muted
              playsInline
              className={`absolute inset-0 h-8 w-8 rounded object-cover transition-opacity duration-300 ${hovered ? "opacity-100" : "opacity-0"}`}
            />
          </div>
          <span className="font-bold text-sm sm:text-base">
            MAKAN <span className="font-normal text-muted-foreground">Engineering</span>
          </span>
        </a>

        {/* Desktop nav — only at xl+ */}
        <nav className="hidden xl:flex items-center gap-0.5">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-all duration-150 hover:bg-accent hover:text-foreground"
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle className="hidden lg:inline-flex" />
          <Button asChild size="sm" className="hidden lg:inline-flex bg-primary text-xs shadow-md shadow-primary/20 hover:bg-primary/90">
            <a href="#contact">{t.nav.contact}</a>
          </Button>

          {/* Hamburger — visible below xl */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="xl:hidden h-8 w-8">
                <MenuIcon className="h-4 w-4" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 text-base">
                  <img src="/logo.png" alt="MAKAN Engineering" className="h-7 w-7 rounded" />
                  MAKAN Engineering
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-1">
                <LanguageToggle className="mb-4 self-start" />
                {navItems.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent hover:text-foreground"
                  >
                    {t.nav[item.key]}
                  </a>
                ))}
                <div className="mt-4 border-t border-border pt-4">
                  <Button asChild className="w-full bg-primary">
                    <a href="#contact">{t.nav.contact}</a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
