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
        body: "Keep working on a plugged-in Mac with the lid closed. Vigil verifies it can restore normal sleep before enabling this mode.",
      },
      {
        Icon: Monitor,
        title: "Built-in Virtual Display",
        body: "A real software monitor from 1280×800 up to 4K, with optional HiDPI at 30 or 60 Hz. It gives Screen Sharing a proper screen when the Mac is closed.",
      },
      {
        Icon: Sparkles,
        title: "Automatic, Never in the Way",
        body: "Automatic connects during an active session on AC power, with the lid closed and no other display attached. Once the virtual display is ready, Vigil turns off the built-in panel.",
      },
      {
        Icon: BatteryCharging,
        title: "Power-Aware",
        body: "Closing the lid on battery always releases Vigil’s keep-awake controls. With the lid open, the On Power Only setting controls whether sessions pause.",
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
        body: "Arbeite mit geschlossenem Deckel am Netzteil weiter. Vigil prüft vorab, ob der normale Ruhezustand wiederhergestellt werden kann.",
      },
      {
        Icon: Monitor,
        title: "Integriertes virtuelles Display",
        body: "Ein echter Software-Monitor von 1280×800 bis 4K, optional mit HiDPI bei 30 oder 60 Hz. Er gibt der Bildschirmfreigabe einen richtigen Bildschirm, wenn der Mac zugeklappt ist.",
      },
      {
        Icon: Sparkles,
        title: "Automatisch, nie im Weg",
        body: "Die Automatik verbindet das virtuelle Display während einer aktiven Sitzung am Netzteil, wenn der Deckel zu ist und kein anderer Monitor angeschlossen ist. Sobald es bereit ist, schaltet Vigil das eingebaute Display aus.",
      },
      {
        Icon: BatteryCharging,
        title: "Stromabhängig",
        body: "Vigil gibt den Ruhezustand immer frei, wenn du im Akkubetrieb den Deckel schliesst. Bei offenem Deckel bestimmt die Einstellung «Nur am Netzteil», ob die Sitzung pausiert.",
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
