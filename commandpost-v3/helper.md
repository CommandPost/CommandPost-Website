# Optional Downloads

**CommandPost v3** itself is installed from the [Mac App Store](/commandpost-v3/buy/) (or TestFlight) and runs inside Apple's App Sandbox. Alongside the main app, we publish **eight optional, signed and notarised companion installers** on [GitHub Releases](https://github.com/CommandPost/CommandPost/releases) — **CommandPost Helper**, the **Adobe Mercury Transmit plug-in**, three **Apple Motion NLE plug-ins**, and three **External Action Plugins** for Stream Deck, Logitech Options+ / Loupedeck and Raycast.

You only need to download the companion installers you actually want to use. Always download the files whose `<version>-<build>` matches the version of **CommandPost v3** you have installed.

!!!info Requirements & Manual Installation
- **Optional & manual:** None of these companions are bundled inside the Mac App Store app. All `.dmg` and `.pkg` downloads are installed manually from [GitHub Releases](https://github.com/CommandPost/CommandPost/releases), where every release includes SHA-256 checksums for verification.
- **Signed, notarised & Apple silicon native:** Every installer is Developer ID signed and notarised by Apple for **Apple silicon Macs** (`arm64` only, macOS Sequoia 15.6 or later; Intel Macs and Rosetta are not supported — see [System Requirements](/commandpost-v3/system-requirements/)).
- **Genuine CommandPost v3 required:** All GitHub downloads work alongside a genuine signed installation of **CommandPost v3** (Mac App Store or TestFlight).
- **Automatic Helper updates:** First-time installation of **CommandPost Helper** is manual; once installed, it automatically installs matching updates when idle.
!!!

---

## All GitHub Downloads at a Glance

| Download | Filename Pattern | Installer Type | Who Needs It |
| --- | --- | --- | --- |
| [**CommandPost Helper**](#commandpost-helper) | `CommandPost-Helper-<version>-<build>.dmg` | Drag to `/Applications` (manual first install; auto-updates after) | Anyone using macOS Accessibility actions, keyboard/mouse events, host scripts, Sony Timecode Repair sidecars, Motion Quick Look previews, Blackmagic DeckLink output or automatic Adobe Mercury Transmit pairing |
| [**Adobe Mercury Transmit Plug-in**](#adobe-mercury-transmit-plug-in) | `CommandPost-Transmit-Adobe-<version>-<build>.pkg` | Administrator `.pkg` | Premiere Pro, After Effects and Audition users sending a live clean video/audio feed to the CommandPost A/V Output Monitor |
| [**Apple Motion Plug-in for DaVinci Resolve**](#apple-motion-plug-ins-for-other-nles) | `CommandPost-Motion-Resolve-<version>-<build>.pkg` | Administrator `.pkg` | DaVinci Resolve & Studio (Edit and Fusion) editors rendering Apple Motion templates |
| [**Apple Motion Plug-in for Adobe Premiere Pro**](#apple-motion-plug-ins-for-other-nles) | `CommandPost-Motion-Premiere-<version>-<build>.pkg` | Administrator `.pkg` | Adobe Premiere Pro editors rendering Apple Motion templates |
| [**Apple Motion Plug-in for Avid Media Composer**](#apple-motion-plug-ins-for-other-nles) | `CommandPost-Motion-Avid-<version>-<build>.pkg` | Administrator `.pkg` | Avid Media Composer editors rendering Apple Motion templates |
| [**Elgato Stream Deck Plugin**](#optional-control-surface-and-launcher-plugins) | `CommandPost-StreamDeck-Plugin-<version>-<build>.pkg` | User-Domain `.pkg` (no admin password) | Users keeping Elgato's Stream Deck software running alongside CommandPost |
| [**Logitech Options+ & Loupedeck 6.x Plugin**](#optional-control-surface-and-launcher-plugins) | `CommandPost-Logitech-Plugin-<version>-<build>.pkg` | User-Domain `.pkg` (no admin password) | Users triggering CommandPost actions from Logitech Options+ or Loupedeck 6.4+ |
| [**Raycast Plugin**](#optional-control-surface-and-launcher-plugins) | `CommandPost-Raycast-Plugin-<version>-<build>.pkg` | User-Domain `.pkg` (no admin password) | Raycast users searching and running CommandPost actions offline |

---

## CommandPost Helper

**Asset:** `CommandPost-Helper-<version>-<build>.dmg`

Applications on the Mac App Store aren't allowed Accessibility Permissions. Because CommandPost needs Accessibility Permissions to control other applications, we offer an **optional** helper that is not sandboxed (although it is still Developer ID signed and notarised).

You don't have to install **CommandPost Helper** to use CommandPost v3 — core sandbox-safe features (direct control surfaces, companion Apple devices, MIDI, OSC, HTTP requests, file transforms and built-in Media Extensions) work without it. Install the Helper when you want:

- **macOS Accessibility automation:** Control menu bar items, Inspector controls, windows and UI elements in Final Cut Pro and other macOS apps.
- **Keyboard & pointer input:** Post keyboard shortcuts, held-key actions and mouse/pointer events.
- **Host scripting:** Run host scripts for applications such as Adobe After Effects, Capture One and DaVinci Resolve Studio.
- **Sony Timecode Repair sidecars:** Read media sidecar files outside the sandbox.
- **Apple Motion Quick Look previews:** Render Finder thumbnails and animated Quick Look previews for `.motn`, `.moti`, `.moef` and `.motr` files.
- **Blackmagic DeckLink & UltraStudio output:** Output the CommandPost A/V Output Monitor to Blackmagic hardware (requires Blackmagic Desktop Video).
- **Automatic Adobe Mercury Transmit pairing:** Automatically pair the optional Adobe Mercury Transmit plug-in after verifying Adobe's code signature (without the Helper, you simply click **Allow** once in CommandPost instead).

### What Needs CommandPost Helper?

You do not need **CommandPost Helper** to start using CommandPost v3. The table below summarises which companion, control-surface and macOS capabilities work standalone inside Apple's Mac App Store App Sandbox versus which ones use the optional signed and notarised Helper:

| Feature / Capability | Standalone (App Sandbox) | Needs CommandPost Helper | Notes |
| --- | :---: | :---: | --- |
| **iPhone, iPad, Apple Watch & Apple Vision Pro Companions** | Yes | — | Direct local-network mutual TLS 1.3 pairing & Live A/V streaming work standalone on iPhone, iPad and Apple Vision Pro; Apple Watch relays standalone through your paired iPhone. *(Individual buttons assigned to Accessibility/shortcut actions or remote window input still need Helper.)* |
| **Direct USB, HID, MIDI & Ethernet Control Surfaces** | Yes | — | Hardware connections, artwork, displays, motorised faders, DAW Bridge & Virtual Surface work standalone. |
| **Built-in Media Extensions (RAW & Cinema Formats)** | Yes | — | Bundled inside `CommandPost.app` for native playback & Metal GPU RAW decoding. |
| **Sandboxed Media, FCPXML, AAF, OTIO & QC Toolkits** | Yes (file workflows) | Current-project capture | Marker Toolbox, Metaburner, Auto Sequence, Titles to Keywords, ASC MHL, Audio Mixer, Scopes and **AAF / OTIO file operations** run sandboxed. Capturing the current Final Cut Pro project directly for AAF/send workflows uses Helper and the Workflow Extension. |
| **MIDI, OSC, HTTP, OBS, Slack, Discord & Studio Lighting** | Yes | — | CoreMIDI, OSC 1.0, Keychain-backed HTTP, OBS WebSocket 5, Elgato Key Light, Home Assistant & WLED run sandboxed. |
| **Local MCP Server & External Action Bridge** | Yes | — | Opt-in loopback (`127.0.0.1`) server runs in the main app; individual actions that drive other apps via Accessibility/input use Helper. |
| **macOS Accessibility Automation (Menus, Inspectors, Windows)** | — | **Yes** | Required to click menu bar items, adjust Final Cut Pro Inspector / Colour controls, or tile/manage other apps' windows. |
| **Keyboard Shortcuts, Text Typing & Pointer Events** | — | **Yes** | Required to post keyboard shortcuts, held-key input or pointer drags into other apps. Supports macOS 27.3+ per-app **Choose Apps** grants (see [Security & Architecture](/commandpost-v3/security/#macos-per-app-permissions--sandbox-boundary)). |
| **Host Scripting (Resolve Studio, After Effects, Capture One, InDesign)** | — | **Yes** | Runs fixed, signed host-scripted actions for supported creative apps outside the App Sandbox. |
| **Sony Timecode Repair Media Sidecars** | Granted camera folder | Automatic sidecar reads & send | **Repair Sony Timecode in FCPXML File** works standalone when you choose a user-granted camera media folder; automatic sidecar reads beside media and send/conversion workflows use Helper. |
| **Apple Motion Finder Quick Look Previews** | — | **Yes** | Renders Finder thumbnails and animated Quick Look previews for `.motn`, `.moti`, `.moef` and `.motr` files. |
| **Blackmagic DeckLink / UltraStudio & AJA SDI/HDMI Output** | — | **Yes** | Hardware video playout runs via isolated Helper bridges alongside your installed vendor driver. |
| **Adobe Mercury Transmit Plug-in Pairing** | Manual **Allow** | Auto-pair | Works standalone with a one-time **Allow** click in CommandPost; Helper verifies Adobe's code signature to pair automatically. |

### Installing & Updating CommandPost Helper

1. Download `CommandPost-Helper-<version>-<build>.dmg` matching your installed CommandPost v3 version and build from [GitHub Releases](https://github.com/CommandPost/CommandPost/releases).
2. Open the disk image, drag **CommandPost Helper** into `/Applications`, and eject the disk image.
3. Open **CommandPost**. It finds and launches the Helper automatically in the background (the Helper has no Dock icon or menu bar item).
4. Open **CommandPost › Settings › CommandPost Helper** and follow the guided setup checklist for **Login Items**, **Accessibility**, **Keyboard Shortcuts** and **Full Disk Access**.

First-time installation is manual. Once installed, **CommandPost Helper** automatically installs matching updates when idle — you can check status or trigger an immediate check in **CommandPost › Settings › Software Updates**.

---

## Adobe Mercury Transmit Plug-in

**Asset:** `CommandPost-Transmit-Adobe-<version>-<build>.pkg`

### What it does

Sends a live clean video and audio feed from **Adobe Premiere Pro** (27.0.0+), **Adobe After Effects** (27.0.0+) and **Adobe Audition** (27.0.0+) straight into the **CommandPost A/V Output Monitor**. From there, you can inspect the feed with CommandPost's GPU scopes, framing mattes and metadata burn-ins, view it on a fullscreen reference display, stream it live to Apple Vision Pro, iPad or iPhone, or output it to Blackmagic DeckLink (via CommandPost Helper).

### Who needs it

Premiere Pro, After Effects or Audition users who want a live clean program feed inside CommandPost without extra capture hardware.

### Installation & requirements

1. Download `CommandPost-Transmit-Adobe-<version>-<build>.pkg` matching your CommandPost v3 build from [GitHub Releases](https://github.com/CommandPost/CommandPost/releases).
2. Double-click the `.pkg` and follow the macOS Installer prompts (administrator password required). The installer places `CommandPostTransmit.bundle` in `/Library/Application Support/Adobe/Common/Plug-ins/7.0/MediaCore`.
3. Restart your Adobe application and enable **CommandPost** in its Mercury Transmit / Playback preferences.
4. When **CommandPost Helper** is installed, pairing happens automatically after verifying Adobe's code signature. Without the Helper, click **Allow** once in CommandPost when prompted.
5. Requires a genuine signed installation of **CommandPost v3** on an Apple silicon Mac.

---

## Apple Motion Plug-ins for Other NLEs

These three optional administrator `.pkg` installers let non-Apple NLEs load and render Apple Motion templates — titles (`.moti`), effects (`.moef`), transitions (`.motr`) and generators (`.motn`) — natively on Apple silicon Macs. Each plug-in registers **Apple Motion Template** and **Apple Motion Transition** under the **CommandPost** effects group so you can pick any template file on demand.

| Host Application | Minimum Version | Filename Pattern | Plug-in Type & Install Path |
| --- | --- | --- | --- |
| **DaVinci Resolve & Studio** (Edit and Fusion) | 21.2 or later | `CommandPost-Motion-Resolve-<version>-<build>.pkg` | OpenFX (`CommandPostMotion.ofx.bundle` in `/Library/OFX/Plugins`) |
| **Adobe Premiere Pro** | 27.0.0 or later | `CommandPost-Motion-Premiere-<version>-<build>.pkg` | MediaCore (`CommandPostMotion.plugin` in `/Library/Application Support/Adobe/Common/Plug-ins/7.0/MediaCore/CommandPostMotion`) |
| **Avid Media Composer** | 2023.8 or later | `CommandPost-Motion-Avid-<version>-<build>.pkg` | AVX2 (`CommandPostMotion.avx` in `/Library/Application Support/Avid/AVX2_Plug-Ins`) |

### Who needs them

Editors working in DaVinci Resolve, Adobe Premiere Pro or Avid Media Composer who want to use Apple Motion titles, effects, generators and transitions natively on Apple silicon. Install only the package(s) for the NLE(s) you use.

### Installation & requirements

1. Download the matching `.pkg` for your NLE from [GitHub Releases](https://github.com/CommandPost/CommandPost/releases).
2. Double-click the `.pkg` and follow the macOS Installer prompts (administrator password required). Each package installs its host plug-in alongside the shared renderer components (`CommandPostOzoneRenderer` and `CommandPostMotionSchema`) in `/Library/Application Support/CommandPost/Motion`.
3. Restart your NLE after installation.
4. Requires a genuine signed installation of **CommandPost v3** (CommandPost does not need to stay open while rendering, and CommandPost Helper is not required), plus **Final Cut Pro** or **Apple Motion** (Standard or Creator Studio) installed on the same Apple silicon Mac.

---

## Optional Control Surface and Launcher Plugins

CommandPost v3 connects directly to most hardware control surfaces without needing vendor background apps (see [Control Surfaces](/commandpost-v3/control-surfaces/)). However, if you prefer keeping Elgato or Logitech/Loupedeck software running alongside CommandPost — or want to search and trigger CommandPost actions from Raycast — install any of these three optional **User-Domain** `.pkg` plugins:

- **Elgato Stream Deck Plugin (`CommandPost-StreamDeck-Plugin-<version>-<build>.pkg`):** Adds native CommandPost **Keypad** actions and **Stream Deck+ Encoder** dial controls inside Elgato's official Stream Deck app with live icon tiles and feedback. Installs into `~/Library/Application Support/com.elgato.StreamDeck/Plugins/com.latenitefilms.commandpost.sdPlugin` (with support files in `~/Library/Application Support/CommandPost/ExternalPlugins/StreamDeck/`).
- **Logitech Options+ & Loupedeck 6.x Plugin (`CommandPost-Logitech-Plugin-<version>-<build>.pkg`):** Integrates CommandPost actions, continuous dial adjustments and dynamic folders into **Logitech Options+** and **Loupedeck Software 6.4+** (unified `LogiPluginService`). Installs into `~/Library/Application Support/Logi/LogiPluginService/Plugins/CommandPost/` (with a `.lplug4` package in `~/Library/Application Support/CommandPost/ExternalPlugins/Logitech/`).
- **Raycast Plugin (`CommandPost-Raycast-Plugin-<version>-<build>.pkg`):** Lets **Raycast** search and run CommandPost actions and automations offline via a native CLI (`CommandPostRaycastCLI`) and bundled Raycast Script Commands — with no Raycast Store account or Node.js required. Installs into `~/Library/Application Support/CommandPost/Raycast/`.

### Installation & setup

1. Download the matching `.pkg` from [GitHub Releases](https://github.com/CommandPost/CommandPost/releases) and double-click to install. Because these are **User-Domain** installers targeting your home `~/Library` folder, no administrator password is required.
2. In CommandPost, open **Settings › External Action Bridge** and turn on the local loopback bridge (`127.0.0.1`, off by default).
3. The first time a plugin connects, approve the interactive **Allow** pairing prompt in CommandPost. Sensitive actions (AI **Ask** actions, Jumper and Spell Book commands) remain blocked for external plugins until you explicitly opt in under **Settings › External Action Bridge**.
4. Requires a genuine signed installation of **CommandPost v3** running on an Apple silicon Mac.

---

## Looking for CommandPost v2?

Older releases on the same [GitHub Releases](https://github.com/CommandPost/CommandPost/releases) page (`2.1.0` and earlier, such as `CommandPost_2.1.0.dmg`) are legacy open-source **CommandPost v2** releases, which are no longer actively maintained. See [CommandPost v2 Download](/commandpost-v2/download/) for details.

For full feature details, security architecture and supported host versions, see [Security & Architecture](/commandpost-v3/security/), [Integrations](/commandpost-v3/integrations/), [Control Surfaces](/commandpost-v3/control-surfaces/) and [System Requirements](/commandpost-v3/system-requirements/).

---

<script src="https://giscus.app/client.js"
        data-repo="CommandPost/CommandPost"
        data-repo-id="MDEwOlJlcG9zaXRvcnk3NDY0NTk2NQ=="
        data-category="Website Discussion"
        data-category-id="DIC_kwDOBHMBzc4CXFFA"
        data-mapping="pathname"
        data-strict="0"
        data-reactions-enabled="1"
        data-emit-metadata="0"
        data-input-position="bottom"
        data-theme="dark"
        data-lang="en"
        crossorigin="anonymous"
        async>
</script>
