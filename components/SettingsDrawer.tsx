"use client";

import { X } from "@phosphor-icons/react";
import { AnimatePresence, domMax, LazyMotion, m } from "framer-motion";
import type { ReactNode } from "react";
import { BirthDateInput } from "@/components/BirthDateInput";
import { backdropClass } from "@/components/Dialog";
import { DotShapePicker } from "@/components/DotShapePicker";
import { LifeExpectancySlider } from "@/components/LifeExpectancySlider";
import { LocaleSelect, ThemeSelect } from "@/components/PreferenceSelects";
import { Button, headingClass, IconButton, labelClass } from "@/components/ui";
import { type Locale, useT } from "@/lib/i18n";
import type { LifeConfig } from "@/lib/types";
import { useFocusTrap } from "@/lib/useFocusTrap";

interface Props {
  open: boolean;
  onClose: () => void;
  config: LifeConfig;
  onUpdate: (partial: Partial<LifeConfig>) => void;
  onShowHelp: () => void;
  /** Shared views are read-only: no life settings and no backups. */
  isShared: boolean;
  locale: Locale;
  dateLocale: string;
  onLocaleChange: (locale: Locale) => void;
  onDownloadImage: () => void;
  downloading: boolean;
  onSaveBackup: () => void;
  onRestoreBackup: () => void;
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className={labelClass}>{label}</span>
      {children}
    </div>
  );
}

function DrawerContent({
  onClose,
  config,
  onUpdate,
  onShowHelp,
  isShared,
  locale,
  dateLocale,
  onLocaleChange,
  onDownloadImage,
  downloading,
  onSaveBackup,
  onRestoreBackup,
}: Omit<Props, "open">) {
  const t = useT();
  const trapRef = useFocusTrap<HTMLElement>();

  return (
    <>
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        className={backdropClass}
        onClick={onClose}
      />

      <m.aside
        ref={trapRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.settings}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: 0, right: 0.6 }}
        dragMomentum={false}
        onDragEnd={(_, info) => {
          if (info.offset.x > 80 || info.velocity.x > 400) {
            onClose();
          }
        }}
        className="fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col bg-white shadow-xl dark:bg-zinc-900"
      >
        <div className="flex h-16 shrink-0 items-center justify-between ps-5 pe-2.5">
          <h2 className={headingClass}>{t.settings}</h2>
          <IconButton label={t.close} onClick={onClose}>
            <X size={18} />
          </IconButton>
        </div>

        <div className="flex flex-1 flex-col gap-10 overflow-y-auto px-5 pt-2 pb-8">
          {!isShared && (
            <div className="flex flex-col gap-6">
              <BirthDateInput
                value={config.birthDate}
                onChange={(birthDate) => onUpdate({ birthDate })}
              />
              {/* Dragging the thumb must not drag the drawer. */}
              <div onPointerDownCapture={(e) => e.stopPropagation()}>
                <LifeExpectancySlider
                  value={config.lifeExpectancy}
                  onChange={(lifeExpectancy) => onUpdate({ lifeExpectancy })}
                  dateLocale={dateLocale}
                />
              </div>
              <Field label={t.dotShape}>
                <DotShapePicker
                  value={config.dotShape ?? "circle"}
                  onChange={(dotShape) => onUpdate({ dotShape })}
                />
              </Field>
            </div>
          )}

          <div className="flex flex-col gap-6">
            <Field label={t.language}>
              <LocaleSelect value={locale} onChange={onLocaleChange} />
            </Field>
            <Field label={t.theme}>
              <ThemeSelect />
            </Field>
          </div>

          <div className="flex flex-col gap-2">
            <Button onClick={onDownloadImage} disabled={downloading}>
              {t.exportChart}
            </Button>
            {!isShared && (
              <>
                <Button onClick={onSaveBackup}>{t.exportData}</Button>
                <Button onClick={onRestoreBackup}>{t.importData}</Button>
              </>
            )}
            <Button
              className="max-sm:hidden"
              onClick={() => {
                onClose();
                onShowHelp();
              }}
            >
              {t.keyboardShortcuts}
            </Button>
          </div>
        </div>
      </m.aside>
    </>
  );
}

export function SettingsDrawer({ open, ...rest }: Props) {
  // The drawer uses drag (swipe to close), which is not part of the
  // domAnimation feature set loaded at the app root.
  return (
    <LazyMotion features={domMax} strict>
      <AnimatePresence>{open && <DrawerContent {...rest} />}</AnimatePresence>
    </LazyMotion>
  );
}
