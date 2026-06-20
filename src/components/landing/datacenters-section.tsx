"use client";

import { Building2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const rackPhotos = [
  { src: "/rack-4.png", label: "Server rack cabling" },
  { src: "/rack-7.png", label: "High-density blade setup" },
  { src: "/rack-1.png", label: "Storage array" },
  { src: "/rack-3.png", label: "Network cabling" },
];

export function DatacentersSection() {
  const { t } = useLanguage();

  return (
    <section id="datacenters" className="scroll-mt-16 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 sm:mb-12">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="h-px w-8 bg-primary" />
            Datacenters
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{t.datacenters.title}</h2>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground sm:text-base">{t.datacenters.intro}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {t.datacenters.items.map((name) => (
            <div key={name} className="group flex flex-col items-center justify-center rounded-xl border border-border/60 bg-card p-4 sm:p-6 text-center transition-all duration-300 hover:border-primary/30 hover:bg-primary/5 hover:shadow-lg">
              <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 text-primary ring-1 ring-primary/10 transition-all group-hover:from-primary/25 group-hover:to-primary/10">
                <Building2 className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <span className="text-xs font-semibold leading-tight sm:text-sm">{name}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {rackPhotos.map((photo) => (
            <div key={photo.src} className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-border/60">
              <img
                src={photo.src}
                alt={photo.label}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          ))}
        </div>

        {t.datacenters.outro && (
          <p className="mt-8 max-w-3xl text-xs text-muted-foreground sm:text-sm">{t.datacenters.outro}</p>
        )}
      </div>
    </section>
  );
}
