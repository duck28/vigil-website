import { HeroField } from "./HeroField";
import { ArrowRight, Download } from "lucide-react";
import { Github } from "./BrandIcons";
import {
  APP_RELEASE_SERIES,
  DOWNLOAD_URL,
  REQUIREMENTS,
  SOURCE_URL,
} from "../config";
import { useCopy } from "../i18n";

import { VigilMark } from "./Logo";
import { VigilShowcase } from "./VigilShowcase";

const COPY = {
  en: {
    pill: `NEW · Vigil ${APP_RELEASE_SERIES} for macOS`,
    titleTop: "Keep your Mac awake.",
    titleBottom: "Lid open or closed.",
    sub: "A native menu bar app that keeps your Mac awake and adds a built-in virtual display, so you can close the lid and keep working on it remotely. It also limits charging to protect the battery. Think Amphetamine, BetterDisplay and AlDente in one small Swift app.",
    downloadBtn: "Download for Mac",
    githubBtn: "View on GitHub",
    installAnchor: "Install & Gatekeeper notes",
  },
  de: {
    pill: `NEU · Vigil ${APP_RELEASE_SERIES} für macOS`,
    titleTop: "Halte deinen Mac wach.",
    titleBottom: "Deckel offen oder zu.",
    sub: "Eine native Menüleisten-App, die deinen Mac wach hält und ein virtuelles Display mitbringt. So klappst du den Deckel zu und arbeitest per Fernzugriff weiter. Ein Ladelimit schont dazu den Akku. Amphetamine, BetterDisplay und AlDente in einer kleinen Swift-App.",
    downloadBtn: "Für Mac laden",
    githubBtn: "Auf GitHub ansehen",
    installAnchor: "Installation & Hinweise",
  },
};

export function Hero() {
  const c = useCopy(COPY);
  const req = useCopy(REQUIREMENTS);

  return (
    <section id="top" className="hero">
      <HeroField />
      <div className="container">
        <div className="hero-copy">
          <div className="hero-logo-wrap">
            <VigilMark size={52} />
          </div>

          <a href="#changelog" className="release-pill">
            <span className="pill-dot" aria-hidden="true" />
            <span>{c.pill}</span>
            <ArrowRight size={13} strokeWidth={1.7} aria-hidden="true" />
          </a>

          <h1 className="hero-title">
            {c.titleTop}
            <span className="hero-title-muted">{c.titleBottom}</span>
          </h1>

          <p className="hero-sub">{c.sub}</p>

          <div className="hero-ctas">
            <a href={DOWNLOAD_URL} className="btn-primary">
              <Download size={16} strokeWidth={1.7} aria-hidden="true" />
              <span>{c.downloadBtn}</span>
            </a>
            <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <Github size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>{c.githubBtn}</span>
            </a>
          </div>

          <p className="hero-fineprint">
            <span>{req}</span>
            <span aria-hidden="true"> · </span>
            <a href="#install" className="text-link">
              {c.installAnchor}
            </a>
          </p>
        </div>

        <div id="preview" className="hero-window-wrap" data-nosnippet>
          <VigilShowcase />
        </div>
      </div>
    </section>
  );
}
