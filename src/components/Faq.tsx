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
        a: "Yes. Every feature (keep-awake sessions, Closed-Lid mode, the virtual display and the Remote Access panel) is free under the MIT license. There are no paid tiers or subscriptions.",
      },
      {
        q: "Why does macOS Gatekeeper show a prompt on first launch?",
        a: "Release builds are ad-hoc signed, without a paid Apple Developer ID or notarization. Open System Settings → Privacy & Security and click Open Anyway once, or run xattr -dr com.apple.quarantine /Applications/Vigil.app in Terminal.",
      },
      {
        q: "Why does Closed-Lid mode ask for my password?",
        a: "Keeping a closed MacBook awake means changing pmset disablesleep, which needs root. Install the optional passwordless helper under Settings → Closed Lid to approve it once. The helper only permits pmset -a disablesleep 0/1. It's strongly recommended on laptops, because Vigil can then restore sleep by itself when you unplug with the lid shut.",
      },
      {
        q: "Why would I want a virtual display?",
        a: "With the lid closed and no monitor attached, a Mac has no screen for Screen Sharing to show, so remote sessions get a tiny or blank desktop. The virtual display gives them a proper screen. In Automatic mode it only exists while the Mac is headless, so your cursor never wanders onto an invisible monitor at your desk.",
      },
      {
        q: "What happens on battery?",
        a: "By default Vigil only keeps the Mac awake on a power adapter. On battery the session pauses, sleep comes back (lid closed included), and the session resumes when you plug back in. You can turn this off in Settings.",
      },
      {
        q: "Is it safe to put a closed, awake Mac in a bag?",
        a: "No. A closed Mac that stays awake can get very warm without airflow. Use Closed-Lid mode on a desk or stand, and preferably on power.",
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
        a: "Ja. Jede Funktion (Wach-Sitzungen, der Modus für geschlossenen Deckel, das virtuelle Display und der Fernzugriff-Bereich) ist unter der MIT-Lizenz kostenlos. Es gibt kein Abo und keine Paywall.",
      },
      {
        q: "Warum zeigt macOS beim ersten Start einen Gatekeeper-Hinweis?",
        a: "Die Releases sind ad-hoc signiert, ohne kostenpflichtige Apple Developer ID und ohne Notarisierung. Klicke einmal in Systemeinstellungen → Datenschutz & Sicherheit auf „Dennoch öffnen“ oder führe im Terminal xattr -dr com.apple.quarantine /Applications/Vigil.app aus.",
      },
      {
        q: "Warum fragt der Modus für geschlossenen Deckel nach meinem Passwort?",
        a: "Um ein zugeklapptes MacBook wach zu halten, muss pmset disablesleep geändert werden, und dafür braucht es Root-Rechte. Installiere den optionalen passwortlosen Helfer unter Einstellungen → Geschlossener Deckel, um das einmalig freizugeben. Der Helfer erlaubt nur pmset -a disablesleep 0/1. Auf Laptops ist er dringend empfohlen, weil Vigil dann den Ruhezustand selbst wiederherstellen kann, wenn du bei geschlossenem Deckel den Strom trennst.",
      },
      {
        q: "Wozu brauche ich ein virtuelles Display?",
        a: "Mit geschlossenem Deckel und ohne Monitor hat der Mac keinen Bildschirm, den die Bildschirmfreigabe zeigen kann. Fernsitzungen bekommen dann einen winzigen oder leeren Desktop. Das virtuelle Display gibt ihnen einen richtigen Bildschirm. Im Automatik-Modus existiert es nur, solange der Mac kopflos ist, so verirrt sich dein Mauszeiger am Schreibtisch nie auf einen unsichtbaren Monitor.",
      },
      {
        q: "Was passiert im Akkubetrieb?",
        a: "Standardmässig hält Vigil den Mac nur am Netzteil wach. Im Akkubetrieb pausiert die Sitzung, der Ruhezustand kehrt zurück (auch bei geschlossenem Deckel), und die Sitzung geht weiter, sobald du wieder einsteckst. Das lässt sich in den Einstellungen abschalten.",
      },
      {
        q: "Kann ich einen zugeklappten, wachen Mac in die Tasche stecken?",
        a: "Nein. Ein zugeklappter Mac, der wach bleibt, kann ohne Luftzirkulation sehr warm werden. Nutze den Modus für geschlossenen Deckel auf dem Tisch oder einem Ständer und am besten am Strom.",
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
