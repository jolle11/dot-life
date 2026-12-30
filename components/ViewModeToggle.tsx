"use client";

import { SegmentedControl } from "@/components/ui";
import { useT } from "@/lib/i18n";
import type { ViewMode } from "@/lib/types";

interface Props {
  value: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export function ViewModeToggle({ value, onChange }: Props) {
  const t = useT();
  return (
    <SegmentedControl
      label={t.view}
      value={value}
      onChange={onChange}
      options={[
        { value: "weeks", label: t.weeks },
        { value: "months", label: t.months },
        { value: "years", label: t.yearsView },
      ]}
    />
  );
}
