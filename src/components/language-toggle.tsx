"use client";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-provider";
import type { Locale } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  const options: { value: Locale; label: string }[] = [
    { value: "nl", label: "NL" },
    { value: "en", label: "EN" },
  ];

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-muted/50 p-0.5",
        className
      )}
      role="group"
      aria-label="Language"
    >
      {options.map((option) => (
        <Button
          key={option.value}
          type="button"
          variant={locale === option.value ? "default" : "ghost"}
          size="sm"
          className="h-7 px-2.5 text-xs"
          onClick={() => setLocale(option.value)}
          aria-pressed={locale === option.value}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}
