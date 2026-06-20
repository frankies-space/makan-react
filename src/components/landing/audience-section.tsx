"use client";

import { Globe, MapPin } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

export function AudienceSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 sm:mb-12">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="h-px w-8 bg-primary" />
            Doelgroep
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{t.audience.title}</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {[
            { icon: MapPin, title: t.audience.dutchTitle, text: t.audience.dutchText },
            { icon: Globe, title: t.audience.intlTitle, text: t.audience.intlText },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card to-accent/20 p-6 sm:p-8 transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
              <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-primary/5 blur-2xl" />
              <div className="relative">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-md shadow-primary/25">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-3 text-lg font-bold sm:text-xl">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
