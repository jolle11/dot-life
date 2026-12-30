"use client";

import { useEffect, useState } from "react";
import { inputClass } from "@/components/ui";
import { type Locale, locales, useT } from "@/lib/i18n";
import { getStoredTheme, saveTheme, type ThemePreference } from "@/lib/theme";

export function LocaleSelect({
  value,
  onChange,
}: {
  value: Locale;
  onChange: (locale: Locale) => void;
}) {
  const t = useT();
  return (
    <select
      aria-label={t.language}
      value={value}
      onChange={(e) => onChange(e.target.value as Locale)}
      className={inputClass}
    >
      {(Object.keys(locales) as Locale[]).map((key) => (
        <option key={key} value={key}>
          {locales[key].localeName}
        </option>
      ))}
    </select>
  );
}

export function ThemeSelect() {
  const t = useT();
  const [theme, setTheme] = useState<ThemePreference>("system");

  useEffect(() => setTheme(getStoredTheme()), []);

  return (
    <select
      aria-label={t.theme}
      value={theme}
      onChange={(e) => {
        const next = e.target.value as ThemePreference;
        setTheme(next);
        saveTheme(next);
      }}
      className={inputClass}
    >
      <option value="system">{t.themeSystem}</option>
      <option value="light">{t.themeLight}</option>
      <option value="dark">{t.themeDark}</option>
    </select>
  );
}
