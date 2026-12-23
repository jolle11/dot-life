"use client";

import {
  CaretDown,
  Check,
  CirclesFour,
  DownloadSimple,
  Export,
  LinkSimple,
  List,
  UploadSimple,
} from "@phosphor-icons/react";
import { AnimatePresence, domAnimation, LazyMotion, m } from "framer-motion";
import dynamic from "next/dynamic";
import {
  type ChangeEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { DotGrid } from "@/components/DotGrid";
import { Footer } from "@/components/Footer";
import { LocalePicker } from "@/components/LocalePicker";
import { MilestoneEditor } from "@/components/MilestoneEditor";
import { QuickMilestone } from "@/components/QuickMilestone";
import { SeoContent } from "@/components/SeoContent";
import { StatsPanel } from "@/components/StatsPanel";
import { ThemeToggle } from "@/components/ThemeToggle";
import { parseLocalDate } from "@/lib/calculations";
import {
  getDateLocale,
  I18nProvider,
  LOCALE_STORAGE_KEY,
  type Locale,
  locales,
} from "@/lib/i18n";
import { decodeShareURL, encodeShareURL, shareDataToConfig } from "@/lib/share";
import {
  defaultConfig,
  loadConfig,
  parseImportedConfig,
  saveConfig,
  THEME_STORAGE_KEY,
} from "@/lib/storage";
import type { LifeConfig, Milestone } from "@/lib/types";

interface Props {
  initialConfig?: LifeConfig;
  initialSharedConfig?: LifeConfig | null;
  showSeoContent?: boolean;
}

type ThemePreference = "light" | "dark" | "system";
type ToastTone = "error" | "success";

const HelpDialog = dynamic(
  () => import("@/components/HelpDialog").then((mod) => mod.HelpDialog),
  { ssr: false },
);
const SettingsDrawer = dynamic(
  () => import("@/components/SettingsDrawer").then((mod) => mod.SettingsDrawer),
  { ssr: false },
);
const WelcomeScreen = dynamic(() =>
  import("@/components/WelcomeScreen").then((mod) => mod.WelcomeScreen),
);

function getStoredThemePreference(): ThemePreference {
  const theme = localStorage.getItem(THEME_STORAGE_KEY);
  return theme === "light" || theme === "dark" ? theme : "system";
}

function applyThemePreference(theme: ThemePreference): void {
  if (theme === "system") {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    document.documentElement.classList.toggle("dark", prefersDark);
    return;
  }

  document.documentElement.classList.toggle("dark", theme === "dark");
}

function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && value in locales;
}

