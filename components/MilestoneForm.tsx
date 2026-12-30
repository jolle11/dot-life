"use client";

import { useState } from "react";
import { Button, inputClass, labelClass } from "@/components/ui";
import { getColorName, MILESTONE_COLORS } from "@/lib/colors";
import { useT } from "@/lib/i18n";
import type { Milestone } from "@/lib/types";

export type MilestoneData = Omit<Milestone, "id">;

export function nextMilestoneColor(count: number): string {
  return MILESTONE_COLORS[count % MILESTONE_COLORS.length].value;
}

function ColorPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (color: string) => void;
}) {
  const t = useT();
  return (
    <div className="flex flex-wrap gap-3 py-1">
      {MILESTONE_COLORS.map((c) => (
        <button
          key={c.value}
          type="button"
          onClick={() => onChange(c.value)}
          title={getColorName(c, t)}
          aria-label={getColorName(c, t)}
          aria-pressed={value === c.value}
          className={`h-6 w-6 rounded-full ring-offset-2 ring-offset-white dark:ring-offset-zinc-900 ${
            value === c.value
              ? "ring-2 ring-zinc-900 dark:ring-zinc-100"
              : "hover:ring-2 hover:ring-zinc-300 dark:hover:ring-zinc-600"
          }`}
          style={{ backgroundColor: c.value }}
        />
      ))}
    </div>
  );
}

interface Props {
  initial: MilestoneData;
  birthDate: string;
  submitLabel: string;
  onSave: (data: MilestoneData) => void;
  onCancel: () => void;
  onDelete?: () => void;
}

export function MilestoneForm({
  initial,
  birthDate,
  submitLabel,
  onSave,
  onCancel,
  onDelete,
}: Props) {
  const t = useT();
  const [label, setLabel] = useState(initial.label);
  const [date, setDate] = useState(initial.date);
  const [endDate, setEndDate] = useState(initial.endDate ?? "");
  const [isRange, setIsRange] = useState(!!initial.endDate);
  const [color, setColor] = useState(initial.color);

  const invalid =
    !label.trim() || !date || (isRange && endDate !== "" && endDate < date);

  return (
    <form
      noValidate
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (invalid) return;
        onSave({
          label: label.trim(),
          date,
          color,
          endDate: isRange && endDate ? endDate : undefined,
        });
      }}
    >
      <input
        type="text"
        // biome-ignore lint/a11y/noAutofocus: the form opens on user request
        autoFocus
        data-autofocus
        placeholder={t.milestonePlaceholder}
        aria-label={t.milestonePlaceholder}
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        className={inputClass}
      />
      <label className={`flex flex-col gap-2 ${labelClass}`}>
        {t.startDate}
        <input
          type="date"
          value={date}
          min={birthDate}
          onChange={(e) => setDate(e.target.value)}
          className={inputClass}
        />
      </label>
      <label
        className={`flex cursor-pointer select-none items-center gap-2 ${labelClass}`}
      >
        <input
          type="checkbox"
          checked={isRange}
          onChange={(e) => setIsRange(e.target.checked)}
          className="h-4 w-4 accent-zinc-900 dark:accent-zinc-100"
        />
        {t.addEndDate}
      </label>
      {isRange && (
        <input
          type="date"
          aria-label={t.endDate}
          value={endDate}
          min={date || birthDate}
          onChange={(e) => setEndDate(e.target.value)}
          className={inputClass}
        />
      )}
      <ColorPicker value={color} onChange={setColor} />
      <div className="flex flex-wrap gap-2">
        <Button type="submit" variant="primary" disabled={invalid}>
          {submitLabel}
        </Button>
        <Button onClick={onCancel}>{t.cancel}</Button>
        {onDelete && (
          <Button variant="danger" onClick={onDelete}>
            {t.deleteMilestone}
          </Button>
        )}
      </div>
    </form>
  );
}
