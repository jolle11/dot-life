export type Locale =
  | "es"
  | "ca"
  | "en"
  | "fr"
  | "de"
  | "pt"
  | "it"
  | "nl"
  | "gl"
  | "eu"
  | "ja"
  | "ko"
  | "zh"
  | "ar"
  | "hi";

export interface Translations {
  // Welcome screen
  welcomeDescription: string;
  welcomeQuestion: string;
  welcomeStart: string;
  createMine: string;
  welcomeFooter: string;

  // Settings
  birthDate: string;
  lifeExpectancy: string;
  view: string;
  weeks: string;
  months: string;
  yearsView: string;

  // Stats
  age: string;
  daysLived: string;
  weeksLived: string;
  weeksRemaining: string;
  lifeLived: string;
  nextBirthday: string;

  // DotGrid
  eachRowYear: string;
  eachRowDecade: string;
  weekLabel: string;
  lived: string;
  toLive: string;
  today: string;
  gridLabel: string;

  // Milestones
  milestones: string;
  addMilestone: string;
  deleteMilestone: string;
  cancel: string;
  close: string;
  saveMilestone: string;
  newMilestone: string;
  milestonePlaceholder: string;
  startDate: string;
  endDate: string;
  addEndDate: string;
  noMilestones: string;

  // Dot shape
  dotShape: string;

  // Fun stats
  funStats: string;
  heartbeats: string;
  breaths: string;
  hoursSlept: string;
  fullMoons: string;

  // Keyboard shortcuts
  keyboardShortcuts: string;
  shortcutWeeks: string;
  shortcutMonths: string;
  shortcutYears: string;
  shortcutHelp: string;
  shortcutClose: string;

  // Actions
  exportChart: string;
  exportError: string;
  exportData: string;
  exportDataError: string;
  importData: string;
  importDataError: string;
  shareLink: string;
  shareLinkError: string;
  linkCopied: string;
  sharedView: string;
  language: string;
  theme: string;
  themeSystem: string;
  themeLight: string;
  themeDark: string;
  settings: string;

  // Page
  pageTitle: string;

  // Color names
  colorRed: string;
  colorOrange: string;
  colorYellow: string;
  colorGreen: string;
  colorTeal: string;
  colorPink: string;
  colorGray: string;
  colorSky: string;

  // Locale names (for language picker)
  localeName: string;
}
