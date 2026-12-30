"use client";

import { X } from "@phosphor-icons/react";
import { AnimatePresence } from "framer-motion";
import { Dialog } from "@/components/Dialog";
import { IconButton } from "@/components/ui";
import { useT } from "@/lib/i18n";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function HelpDialog({ open, onClose }: Props) {
  const t = useT();
  const shortcuts = [
    { key: "W", desc: t.shortcutWeeks },
    { key: "M", desc: t.shortcutMonths },
    { key: "Y", desc: t.shortcutYears },
    { key: "?", desc: t.shortcutHelp },
    { key: "Esc", desc: t.shortcutClose },
  ];

  return (
    <AnimatePresence>
      {open && (
        <Dialog
          title={t.keyboardShortcuts}
          onClose={onClose}
          aside={
            <div className="-me-2.5">
              <IconButton label={t.close} onClick={onClose}>
                <X size={18} />
              </IconButton>
            </div>
          }
        >
          <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
            {shortcuts.map(({ key, desc }) => (
              <li key={key} className="flex items-center gap-3">
                <kbd className="min-w-10 rounded-lg bg-zinc-100 px-2 py-1 text-center font-sans text-xs font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
                  {key}
                </kbd>
                {desc}
              </li>
            ))}
          </ul>
        </Dialog>
      )}
    </AnimatePresence>
  );
}
