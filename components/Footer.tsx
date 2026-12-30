"use client";

import { GlobeSimple, XLogo } from "@phosphor-icons/react";

export function Footer() {
  return (
    <footer className="mt-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          © {new Date().getFullYear()} dot life
        </p>
        <div className="flex items-center gap-1">
          <a
            href="https://www.jordi-olle.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            aria-label="Website"
          >
            <GlobeSimple size={20} />
          </a>
          <a
            href="https://x.com/jordi0lle"
            target="_blank"
            rel="noopener noreferrer"
            className="-me-2.5 inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            aria-label="X (Twitter)"
          >
            <XLogo size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