function isThemePreference(value: unknown): value is ThemePreference {
  return value === "light" || value === "dark" || value === "system";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function HomeClient({
  initialConfig = defaultConfig,
  initialSharedConfig = null,
  showSeoContent = false,
}: Props) {
  const [config, setConfig] = useState<LifeConfig>(initialConfig);
  const [sharedConfig, setSharedConfig] = useState<LifeConfig | null>(
    initialSharedConfig,
  );
  const [showControls, setShowControls] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [quickMilestoneDate, setQuickMilestoneDate] = useState<Date | null>(
    null,
  );
  const [locale, setLocale] = useState<Locale>("es");
  const [showHelp, setShowHelp] = useState(false);
  // Lazily mount the dialogs on first open, then keep them mounted so their
  // AnimatePresence can still play exit animations.
  const [helpMounted, setHelpMounted] = useState(false);
  const [controlsMounted, setControlsMounted] = useState(false);
  if (showHelp && !helpMounted) setHelpMounted(true);
  if (showControls && !controlsMounted) setControlsMounted(true);
  const [showMilestones, setShowMilestones] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    tone: ToastTone;
  } | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const clearGridHoverRef = useRef<(() => void) | null>(null);
  const swipeStartX = useRef<number | null>(null);
  const swipeStartY = useRef<number | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (initialSharedConfig) {
      setSharedConfig(initialSharedConfig);
      setConfig(initialSharedConfig);
    } else {
      const shareData = decodeShareURL(window.location.search);
      if (shareData) {
        const cfg = shareDataToConfig(shareData);
        setSharedConfig(cfg);
        setConfig(cfg);
      } else {
        setSharedConfig(null);
        setConfig(loadConfig());
      }
    }

    const themePreference = getStoredThemePreference();
    applyThemePreference(themePreference);

    // Follow OS preference when the user hasn't pinned a theme.
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const themeHandler = (e: MediaQueryListEvent) => {
      if (getStoredThemePreference() === "system") {
        document.documentElement.classList.toggle("dark", e.matches);
      }
    };
    mq.addEventListener("change", themeHandler);

    // Apply saved locale
    const savedLocale = localStorage.getItem(
      LOCALE_STORAGE_KEY,
    ) as Locale | null;
    if (savedLocale && savedLocale in locales) {
      setLocale(savedLocale);
    }

    return () => {
      mq.removeEventListener("change", themeHandler);
    };
  }, [initialSharedConfig]);

  const t = locales[locale];
  const dateLocale = getDateLocale(locale);

  const update = useCallback(
    (partial: Partial<LifeConfig>) => {
      const next = { ...config, ...partial };
      setConfig(next);
      saveConfig(next);
    },
    [config],
  );

  useEffect(() => {
    if (sharedConfig !== null) return;
    const handleTouchStart = (e: TouchEvent) => {
      swipeStartX.current = e.touches[0].clientX;
      swipeStartY.current = e.touches[0].clientY;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      if (swipeStartX.current === null || swipeStartY.current === null) return;
      const dx = e.changedTouches[0].clientX - swipeStartX.current;
      const dy = Math.abs(e.changedTouches[0].clientY - swipeStartY.current);
      // Ignore if more vertical than horizontal
      if (dy > Math.abs(dx)) return;
      // Swipe left from right edge → open drawer
      if (
        !showControls &&
        dx < -50 &&
        swipeStartX.current > window.innerWidth - 60
      ) {
        setShowControls(true);
      }
      // Swipe right while drawer is open → close drawer
      if (showControls && dx > 50) {
        setShowControls(false);
      }
      swipeStartX.current = null;
      swipeStartY.current = null;
    };
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [showControls, sharedConfig]);

  useEffect(() => {
    if (!config?.birthDate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      switch (e.key) {
        case "w":
        case "W":
          update({ viewMode: "weeks" });
          break;
        case "m":
        case "M":
          update({ viewMode: "months" });
          break;
        case "y":
        case "Y":
          update({ viewMode: "years" });
          break;
        case "?":
          setShowHelp((v) => !v);
          break;
        case "Escape":
          setShowHelp(false);
          setShowControls(false);
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [config, update]);

  const showToast = useCallback(
    (message: string, tone: ToastTone = "error") => {
      if (toastTimeoutRef.current !== null) {
        window.clearTimeout(toastTimeoutRef.current);
      }

      setToast({ message, tone });
      toastTimeoutRef.current = window.setTimeout(() => {
        setToast(null);
        toastTimeoutRef.current = null;
      }, 3000);
    },
    [],
  );

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current !== null) {
        window.clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const exportChart = useCallback(async () => {
    if (!gridRef.current || exporting) return;
    setExporting(true);
    // Clear any hovered tooltip so it doesn't appear in the exported image
    clearGridHoverRef.current?.();
    await new Promise((r) =>
      requestAnimationFrame(() => requestAnimationFrame(r)),
    );
    try {
      const { toPng } = await import("html-to-image");
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      const dataUrl = await toPng(gridRef.current, {
        backgroundColor: document.documentElement.classList.contains("dark")
          ? "#18181b"
          : "#ffffff",
        pixelRatio: isMobile ? 1 : 2,
        width: gridRef.current.scrollWidth,
        height: gridRef.current.scrollHeight,
        style: { overflow: "hidden" },
      });

      // Convert data URL to blob for better mobile compatibility
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], "dot-life.png", { type: "image/png" });

      // Use Web Share API on mobile if available
      if (isMobile && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] });
      } else {
        // Desktop fallback: download via link
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = "dot-life.png";
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
      }
    } catch {
      showToast(t.exportError);
    } finally {
      setExporting(false);
    }
  }, [exporting, showToast, t.exportError]);

  const handleShare = useCallback(async () => {
    if (!config || !config.birthDate) return;
    try {
      const url = encodeShareURL(
        parseLocalDate(config.birthDate),
        config.lifeExpectancy,
        config.viewMode,
        config.milestones,
      );
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      showToast(t.shareLinkError);
    }
  }, [config, showToast, t.shareLinkError]);

  const exportData = useCallback(() => {
    try {
      const payload = {
        app: "dot-life",
        version: 1,
        exportedAt: new Date().toISOString(),
        locale,
        theme: getStoredThemePreference(),
        config,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = `dot-life-data-${new Date().toISOString().slice(0, 10)}.json`;
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      showToast(t.exportDataError);
    }
  }, [config, locale, showToast, t.exportDataError]);

  const importData = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file) return;

      try {
        const raw = JSON.parse(await file.text()) as unknown;
        const nextConfig = parseImportedConfig(raw);
        if (!nextConfig) {
          showToast(t.importDataError);
          return;
        }

        let nextLocale = locale;
        let nextTheme = getStoredThemePreference();

        if (isRecord(raw)) {
          if (isLocale(raw.locale)) {
            nextLocale = raw.locale;
          }
          if (isThemePreference(raw.theme)) {
            nextTheme = raw.theme;
          }
        }

        setSharedConfig(null);
        setConfig(nextConfig);
        saveConfig(nextConfig);
        setLocale(nextLocale);
        localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);

        if (nextTheme === "system") {
          localStorage.removeItem(THEME_STORAGE_KEY);
        } else {
          localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
        }
        applyThemePreference(nextTheme);
        setShowControls(false);
        setShowMilestones(false);
        setQuickMilestoneDate(null);
        showToast(t.importDataSuccess, "success");
      } catch {
        showToast(t.importDataError);
      }
    },
    [locale, showToast, t.importDataError, t.importDataSuccess],
  );

  const isShared = sharedConfig !== null;

  useEffect(() => {
    document.title = t.pageTitle;
    document.documentElement.lang = locale;
  }, [t.pageTitle, locale]);

  if (!config.birthDate) {
    return (
      <LazyMotion features={domAnimation} strict>
        <I18nProvider value={t}>
          <div className="bg-white dark:bg-zinc-900">
            <WelcomeScreen onSubmit={(birthDate) => update({ birthDate })} />
            {showSeoContent && (
              <main className="mx-auto max-w-6xl px-4 pb-12">
                <SeoContent locale={locale} />
              </main>
            )}
            <Footer />
          </div>
        </I18nProvider>
      </LazyMotion>
    );
  }

  const birthDate = parseLocalDate(config.birthDate);

  return (
    <LazyMotion features={domAnimation} strict>
      <I18nProvider value={t}>
        <div className="min-h-screen bg-white dark:bg-zinc-900">
          <input
            ref={importInputRef}
            type="file"
            accept="application/json,.json"
            onChange={importData}
            className="hidden"
          />

          {/* Header */}
          <header className="sticky top-0 z-40 border-b border-zinc-100 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <CirclesFour
                  size={24}
                  weight="duotone"
                  className="text-zinc-800 dark:text-zinc-200"
                />
                <h1 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                  dot life
                </h1>
              </div>
              <div className="flex items-center gap-2">
                {!isShared && (
                  <button
                    type="button"
                    onClick={handleShare}
                    className="rounded-lg border border-zinc-200 p-2 text-zinc-500 transition-colors hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-100"
                    aria-label={t.shareLink}
                  >
                    {linkCopied ? (
                      <Check size={18} className="text-emerald-500" />
                    ) : (
                      <LinkSimple size={18} />
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={exportChart}
                  disabled={exporting}
                  className="hidden sm:inline-flex rounded-lg border border-zinc-200 p-2 text-zinc-500 transition-colors hover:text-zinc-900 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-100"
                  aria-label={t.exportChart}
                >
                  {exporting ? (
                    <div className="h-[18px] w-[18px] animate-spin rounded-full border-2 border-current border-t-transparent" />
                  ) : (
                    <Export size={18} />
                  )}
                </button>
                {!isShared && (
                  <>
                    <button
                      type="button"
                      onClick={() => importInputRef.current?.click()}
                      className="hidden md:inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      <UploadSimple size={18} />
                      {t.importData}
                    </button>
                    <button
                      type="button"
                      onClick={exportData}
                      className="hidden md:inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      <DownloadSimple size={18} />
                      {t.exportData}
                    </button>
                  </>
                )}
                <LocalePicker value={locale} onChange={setLocale} />
                <ThemeToggle />
                {!isShared && (
                  <button
                    type="button"
                    onClick={() => setShowControls(!showControls)}
                    className="rounded-lg border border-zinc-200 p-2 text-zinc-500 transition-colors hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-100"
                    aria-label={t.settings}
                  >
                    <List size={18} />
                  </button>
                )}
              </div>
            </div>
          </header>

          <main className="mx-auto max-w-6xl px-4 py-6">
            {/* Shared view banner */}
            {isShared && (
              <div className="mb-6 flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-700 dark:bg-zinc-800/50">
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {t.sharedView}
                </p>
                <a
                  href="/"
                  className="text-sm font-medium text-zinc-900 underline underline-offset-2 hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-300"
                >
                  {t.welcomeStart}
                </a>
              </div>
            )}

            {/* Stats */}
            {!isShared && (
              <div className="mb-3">
                <StatsPanel
                  birthDate={birthDate}
                  lifeExpectancy={config.lifeExpectancy}
                  locale={locale}
                />
              </div>
            )}

            {/* Milestones */}
            {!isShared && (
              <div className="mb-3 rounded-lg border border-zinc-200 dark:border-zinc-700 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowMilestones((v) => !v)}
                  className="flex w-full items-center justify-between p-3 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                >
                  <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                    {t.milestones} ({config.milestones.length})
                  </span>
                  <CaretDown
                    size={16}
                    className={`text-zinc-400 transition-transform duration-200 ${showMilestones ? "rotate-180" : ""}`}
                  />
                </button>
                {showMilestones && (
                  <div className="border-t border-zinc-200 dark:border-zinc-700 p-4">
                    <MilestoneEditor
                      milestones={config.milestones}
                      onChange={(milestones) => update({ milestones })}
                      birthDate={config.birthDate}
                    />
                  </div>
                )}
              </div>
            )}

            {/* Dot Grid */}
            <div
              ref={gridRef}
              className="rounded-xl border border-zinc-200 p-4 sm:p-6 dark:border-zinc-700"
            >
              <DotGrid
                birthDate={birthDate}
                lifeExpectancy={config.lifeExpectancy}
                viewMode={config.viewMode}
                milestones={config.milestones}
                dotShape={config.dotShape ?? "circle"}
                onDotClick={
                  isShared ? undefined : (date) => setQuickMilestoneDate(date)
                }
                dateLocale={dateLocale}
                clearHoverRef={clearGridHoverRef}
              />
            </div>

            {showSeoContent && <SeoContent locale={locale} />}
          </main>

          {!isShared && controlsMounted && (
            <SettingsDrawer
              open={showControls}
              onClose={() => setShowControls(false)}
              config={config}
              onUpdate={update}
              onShowHelp={() => setShowHelp(true)}
            />
          )}

          {helpMounted && (
            <HelpDialog open={showHelp} onClose={() => setShowHelp(false)} />
          )}

          {!isShared && quickMilestoneDate && (
            <QuickMilestone
              date={quickMilestoneDate}
              existingMilestones={config.milestones}
              onSave={(milestone: Milestone) => {
                update({ milestones: [...config.milestones, milestone] });
                setQuickMilestoneDate(null);
              }}
              onCancel={() => setQuickMilestoneDate(null)}
              dateLocale={dateLocale}
            />
          )}

          {/* Footer */}
          <Footer />

          {/* Error toast */}
          <AnimatePresence>
            {toast && (
              <m.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg px-4 py-2.5 text-sm shadow-lg ${
                  toast.tone === "success"
                    ? "border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                    : "border border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300"
                }`}
              >
                {toast.message}
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </I18nProvider>
    </LazyMotion>
  );
}
