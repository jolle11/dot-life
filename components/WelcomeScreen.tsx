"use client";

import { useState } from "react";
import { Logo } from "@/components/Logo";
import { LocaleSelect, ThemeSelect } from "@/components/PreferenceSelects";
import { Button, inputClass } from "@/components/ui";
import { type Locale, useT } from "@/lib/i18n";
import { useTodayDateInputMax } from "@/lib/useTodayDateInputMax";

interface Props {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onSubmit: (birthDate: string) => void;
}

export function WelcomeScreen({ locale, onLocaleChange, onSubmit }: Props) {
  const [birthDate, setBirthDate] = useState("");
  const t = useT();
  const today = useTodayDateInputMax();

  return (
    <div className="mx-auto flex min-h-[85vh] max-w-6xl flex-col px-4">
      <div className="flex h-16 items-center justify-end gap-2">
        <div>
          <LocaleSelect value={locale} onChange={onLocaleChange} />
        </div>
        <div>
          <ThemeSelect />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
        <Logo size={64} className="-ms-[3px]" />
        <h1 className="mt-6 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          dot life
        </h1>
        <p className="mt-2 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {t.welcomeDescription}
        </p>

        <form
          className="mt-8 flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (birthDate) onSubmit(birthDate);
          }}
        >
          <label
            htmlFor="welcome-birthdate"
            className="text-sm font-medium text-zinc-900 dark:text-zinc-100"
          >
            {t.welcomeQuestion}
          </label>
          <input
            id="welcome-birthdate"
            type="date"
            value={birthDate}
            min="1900-01-01"
            max={today}
            onChange={(e) => setBirthDate(e.target.value)}
            className={inputClass}
          />
          <Button type="submit" variant="primary" disabled={!birthDate}>
            {t.welcomeStart}
          </Button>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            {t.welcomeFooter}
          </p>
        </form>
      </div>
    </div>
  );
}
