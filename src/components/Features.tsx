import { BatteryCharging, BatteryMedium, Coffee, Laptop, Monitor, RefreshCw, Sparkles, Thermometer, Zap } from "lucide-react";
import { useCopy } from "../i18n";

const COPY = {
  en: {
    index: "01",
    eyebrow: "Features",
    heading: "Stay awake on your terms.",
    headingMuted: "Sleep when it matters.",
    items: [
      {
        Icon: Coffee,
        title: "Keep Awake Sessions",
        body: "Start a session indefinitely or for 5 minutes to 24 hours, with a live countdown. The display stays on while the lid is open, on power or on battery.",
      },
      {
        Icon: Laptop,
        title: "Headless Mode",
        body: "Turn a plugged-in MacBook into an always-on desktop. With the lid closed it stays awake, no session needed. Turn it off and closing the lid puts the Mac to sleep as usual.",
      },
      {
        Icon: Monitor,
        title: "Built-in Virtual Display",
        body: "A real software monitor from 1280×800 up to 4K, with optional HiDPI at 30 or 60 Hz. It gives Screen Sharing a proper screen on a closed Mac.",
      },
      {
        Icon: Sparkles,
        title: "Only When No Display Is Left",
        body: "In headless mode, the virtual display connects only when neither the built-in panel nor an external monitor is available. Vigil then turns the built-in panel off and brings it back when you open the lid.",
      },
      {
        Icon: BatteryCharging,
        title: "Power-Aware",
        body: "On battery, headless mode is inactive and closing the lid always sleeps the Mac. Open-lid sessions keep running and end at a low-battery threshold you choose.",
      },
      {
        Icon: BatteryMedium,
        title: "Charge Limit",
        body: "Stop charging at 50 to 100% to slow battery aging on a Mac that stays plugged in. macOS enforces the limit, so it also holds during sleep.",
      },
      {
        Icon: Zap,
        title: "Full When You Need It",
        body: "Charge to 100% once before a trip, and the limit returns after you unplug. Or run a plugged-in Mac from its battery until it's down to the limit.",
      },
      {
        Icon: Thermometer,
        title: "Heat Protection & Battery Facts",
        body: "Pause charging when the battery gets warm, at a temperature you choose. The panel shows health, cycles, temperature and power.",
      },
      {
        Icon: RefreshCw,
        title: "Native & Up to Date",
        body: "Cards in the style of Control Center, your accent color, and Light and Dark mode. Also Launch at Login and optional update checks against GitHub Releases.",
      },
    ],
  },
  de: {
    index: "01",
    eyebrow: "Funktionen",
    heading: "Wach bleiben, wenn du willst.",
    headingMuted: "Schlafen, wenn es zählt.",
    items: [
      {
        Icon: Coffee,
        title: "Wach-Sitzungen",
        body: "Starte eine Sitzung unbegrenzt oder für 5 Minuten bis 24 Stunden, mit Live-Countdown. Bei offenem Deckel bleibt der Bildschirm an, am Netzteil wie im Akkubetrieb.",
      },
      {
        Icon: Laptop,
        title: "Headless-Modus",
        body: "Mach aus einem MacBook am Netzteil einen Desktop, der immer läuft. Mit zugeklapptem Deckel bleibt er wach, ganz ohne Sitzung. Ist der Modus aus, schläft der Mac wie gewohnt, wenn du den Deckel schliesst.",
      },
      {
        Icon: Monitor,
        title: "Integriertes virtuelles Display",
        body: "Ein echter Software-Monitor von 1280×800 bis 4K, optional mit HiDPI bei 30 oder 60 Hz. Er gibt der Bildschirmfreigabe auf einem zugeklappten Mac einen richtigen Bildschirm.",
      },
      {
        Icon: Sparkles,
        title: "Nur, wenn kein Display mehr da ist",
        body: "Im Headless-Modus verbindet sich das virtuelle Display erst, wenn weder das eingebaute noch ein externes Display verfügbar ist. Dann schaltet Vigil das eingebaute Display aus und holt es zurück, sobald du den Deckel öffnest.",
      },
      {
        Icon: BatteryCharging,
        title: "Stromabhängig",
        body: "Im Akkubetrieb ist der Headless-Modus inaktiv, und der Mac schläft immer, wenn du den Deckel schliesst. Sitzungen bei offenem Deckel laufen weiter und enden bei einem Akkustand, den du wählst.",
      },
      {
        Icon: BatteryMedium,
        title: "Ladelimit",
        body: "Beende das Laden bei 50 bis 100 % und bremse so die Alterung des Akkus, wenn der Mac meist am Netzteil hängt. macOS setzt das Limit selbst durch, also auch im Ruhezustand.",
      },
      {
        Icon: Zap,
        title: "Voll, wenn du es brauchst",
        body: "Lade vor einer Reise einmal auf 100 %, danach gilt das Limit wieder, sobald du das Netzteil trennst. Oder lass den Mac am Netzteil vom Akku laufen, bis er beim Limit ist.",
      },
      {
        Icon: Thermometer,
        title: "Hitzeschutz & Akkudaten",
        body: "Pausiere das Laden, wenn der Akku warm wird. Die Temperatur bestimmst du. Das Panel zeigt Zustand, Ladezyklen, Temperatur und Leistung.",
      },
      {
        Icon: RefreshCw,
        title: "Nativ & aktuell",
        body: "Karten im Stil des Kontrollzentrums, deine Akzentfarbe und heller und dunkler Modus. Dazu Start bei der Anmeldung und optionale Update-Prüfung über GitHub Releases.",
      },
    ],
  },
};

export function Features() {
  const c = useCopy(COPY);

  return (
    <section id="features" className="section">
      <div className="container">
        <header className="section-head">
          <div className="section-meta">
            <span className="index-num">{c.index}</span>
            <span className="eyebrow">{c.eyebrow}</span>
          </div>
          <h2 className="section-title">
            {c.heading} <span className="muted">{c.headingMuted}</span>
          </h2>
        </header>

        <div className="hairline-grid cols-3">
          {c.items.map(({ Icon, title, body }, idx) => (
            <article key={title} className="hairline-cell">
              <div className="cell-top">
                <span className="index-num">{String(idx + 1).padStart(2, "0")}</span>
                <Icon size={16} strokeWidth={1.6} className="cell-icon" aria-hidden="true" />
              </div>
              <h3 className="cell-title">{title}</h3>
              <p className="cell-body">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
