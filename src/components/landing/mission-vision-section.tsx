"use client";

import { Target, Telescope } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

export function MissionVisionSection() {
  const { t } = useLanguage();

  return (
    <section id="missie" className="scroll-mt-16 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 sm:mb-12">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="h-px w-8 bg-primary" />
            Missie & Visie
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{t.mission.title}</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {[
            { icon: Target, title: t.mission.missionTitle, text: t.mission.missionText },
            { icon: Telescope, title: t.mission.visionTitle, text: t.mission.visionText },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8 transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-primary/5 blur-3xl transition-all duration-500 group-hover:bg-primary/10" />
              <div className="relative">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 text-primary ring-1 ring-primary/10">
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
