"use client";

import { Check, GearSix, LinkSimple } from "@phosphor-icons/react";
import { AnimatePresence, domAnimation, LazyMotion } from "framer-motion";
import dynamic from "next/dynamic";
import {
  type ChangeEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { DotGrid } from "@/components/DotGrid";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  MilestoneDialog,
  type MilestoneDraft,
} from "@/components/MilestoneDialog";
import {
  type MilestoneData,
  nextMilestoneColor,
} from "@/components/MilestoneForm";
import { MilestoneList } from "@/components/MilestoneList";
import { SeoContent } from "@/components/SeoContent";
import { StatsPanel } from "@/components/StatsPanel";
import { buttonClass, IconButton } from "@/components/ui";
import { ViewModeToggle } from "@/components/ViewModeToggle";
import { formatLocalDateISO, parseLocalDate } from "@/lib/calculations";
import {
  getDateLocale,
  getDirection,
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
} from "@/lib/storage";
import {
  applyTheme,
  getStoredTheme,
  isThemePreference,
  saveTheme,
} from "@/lib/theme";
import type { LifeConfig, ViewMode } from "@/lib/types";

interface Props {
  initialConfig?: LifeConfig;
  initialSharedConfig?: LifeConfig | null;
  showSeoContent?: boolean;
}

const IMAGE_PADDING = 24;
// The only styles the grid uses. Copying every computed style of its 4,000+
// dots is what makes html-to-image slow.
const IMAGE_STYLES = [
  "align-items",
  "align-self",
  "appearance",
  "aspect-ratio",
  "background-color",
  "background-image",
  "border-radius",
  "border-width",
  "box-shadow",
  "box-sizing",
  "color",
  "column-gap",
  "direction",
  "display",
  "flex-shrink",
  "flex-wrap",
  "font-family",
  "font-size",
  "font-variant-numeric",
  "font-weight",
  "grid-template-columns",
  "height",
  "justify-content",
  "line-height",
  "list-style-type",
  "margin",
  "max-width",
  "opacity",
  "padding",
  "position",
  "rotate",
  "row-gap",
  "scale",
  "width",
];
const VIEW_MODES: ViewMode[] = ["weeks", "months", "years"];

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

