# Integrations

**CommandPost v3** runs natively on **Apple silicon Macs** (`arm64` only; Intel Macs and Rosetta are not supported). It can automate **any** macOS application through keyboard shortcuts, menu bar commands, window management and Accessibility controls, and ships with deep, purpose-built integrations for **22** professional video, colour, audio, photo, animation and Apple Creator Studio applications alongside studio, post-production, Media Extension and automation toolkits.

!!!info Optional CommandPost Helper & Companion Downloads
Main app features run inside Apple's Mac App Store sandbox. Actions that control other applications through macOS Accessibility, post keyboard or mouse events, run host scripts, read media sidecar files, render Apple Motion Quick Look previews, output via Blackmagic DeckLink or automatically pair the Adobe Mercury Transmit plug-in use the optional [CommandPost Helper](/commandpost-v3/helper/). First installation of CommandPost Helper — and any optional Adobe Mercury Transmit plug-in, Apple Motion NLE plug-ins or External Action Plugins — is manual via [GitHub Releases](https://github.com/CommandPost/CommandPost/releases); once installed, CommandPost Helper automatically installs matching updates when idle.
!!!

---

## Video Editing, Colour & Audio Post

| Application | Minimum Version | What CommandPost v3 Supports |
| --- | --- | --- |
| **Final Cut Pro** (Standard & Creator Studio) | 12.3 or later (`fcptool` actions require 13.0+) | Embedded **Workflow Extension** (control panel, Master File Browser, opt-in Clipboard History Manager, Per-Library/Project Notes & PDF HUD and Always-Visible Project Tabs Bar), thousands of menu, command-set, Inspector, Colour, Smart Trim, Timeline, Browser and Preference actions (including 14 Editor Quick-Win Actions, Floating Timeline Quick-Toggle Strip, Live Timeline Minimap, Quick-Title & Quick-Inspector HUDs, Bounce in Place and 1-Click Save Video Thumbnail), `fcptool` CLI actions, **A/V Output Monitor & Live Remote Streaming** (with optional Blackmagic DeckLink output via Helper), pure-Swift AAF audio export & import, FCPXML transforms & Universal Pasteboard, Sony Timecode Repair, Send Current Project (FCP 7 XML and OpenTimelineIO), **Team Collaboration**, sandboxed Media & Library Toolkits (Trimmed Media Manager, Offline Cross-Library Search of analysed transcripts, Find People and visual similarity with clip, multicam and keyword import, Project Dependency Archiver, Force Relink, Crash Report Analyser, Offline Audio Ducker, Batch Multicam Flatten and 1-Click Send to Logic Pro), Color Inspector automatic bank following, and tailored starter layouts. |
| **DaVinci Resolve & Studio** | 21.2 or later | Embedded **Workflow Integration** panel (with right-click / `Shift-F10` in-panel button editing), 224+ scripting actions (DaVinci Resolve Studio with External scripting set to Local), menu bar actions, controls, keyboard shortcuts, Fusion step & playback actions, live state reads (including active toggle ticks and Mute Selected Track), optional **Apple Motion** OpenFX plug-in, read-only offline `.drp`/`.drt`/`.dra` project toolkit, interactive window streaming, OpenTimelineIO import/export options, and DaVinci Resolve starter layouts. |
| **Adobe Premiere Pro** | 27.0.0 or later | Native **UXP panel** (with right-click / `Shift-F10` in-panel button editing), C++ Control Surface SDK transport bridge, timeline editing & turnover actions, offline `.prproj`/`.mogrt`/proxy toolkit (including decoded caption text from Premiere caption tracks) & Project Downgrader, optional **Apple Motion** plug-in, **Adobe Mercury Transmit** clean feed into the A/V Output Monitor (via the optional `CommandPost-Transmit-Adobe` plug-in), Universal Pasteboard clip & keyframe export from Final Cut Pro, interactive window streaming, menu bar actions, keyboard shortcuts, and **Send Current Project** from Final Cut Pro via FCP 7 XML or OpenTimelineIO. |
| **Avid Media Composer** | 2023.8 or later | Native **AVPI panel** (with right-click / `Shift-F10` in-panel button editing), live native command discovery and dispatch, 85 Panel SDK actions, optional **Apple Motion** AVX2 plug-in, built-in SRT clean-feed ingest & interactive window streaming, and editing tools. |
| **Avid Pro Tools** | 25.6 (2025.06) or later | 178 direct actions (transport, edit modes, tools, zoom presets and custom commands), 515 menu bar actions (including AudioSuite in By Category, Flat List and Manufacturer layouts), automation event triggers and tailored starter layouts. |
| **Adobe Audition** | 27.0.0 or later | Native typed actions, 422 menu bar actions, keyboard shortcuts, state feedback, tailored starter layouts, **Adobe Mercury Transmit** clean feed into the A/V Output Monitor (via the optional `CommandPost-Transmit-Adobe` plug-in), plus **Edit Clip in Adobe Audition** directly from Final Cut Pro. |

