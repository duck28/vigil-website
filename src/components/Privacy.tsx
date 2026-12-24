import { ShieldCheck } from "lucide-react";
import { useCopy } from "../i18n";
import { openCookieSettings } from "../lib/gtm";

const COPY = {
  en: {
    index: "03",
    eyebrow: "Architecture & Privacy",
    heading: "Native, small, and honest.",
    headingMuted: "Nothing leaves your Mac.",
    lead: "Vigil is written in Swift and SwiftUI, and only uses macOS's own power, charging, display and sleep controls. It has no background services, no accounts and no analytics, and it restores the settings it changes.",
    trustNote: "MIT Open Source · Native Swift & SwiftUI",
    points: [
      {
        label: "Standard power assertions",
        detail: "Sessions use the same IOKit sleep prevention as caffeinate. Vigil releases it the moment a session ends, pauses or the app quits.",
      },
      {
        label: "A narrowly scoped root helper",
        detail: "Headless mode changes pmset disablesleep with your administrator approval. The optional sudoers rule permits only pmset -a disablesleep 0 or 1, it's checked with visudo before it's installed, and you can remove it with one click.",
      },
      {
        label: "An optional battery helper",
        detail: "Limits below 80%, discharging and heat protection use a small root helper. A second sudoers rule lets your account run only its limit, discharge and adapter-on commands. If Vigil quits or crashes, the helper restores adapter power by itself.",
      },
      {
        label: "Virtual display from CoreGraphics",
        detail: "The software monitor comes from macOS's CGVirtualDisplay, the same API BetterDisplay and DeskPad use. It exists only while Vigil holds it.",
      },
      {
        label: "Optional GitHub update checks",
        detail: "When enabled, Vigil checks public GitHub Releases on duck28/vigil-for-mac and sends no tracking data.",
      },
    ],
  },
  de: {
    index: "03",
    eyebrow: "Architektur & Datenschutz",
    heading: "Nativ, schlank und ehrlich.",
    headingMuted: "Nichts verlässt deinen Mac.",
    lead: "Vigil ist in Swift und SwiftUI geschrieben und nutzt nur die eigenen Strom-, Lade-, Display- und Ruhezustand-Funktionen von macOS. Es gibt keine Hintergrunddienste, keine Konten und kein Tracking, und Vigil stellt geänderte Einstellungen wieder her.",
    trustNote: "MIT Open Source · Natives Swift & SwiftUI",
    points: [
      {
        label: "Standard-Power-Assertions",
        detail: "Sitzungen nutzen dieselbe IOKit-Schlafsperre wie caffeinate. Vigil gibt sie frei, sobald eine Sitzung endet, pausiert oder die App beendet wird.",
      },
      {
        label: "Eng begrenzter Root-Helfer",
        detail: "Der Headless-Modus ändert pmset disablesleep mit deiner Administrator-Freigabe. Die optionale sudoers-Regel erlaubt nur pmset -a disablesleep 0 oder 1, wird vor der Installation mit visudo geprüft und lässt sich mit einem Klick entfernen.",
      },
      {
        label: "Optionaler Akku-Helfer",
        detail: "Limits unter 80 %, das Entladen und der Hitzeschutz nutzen einen kleinen Root-Helfer. Eine zweite sudoers-Regel erlaubt deinem Konto nur dessen Befehle limit, discharge und adapter-on. Wird Vigil beendet oder stürzt ab, stellt der Helfer die Stromzufuhr selbst wieder her.",
      },
      {
        label: "Virtuelles Display aus CoreGraphics",
        detail: "Der Software-Monitor stammt von CGVirtualDisplay in macOS, derselben API, die BetterDisplay und DeskPad nutzen. Er existiert nur, solange Vigil ihn hält.",
      },
      {
        label: "Optionale GitHub-Update-Prüfung",
        detail: "Auf Wunsch prüft Vigil die öffentlichen GitHub Releases unter duck28/vigil-for-mac und sendet keine Tracking-Daten.",
      },
    ],
  },
};

const WEBSITE_ANALYTICS_COPY = {
  en: {
    text: "Website analytics (optional): This website uses Google Analytics 4 via Google Tag Manager (GTM-W796X2WD) only if you opt in via the cookie banner. The desktop app itself never tracks you.",
    settings: "Cookie Settings",
    policy: "Full Privacy Policy",
  },
  de: {
    text: "Website-Analyse (optional): Diese Website nutzt Google Analytics 4 über Google Tag Manager (GTM-W796X2WD) nur nach Ihrer Einwilligung im Cookie-Banner. Die Desktop-App selbst erfasst keine Daten.",
    settings: "Cookie-Einstellungen",
    policy: "Datenschutzerklärung",
  },
};

export function Privacy() {
  const c = useCopy(COPY);
  const wa = useCopy(WEBSITE_ANALYTICS_COPY);

  return (
    <section id="privacy" className="section">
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

        <div className="editorial-split">
          <div className="editorial-lead-col">
            <p className="lead">{c.lead}</p>
            <div className="trust-note mono">
              <ShieldCheck size={14} strokeWidth={1.7} aria-hidden="true" />
              <span>{c.trustNote}</span>
            </div>
            <div className="website-analytics-note">
              <p style={{ margin: 0 }}>{wa.text}</p>
              <div className="website-analytics-actions mono">
                <button type="button" className="text-link footer-link-btn" onClick={openCookieSettings}>
                  {wa.settings}
                </button>
                <a href="https://rollando.ch/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-link">
                  {wa.policy}
                </a>
              </div>
            </div>
          </div>

          <ol className="numbered-list">
            {c.points.map((pt, idx) => (
              <li key={pt.label} className="numbered-row">
                <span className="index-num">{String(idx + 1).padStart(2, "0")}</span>
                <div>
                  <div className="row-title">{pt.label}</div>
                  <p className="cell-body">{pt.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
