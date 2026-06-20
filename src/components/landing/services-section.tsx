"use client";

import { Hand, Layers, Server, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const icons = [Hand, Server, Layers];
const images = ["/rack-1.png", "/rack-3.png", "/rack-4.png"];

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="diensten" className="scroll-mt-16 bg-muted/30 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="h-px w-8 bg-primary" />
            Diensten
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{t.services.title}</h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">{t.services.subtitle}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((service, index) => {
            const Icon = icons[index];
            return (
              <Card key={service.title} className="group overflow-hidden border-border/60 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={images[index]}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent opacity-60" />
                </div>
                <CardHeader className="pb-3 pt-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10">
                      <Icon className="h-4 w-4" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-transparent transition-all group-hover:text-primary" />
                  </div>
                  <CardTitle className="text-base sm:text-lg">{service.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">{service.description}</CardDescription>
                </CardHeader>
                <CardContent />
              </Card>
            );
          })}
        </div>

        {t.services.footer && (
          <p className="mt-8 max-w-3xl rounded-xl border border-border/60 bg-card px-5 py-4 text-sm text-muted-foreground">
            {t.services.footer}
          </p>
        )}
      </div>
    </section>
  );
}
