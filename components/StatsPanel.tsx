"use client";

import { CaretDown } from "@phosphor-icons/react";
import { getStats } from "@/lib/calculations";
import { useT } from "@/lib/i18n";

interface Props {
  birthDate: Date;
  lifeExpectancy: number;
  dateLocale: string;
}

function StatList({ items }: { items: [label: string, value: string][] }) {
  return (
    <dl className="space-y-3 text-sm">
      {items.map(([label, value]) => (
        <div key={label} className="flex items-baseline justify-between gap-4">
          <dt className="text-zinc-600 dark:text-zinc-400">{label}</dt>
          <dd className="shrink-0 font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function StatsPanel({ birthDate, lifeExpectancy, dateLocale }: Props) {
  const t = useT();
  const stats = getStats(birthDate, lifeExpectancy);

  const number = (value: number) =>
    new Intl.NumberFormat(dateLocale, {
      useGrouping: "always",
      maximumFractionDigits: 0,
    }).format(value);
  const unit = (value: number, name: "year" | "day") =>
    new Intl.NumberFormat(dateLocale, {
      style: "unit",
      unit: name,
      unitDisplay: "long",
    }).format(value);
  const percent = new Intl.NumberFormat(dateLocale, {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(stats.percentLived / 100);

  // Rough averages: 70 beats and 15 breaths a minute, 8 hours of sleep a day.
  const minutesLived = stats.daysLived * 24 * 60;

  return (
    <section>
      <StatList
        items={[
          [t.age, unit(stats.age, "year")],
          [t.lifeLived, percent],
          [t.weeksRemaining, number(stats.weeksRemaining)],
          [t.nextBirthday, unit(stats.daysUntilBirthday, "day")],
        ]}
      />
      <details className="group mt-3">
        <summary className="-mx-3 flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-800 [&::-webkit-details-marker]:hidden">
          {t.funStats}
          <CaretDown size={16} className="group-open:rotate-180" />
        </summary>
        <div className="mt-2">
          <StatList
            items={[
              [t.daysLived, number(stats.daysLived)],
              [t.weeksLived, number(stats.weeksLived)],
              [t.heartbeats, number(minutesLived * 70)],
              [t.breaths, number(minutesLived * 15)],
              [t.hoursSlept, number(stats.daysLived * 8)],
              [t.fullMoons, number(stats.daysLived / 29.53)],
            ]}
          />
        </div>
      </details>
    </section>
  );
}
