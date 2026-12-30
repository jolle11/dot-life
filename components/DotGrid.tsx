"use client";

import {
  memo,
  type KeyboardEvent as ReactKeyboardEvent,
  type SyntheticEvent,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  addUnits,
  formatDate,
  formatDateRange,
  formatLocalDateISO,
  getCellStart,
  getColumnInYear,
  getColumnsForMode,
  parseLocalDate,
} from "@/lib/calculations";
import { useT } from "@/lib/i18n";
import type { DotShape, Milestone, ViewMode } from "@/lib/types";

interface Props {
  birthDate: Date;
  lifeExpectancy: number;
  viewMode: ViewMode;
  milestones: Milestone[];
  dotShape?: DotShape;
  onDotClick?: (date: Date) => void;
  dateLocale: string;
  /** List milestones under the grid when nothing else on screen names them. */
  showMilestoneLegend?: boolean;
  /** Suppresses the tooltip, e.g. while the grid is exported as an image. */
  hideTooltip?: boolean;
}

type DotStatus = "ghost" | "lived" | "today" | "future";

interface DotData {
  status: DotStatus;
  start: Date;
  end: Date;
  /** Start of the cell, or the birth date in the cell that contains it. */
  date: Date;
  row: number;
  column: number;
  milestones: Milestone[];
}

const TODAY_CLASS = "bg-indigo-500 dark:bg-[#7c83ff]";

const STATUS_CLASS: Record<DotStatus, string> = {
  ghost: "bg-zinc-100 opacity-70 dark:bg-zinc-800/70",
  lived: "bg-zinc-800 dark:bg-zinc-200",
  today: TODAY_CLASS,
  future: "bg-zinc-200 dark:bg-zinc-700",
};

const SHAPE_CLASS: Record<DotShape, string> = {
  circle: "h-[78%] w-[78%] rounded-full",
  square: "h-[78%] w-[78%]",
  diamond: "h-[62%] w-[62%] rotate-45",
};

const GRID_WIDTH: Record<ViewMode, string> = {
  weeks: "w-full",
  months: "w-full max-w-80",
  years: "w-full max-w-md",
};

function buildDots(
  birthDate: Date,
  lifeExpectancy: number,
  viewMode: ViewMode,
  milestones: Milestone[],
  today: Date,
): DotData[] {
  const columns = getColumnsForMode(viewMode);
  const birthYear = birthDate.getFullYear();
  const total =
    viewMode === "years" ? lifeExpectancy : (lifeExpectancy + 1) * columns;
  const edge = viewMode === "years" ? 0 : getColumnInYear(birthDate, viewMode);

  const ranges = milestones.map((milestone) => ({
    milestone,
    start: parseLocalDate(milestone.date),
    end: parseLocalDate(milestone.endDate || milestone.date),
  }));

  return Array.from({ length: total }, (_, i) => {
    const row = Math.floor(i / columns);
    const column = i % columns;
    const cellStart = (offset: number) =>
      viewMode === "years"
        ? addUnits(birthDate, i + offset, "years")
        : getCellStart(birthYear + row, column + offset, viewMode);
    const start = cellStart(0);
    const end = cellStart(1);
    const isGhost =
      viewMode !== "years" &&
      ((row === 0 && column < edge) ||
        (row === lifeExpectancy && column > edge));

    return {
      status: isGhost
        ? "ghost"
        : end <= today
          ? "lived"
          : start <= today
            ? "today"
            : "future",
      start,
      end,
      date: !isGhost && start < birthDate ? birthDate : start,
      row,
      column,
      milestones: isGhost
        ? []
        : ranges
            .filter((r) => r.start < end && r.end >= start)
            .map((r) => r.milestone),
    };
  });
}

function dotBackground(
  milestones: Milestone[],
): React.CSSProperties | undefined {
  if (milestones.length === 0) return undefined;
  if (milestones.length === 1) return { backgroundColor: milestones[0].color };
  const share = 100 / milestones.length;
  const stops = milestones.map(
    (m, i) => `${m.color} ${i * share}% ${(i + 1) * share}%`,
  );
  return { background: `conic-gradient(${stops.join(", ")})` };
}

