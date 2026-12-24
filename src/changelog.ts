import type { Lang } from "./i18n";

export interface ChangelogRelease {
  version: string;
  date: string;
  summary: Record<Lang, string>;
  items: Record<Lang, string[]>;
}

export const RELEASES: ChangelogRelease[] = [
  {
    version: "1.1.0",
    date: "2026-12-24",
    summary: {
      en: "Charge limit and battery management",
      de: "Ladelimit und Akkuverwaltung",
    },
    items: {
      en: [
        "Charge limit from 50 to 100%. macOS enforces it, so it also holds during sleep. 80% and up needs macOS 26.4 or later; lower limits need macOS 27 and the new battery helper.",
        "Charge to 100% once: the limit returns when you unplug, or after 24 hours.",
        "Discharge to the limit while plugged in, and heat protection that pauses charging when the battery is warm. Both need the battery helper; heat protection also needs macOS 27.",
        "The panel shows battery health, cycles, temperature and power.",
        "Vigil restores your previous macOS charging settings when you quit it or turn the limit off. The limit is off by default.",
      ],
      de: [
        "Ladelimit von 50 bis 100 %. macOS setzt es selbst durch, darum gilt es auch im Ruhezustand. Ab 80 % braucht es macOS 26.4 oder neuer, darunter macOS 27 und den neuen Akku-Helfer.",
        "Einmal auf 100 % laden: Das Limit gilt wieder, sobald du das Netzteil trennst, spätestens nach 24 Stunden.",
        "Am Netzteil bis zum Limit entladen, dazu ein Hitzeschutz, der das Laden bei warmem Akku pausiert. Beides braucht den Akku-Helfer, der Hitzeschutz zusätzlich macOS 27.",
        "Das Panel zeigt Zustand, Ladezyklen, Temperatur und Leistung des Akkus.",
        "Vigil stellt deine bisherigen Ladeeinstellungen von macOS wieder her, wenn du die App beendest oder das Limit ausschaltest. Das Limit ist standardmässig aus.",
      ],
    },
  },
  {
    version: "1.0.3",
    date: "2026-12-15",
    summary: {
      en: "Headless mode turns a plugged-in MacBook into an always-on desktop",
      de: "Der Headless-Modus macht aus einem MacBook am Netzteil einen Desktop, der immer läuft",
    },
    items: {
      en: [
        "Headless mode replaces the separate Closed-Lid and Virtual Display settings. On power, the Mac stays awake with the lid closed, no session needed.",
        "The virtual display connects only when no built-in or external display is left. With headless mode off, closing the lid puts the Mac to sleep.",
        "Keep Awake sessions keep the display on while the lid is open, also on battery, and end at the low-battery threshold.",
        "Launch at Login repairs itself when Vigil moves, so logins no longer start an outdated copy.",
      ],
      de: [
        "Der Headless-Modus ersetzt die getrennten Einstellungen für geschlossenen Deckel und virtuelles Display. Am Netzteil bleibt der Mac mit zugeklapptem Deckel wach, ganz ohne Sitzung.",
        "Das virtuelle Display verbindet sich nur, wenn kein eingebautes oder externes Display mehr da ist. Ist der Headless-Modus aus, schläft der Mac beim Zuklappen.",
        "Wach-Sitzungen halten den Bildschirm bei offenem Deckel an, auch im Akkubetrieb, und enden beim eingestellten Akkustand.",
        "Der Start bei der Anmeldung repariert sich selbst, wenn Vigil verschoben wird. So startet beim Anmelden keine veraltete Kopie mehr.",
      ],
    },
  },
  {
    version: "1.0.2",
    date: "2026-12-14",
    summary: {
      en: "Built-in display turns off in clamshell mode",
      de: "Das eingebaute Display schaltet sich bei geschlossenem Deckel aus",
    },
    items: {
      en: [
        "Vigil waits until the virtual display is ready before disconnecting the built-in panel.",
        "Vigil restores the built-in display configuration when the lid opens, power is unplugged, the session ends, or the virtual display disconnects.",
      ],
      de: [
        "Vigil schaltet das eingebaute Display aus, sobald das virtuelle Display bereit ist.",
        "Vigil stellt die Einstellungen des eingebauten Displays wieder her, wenn du den Deckel öffnest, das Netzteil trennst, die Sitzung beendest oder das virtuelle Display getrennt wird.",
      ],
    },
  },
  {
    version: "1.0.1",
    date: "2026-12-14",
    summary: {
      en: "Fixes for lid sleep and automatic virtual displays",
      de: "Korrekturen für Ruhezustand und virtuelles Display",
    },
    items: {
      en: [
        "Closing the lid on battery releases Vigil’s keep-awake controls and disconnects its virtual display.",
        "Automatic mode connects the virtual display during an active session on AC power with the lid closed and no other monitor.",
        "Vigil checks that it can restore normal sleep before enabling closed-lid mode. Install the helper under Settings → Closed Lid.",
        "Existing Always On preferences switch to Automatic.",
      ],
      de: [
        "Wenn du im Akkubetrieb den Deckel schliesst, gibt Vigil den Ruhezustand frei und trennt das virtuelle Display.",
        "Der Automatik-Modus verbindet das virtuelle Display während einer aktiven Sitzung am Netzteil, wenn der Deckel zu ist und kein anderer Monitor angeschlossen ist.",
        "Vigil prüft vorab, ob der normale Ruhezustand wiederhergestellt werden kann. Installiere dazu den Helfer unter Einstellungen → Geschlossener Deckel.",
        "Die bisherige Einstellung Immer an wechselt zu Automatisch.",
      ],
    },
  },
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
