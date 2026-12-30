"use client";

import { useState } from "react";
import { inputClass, labelClass } from "@/components/ui";
import { useT } from "@/lib/i18n";
import { useTodayDateInputMax } from "@/lib/useTodayDateInputMax";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function BirthDateInput({ value, onChange }: Props) {
  const t = useT();
  const today = useTodayDateInputMax();
  // Date inputs report "" and years like 0019 while being typed into. Keep
  // those here so a half-typed date never reaches the saved config.
  const [draft, setDraft] = useState(value);

  return (
    <label className={`flex flex-col gap-2 ${labelClass}`}>
      {t.birthDate}
      <input
        type="date"
        value={draft}
        min="1900-01-01"
        max={today}
        onChange={(e) => {
          setDraft(e.target.value);
          if (e.target.value && e.target.validity.valid) {
            onChange(e.target.value);
          }
        }}
        onBlur={() => setDraft(value)}
        className={inputClass}
      />
    </label>
  );
}