/** Every cell. Memoized so hovering only re-renders the tooltip. */
const Cells = memo(function Cells({
  dots,
  labels,
  columns,
  dotShape,
  dateLocale,
  interactive,
}: {
  dots: DotData[];
  labels: string[];
  columns: number;
  dotShape: DotShape;
  dateLocale: string;
  interactive: boolean;
}) {
  const t = useT();
  const statusLabel = {
    ghost: "",
    lived: t.lived,
    today: t.today,
    future: t.toLive,
  };
  // The one dot reachable with Tab; arrow keys move from there.
  const entry = Math.max(
    0,
    dots.findIndex((dot) => dot.status === "today"),
  );
  const dateFormat = new Intl.DateTimeFormat(dateLocale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return dots.map((dot, i) => {
    const isGhost = dot.status === "ghost";
    const isToday = dot.status === "today";
    const hasMilestones = dot.milestones.length > 0;
    const cell = (
      <button
        key={`${dot.row}-${dot.column}`}
        type="button"
        data-index={i}
        tabIndex={i === entry ? 0 : -1}
        aria-disabled={isGhost || undefined}
        aria-label={[
          dateFormat.format(dot.date),
          statusLabel[dot.status],
          ...dot.milestones.map((m) => m.label),
        ]
          .filter(Boolean)
          .join(", ")}
        className={`flex aspect-square items-center justify-center ${
          interactive && !isGhost ? "cursor-pointer" : "cursor-default"
        }`}
      >
        <span
          className={`${SHAPE_CLASS[dotShape]} ${
            isToday
              ? hasMilestones
                ? "scale-125 ring-2 ring-indigo-500 dark:ring-[#7c83ff]"
                : `scale-125 ${TODAY_CLASS}`
              : hasMilestones
                ? ""
                : STATUS_CLASS[dot.status]
          }`}
          style={dotBackground(dot.milestones)}
        />
      </button>
    );

    if (dot.column > 0) return cell;
    return [
      <span
        key={`label-${dot.row}`}
        aria-hidden="true"
        className="flex h-0 items-center justify-end self-center pe-2 text-xs tabular-nums text-zinc-600 dark:text-zinc-400"
      >
        {(columns === 10 || dot.row % 5 === 0) && labels[dot.row]}
      </span>,
      cell,
    ];
  });
});

function Tooltip({
  dot,
  anchor,
  viewMode,
  dateLocale,
}: {
  dot: DotData;
  anchor: HTMLElement;
  viewMode: ViewMode;
  dateLocale: string;
}) {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);

  // Center on the dot, but never past the edges of the grid.
  useLayoutEffect(() => {
    const el = ref.current;
    const parent = el?.offsetParent as HTMLElement | null;
    if (!el || !parent) return;
    const center = anchor.offsetLeft + anchor.offsetWidth / 2;
    const max = parent.clientWidth - el.offsetWidth;
    const left = Math.max(0, Math.min(max, center - el.offsetWidth / 2));
    const above = anchor.offsetTop - el.offsetHeight - 8;
    const top =
      dot.row < 3 ? anchor.offsetTop + anchor.offsetHeight + 8 : above;
    el.style.transform = `translate(${left}px, ${top}px)`;
  }, [anchor, dot]);

  return (
    <div
      ref={ref}
      role="tooltip"
      className="pointer-events-none absolute left-0 top-0 z-20 w-max max-w-full rounded-lg bg-zinc-900 px-3 py-2 text-xs text-zinc-300 dark:bg-zinc-100 dark:text-zinc-700"
    >
      <p className="font-medium text-white dark:text-zinc-900">
        {formatDate(dot.date, dateLocale)}
      </p>
      {viewMode === "weeks" && (
        <p>
          {t.weekLabel} {dot.column + 1}
        </p>
      )}
      {dot.milestones.map((m) => (
        <div key={m.id} className="mt-1 flex items-baseline gap-2">
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: m.color }}
          />
          <div>
            <p className="text-white dark:text-zinc-900">{m.label}</p>
            {m.endDate && (
              <p>{formatDateRange(m.date, m.endDate, dateLocale)}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function LegendItem({
  className = "",
  color,
  label,
}: {
  className?: string;
  color?: string;
  label: string;
}) {
  return (
    <li className="flex items-center gap-2">
      <span
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${className}`}
        style={color ? { backgroundColor: color } : undefined}
      />
      {label}
    </li>
  );
}

export function DotGrid({
  birthDate,
  lifeExpectancy,
  viewMode,
  milestones,
  dotShape = "circle",
  onDotClick,
  dateLocale,
  showMilestoneLegend = false,
  hideTooltip = false,
}: Props) {
  const t = useT();
  const gridRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<{
    index: number;
    anchor: HTMLElement;
  } | null>(null);
  // Plain strings, so a new Date object on each render doesn't rebuild the grid.
  const [todayKey] = useState(() => formatLocalDateISO(new Date()));
  const birthKey = formatLocalDateISO(birthDate);
  const columns = getColumnsForMode(viewMode);

  const dots = useMemo(
    () =>
      buildDots(
        parseLocalDate(birthKey),
        lifeExpectancy,
        viewMode,
        milestones,
        parseLocalDate(todayKey),
      ),
    [birthKey, lifeExpectancy, viewMode, milestones, todayKey],
  );

  const labels = useMemo(() => {
    const birthYear = Number(birthKey.slice(0, 4));
    return Array.from({ length: Math.ceil(dots.length / columns) }, (_, row) =>
      String(viewMode === "years" ? row * 10 : birthYear + row),
    );
  }, [birthKey, columns, dots.length, viewMode]);

  function cellFrom(event: SyntheticEvent) {
    const anchor = (event.target as Element).closest<HTMLElement>(
      "[data-index]",
    );
    if (!anchor) return null;
    const index = Number(anchor.dataset.index);
    return dots[index]?.status === "ghost" ? null : { index, anchor };
  }

  function handleKeyDown(event: ReactKeyboardEvent) {
    const target = (event.target as Element).closest<HTMLElement>(
      "[data-index]",
    );
    if (!target) return;
    const index = Number(target.dataset.index);
    const forward = document.documentElement.dir === "rtl" ? -1 : 1;
    const moves: Record<string, number> = {
      ArrowRight: index + forward,
      ArrowLeft: index - forward,
      ArrowDown: index + columns,
      ArrowUp: index - columns,
      Home: 0,
      End: dots.length - 1,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    gridRef.current
      ?.querySelector<HTMLElement>(`[data-index="${next}"]`)
      ?.focus();
  }

  const activeDot = active && !hideTooltip ? dots[active.index] : undefined;

  return (
    <div>
      <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
        {viewMode === "years" ? t.eachRowDecade : t.eachRowYear}
      </p>

      <div className={`relative ${GRID_WIDTH[viewMode]}`}>
        {/* biome-ignore lint/a11y/useSemanticElements: a fieldset is not a grid of dots */}
        <div
          ref={gridRef}
          role="group"
          aria-label={t.gridLabel}
          className="grid"
          style={{
            gridTemplateColumns: `auto repeat(${columns}, minmax(0, 1fr))`,
          }}
          onMouseOver={(e) => setActive(cellFrom(e))}
          onMouseLeave={() => setActive(null)}
          onFocus={(e) => setActive(cellFrom(e))}
          onBlur={() => setActive(null)}
          onKeyDown={handleKeyDown}
          onClick={(e) => {
            const cell = cellFrom(e);
            if (cell) onDotClick?.(dots[cell.index].date);
          }}
        >
          <Cells
            dots={dots}
            labels={labels}
            columns={columns}
            dotShape={dotShape}
            dateLocale={dateLocale}
            interactive={!!onDotClick}
          />
        </div>
        {active && activeDot && (
          <Tooltip
            dot={activeDot}
            anchor={active.anchor}
            viewMode={viewMode}
            dateLocale={dateLocale}
          />
        )}
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
        <LegendItem className={STATUS_CLASS.lived} label={t.lived} />
        <LegendItem className={STATUS_CLASS.today} label={t.today} />
        <LegendItem className={STATUS_CLASS.future} label={t.toLive} />
        {showMilestoneLegend &&
          milestones.map((m) => (
            <LegendItem key={m.id} color={m.color} label={m.label} />
          ))}
      </ul>
    </div>
  );
}
