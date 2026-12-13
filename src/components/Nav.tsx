import { Coffee, Download } from "lucide-react";
import { DOWNLOAD_URL, SUPPORT_URL } from "../config";
import { useCopy } from "../i18n";
import { VigilMark } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

const COPY = {
  en: {
    features: "Features",
    shortcuts: "Remote access",
    privacy: "Architecture",
    install: "Install",
    changelog: "Changelog",
    faq: "FAQ",
    download: "Download",
    support: "Support Vigil",
  },
  de: {
    features: "Funktionen",
    shortcuts: "Fernzugriff",
    privacy: "Architektur",
    install: "Installation",
    changelog: "Changelog",
    faq: "FAQ",
    download: "Download",
    support: "Vigil unterstützen",
  },
};

export function Nav() {
  const c = useCopy(COPY);

  return (
    <header className="nav-wrap">
      <div className="nav-inner">
        <a href="#top" className="nav-brand">
          <VigilMark size={24} />
          <span>Vigil</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#features">{c.features}</a>
          <a href="#remote">{c.shortcuts}</a>
          <a href="#privacy">{c.privacy}</a>
          <a href="#install">{c.install}</a>
          <a href="#changelog">{c.changelog}</a>
          <a href="#faq">{c.faq}</a>
        </nav>

        <div className="nav-actions">
          <LanguageToggle />
          <ThemeToggle />
          <a
            href={SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label={c.support}
            title={c.support}
          >
            <Coffee size={15} strokeWidth={1.6} aria-hidden="true" />
          </a>
          <a href={DOWNLOAD_URL} className="nav-cta">
            <Download size={13} strokeWidth={1.8} aria-hidden="true" />
            <span>{c.download}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
