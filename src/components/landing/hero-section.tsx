"use client";

import { ArrowRight, ChevronDown, Zap } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[88vh] overflow-hidden flex items-center bg-background">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[100px]" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/6 blur-3xl" />
      <div className="absolute right-[15%] top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-primary/5 blur-2xl" />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* Text */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary backdrop-blur-sm sm:text-sm sm:px-4">
              <Zap className="h-3 w-3 fill-primary sm:h-3.5 sm:w-3.5" />
              {t.hero.tagline}
            </div>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              {t.hero.title}
            </h1>
            <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-primary to-primary/40" />
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg xl:text-xl">
              {t.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="gap-2 bg-primary px-5 shadow-lg shadow-primary/25 hover:bg-primary/90 text-sm sm:px-6">
                <a href="#contact">
                  {t.hero.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2 border-border/60 bg-background/50 px-5 sm:px-6 text-sm hover:bg-background/80">
                <a href="#diensten">{t.hero.ctaSecondary}</a>
              </Button>
            </div>

          </div>

          {/* Animated logo video + CDCP badge */}
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="relative w-56 sm:w-72 md:w-80 lg:w-[26rem] xl:w-[30rem]">
              <div className="absolute inset-[10%] rounded-full bg-primary/25 blur-[80px]" />
              <video
                src="/Makan-Yawn.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="relative w-full mix-blend-multiply dark:mix-blend-screen"
              />
            </div>
            <div className="flex items-center gap-3">
              <img
                src="/cdcp-badge.webp"
                alt="CDCP Certified Data Centre Professional"
                width={713}
                height={699}
                decoding="async"
                className="h-16 w-16 sm:h-20 sm:w-20 drop-shadow-md"
              />
              <div>
                <p className="text-xs font-semibold text-foreground">CDCP® Certified</p>
                <p className="text-xs text-muted-foreground">EPI Data Centre Management</p>
                <p className="text-xs text-muted-foreground">Certified by EXIN</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground/40">
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </div>
    </section>
  );
}
