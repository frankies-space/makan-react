"use client";

import { useLanguage } from "@/components/language-provider";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="over-ons" className="scroll-mt-16 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="h-px w-8 bg-primary" />
              Over ons
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{t.about.title}</h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
            </div>
          </div>
          <div className="relative mt-4 lg:mt-0">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-xl">
              <img
                src="/rack-5.png"
                alt="Datacenter rack"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>
            <div className="absolute -bottom-4 -left-3 rounded-xl border border-border bg-card px-4 py-2.5 shadow-lg">
              <p className="text-xl font-bold text-primary sm:text-2xl">15+</p>
              <p className="text-xs text-muted-foreground">Jaar expertise</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
