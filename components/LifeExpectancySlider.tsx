"use client";

import { labelClass } from "@/components/ui";
import { useT } from "@/lib/i18n";

interface Props {
  value: number;
  onChange: (value: number) => void;
  dateLocale: string;
}

export function LifeExpectancySlider({ value, onChange, dateLocale }: Props) {
  const t = useT();
  const formatted = new Intl.NumberFormat(dateLocale, {
    style: "unit",
    unit: "year",
    unitDisplay: "long",
  }).format(value);

  return (
    <label className={`flex flex-col gap-2 ${labelClass}`}>
      <span className="flex justify-between gap-4">
        {t.lifeExpectancy}
        <span className="tabular-nums text-zinc-900 dark:text-zinc-100">
          {formatted}
        </span>
      </span>
      <input
        type="range"
        min={50}
        max={120}
        value={value}
        aria-valuetext={formatted}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-zinc-900 dark:accent-zinc-100"
      />
    </label>
  );
}
