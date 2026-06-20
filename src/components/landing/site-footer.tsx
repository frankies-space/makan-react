"use client";

import { useLanguage } from "@/components/language-provider";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone } from "lucide-react";

const navItems = [
  { key: "about" as const, href: "#over-ons" },
  { key: "services" as const, href: "#diensten" },
  { key: "mission" as const, href: "#missie" },
  { key: "quality" as const, href: "#kwaliteit" },
  { key: "datacenters" as const, href: "#datacenters" },
  { key: "contact" as const, href: "#contact" },
];

export function SiteFooter() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-6 sm:px-6 sm:pt-14 sm:pb-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="/" className="flex items-center gap-2.5 font-bold">
              <img src="/logo.png" alt="MAKAN Engineering" className="h-7 w-7 rounded sm:h-8 sm:w-8" />
              <span className="text-base sm:text-lg">MAKAN Engineering</span>
            </a>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground max-w-xs sm:text-sm">{t.footer.tagline}</p>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-foreground">Navigatie</p>
            <ul className="space-y-1.5">
              {navItems.map((item) => (
                <li key={item.key}>
                  <a href={item.href} className="text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm">
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-foreground">Contact</p>
            <div className="space-y-2.5">
              <a href={`mailto:${t.contact.email}`} className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm">
                <Mail className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span className="truncate">{t.contact.email}</span>
              </a>
              <a href={`tel:${t.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm">
                <Phone className="h-3.5 w-3.5 shrink-0 text-primary" />
                {t.contact.phone}
              </a>
            </div>
          </div>
        </div>
        <Separator className="my-6" />
        <p className="text-xs text-muted-foreground">© {year} MAKAN Engineering. {t.footer.rights}</p>
      </div>
    </footer>
  );
}
