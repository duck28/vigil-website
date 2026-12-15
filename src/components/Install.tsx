import { useState } from "react";
import { Check, Copy, Download, ExternalLink } from "lucide-react";
import { APP_VERSION, DOWNLOAD_URL, RELEASES_LIST_URL, RELEASE_URL, SOURCE_URL } from "../config";
import { useCopy } from "../i18n";

const QUARANTINE_CMD = "xattr -dr com.apple.quarantine /Applications/Vigil.app";

const COPY = {
  en: {
    index: "04",
    eyebrow: "Install",
    heading: `Vigil ${APP_VERSION} for macOS.`,
    headingMuted: "Up in a minute.",
    macTitle: "macOS Disk Image",
    macReq: "macOS 14.0 Sonoma or later · Universal (Apple Silicon & Intel) · Native Swift / SwiftUI",
    macBtn: `Download Vigil-${APP_VERSION}-mac.dmg`,
    macNote:
      "This is an ad-hoc signed open-source release, with no paid Apple Developer ID. Confirm it once under System Settings → Privacy & Security → Open Anyway, or clear the quarantine flag in Terminal:",
    setupTitle: "Three-step setup",
    setupReq: "Lives in the menu bar · Build from source with the Xcode Command Line Tools (./build.sh)",
    steps: [
      {
        num: "01",
        title: "Download the Disk Image",
        body: "Get the universal Vigil DMG for Apple silicon and Intel Macs running macOS 14 or later.",
      },
      {
        num: "02",
        title: "Drag to Applications",
        body: "Open the disk image, drag Vigil into your Applications folder and open it. The coffee cup in the menu bar is the app.",
      },
      {
        num: "03",
        title: "Set up Headless mode",
        body: "To use your Mac with the lid closed, install the passwordless helper under Settings → Headless and turn on Headless mode. Then Vigil can switch lid sleep on and off without asking every time.",
      },
    ],
    releaseNotes: "GitHub Release",
    allReleases: "All Releases",
    source: "Source repository",
    copy: "Copy",
    copied: "Copied",
  },
  de: {
    index: "04",
    eyebrow: "Installation",
    heading: `Vigil ${APP_VERSION} für macOS.`,
    headingMuted: "In einer Minute startklar.",
    macTitle: "macOS Disk-Image",
    macReq: "macOS 14.0 Sonoma oder neuer · Universal (Apple Silicon & Intel) · Natives Swift / SwiftUI",
    macBtn: `Vigil-${APP_VERSION}-mac.dmg laden`,
    macNote:
      "Dies ist ein ad-hoc signiertes Open-Source-Release ohne kostenpflichtige Apple Developer ID. Bestätige es einmal unter Systemeinstellungen → Datenschutz & Sicherheit → „Dennoch öffnen“ oder entferne die Quarantäne-Markierung im Terminal:",
    setupTitle: "In drei Schritten startklar",
    setupReq: "Lebt in der Menüleiste · Aus dem Quellcode baubar mit den Xcode Command Line Tools (./build.sh)",
    steps: [
      {
        num: "01",
        title: "Disk-Image laden",
        body: "Lade die universelle Vigil-DMG für Apple-Silicon- und Intel-Macs ab macOS 14.",
      },
      {
        num: "02",
        title: "In Programme ziehen",
        body: "Öffne das Disk-Image, ziehe Vigil in den Programme-Ordner und starte die App. Die Kaffeetasse in der Menüleiste ist die App.",
      },
      {
        num: "03",
        title: "Headless-Modus einrichten",
        body: "Willst du den Mac mit zugeklapptem Deckel nutzen, installiere den passwortlosen Helfer unter Einstellungen → Headless und schalte den Headless-Modus ein. Dann kann Vigil den Ruhezustand beim Zuklappen ein- und ausschalten, ohne jedes Mal zu fragen.",
      },
    ],
    releaseNotes: "GitHub Release",
    allReleases: "Alle Releases",
    source: "Quellcode-Repo",
    copy: "Kopieren",
    copied: "Kopiert",
  },
};

export function Install() {
  const c = useCopy(COPY);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(QUARANTINE_CMD);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  };

  return (
    <section id="install" className="section">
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

        <div className="hairline-grid cols-2">
          <article className="hairline-cell install-cell">
            <div className="cell-top">
              <span className="index-num">MACOS</span>
              <span className="index-num">v{APP_VERSION}</span>
            </div>
            <h3 className="install-title">{c.macTitle}</h3>
            <p className="cell-body">{c.macReq}</p>

            <a href={DOWNLOAD_URL} className="btn-primary install-btn">
              <Download size={15} strokeWidth={1.7} aria-hidden="true" />
              <span>{c.macBtn}</span>
            </a>

            <p className="install-note">{c.macNote}</p>

            <div className="cmd-box">
              <code className="mono">{QUARANTINE_CMD}</code>
              <button type="button" onClick={handleCopy} className="cmd-copy-btn">
                {copied ? (
                  <>
                    <Check size={13} strokeWidth={1.8} aria-hidden="true" />
                    <span>{c.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={1.6} aria-hidden="true" />
                    <span>{c.copy}</span>
                  </>
                )}
              </button>
            </div>

            <div className="install-links mono">
              <a href={RELEASE_URL} target="_blank" rel="noopener noreferrer">
                {c.releaseNotes} <ExternalLink size={11} aria-hidden="true" />
              </a>
              <a href={RELEASES_LIST_URL} target="_blank" rel="noopener noreferrer">
                {c.allReleases} <ExternalLink size={11} aria-hidden="true" />
              </a>
              <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
                {c.source} <ExternalLink size={11} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="hairline-cell install-cell">
            <div className="cell-top">
              <span className="index-num">SETUP</span>
              <span className="index-num">01–03</span>
            </div>
            <h3 className="install-title">{c.setupTitle}</h3>
            <p className="cell-body">{c.setupReq}</p>

            <ol className="numbered-list install-steps">
              {c.steps.map((step) => (
                <li key={step.num} className="numbered-row">
                  <span className="index-num">{step.num}</span>
                  <div>
                    <div className="row-title">{step.title}</div>
                    <p className="cell-body">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}
