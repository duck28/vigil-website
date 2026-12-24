import { useEffect, useState } from "react";
import { Apple, BatteryMedium, ChevronRight, Coffee, Copy, Ellipsis, Laptop, Monitor, Power, Settings } from "lucide-react";
import { useLanguage } from "../i18n";

const QUICK = [0, 30, 60, 120, 240];
const LIMITS = [50, 60, 70, 80, 90, 100];
const LEVEL = 80;

const COPY = {
  en: {
    aria: "Interactive preview of the Vigil menu bar panel",
    tryIt: "Try it",
    lid: "Lid",
    open: "Open",
    closed: "Closed",
    monitor: "Monitor",
    attached: "Attached",
    none: "None",
    power: "Power",
    adapter: "Adapter",
    battery: "Battery",
    hint: "Turn on Headless Mode, close the lid and set the monitor to None.",
    keepAwake: "Keep Awake",
    sleepsNormally: "Your Mac sleeps normally",
    indefinitely: "Indefinitely",
    remaining: "remaining",
    lidSleeps: "Lid closed · your Mac sleeps",
    awake: "Awake",
    idle: "Idle",
    headlessPill: "Headless",
    headlessMode: "Headless Mode",
    headlessOff: "Off · closing the lid sleeps",
    headlessReady: "Ready · lid can close",
    headlessBattery: "Inactive on battery",
    headlessExternal: "Lid closed · external display",
    virtualDisplay: "Virtual display",
    limitOn: "Limit on",
    limitOff: "Limit off",
    holding: "Holding at 80%",
    chargingTo: "Charging to",
    batteryUntil: "On battery until",
    onBattery: "On battery",
    health: "Health",
    cycles: "Cycles",
    temp: "Temp",
    remote: "Remote Access",
    sharing: "Sharing",
    screenSharing: "Screen Sharing",
    remoteLogin: "Remote Login (SSH)",
    on: "On",
    settings: "Settings…",
    quit: "Quit",
  },
  de: {
    aria: "Interaktive Vorschau des Vigil-Menüleisten-Panels",
    tryIt: "Ausprobieren",
    lid: "Deckel",
    open: "Offen",
    closed: "Zu",
    monitor: "Monitor",
    attached: "Angeschlossen",
    none: "Keiner",
    power: "Strom",
    adapter: "Netzteil",
    battery: "Akku",
    hint: "Schalte den Headless-Modus ein, klappe den Deckel zu und stelle den Monitor auf Keiner.",
    keepAwake: "Wach halten",
    sleepsNormally: "Dein Mac schläft normal",
    indefinitely: "Unbegrenzt",
    remaining: "verbleibend",
    lidSleeps: "Deckel zu · dein Mac schläft",
    awake: "Wach",
    idle: "Inaktiv",
    headlessPill: "Headless",
    headlessMode: "Headless-Modus",
    headlessOff: "Aus · Deckel zu heisst Ruhezustand",
    headlessReady: "Bereit · Deckel darf zu",
    headlessBattery: "Im Akkubetrieb inaktiv",
    headlessExternal: "Deckel zu · externer Monitor",
    virtualDisplay: "Virtuelles Display",
    limitOn: "Limit an",
    limitOff: "Limit aus",
    holding: "Bleibt bei 80 %",
    chargingTo: "Lädt bis",
    batteryUntil: "Akkubetrieb bis",
    onBattery: "Im Akkubetrieb",
    health: "Zustand",
    cycles: "Zyklen",
    temp: "Temp.",
    remote: "Fernzugriff",
    sharing: "Freigaben",
    screenSharing: "Bildschirmfreigabe",
    remoteLogin: "Entfernte Anmeldung (SSH)",
    on: "An",
    settings: "Einstellungen…",
    quit: "Beenden",
  },
};

function short(minutes: number): string {
  if (minutes === 0) return "∞";
  return minutes < 60 ? `${minutes}m` : `${minutes / 60}h`;
}

