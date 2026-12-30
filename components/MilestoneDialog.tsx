"use client";

import { Dialog } from "@/components/Dialog";
import { type MilestoneData, MilestoneForm } from "@/components/MilestoneForm";
import { useT } from "@/lib/i18n";

/** A milestone being edited (with id) or created (without). */
export type MilestoneDraft = MilestoneData & { id?: string };

interface Props {
  draft: MilestoneDraft;
  birthDate: string;
  onSave: (data: MilestoneData) => void;
  onDelete: () => void;
  onClose: () => void;
}

export function MilestoneDialog({
  draft,
  birthDate,
  onSave,
  onDelete,
  onClose,
}: Props) {
  const t = useT();
  const isNew = draft.id === undefined;

  return (
    <Dialog title={isNew ? t.newMilestone : draft.label} onClose={onClose}>
      <MilestoneForm
        initial={draft}
        birthDate={birthDate}
        submitLabel={isNew ? t.addMilestone : t.saveMilestone}
        onSave={onSave}
        onCancel={onClose}
        onDelete={isNew ? undefined : onDelete}
      />
    </Dialog>
  );
}
