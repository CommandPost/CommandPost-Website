# Integrations

**CommandPost v3** can automate **any** macOS application through keyboard shortcuts, menu bar commands, window management and Accessibility controls, and ships with deep, purpose-built integrations for professional video, colour, audio, photo and post-production apps.

!!!info Optional CommandPost Helper
Main app features run inside the Mac App Store sandbox. Actions that control other applications through macOS Accessibility, post keyboard or mouse events, run host scripts or read media sidecar files use the optional [CommandPost Helper](/commandpost-v3/helper/).
!!!

---

## Video Editing, Colour & Audio Post

| Application | Minimum Version | What CommandPost v3 Supports |
| --- | --- | --- |
| **Final Cut Pro** (Standard & Creator Studio) | 12.3, 12.4, 13.0 and later | Embedded **Workflow Extension** panel, thousands of menu, command-set, Inspector, Colour, Smart Trim, Timeline, Browser and Preference actions, `fcptool` CLI actions (13.0+), pure-Swift AAF audio export, FCPXML file transforms, Sony Timecode Repair, Send Current Project (FCP 7 XML and OpenTimelineIO), Color Inspector automatic bank following, and tailored starter layouts. |
| **DaVinci Resolve & Studio** | 21.2 or later | Embedded **Workflow Integration** panel, 224+ scripting actions (DaVinci Resolve Studio with External scripting set to Local), menu bar actions, controls, keyboard shortcuts, Fusion step actions, live state reads, OpenTimelineIO import/export options, and DaVinci Resolve starter layouts. |
| **Adobe Premiere Pro** | 27.0.0 or later | Native **UXP panel**, C++ Control Surface SDK transport bridge, menu bar actions, keyboard shortcuts, and **Send Current Project** from Final Cut Pro via FCP 7 XML or OpenTimelineIO. |
| **Avid Media Composer** | 2023.8 or later | Native **AVPI panel**, live native command discovery and dispatch, 85 Panel SDK actions, and editing tools. |

---

## Photo, Graphics & Motion

| Application | Minimum Version | What CommandPost v3 Supports |
| --- | --- | --- |
| **Adobe Photoshop** | 28.0.0 or later | Native **UXP panel**, typed tool, layer, adjustment and document actions, smooth dial-driven **Scrubby Zoom**, **Brush Size** and **Brush Hardness** drags, menu bar actions and keyboard shortcuts. |
| **Adobe Lightroom Classic** | 16.0.1 or later | Bundled **Lua plug-in** for Develop sliders, commands and presets, Library, Quick Develop (including resets), Tools & Masks, menu bar actions and keyboard shortcuts. _(Adobe Lightroom cloud is not supported.)_ |
| **Adobe After Effects** | 27.0.0 or later | 188 scripted actions, menu bar actions and keyboard shortcuts. |
| **Capture One** | 16.9.1 or later | 170 scripted actions, live state reads, keyboard shortcuts and starter layouts. |

---

## Apple Creator Studio & Apple Pro Apps

CommandPost v3 ships with generated, localised menu bar inventories and starter layouts across the entire Apple Creator Studio suite.

| Application | Minimum Version | What CommandPost v3 Supports |
| --- | --- | --- |
| **Motion** (Standard & Creator Studio) | 6.4, 7.0 and later | 309 menu bar actions, 269 command-set actions and starter layouts. |
| **Compressor** (Standard & Creator Studio) | 5.4, 6.0 and later | 52 menu bar actions, 52 command-set actions, 11 Compressor command-line (CLI) batch actions and starter layouts. |
| **Logic Pro** | 13.0 and later | 490 menu bar actions and starter layouts. |
| **MainStage** | 4.3.1, 5.0 and later | 84 menu bar actions and starter layouts. |
| **Pixelmator Pro** | 4.4, 5.0 and later | 424 menu bar actions and starter layouts. |
| **Keynote** | 15.4, 16.0 and later | 456 menu bar actions and starter layouts. |
| **Pages** | 15.4, 16.0 and later | 480 menu bar actions and starter layouts. |
| **Numbers** | 15.4, 16.0 and later | 479 menu bar actions and starter layouts. |

---

## Post-Production & Timeline Tools

| Tool / Standard | What CommandPost v3 Supports |
| --- | --- |
| **Jumper** (build 3658 or later) | 56 actions covering all 48 endpoints of Jumper's local API, including visual search, transcript search, people search, analysis, export and timeline conversion. |
| **Knights of the Editing Table Spell Book** | 394+ built-in Spell Book commands plus discovery and triggering of your own custom Spell Book commands. |
| **OpenTimelineIO** | Pure-Swift `.otio` read, write, validation and FCPXML conversion actions for exchanging timelines with Premiere Pro, DaVinci Resolve and other tools. |
| **AAF Audio Export** | Pure-Swift Final Cut Pro FCPXML-to-AAF audio export (embedded PCM/WAV with handles or linked Broadcast Wave) for Pro Tools, DaVinci Resolve (Fairlight), Logic Pro and Adobe Audition. |

---

## macOS, Automation & Protocols

- **Any macOS Application:** Press, inspect or list menu bar items in any running app, interact with Accessibility controls, tile or move windows across displays, post keyboard shortcuts or held-key mouse drags, and launch, hide or quit apps. Includes built-in menu catalogues for 48 bundled macOS applications.
- **Apple Shortcuts & Keyboard Maestro:** Two-way **Apple Shortcuts** support (run Shortcuts from CommandPost and run saved CommandPost automations from Shortcuts via App Intents), plus triggering **Keyboard Maestro** macros.
- **AI & Language Models:** Built-in local **Model Context Protocol (MCP)** server so external LLMs can drive CommandPost, plus **Ask Apple Intelligence** (on-device on macOS 26+), **Ask Claude** (Anthropic API or local Claude Code) and **Ask Codex** (OpenAI API or local Codex CLI).
- **Network & Hardware Protocols:** Send **OSC 1.0** messages over UDP, send and receive **MIDI 1.0 & MIDI 2.0**, send **HTTP Requests** (with Keychain-protected secret headers), and control **LEGO CyberMaster** bricks over USB serial.
- **Built-in Workflow Tools:** Multi-step **Automations** (with If/Otherwise conditions and Wait Until), **Triggers** (app switch, schedule, device, volume, display, sound and power events), **Watch Folders**, **Custom Menus** (radial and list overlays), **Text-to-Speech** voice-overs and **Shuttle Playback** on any dial, ball or stick.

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
