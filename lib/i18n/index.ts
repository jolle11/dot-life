"use client";

import { createContext, useContext } from "react";
import { ar } from "./ar";
import { ca } from "./ca";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { eu } from "./eu";
import { fr } from "./fr";
import { gl } from "./gl";
import { hi } from "./hi";
import { it } from "./it";
import { ja } from "./ja";
import { ko } from "./ko";
import { nl } from "./nl";
import { pt } from "./pt";
import type { Locale, Translations } from "./types";
import { zh } from "./zh";

export type { Locale, Translations };

export const locales: Record<Locale, Translations> = {
  es,
  ca,
  en,
  fr,
  de,
  pt,
  it,
  nl,
  gl,
  eu,
  ja,
  ko,
  zh,
  ar,
  hi,
};

export const LOCALE_STORAGE_KEY = "dot-life-locale";

const DATE_LOCALES: Record<Locale, string> = {
  es: "es-ES",
  ca: "ca-ES",
  en: "en-US",
  fr: "fr-FR",
  de: "de-DE",
  pt: "pt-BR",
  it: "it-IT",
  nl: "nl-NL",
  gl: "gl-ES",
  eu: "eu-ES",
  ja: "ja-JP",
  ko: "ko-KR",
  zh: "zh-CN",
  // Latin digits and Gregorian dates, so every number on screen matches.
  ar: "ar-u-ca-gregory-nu-latn",
  hi: "hi-IN",
};

export function getDateLocale(locale: Locale): string {
  return DATE_LOCALES[locale];
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

const I18nContext = createContext<Translations>(es);

export const I18nProvider = I18nContext.Provider;

export function useT(): Translations {
  return useContext(I18nContext);
}