function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && value in locales;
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
  const [milestoneDraft, setMilestoneDraft] = useState<MilestoneDraft | null>(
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
  const [error, setError] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const swipeStartY = useRef<number | null>(null);
  const errorTimeoutRef = useRef<number | null>(null);

  // Layout effect: the saved config replaces the server-rendered placeholder
  // before the browser paints. See lib/initScript.ts.
  useLayoutEffect(() => {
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
        const saved = loadConfig();
        const view = new URLSearchParams(window.location.search).get("view");
        const viewMode = VIEW_MODES.find((mode) => mode === view);
        setConfig(viewMode ? { ...saved, viewMode } : saved);
      }
    }

    delete document.documentElement.dataset.returning;
    applyTheme(getStoredTheme());

    // Follow OS preference when the user hasn't pinned a theme.
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const themeHandler = () => applyTheme(getStoredTheme());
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
      // A shared view must never overwrite the visitor's own data.
      if (sharedConfig !== null) return;
      saveConfig(next);
      if (partial.viewMode) {
        const url = new URL(window.location.href);
        url.searchParams.set("view", partial.viewMode);
        window.history.replaceState(null, "", url);
      }
    },
    [config, sharedConfig],
  );

  const changeLocale = useCallback((next: Locale) => {
    setLocale(next);
    localStorage.setItem(LOCALE_STORAGE_KEY, next);
  }, []);

  useEffect(() => {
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
  }, [showControls]);

  useEffect(() => {
    if (!config?.birthDate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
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

  const showError = useCallback((message: string) => {
    if (errorTimeoutRef.current !== null) {
      window.clearTimeout(errorTimeoutRef.current);
    }
    setError(message);
    errorTimeoutRef.current = window.setTimeout(() => {
      setError(null);
      errorTimeoutRef.current = null;
    }, 5000);
  }, []);

  useEffect(() => {
    return () => {
      if (errorTimeoutRef.current !== null) {
        window.clearTimeout(errorTimeoutRef.current);
      }
    };
  }, []);

  const exportChart = useCallback(async () => {
    if (!gridRef.current || exporting) return;
    setExporting(true);
    // Let React hide the tooltip and add the milestone legend first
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
        includeStyleProperties: IMAGE_STYLES,
        pixelRatio: isMobile ? 1 : 2,
        width: gridRef.current.offsetWidth + IMAGE_PADDING * 2,
        height: gridRef.current.offsetHeight + IMAGE_PADDING * 2,
        style: { padding: `${IMAGE_PADDING}px`, boxSizing: "border-box" },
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
    } catch (err) {
      // Closing the share sheet is not a failure
      if (err instanceof DOMException && err.name === "AbortError") return;
      showError(t.exportError);
    } finally {
      setExporting(false);
    }
  }, [exporting, showError, t.exportError]);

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
      showError(t.shareLinkError);
    }
  }, [config, showError, t.shareLinkError]);

  const exportData = useCallback(() => {
    try {
      const payload = {
        app: "dot-life",
        version: 1,
        exportedAt: new Date().toISOString(),
        locale,
        theme: getStoredTheme(),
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
      showError(t.exportDataError);
    }
  }, [config, locale, showError, t.exportDataError]);

  const importData = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file) return;

      try {
        const raw = JSON.parse(await file.text()) as unknown;
        const nextConfig = parseImportedConfig(raw);
        if (!nextConfig) {
          showError(t.importDataError);
          return;
        }

        let nextLocale = locale;
        let nextTheme = getStoredTheme();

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
        changeLocale(nextLocale);
        saveTheme(nextTheme);
        setShowControls(false);
        setMilestoneDraft(null);
      } catch {
        showError(t.importDataError);
      }
    },
    [locale, changeLocale, showError, t.importDataError],
  );

  const isShared = sharedConfig !== null;

  useEffect(() => {
    document.title = t.pageTitle;
    document.documentElement.lang = locale;
    document.documentElement.dir = getDirection(locale);
  }, [t.pageTitle, locale]);

  if (!config.birthDate) {
    return (
      <LazyMotion features={domAnimation} strict>
        <I18nProvider value={t}>
          <div className="returning-only min-h-screen">
            <Header />
          </div>
          <div className="welcome-only">
            <WelcomeScreen
              locale={locale}
              onLocaleChange={changeLocale}
              onSubmit={(birthDate) => update({ birthDate })}
            />
            {showSeoContent && (
              <main className="mx-auto max-w-6xl px-4">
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

  function newMilestone(date: string) {
    const color = nextMilestoneColor(config.milestones.length);
    setMilestoneDraft({ label: "", date, color });
  }

  function setMilestones(milestones: LifeConfig["milestones"]) {
    update({ milestones });
    setMilestoneDraft(null);
  }

  function saveMilestone(data: MilestoneData) {
    const id = milestoneDraft?.id;
    setMilestones(
      id === undefined
        ? [...config.milestones, { id: crypto.randomUUID(), ...data }]
        : config.milestones.map((m) => (m.id === id ? { id, ...data } : m)),
    );
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <I18nProvider value={t}>
        <div className="min-h-screen">
          <input
            ref={importInputRef}
            type="file"
            accept="application/json,.json"
            onChange={importData}
            className="hidden"
          />

          <Header>
            {isShared ? (
              <a href="/" className={buttonClass("primary")}>
                {t.createMine}
              </a>
            ) : (
              <button
                type="button"
                onClick={handleShare}
                className={buttonClass("primary")}
              >
                {linkCopied ? <Check size={18} /> : <LinkSimple size={18} />}
                {/* Both labels take up space so the button keeps its width */}
                <span className="grid" aria-live="polite">
                  <span
                    className={`col-start-1 row-start-1 ${linkCopied ? "invisible" : ""}`}
                  >
                    {t.shareLink}
                  </span>
                  <span
                    className={`col-start-1 row-start-1 ${linkCopied ? "" : "invisible"}`}
                  >
                    {t.linkCopied}
                  </span>
                </span>
              </button>
            )}
            <IconButton
              label={t.settings}
              onClick={() => setShowControls(true)}
            >
              <GearSix size={20} />
            </IconButton>
          </Header>

          <main
            className={`mx-auto grid max-w-6xl gap-10 px-4 pt-4 ${
              isShared ? "" : "lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16"
            }`}
          >
            <h1 className="sr-only">{isShared ? t.sharedView : t.gridLabel}</h1>

            <div className="min-w-0 max-w-3xl">
              <div className="mb-4">
                <ViewModeToggle
                  value={config.viewMode}
                  onChange={(viewMode) => update({ viewMode })}
                />
              </div>
              <div ref={gridRef}>
                <DotGrid
                  birthDate={birthDate}
                  lifeExpectancy={config.lifeExpectancy}
                  viewMode={config.viewMode}
                  milestones={config.milestones}
                  dotShape={config.dotShape ?? "circle"}
                  onDotClick={
                    isShared
                      ? undefined
                      : (date) => newMilestone(formatLocalDateISO(date))
                  }
                  dateLocale={dateLocale}
                  showMilestoneLegend={isShared || exporting}
                  hideTooltip={exporting}
                />
              </div>
            </div>

            {!isShared && (
              <aside className="space-y-10">
                <StatsPanel
                  birthDate={birthDate}
                  lifeExpectancy={config.lifeExpectancy}
                  dateLocale={dateLocale}
                />
                <MilestoneList
                  milestones={config.milestones}
                  dateLocale={dateLocale}
                  onAdd={() => newMilestone("")}
                  onEdit={setMilestoneDraft}
                />
              </aside>
            )}
          </main>

          {controlsMounted && (
            <SettingsDrawer
              open={showControls}
              onClose={() => setShowControls(false)}
              config={config}
              onUpdate={update}
              onShowHelp={() => setShowHelp(true)}
              isShared={isShared}
              locale={locale}
              dateLocale={dateLocale}
              onLocaleChange={changeLocale}
              onDownloadImage={exportChart}
              downloading={exporting}
              onSaveBackup={exportData}
              onRestoreBackup={() => importInputRef.current?.click()}
            />
          )}

          {helpMounted && (
            <HelpDialog open={showHelp} onClose={() => setShowHelp(false)} />
          )}

          <AnimatePresence>
            {!isShared && milestoneDraft && (
              <MilestoneDialog
                draft={milestoneDraft}
                birthDate={config.birthDate}
                onSave={saveMilestone}
                onDelete={() =>
                  setMilestones(
                    config.milestones.filter((m) => m.id !== milestoneDraft.id),
                  )
                }
                onClose={() => setMilestoneDraft(null)}
              />
            )}
          </AnimatePresence>

          <Footer />

          {error && (
            <p
              role="alert"
              className="fixed inset-x-4 bottom-6 z-50 mx-auto w-fit rounded-lg bg-red-700 px-4 py-3 text-sm text-white"
            >
              {error}
            </p>
          )}
        </div>
      </I18nProvider>
    </LazyMotion>
  );
}
