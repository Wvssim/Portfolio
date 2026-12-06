"use client";

import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/language-context";
import { LOCALES, LOCALE_LABELS } from "@/lib/i18n/translations";

export default function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"ghost"}
          aria-label="Change language"
          className={cn("h-6 w-fit px-2 gap-1 bg-transparent", className)}
        >
          <Languages className="h-4 w-4" />
          <span className="text-xs font-medium">{LOCALE_LABELS[locale]}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-fit p-1 flex gap-1">
        {LOCALES.map((l) => (
          <Button
            key={l}
            variant={l === locale ? "default" : "ghost"}
            size="sm"
            className="px-2 text-xs"
            onClick={() => setLocale(l)}
          >
            {LOCALE_LABELS[l]}
          </Button>
        ))}
      </PopoverContent>
    </Popover>
  );
}
