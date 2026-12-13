import { renderToString } from "react-dom/server";
import { App, NotFoundApp } from "./App";
import { RELEASES } from "./changelog";
import { APP_VERSION, DOWNLOAD_URL, RELEASE_URL, SITE_URL, SOURCE_URL, SUPPORT_URL } from "./config";

export function renderHome(): string {
  return renderToString(<App />);
}

export function renderNotFound(): string {
  return renderToString(<NotFoundApp />);
}

export function generateMarkdown() {
  const llmsTxt = `# Vigil

> Vigil (${APP_VERSION}) is a free, open-source macOS menu bar app that keeps your Mac awake, keeps a MacBook awake with the lid closed, and adds a built-in virtual display so Screen Sharing works on a closed, headless Mac. It is released under the MIT license.

- Author: [Roland Matuz](https://rollando.ch/) · [Apps](https://rollando.dev/)
- Canonical URL: ${SITE_URL}/
- macOS Download (DMG, Universal): ${DOWNLOAD_URL}
- Release Notes: ${RELEASE_URL}
- Source (Swift / SwiftUI): ${SOURCE_URL}
- Full AI Reference: ${SITE_URL}/llms-full.txt
- Markdown Edition: ${SITE_URL}/index.md
`;

  const changelogMd = RELEASES.map(
    (rel) =>
      `### v${rel.version} (${rel.date}) — ${rel.summary.en}\n\n${rel.items.en.map((i) => `- ${i}`).join("\n")}`,
  ).join("\n\n");

  const indexMd = `# Vigil ${APP_VERSION}

**Keep your Mac awake, lid open or closed, with a built-in virtual display for remote access.**

Vigil is built in Swift and SwiftUI for macOS 14+ as a universal binary for Apple silicon and Intel. It has no accounts and no telemetry, and it's released under the MIT license. It's an open-source alternative to Amphetamine (keep-awake) combined with BetterDisplay's virtual display.

## Download & Install

- **macOS (14.0 Sonoma+, Universal Apple Silicon & Intel):** [Vigil-${APP_VERSION}-mac.dmg](${DOWNLOAD_URL})
- **Gatekeeper note (ad-hoc signed release):** Confirm in **System Settings → Privacy & Security → Open Anyway**, or run \`xattr -dr com.apple.quarantine /Applications/Vigil.app\`.
- **Build from source:** Requires macOS 14+ and the Xcode Command Line Tools. Run \`./build.sh\`.

## Core Features

1. **Keep Awake sessions**: run indefinitely or for 5 min to 24 h, with a live countdown. Optionally let the display sleep while the Mac stays on.
2. **Closed-Lid mode**: keeps a MacBook awake with the lid closed and no external display (via \`pmset disablesleep\`). Normal sleep comes back when the session ends, when Vigil quits, or after a crash. An optional passwordless helper only permits \`pmset -a disablesleep 0/1\`.
3. **Virtual display**: a CGVirtualDisplay software monitor (1280×800 to 4K, optional HiDPI, 30/60 Hz). **Automatic** mode connects it only while the Mac is headless (lid closed, no other display) and removes it the moment a monitor appears or the lid opens. **Always On** and **Off** are also available.
4. **Power-aware**: on battery, sessions pause and the Mac sleeps normally, even with the lid closed. They resume when you plug back in.
5. **Remote Access panel**: Screen Sharing and SSH status, plus a \`vnc://\` address you can copy.
6. **Native & updated**: Control Center-style UI in Light/Dark mode, Launch at Login, and optional update checks against GitHub Releases.

## Remote access with the lid closed

1. Turn on Screen Sharing (and Remote Login for SSH) in System Settings → General → Sharing.
2. In Vigil, turn on Closed Lid and start a session (on power).
3. Leave Virtual Display on Automatic.
4. Close the lid and connect with \`vnc://your-mac.local\` (from outside your network, use a VPN such as Tailscale).

## Changelog

${changelogMd}

## Source & Links

- Website: ${SITE_URL}/
- GitHub Repository: ${SOURCE_URL}
- Releases: ${RELEASE_URL}
- Support: ${SUPPORT_URL}
- Developer: https://rollando.ch/ · https://rollando.dev/
`;

  return {
    llmsTxt,
    llmsFullTxt: indexMd,
    indexMd,
  };
}
