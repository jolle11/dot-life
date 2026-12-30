"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { headingClass } from "@/components/ui";
import { useFocusTrap } from "@/lib/useFocusTrap";

export const backdropClass = "fixed inset-0 z-40 bg-black/40";

interface Props {
  title: string;
  /** Sits opposite the title: a date, a close button. */
  aside?: ReactNode;
  onClose: () => void;
  children: ReactNode;
}

/** Centered modal. Wrap it in AnimatePresence to play the exit animation. */
export function Dialog({ title, aside, onClose, children }: Props) {
  const trapRef = useFocusTrap<HTMLDivElement>();

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className={`${backdropClass} flex items-center justify-center p-4`}
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={trapRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
        }}
      >
        <div className="mb-4 flex min-h-10 items-center justify-between gap-4">
          <h2 className={headingClass}>{title}</h2>
          {aside}
        </div>
        {children}
      </div>
    </m.div>
  );
}
