import { useCopy } from "../i18n";

const COPY = {
  en: {
    index: "02",
    eyebrow: "Remote access",
    heading: "Close the lid.",
    headingMuted: "Keep working on it.",
    lead: "Headless mode keeps a closed, plugged-in MacBook awake and gives Screen Sharing a proper screen to draw, so your Mac works as an always-on desktop you can reach from your iPad, another Mac or anywhere over a VPN.",
    setupTitle: "Setup",
    steps: [
      { label: "Turn on Screen Sharing (and Remote Login for SSH)", keys: ["System Settings", "Sharing"] },
      { label: "Install the helper and plug in power", keys: ["Vigil Settings", "Headless"] },
      { label: "Turn on Headless mode", keys: ["Headless Mode"] },
      { label: "Close the lid and connect", keys: ["vnc://your-mac.local"] },
    ],
    rulesTitle: "What Vigil does",
    rules: [
      { label: "Lid open", keys: ["Built-in display"] },
      { label: "Lid closed, monitor attached", keys: ["Stays awake on the monitor"] },
      { label: "Lid closed, no monitor", keys: ["Virtual display only"] },
      { label: "Monitor plugged back in", keys: ["Virtual display removed"] },
      { label: "Unplugged with the lid closed", keys: ["Normal sleep"] },
      { label: "Headless mode off", keys: ["Lid closed means sleep"] },
    ],
  },
  de: {
    index: "02",
    eyebrow: "Fernzugriff",
    heading: "Deckel zu.",
    headingMuted: "Trotzdem weiterarbeiten.",
    lead: "Der Headless-Modus hält ein zugeklapptes MacBook am Netzteil wach und gibt der Bildschirmfreigabe einen richtigen Bildschirm. So wird dein Mac zum Desktop, der immer läuft und den du vom iPad, von einem anderen Mac oder über ein VPN von überall erreichst.",
    setupTitle: "Einrichtung",
    steps: [
      { label: "Bildschirmfreigabe einschalten (und Entfernte Anmeldung für SSH)", keys: ["Systemeinstellungen", "Freigaben"] },
      { label: "Helfer installieren und Netzteil anschliessen", keys: ["Vigil-Einstellungen", "Headless"] },
      { label: "Headless-Modus einschalten", keys: ["Headless-Modus"] },
      { label: "Deckel schliessen und verbinden", keys: ["vnc://dein-mac.local"] },
    ],
    rulesTitle: "Was Vigil tut",
    rules: [
      { label: "Deckel offen", keys: ["Eingebautes Display"] },
      { label: "Deckel zu, Monitor angeschlossen", keys: ["Bleibt wach am Monitor"] },
      { label: "Deckel zu, kein Monitor", keys: ["Nur virtuelles Display"] },
      { label: "Monitor wieder angesteckt", keys: ["Virtuelles Display entfernt"] },
      { label: "Netzteil bei geschlossenem Deckel getrennt", keys: ["Normaler Ruhezustand"] },
      { label: "Headless-Modus aus", keys: ["Deckel zu heisst Ruhezustand"] },
    ],
  },
};

export function RemoteAccess() {
  const c = useCopy(COPY);

  return (
    <section id="remote" className="section">
      <div className="container">
        <header className="section-head">
          <div className="section-meta">
            <span className="index-num">{c.index}</span>
            <span className="eyebrow">{c.eyebrow}</span>
          </div>
          <h2 className="section-title">
            {c.heading} <span className="muted">{c.headingMuted}</span>
          </h2>
          <p className="section-sub">{c.lead}</p>
        </header>

        <div className="hairline-grid cols-2">
          {[
            { num: "01", title: c.setupTitle, rows: c.steps, numbered: true },
            { num: "02", title: c.rulesTitle, rows: c.rules, numbered: false },
          ].map((card) => (
            <div key={card.num} className="grouped-card">
              <div className="grouped-card-head">
                <span className="index-num">{card.num}</span>
                <span className="eyebrow">{card.title}</span>
              </div>
              <ul className="grouped-list">
                {card.rows.map((row, idx) => (
                  <li key={row.label}>
                    <span>
                      {card.numbered && <span className="index-num">{String(idx + 1).padStart(2, "0")} </span>}
                      {row.label}
                    </span>
                    <span className="keycaps">
                      {row.keys.map((k) => (
                        <kbd key={k} className="kbd">
                          {k}
                        </kbd>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
