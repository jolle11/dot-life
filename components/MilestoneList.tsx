"use client";

import { Button, headingClass } from "@/components/ui";
import { formatDateRange } from "@/lib/calculations";
import { useT } from "@/lib/i18n";
import type { Milestone } from "@/lib/types";

interface Props {
  milestones: Milestone[];
  dateLocale: string;
  onAdd: () => void;
  onEdit: (milestone: Milestone) => void;
}

/** Milestones by name and date. Doubles as the legend for the grid colors. */
export function MilestoneList({
  milestones,
  dateLocale,
  onAdd,
  onEdit,
}: Props) {
  const t = useT();

  return (
    <section>
      <h2 className={headingClass}>{t.milestones}</h2>

      {milestones.length === 0 ? (
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          {t.noMilestones}
        </p>
      ) : (
        <ul className="-mx-3 mt-2">
          {milestones.map((m) => (
            <li key={m.id}>
              <button
                type="button"
                onClick={() => onEdit(m)}
                className="flex w-full items-baseline gap-3 rounded-lg px-3 py-2 text-start text-sm transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: m.color }}
                />
                <span className="min-w-0">
                  <span className="block break-words text-zinc-900 dark:text-zinc-100">
                    {m.label}
                  </span>
                  <span className="block text-zinc-600 dark:text-zinc-400">
                    {formatDateRange(m.date, m.endDate, dateLocale)}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Button className="mt-3" onClick={onAdd}>
        {t.addMilestone}
      </Button>
    </section>
  );
}
