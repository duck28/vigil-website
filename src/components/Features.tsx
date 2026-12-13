import { BatteryCharging, Coffee, Laptop, Monitor, RefreshCw, Sparkles } from "lucide-react";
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
        body: "Start a session indefinitely or for 5 minutes to 24 hours, with a live countdown. You can let the display sleep while the Mac itself stays on.",
      },
      {
        Icon: Laptop,
        title: "Closed-Lid Mode",
        body: "Close the lid and keep working: no external display, keyboard or mouse needed. Normal sleep comes back when the session ends, when Vigil quits, and even after a crash.",
      },
      {
        Icon: Monitor,
        title: "Built-in Virtual Display",
        body: "A real software monitor from 1280×800 up to 4K, with optional HiDPI at 30 or 60 Hz. It gives Screen Sharing a proper screen when the Mac is closed.",
      },
      {
        Icon: Sparkles,
        title: "Automatic, Never in the Way",
        body: "Automatic mode connects the virtual display only when the lid is closed and no other display is attached. It disconnects the moment you open the lid or plug in a monitor.",
      },
      {
        Icon: BatteryCharging,
        title: "Power-Aware",
        body: "On battery, sessions pause and your Mac sleeps normally, even with the lid shut. They resume when you plug back in.",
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
        body: "Starte eine Sitzung unbegrenzt oder für 5 Minuten bis 24 Stunden, mit Live-Countdown. Auf Wunsch darf der Bildschirm ausgehen, während der Mac wach bleibt.",
      },
      {
        Icon: Laptop,
        title: "Modus für geschlossenen Deckel",
        body: "Deckel zu und weiterarbeiten: ohne externen Monitor, Tastatur oder Maus. Der normale Ruhezustand kehrt zurück, wenn die Sitzung endet, Vigil beendet wird und sogar nach einem Absturz.",
      },
      {
        Icon: Monitor,
        title: "Integriertes virtuelles Display",
        body: "Ein echter Software-Monitor von 1280×800 bis 4K, optional mit HiDPI bei 30 oder 60 Hz. Er gibt der Bildschirmfreigabe einen richtigen Bildschirm, wenn der Mac zugeklappt ist.",
      },
      {
        Icon: Sparkles,
        title: "Automatisch, nie im Weg",
        body: "Der Automatik-Modus verbindet das virtuelle Display nur bei geschlossenem Deckel und ohne anderen Monitor. Er trennt es sofort, wenn du den Deckel öffnest oder einen Monitor ansteckst.",
      },
      {
        Icon: BatteryCharging,
        title: "Stromabhängig",
        body: "Im Akkubetrieb pausieren Sitzungen und dein Mac schläft normal, auch mit geschlossenem Deckel. Sobald er wieder am Strom hängt, geht es weiter.",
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
