"use client";

import { Mail, Phone, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="scroll-mt-16 bg-muted/30 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
          {/* Left */}
          <div className="flex flex-col justify-center">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="h-px w-8 bg-primary" />
              Contact
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{t.contact.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{t.contact.intro}</p>

            <div className="mt-6 space-y-3">
              <a href={`mailto:${t.contact.email}`} className="group flex items-center gap-3 rounded-xl border border-border/60 bg-card p-3.5 sm:p-4 text-sm transition-all hover:border-primary/30 hover:shadow-md">
                <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">E-mail</p>
                  <p className="truncate font-medium text-sm">{t.contact.email}</p>
                </div>
                <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-transparent transition-all group-hover:text-primary" />
              </a>
              <a href={`tel:${t.contact.phone.replace(/\s/g, "")}`} className="group flex items-center gap-3 rounded-xl border border-border/60 bg-card p-3.5 sm:p-4 text-sm transition-all hover:border-primary/30 hover:shadow-md">
                <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Telefoon</p>
                  <p className="font-medium text-sm">{t.contact.phone}</p>
                </div>
                <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-transparent transition-all group-hover:text-primary" />
              </a>
            </div>
          </div>

          {/* Form */}
          <form className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xl shadow-black/5" onSubmit={(e) => e.preventDefault()}>
            <h3 className="mb-5 text-base font-semibold sm:text-lg">Stuur een bericht</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-medium sm:text-sm">{t.contact.nameLabel}</label>
                <input id="name" name="name" type="text" className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-primary/50 focus:ring-2 focus:ring-primary/15" />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium sm:text-sm">{t.contact.emailLabel}</label>
                <input id="email" name="email" type="email" className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-primary/50 focus:ring-2 focus:ring-primary/15" />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium sm:text-sm">{t.contact.messageLabel}</label>
                <textarea id="message" name="message" rows={5} className="flex w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-primary/50 focus:ring-2 focus:ring-primary/15" />
              </div>
              <Button type="submit" className="w-full gap-2 bg-primary shadow-md shadow-primary/20 hover:bg-primary/90">
                {t.contact.submit}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
