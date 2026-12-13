import type { Lang } from "./i18n";

export interface ChangelogRelease {
  version: string;
  date: string;
  summary: Record<Lang, string>;
  items: Record<Lang, string[]>;
}

export const RELEASES: ChangelogRelease[] = [
  {
    version: "1.0.0",
    date: "2026-12-13",
    summary: {
      en: "Initial release: keep-awake sessions, closed-lid mode and a built-in virtual display",
      de: "Erstveröffentlichung: Wach-Sitzungen, Modus für geschlossenen Deckel und integriertes virtuelles Display",
    },
    items: {
      en: [
        "Keep Awake sessions: run one indefinitely or for 5 minutes to 24 hours, with a live countdown. You can choose to let the display sleep while the Mac stays on.",
        "Closed-Lid mode keeps a MacBook awake with the lid shut, with no external display, keyboard or mouse. Normal sleep comes back when the session ends, when Vigil quits, and after a crash. An optional passwordless helper only permits pmset -a disablesleep 0/1.",
        "Virtual display (CGVirtualDisplay) from 1280×800 to 4K, with HiDPI at 30 or 60 Hz. Automatic mode connects only while the Mac is headless and disconnects the moment a monitor appears or the lid opens.",
        "Power-aware: on battery, sessions pause and the Mac sleeps normally. They resume when you plug back in.",
        "Remote Access panel with Screen Sharing and SSH status and a vnc:// address you can copy. Also included: Light and Dark mode, Launch at Login, update checks against GitHub Releases, and a universal binary.",
      ],
      de: [
        "Wach-Sitzungen: unbegrenzt oder für 5 Minuten bis 24 Stunden, mit Live-Countdown. Auf Wunsch darf der Bildschirm ausgehen, während der Mac wach bleibt.",
        "Der Modus für geschlossenen Deckel hält ein MacBook mit zugeklapptem Deckel wach, ohne externen Monitor, Tastatur oder Maus. Der normale Ruhezustand kehrt zurück, wenn die Sitzung endet, Vigil beendet wird oder nach einem Absturz. Ein optionaler passwortloser Helfer erlaubt nur pmset -a disablesleep 0/1.",
        "Virtuelles Display (CGVirtualDisplay) von 1280×800 bis 4K, mit HiDPI bei 30 oder 60 Hz. Der Automatik-Modus verbindet es nur, solange der Mac kopflos ist, und trennt es sofort, wenn ein Monitor erscheint oder der Deckel aufgeht.",
        "Stromabhängig: Im Akkubetrieb pausieren Sitzungen und der Mac schläft normal. Sobald er wieder am Strom hängt, geht es weiter.",
        "Fernzugriff-Bereich mit Status für Bildschirmfreigabe und SSH sowie einer vnc://-Adresse zum Kopieren. Ausserdem: heller und dunkler Modus, Start bei der Anmeldung, Update-Prüfung über GitHub Releases und ein Universal Binary.",
      ],
    },
  },
];
