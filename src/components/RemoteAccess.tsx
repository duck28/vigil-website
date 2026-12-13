import { useCopy } from "../i18n";

const COPY = {
  en: {
    index: "02",
    eyebrow: "Remote access",
    heading: "Close the lid.",
    headingMuted: "Keep working on it.",
    lead: "Vigil keeps a closed MacBook awake and gives Screen Sharing a proper screen to draw, so your Mac works as a quiet home server you can reach from your iPad, another Mac or anywhere over a VPN.",
    setupTitle: "Set up once",
    steps: [
      { label: "Turn on Screen Sharing (and Remote Login for SSH)", keys: ["System Settings", "Sharing"] },
      { label: "Turn on Closed Lid and start a session", keys: ["Vigil", "Closed Lid"] },
      { label: "Leave Virtual Display on Automatic", keys: ["Default"] },
      { label: "Close the lid and connect", keys: ["vnc://your-mac.local"] },
    ],
    rulesTitle: "What Vigil does",
    rules: [
      { label: "Lid open", keys: ["No virtual display"] },
      { label: "Lid closed, monitor attached", keys: ["No virtual display"] },
      { label: "Lid closed, nothing attached", keys: ["Virtual display on"] },
      { label: "Monitor plugged back in", keys: ["Removed at once"] },
      { label: "Unplugged from power", keys: ["Mac sleeps"] },
      { label: "Plugged back in", keys: ["Session resumes"] },
    ],
  },
  de: {
    index: "02",
    eyebrow: "Fernzugriff",
    heading: "Deckel zu.",
    headingMuted: "Trotzdem weiterarbeiten.",
    lead: "Vigil hält ein zugeklapptes MacBook wach und gibt der Bildschirmfreigabe einen richtigen Bildschirm. So wird dein Mac zum leisen Heimserver, den du vom iPad, von einem anderen Mac oder über ein VPN von überall erreichst.",
    setupTitle: "Einmal einrichten",
    steps: [
      { label: "Bildschirmfreigabe einschalten (und Entfernte Anmeldung für SSH)", keys: ["Systemeinstellungen", "Freigaben"] },
      { label: "Geschlossener Deckel einschalten und Sitzung starten", keys: ["Vigil", "Geschlossener Deckel"] },
      { label: "Virtuelles Display auf Automatisch lassen", keys: ["Standard"] },
      { label: "Deckel schliessen und verbinden", keys: ["vnc://dein-mac.local"] },
    ],
    rulesTitle: "Was Vigil tut",
    rules: [
      { label: "Deckel offen", keys: ["Kein virtuelles Display"] },
      { label: "Deckel zu, Monitor angeschlossen", keys: ["Kein virtuelles Display"] },
      { label: "Deckel zu, nichts angeschlossen", keys: ["Virtuelles Display an"] },
      { label: "Monitor wieder angesteckt", keys: ["Sofort entfernt"] },
      { label: "Vom Strom getrennt", keys: ["Mac schläft"] },
      { label: "Wieder eingesteckt", keys: ["Sitzung läuft weiter"] },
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
