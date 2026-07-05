"use client";

import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

export function QualitySection() {
  const { t } = useLanguage();

  return (
    <section id="kwaliteit" className="scroll-mt-16 bg-muted/30 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="h-px w-8 bg-primary" />
              Kwaliteit
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{t.quality.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{t.quality.intro}</p>

            <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-border/60 bg-card p-4 shadow-sm">
              <img
                src="/cdcp-badge.webp"
                alt="CDCP Certified"
                width={713}
                height={699}
                loading="lazy"
                decoding="async"
                className="h-20 w-20 drop-shadow-sm"
              />
              <div>
                <p className="text-sm font-semibold text-foreground">CDCP® Gecertificeerd</p>
                <p className="text-xs text-muted-foreground mt-0.5">EPI Data Centre Management</p>
                <p className="text-xs text-muted-foreground">Certified by EXIN</p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {t.quality.items.map((item) => (
              <div
                key={item}
                className="group flex items-start gap-3 rounded-xl border border-border/60 bg-card p-4 transition-all duration-200 hover:border-primary/25 hover:shadow-md hover:shadow-primary/5"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground">{item}</span>
              </div>
            ))}
            {t.quality.outro && (
              <p className="pt-1 px-1 text-xs text-muted-foreground sm:text-sm">{t.quality.outro}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