function clock(seconds: number): string {
  const s = Math.max(0, Math.ceil(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`;
}

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="vg-scn-row">
      <span className="vg-scn-label">{label}</span>
      <div className="vg-seg" role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={value === o.id}
            className={value === o.id ? "active" : ""}
            onClick={() => onChange(o.id)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function VigilShowcase() {
  const { lang } = useLanguage();
  const t = COPY[lang] || COPY.en;

  const [active, setActive] = useState(true);
  const [minutes, setMinutes] = useState(60);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [headlessOn, setHeadlessOn] = useState(true);
  const [lid, setLid] = useState<"open" | "closed">("open");
  const [monitor, setMonitor] = useState<"attached" | "none">("attached");
  const [power, setPower] = useState<"adapter" | "battery">("adapter");
  const [limitOn, setLimitOn] = useState(true);
  const [limit, setLimit] = useState(80);

  // Start the countdown on the client only, so the prerendered HTML stays deterministic.
  useEffect(() => {
    setNow(Date.now());
    setEndsAt(Date.now() + 60 * 60 * 1000);
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (active && endsAt && now >= endsAt) setActive(false);
  }, [active, endsAt, now]);

  const start = (m: number) => {
    setMinutes(m);
    setActive(true);
    setEndsAt(m > 0 ? Date.now() + m * 60 * 1000 : null);
  };

  // Headless mode works on power without a session; a session only keeps an open Mac awake.
  const lidClosed = lid === "closed";
  const headlessArmed = headlessOn && power === "adapter";
  const lidSleeps = lidClosed && !headlessArmed;
  const virtualOn = headlessArmed && lidClosed && monitor === "none";
  const holding = (active && !lidClosed) || headlessArmed;

  const left = endsAt ? (endsAt - (now || endsAt)) / 1000 : 0;
  const progress = endsAt && minutes > 0 ? Math.max(0, Math.min(1, left / (minutes * 60))) : 0;

  let status = t.sleepsNormally;
  if (active && lidSleeps) status = t.lidSleeps;
  else if (active) status = minutes === 0 || !endsAt ? t.indefinitely : `${clock(left)} ${t.remaining}`;

  const headlessSubtitle = !headlessOn
    ? t.headlessOff
    : !headlessArmed
      ? t.headlessBattery
      : virtualOn
        ? `${t.virtualDisplay} · 1920×1080`
        : lidClosed
          ? t.headlessExternal
          : t.headlessReady;

  const target = limitOn ? limit : 100;
  const percent = (n: number) => (lang === "de" ? `${n} %` : `${n}%`);
  const batteryStatus =
    power === "battery"
      ? t.onBattery
      : target === LEVEL
        ? t.holding
        : `${target > LEVEL ? t.chargingTo : t.batteryUntil} ${percent(target)}`;

  return (
    <div className="vigil-preview" role="group" aria-label={t.aria}>
      <div className="vg-screen">
        <div className="vg-menubar">
          <div className="vg-menubar-left">
            <Apple size={13} strokeWidth={2} className="vg-apple" aria-hidden="true" />
            <span className="vg-menu-strong">Finder</span>
            <span>File</span>
            <span>Edit</span>
            <span>View</span>
          </div>
          <div className="vg-menubar-right">
            <span className={`vg-cup ${holding ? "hot" : ""}`} aria-hidden="true">
              <Coffee size={13} strokeWidth={2} />
            </span>
            <span className="vg-clock">9:41</span>
          </div>
        </div>

        <div className="vg-desktop">
          <div className="vg-scenario">
            <div className="vg-scn-head">{t.tryIt}</div>
            <Segmented
              label={t.lid}
              value={lid}
              onChange={setLid}
              options={[
                { id: "open", label: t.open },
                { id: "closed", label: t.closed },
              ]}
            />
            <Segmented
              label={t.monitor}
              value={monitor}
              onChange={setMonitor}
              options={[
                { id: "attached", label: t.attached },
                { id: "none", label: t.none },
              ]}
            />
            <Segmented
              label={t.power}
              value={power}
              onChange={setPower}
              options={[
                { id: "adapter", label: t.adapter },
                { id: "battery", label: t.battery },
              ]}
            />
            <p className="vg-scn-hint">{t.hint}</p>
          </div>

          <div className="vg-panel">
            <div className="vg-header">
              <img src="/vigil-icon.png" alt="" width={22} height={22} className="vg-mark" />
              <span className="vg-title">Vigil</span>
              <span className="vg-pill">
                <span className={`vg-dot ${holding ? "green" : ""}`} />
                {active && !lidSleeps ? t.awake : headlessArmed ? t.headlessPill : t.idle}
              </span>
            </div>

            <div className="vg-card vg-session">
              <div className="vg-session-top">
                <button
                  type="button"
                  className={`vg-power ${active ? "on" : ""}`}
                  onClick={() => (active ? setActive(false) : start(minutes))}
                  aria-label={t.keepAwake}
                >
                  <Power size={22} strokeWidth={2.4} />
                </button>
                <div className="vg-session-text">
                  <div className="vg-h">{t.keepAwake}</div>
                  <div className="vg-sub">{status}</div>
                  {active && endsAt && minutes > 0 && (
                    <div className="vg-bar">
                      <span style={{ width: `${progress * 100}%` }} />
                    </div>
                  )}
                </div>
              </div>
              <div className="vg-chips">
                {QUICK.map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={active && minutes === m ? "active" : ""}
                    onClick={() => start(m)}
                  >
                    {short(m)}
                  </button>
                ))}
                <button type="button" aria-label="More durations">
                  <Ellipsis size={13} />
                </button>
              </div>
            </div>

            <div className="vg-tiles" style={{ gridTemplateColumns: "1fr" }}>
              <button
                type="button"
                className="vg-card vg-tile"
                aria-pressed={headlessOn}
                onClick={() => setHeadlessOn((enabled) => !enabled)}
              >
                <span className={`vg-glyph ${headlessOn ? "on" : ""}`}>
                  {virtualOn ? <Monitor size={14} strokeWidth={2.2} /> : <Laptop size={14} strokeWidth={2.2} />}
                </span>
                <span className="vg-tile-text">
                  <span className="vg-tile-title">{t.headlessMode}</span>
                  <span className="vg-tile-sub">{headlessSubtitle}</span>
                </span>
              </button>
            </div>

            <div className="vg-card vg-battery">
              <div className="vg-battery-top">
                <span className={`vg-glyph ${limitOn ? "on" : ""}`}>
                  <BatteryMedium size={15} strokeWidth={2.2} />
                </span>
                <span className="vg-tile-text">
                  <span className="vg-tile-title">
                    {t.battery} · {percent(LEVEL)}
                  </span>
                  <span className="vg-tile-sub">{batteryStatus}</span>
                </span>
                <button
                  type="button"
                  className={`vg-limit ${limitOn ? "active" : ""}`}
                  aria-pressed={limitOn}
                  onClick={() => setLimitOn((on) => !on)}
                >
                  {limitOn ? t.limitOn : t.limitOff}
                </button>
              </div>
              {limitOn && (
                <div className="vg-chips">
                  {LIMITS.map((l) => (
                    <button
                      key={l}
                      type="button"
                      className={limit === l ? "active" : ""}
                      aria-pressed={limit === l}
                      onClick={() => setLimit(l)}
                    >
                      {l}%
                    </button>
                  ))}
                </div>
              )}
              <div className="vg-facts">
                <span>
                  <b>{percent(100)}</b>
                  {t.health}
                </span>
                <span>
                  <b>42</b>
                  {t.cycles}
                </span>
                <span>
                  <b>29 °C</b>
                  {t.temp}
                </span>
              </div>
            </div>

            <div className="vg-card vg-remote">
              <div className="vg-remote-head">
                <span>{t.remote}</span>
                <span className="vg-link">
                  {t.sharing} <ChevronRight size={10} strokeWidth={3} />
                </span>
              </div>
              <div className="vg-row">
                <span className="vg-dot green" />
                <span>{t.screenSharing}</span>
                <span className="vg-row-val">{t.on}</span>
              </div>
              <div className="vg-row">
                <span className="vg-dot green" />
                <span>{t.remoteLogin}</span>
                <span className="vg-row-val">{t.on}</span>
              </div>
              <div className="vg-addr">
                <span>vnc://studio-mac.local</span>
                <Copy size={11} />
              </div>
            </div>

            <div className="vg-footer">
              <span>
                <Settings size={12} /> {t.settings}
              </span>
              <span>
                <Power size={12} /> {t.quit}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
