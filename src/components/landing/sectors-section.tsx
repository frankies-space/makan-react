"use client";

import { useLanguage } from "@/components/language-provider";

export function SectorsSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-muted/30 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 sm:mb-12">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="h-px w-8 bg-primary" />
            Sectoren
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{t.sectors.title}</h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">{t.sectors.subtitle}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {t.sectors.items.map((sector, index) => (
            <div
              key={sector.name}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-2.5 flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-semibold text-sm sm:text-base">{sector.name}</span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{sector.description}</p>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-primary to-primary/50 transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