---

## Photo, Graphics, Animation & Motion

| Application | Minimum Version | What CommandPost v3 Supports |
| --- | --- | --- |
| **Adobe Photoshop** | 28.0.0 or later | Native **UXP panel**, typed tool, layer, adjustment and document actions, smooth dial-driven **Scrubby Zoom**, **Brush Size** and **Brush Hardness** drags, menu bar actions and keyboard shortcuts. |
| **Adobe Lightroom Classic** | 16.0.1 or later | Bundled **Lua plug-in** for Develop sliders (including global Develop Temperature), commands, presets and export presets, module-following banks, Library, Quick Develop (including resets), Tools & Masks, menu bar actions and keyboard shortcuts. |
| **Adobe Lightroom (Desktop)** | 10.0 or later | Separate integration from Lightroom Classic for Adobe's cloud-backed Lightroom desktop app (Creative Cloud and Mac App Store editions) with native typed actions, menu bar actions, keyboard shortcuts, state feedback and starter layouts. |
| **Adobe After Effects** | 27.0.0 or later | 201 scripted and Helper-assisted actions (including animation presets, mask feather, opacity and expansion, Show Render Queue and Start Render), **Adobe Mercury Transmit** clean feed into the A/V Output Monitor (via the optional `CommandPost-Transmit-Adobe` plug-in), Universal Pasteboard clip & keyframe export from Final Cut Pro, menu bar actions and keyboard shortcuts. |
| **Adobe Animate** | 27.0.1 or later | Native typed actions, menu bar actions, keyboard shortcuts, state feedback and starter layouts. |
| **Capture One** | 16.9.1 or later | 170 scripted actions, custom shortcut sets, live state reads, keyboard shortcuts and starter layouts. |
| **Toon Boom Harmony** | 25.0 or later | 525 actions (152 commands and 373 menu bar actions) via the in-app bridge, plus starter layouts. |
| **Toon Boom Storyboard Pro** | 25.0 or later | 469 actions (114 commands, 349 menu bar actions and 6 sandboxed **Conformation** actions to round-trip edits via FCPXML 1.13–1.15 or OpenTimelineIO), plus starter layouts. |

---

## Apple Creator Studio & Apple Pro Apps

CommandPost v3 ships with generated, localised menu bar inventories and starter layouts for the eight Apple Creator Studio and Pro Apps listed below *(Freeform is also covered in the 48 bundled macOS application catalogues)*.

| Application | Minimum Version | What CommandPost v3 Supports |
| --- | --- | --- |
| **Motion** (Standard & Creator Studio) | 6.4 or later | 309 menu bar actions, 269 command-set actions, Motion project inspection, Universal Pasteboard & Template Relinker, Finder Quick Look thumbnails & animated previews (via CommandPost Helper), and starter layouts. |
| **Compressor** (Standard & Creator Studio) | 5.4 or later | 52 menu bar actions, 52 command-set actions, 11 Compressor command-line (CLI) batch actions and starter layouts. |
| **Logic Pro** | 13.0 or later | 490 menu bar actions and starter layouts. |
| **MainStage** | 4.3.1 or later | 84 menu bar actions and starter layouts. |
| **Pixelmator Pro** | 4.4 or later | 424 menu bar actions and starter layouts. |
| **Keynote** | 15.4 or later | 456 menu bar actions and starter layouts. |
| **Pages** | 15.4 or later | 480 menu bar actions and starter layouts. |
| **Numbers** | 15.4 or later | 479 menu bar actions and starter layouts. |

---

## Companion Installers & Plug-ins (Apple Silicon Only)

