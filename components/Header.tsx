import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";

export function Header({ children }: { children?: ReactNode }) {
  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-zinc-900">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-2">
          <Logo size={22} />
          <span className="whitespace-nowrap text-base font-bold text-zinc-900 dark:text-zinc-100">
            dot life
          </span>
        </div>
        {/* Pulls the last icon, not its hit area, to the page margin */}
        <div className="-me-2.5 flex items-center gap-2">{children}</div>
      </div>
    </header>
  );
}
