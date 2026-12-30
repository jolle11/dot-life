"use client";

import { Circle, Diamond, Square } from "@phosphor-icons/react";
import { SegmentedControl } from "@/components/ui";
import { useT } from "@/lib/i18n";
import type { DotShape } from "@/lib/types";

interface Props {
  value: DotShape;
  onChange: (shape: DotShape) => void;
}

export function DotShapePicker({ value, onChange }: Props) {
  const t = useT();
  return (
    <SegmentedControl
      label={t.dotShape}
      value={value}
      onChange={onChange}
      options={[
        { value: "circle", label: "circle", icon: <Circle size={20} /> },
        { value: "square", label: "square", icon: <Square size={20} /> },
        { value: "diamond", label: "diamond", icon: <Diamond size={20} /> },
      ]}
    />
  );
}
