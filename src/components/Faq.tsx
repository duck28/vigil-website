import { ChevronDown } from "lucide-react";
import { useCopy } from "../i18n";

const COPY = {
  en: {
    index: "06",
    eyebrow: "FAQ",
    heading: "Common questions.",
    headingMuted: "Straight answers.",
    items: [
      {
        q: "Is Vigil really free and open source?",
        a: "Yes. Every feature (keep-awake sessions, headless mode, the virtual display, battery management and the Remote Access panel) is free under the MIT license. There are no paid tiers or subscriptions.",
      },
      {
        q: "Why does macOS Gatekeeper show a prompt on first launch?",
        a: "Release builds are ad-hoc signed, without a paid Apple Developer ID or notarization. Open System Settings → Privacy & Security and click Open Anyway once, or run xattr -dr com.apple.quarantine /Applications/Vigil.app in Terminal.",
      },
      {
        q: "Why does headless mode ask for my password?",
        a: "Keeping a closed MacBook awake means changing pmset disablesleep, which needs root. Install the passwordless helper under Settings → Headless. The helper only permits pmset -a disablesleep 0/1, so Vigil can restore sleep when you unplug with the lid shut.",
      },
      {
        q: "Why would I want a virtual display?",
        a: "With the lid closed and no monitor attached, a Mac has no screen for Screen Sharing to show, so remote sessions get a tiny or blank desktop. The virtual display gives them a proper screen. In headless mode it connects only when no built-in or external display is left, on power, and Vigil turns off the built-in panel once it is ready.",
      },
      {
        q: "What happens on battery?",
        a: "Headless mode is inactive on battery, so closing the lid always puts the Mac to sleep. A keep-awake session keeps an open Mac awake on battery and ends at the low-battery threshold (15% by default), unless you choose to pause sessions on battery.",
      },
      {
        q: "What do I need for the charge limit?",
        a: "Limits from 80 to 100% need macOS 26.4 or later and no extra permission. Limits from 50 to 75% and heat protection need macOS 27 and the battery helper, which an administrator installs once under Settings → Battery. Discharging needs the helper too. The limit uses private macOS interfaces, so a macOS update could break it.",
      },
      {
        q: "What happens to charging when I quit Vigil?",
        a: "Vigil restores the charging settings macOS had before. A limit above 80% or a full charge pauses Optimized Battery Charging. Vigil turns it back on, but macOS decides when to hold at 80% again and may charge to 100% first.",
      },
      {
        q: "Is it safe to put a closed, awake Mac in a bag?",
        a: "No. A closed Mac that stays awake can get very warm without airflow. Use headless mode on a desk or stand.",
      },
    ],
  },
  de: {
    index: "06",
    eyebrow: "FAQ",
    heading: "Häufige Fragen.",
    headingMuted: "Klare Antworten.",
    items: [
      {
        q: "Ist Vigil wirklich kostenlos und Open Source?",
        a: "Ja. Jede Funktion (Wach-Sitzungen, der Headless-Modus, das virtuelle Display, die Akkuverwaltung und der Fernzugriff-Bereich) ist unter der MIT-Lizenz kostenlos. Es gibt kein Abo und keine Paywall.",
      },
      {
        q: "Warum zeigt macOS beim ersten Start einen Gatekeeper-Hinweis?",
        a: "Die Releases sind ad-hoc signiert, ohne kostenpflichtige Apple Developer ID und ohne Notarisierung. Klicke einmal in Systemeinstellungen → Datenschutz & Sicherheit auf „Dennoch öffnen“ oder führe im Terminal xattr -dr com.apple.quarantine /Applications/Vigil.app aus.",
      },
      {
        q: "Warum fragt der Headless-Modus nach meinem Passwort?",
        a: "Um ein zugeklapptes MacBook wach zu halten, muss pmset disablesleep geändert werden, und dafür braucht es Root-Rechte. Installiere den passwortlosen Helfer unter Einstellungen → Headless. Er erlaubt nur pmset -a disablesleep 0/1, damit Vigil beim Trennen des Netzteils den Ruhezustand wieder freigeben kann.",
      },
      {
        q: "Wozu brauche ich ein virtuelles Display?",
        a: "Mit geschlossenem Deckel und ohne Monitor hat der Mac keinen Bildschirm, den die Bildschirmfreigabe zeigen kann. Fernsitzungen bekommen dann einen winzigen oder leeren Desktop. Das virtuelle Display gibt ihnen einen richtigen Bildschirm. Im Headless-Modus verbindet es sich nur am Netzteil und nur, wenn kein eingebautes oder externes Display mehr da ist. So verirrt sich dein Mauszeiger am Schreibtisch nie auf einen unsichtbaren Monitor.",
      },
      {
        q: "Was passiert im Akkubetrieb?",
        a: "Im Akkubetrieb ist der Headless-Modus inaktiv, der Mac schläft also immer, wenn du den Deckel schliesst. Eine Wach-Sitzung hält einen offenen Mac auch im Akkubetrieb wach und endet beim eingestellten Akkustand (standardmässig 15 %), ausser du lässt Sitzungen im Akkubetrieb pausieren.",
      },
      {
        q: "Was brauche ich für das Ladelimit?",
        a: "Limits von 80 bis 100 % brauchen macOS 26.4 oder neuer und keine weitere Berechtigung. Limits von 50 bis 75 % und der Hitzeschutz brauchen macOS 27 und den Akku-Helfer, den ein Administrator einmal unter Einstellungen → Battery installiert. Auch das Entladen braucht den Helfer. Das Limit nutzt private Schnittstellen von macOS, ein macOS-Update könnte es also ausser Kraft setzen.",
      },
      {
        q: "Was passiert mit dem Laden, wenn ich Vigil beende?",
        a: "Vigil stellt die Ladeeinstellungen wieder her, die macOS vorher hatte. Ein Limit über 80 % oder eine volle Ladung pausiert das optimierte Laden. Vigil schaltet es wieder ein, aber macOS entscheidet, wann es wieder bei 80 % stoppt, und lädt vorher vielleicht auf 100 %.",
      },
      {
        q: "Kann ich einen zugeklappten, wachen Mac in die Tasche stecken?",
        a: "Nein. Ein zugeklappter Mac, der wach bleibt, kann ohne Luftzirkulation sehr warm werden. Nutze den Headless-Modus auf dem Tisch oder einem Ständer.",
      },
    ],
  },
};

export function Faq() {
  const c = useCopy(COPY);

  return (
    <section id="faq" className="section">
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

        <div className="faq-list">
          {c.items.map((item) => (
            <details key={item.q} className="faq-item">
              <summary className="faq-summary">
                <span>{item.q}</span>
                <ChevronDown size={16} strokeWidth={1.6} className="faq-chevron" aria-hidden="true" />
              </summary>
              <p className="faq-answer">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