Eight optional, signed and notarised companion installers are published on [GitHub Releases](https://github.com/CommandPost/CommandPost/releases) for Apple silicon (`arm64`) Macs. None of these are bundled inside the Mac App Store app; install only the ones you need, matching your installed CommandPost build:

| Companion Asset | Installer Pattern | Purpose |
| --- | --- | --- |
| **CommandPost Helper** | `CommandPost-Helper-<version>-<build>.dmg` | Optional companion enabling macOS Accessibility automation, keyboard/mouse event posting, host scripting, Apple Motion Quick Look extensions, Blackmagic DeckLink output and automatic pairing of the Adobe Mercury Transmit plug-in after verifying Adobe's code signature. Manual first install; automatic matching updates apply once installed. |
| **Adobe Mercury Transmit Plug-in** | `CommandPost-Transmit-Adobe-<version>-<build>.pkg` | Optional administrator MediaCore plug-in that sends a clean video and audio feed from Adobe Premiere Pro, After Effects and Audition to the CommandPost A/V Output Monitor. Pairs automatically when CommandPost Helper is installed, or with a one-time Allow in CommandPost without it. |
| **Apple Motion Plug-in for DaVinci Resolve** | `CommandPost-Motion-Resolve-<version>-<build>.pkg` | Optional administrator OpenFX plug-in allowing DaVinci Resolve (Edit and Fusion) to render Apple Motion templates (`.moti`, `.moef`, `.motr`, `.motn`) on Apple silicon Macs. |
| **Apple Motion Plug-in for Adobe Premiere Pro** | `CommandPost-Motion-Premiere-<version>-<build>.pkg` | Optional administrator plug-in allowing Adobe Premiere Pro to render Apple Motion templates on Apple silicon Macs. |
| **Apple Motion Plug-in for Avid Media Composer** | `CommandPost-Motion-Avid-<version>-<build>.pkg` | Optional administrator AVX2 plug-in allowing Avid Media Composer to render Apple Motion templates on Apple silicon Macs. |
| **Elgato Stream Deck Plugin** | `CommandPost-StreamDeck-Plugin-<version>-<build>.pkg` | Optional User-Domain plugin connecting Elgato's Stream Deck app to CommandPost over the opt-in loopback External Action Bridge. |
| **Logitech Options+ & Loupedeck 6.x Plugin** | `CommandPost-Logitech-Plugin-<version>-<build>.pkg` | Optional User-Domain plugin connecting Logitech Options+ and Loupedeck 6.x to CommandPost over the opt-in loopback External Action Bridge. |
| **Raycast Plugin** | `CommandPost-Raycast-Plugin-<version>-<build>.pkg` | Optional User-Domain plugin letting Raycast search and trigger CommandPost actions over the opt-in loopback External Action Bridge. |

---

## Built-in Media Extensions (RAW & Cinema Formats)

CommandPost v3 bundles sandboxed macOS Media Extensions on Apple silicon for native playback and RAW workflows in Final Cut Pro and QuickTime-compatible apps:

- **Canon Cinema RAW (`.rmf`):** Native playback, `.wav` audio sidecar support and adjustable Cinema RAW controls in Final Cut Pro with persistent sidecars.
- **24 RAW Still & Image Sequence Formats:** Native playback and image-sequence support across 23 camera-specific `.*cp` extensions (`.dngcp` including Lossless JPEG CinemaDNG, `.nefcp`, `.nrwcp`, `.cr2cp`, `.cr3cp`, `.crwcp`, `.arwcp`, `.srfcp`, `.sr2cp`, `.rafcp`, `.rw2cp`, `.orfcp`, `.pefcp`, `.iiqcp`, `.3frcp`, `.fffcp`, `.rwlcp`, `.srwcp`, `.moscp`, `.dcrcp`, `.erfcp`, `.mrwcp` and `.x3fcp`) plus generic `.cpraw`.
- **Cinema Format Reader:** Companion Media Extension supporting ARRI ARRIRAW (`.ari` and `.mxfcp`), Phantom (`.cine`), Magic Lantern (`.mlv`), Nikon N-RAW (`.nev`) and `.r3dcp` clips.

---

## Post-Production, Media & Timeline Toolkits

| Tool / Standard | What CommandPost v3 Supports |
| --- | --- |
| **Jumper** (build 3658 or later) | 60 actions covering all 48 endpoints of Jumper's local API — including visual search, transcript search, people search, analysis, export and timeline conversion — plus Final Cut Pro **Jumper Selects**. |
| **Knights of the Editing Table Spell Book** | 394+ built-in Spell Book commands plus discovery and triggering of your own custom Spell Book commands. |
| **OpenTimelineIO** | Pure-Swift `.otio` read, write, validation and FCPXML conversion actions for exchanging timelines with Premiere Pro, DaVinci Resolve, Media Composer and Toon Boom Storyboard Pro. |
| **AAF Audio Export & Import** | Pure-Swift Final Cut Pro FCPXML-to-AAF audio export (embedded 16-bit/24-bit PCM with handles or linked Broadcast Wave) for Pro Tools, DaVinci Resolve (Fairlight), Logic Pro and Adobe Audition, plus AAF-to-FCPXML import with reusable mixer layouts. |
| **Marker Toolbox, Metaburner, Footage Sync & Beat Grid** | All sandboxed (no Helper required): marker import, annotation and export (CSV, Markdown, YouTube, PDF and Gap Marker Track), timeline metadata burn-ins, timecode/LTC/audio cross-correlation and clock-drift multicam sync, and offline beat/downbeat markers with Cut-to-Beat QC. |
| **Media Integrity, Camera Telemetry & Storage Guards** | All sandboxed: **ASC MHL v2.0** and legacy `.mhl` verification with MHL-safe Finder Batch Rename, Camera Telemetry Inspector, dark/print HTML-to-PDF reports, cloud-evicted media and volume mount guards, and AI/MCP visual QC tools. |
| **OffShoot Pro, EditReady Pro & LucidLink** | Production workflow automations for ingest, transcode and cloud storage workflows, plus optional Helper-scoped recovery sheet inspection. |
| **A/V Output Monitor, Scopes & Blackmagic DeckLink** | Sandboxed CoreMediaIO Camera Extension with Pro 2D scopes (CIE 1931/1976, False Colour, Vectorscope H/M/L and Colour Pins), anamorphic desqueeze, framing mattes, metadata burn-ins, live streaming to Apple Vision Pro (with volumetric 3D scopes), iPad and iPhone, plus optional **Blackmagic DeckLink / UltraStudio** output through CommandPost Helper (requires Blackmagic Desktop Video). |
| **Multi-Display ProRes Screen Recording** | Record dual 5K displays, webcam (with optional picture-in-picture) and Sound Devices MixPre audio to Apple ProRes and build a 5-angle Final Cut Pro multicam timeline. |

---

## Studio, Streaming, Chat & Smart Home

- **OBS Studio:** 13 native sandboxed WebSocket 5 actions for scenes, streaming, recording, audio and sources.
- **Slack & Discord:** Native sandboxed actions to post messages and upload files (including automated Watch Folder delivery).
- **Elgato Key Light, Home Assistant & WLED:** 20 native sandboxed actions to control studio lighting and smart-home devices.
- **Direct USB Production Hardware:** 11 **Insta360 Link** USB camera framing/focus actions and 6 **Sound Devices MixPre-3 II** USB audio recorder actions.

---

## macOS, Automation, AI & Protocols

- **Any macOS Application:** Press, inspect or list menu bar items in any running app, interact with Accessibility controls, tile or move windows across displays with saved **Window Workspaces** and **Undo Last Window Move**, **Copy Table Under Pointer** (TSV/CSV), **Copy Text from Screen**, use **Clipboard Slots** and **Clean Clipboard Text**, post keyboard shortcuts or held-key mouse drags, and launch, hide or quit apps. Includes built-in menu catalogues for **48 bundled macOS applications** (including Freeform) plus Everyday Mac utilities (Countdown Timers, Stopwatch, Soundboard, Hold to Mute Mac Microphone, Join Next Meeting, Compare Times Across Cities, Mac System Meters, Clock/Date widgets and CoreAudio active-device lit keys).
- **Apple Shortcuts, Keyboard Maestro & Raycast:** Two-way **Apple Shortcuts** support (run Shortcuts from CommandPost and run saved CommandPost automations from Shortcuts via App Intents), **Keyboard Maestro** macro triggering, and an optional **Raycast** plugin via the External Action Bridge.
- **AI & Language Models:** Built-in local **Model Context Protocol (MCP)** server with Safety Net (pre-mutation backups, Undo and on-device sensitive-action approvals — see [Security & Architecture](/commandpost-v3/security/) and [Try in Your Browser](/commandpost-v3/try-in-browser/)), **Ask Apple Intelligence** (on-device on macOS 26+), **Ask Claude** (Anthropic API or local Claude Code), **Ask Codex** (OpenAI API or local Codex CLI), **Ask Gemini** (Gemini API) and **Ask Google Antigravity** (via CommandPost Helper), plus Claude Code and Codex live status & haptic keys.
- **Network & Hardware Protocols:** Send **OSC 1.0** messages over UDP, send and receive **MIDI 1.0 & MIDI 2.0**, send **HTTP Requests** (with Keychain-protected secret headers), enable the opt-in loopback **External Action Bridge** (HTTP/WebSocket with interactive pairing and token storage), and control **LEGO CyberMaster** bricks over USB serial.
- **Built-in Workflow Tools:** Live-saving multi-step **Automations** (with `.cpautomation` import/export, If/Otherwise conditions and Wait Until), **Triggers** (app switch, schedule, device, volume, display, sound and power events), **Watch Folders** (with per-file review), **Custom Menus** (radial and list overlays), **Search Console** (with pinned/hidden actions), **Text-to-Speech** voice-overs and **Shuttle Playback** on any dial, ball or stick.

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
