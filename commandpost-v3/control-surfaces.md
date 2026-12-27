# Control Surfaces

**CommandPost v3** connects directly to **74 dedicated hardware models across 25 brands**, **15 shortcut and vendor-assisted controller profiles**, standard Mac inputs, companion Apple devices and embedded host panels — natively on **Apple silicon Macs**.

Most direct hardware surfaces require **no vendor software or drivers**, work across Final Cut Pro and every other macOS application CommandPost controls, and support multiple identical units of the same model at the same time.

---

## Direct Hardware Control Surfaces

These control surfaces talk directly to **CommandPost v3** without needing vendor background apps running.

| Brand | Supported Models | Connection & Notes |
| --- | --- | --- |
| **3Dconnexion** | SpaceExplorer | USB HID (buttons, 6-axis translation & rotation) |
| **Avid** | Command\|8 | USB MIDI (Native mode on Port 1, touch-sensitive motorised faders, encoder rings, displays & LEDs, no Avid software) |
| **Avid** | MC Color (Artist Color) | Direct Ethernet EuCon (59 assignable controls, guided **Set Up Controls** wizard, no EuControl software) |
| **Behringer** | BCF2000 | USB MIDI (B-Control mode, motorised faders with Follow/Stay/Off modes, encoder rings, key LEDs & Pause Output) |
| **Blackmagic Design** | DaVinci Resolve Speed Editor | USB HID (plus opt-in unverified Bluetooth mode and Timeline Snapping lamp feedback) |
| **Blackmagic Design** | DaVinci Resolve Editor Keyboard | USB HID |
| **Blackmagic Design** | DaVinci Resolve Micro Color Panel | USB HID and Bluetooth LE |
| **Contour Design** | ShuttlePRO v2 | USB HID (buttons, jog wheel & spring-loaded shuttle ring) |
| **DeepDeck** | DeepDeck | Bluetooth LE (with CommandPost layer installed over Wi-Fi from Device Options) |
| **duckyPad** | duckyPad (2020), duckyPad Pro (2024) | USB HID (with CommandPost profile exported from Device Options) |
| **Elgato Stream Deck** | Original, Original V2, Mini, Mini V2, XL, XL revision 2, MK.2, Plus, + XL, Pedal, Neo, Module 6, Module 15, Module 32 | USB HID (14 models; per-key artwork, brightness, touch strips, dials and infobar supported where provided by the hardware) |
| **Griffin** | PowerMate | USB HID (press, rotation & LED brightness) |
| **Insta360** | USB Webcam & Gestures (Insta360 Link) | USB UVC (4 assignable hand poses recognised on your Mac via Apple's Vision framework — Open Hand, Fist, Index Finger & Two Fingers, separate from the camera's own gestures — plus 11 direct camera framing and focus controls) |
| **Korg** | nanoKONTROL2 | USB MIDI (CC mode with scene read and External LEDs) |
| **Logitech** | MX Creative Keypad | USB HID (9 display keys, 2 page buttons, per-key artwork & brightness) |
| **Logitech** | MX Creative Dialpad | Bluetooth LE HID (4 buttons, dial & roller) |
| **Logitech** | Craft Crown | USB Unifying receiver and Bluetooth (dial rotation, press, touch, proximity & backlight) |
| **Logitech** | G13 | USB HID (keys, 4-way & analogue thumbstick, monochrome LCD with custom labels and live app/bank status, RGB backlight & Logitech Gaming Software XML profile import) |
| **Loupedeck** | Original Loupedeck, Loupedeck+, Loupedeck CT, Loupedeck CT revision 2, Loupedeck Live, Loupedeck Live S | USB serial, network or CoreMIDI depending on model; includes CT interactive 240×240 wheel widgets (2D colour wheel, live slider ring, haptic list scrub & 2D diagonal drag), hardware **Fn** Hold/Latch layer, per-dial side **Strip Tap** zones with Bar/Arc gauges, Live S dial overlays, independent knob pages, optional RGB565 dithering & `.lp5` profile import |
| **Mackie** | HUI (also Baby HUI and controllers in HUI mode) | MIDI (native HUI protocol with no DAW required; on the full-size HUI and HUI-mode desks: touch-sensitive motorised faders, V-Pots with LED rings, jog wheel, scribble strips, main LCD, timecode & meters. Baby HUI and smaller controllers use the subset of controls and displays they have) |
| **Microsoft** | Surface Dial | Bluetooth HID (rotation, press & haptic click) |
| **Monogram** | Monogram Creative Console | USB serial (Core, Button, Dial, Slider, Essential Keys, Orbiter & Mini modules discovered dynamically) |
| **nOb Control** | nOb | USB HID (taken exclusively for CommandPost so the knob does not move your pointer) |
| **Razer** | Stream Controller | USB serial (touch keys, dials, touch strips & buttons) |
| **Razer** | Stream Controller X | USB serial (15 physical 96×96 LCD keys, brightness & sleep blackout) |
| **Razer** | Nostromo, Orbweaver, Orbweaver Chroma, Tartarus, Tartarus Chroma, Tartarus V2, Tartarus Pro | USB HID (7 keypads with LED dimming and per-device **Silence Keys** so keypad presses do not type into other apps) |
| **Tangent** | Wave / Wave2, Element Tk, Element Mf, Element Kb, Element Bt, Ripple, Arc Function, Arc Grading, Arc Navigation | Direct USB HID (9 panels, no Tangent Hub required; includes a floating **Tangent Ripple HUD** and Element LED dimming) |
| **TourBox** | TourBox Original, TourBox Neo, TourBox Lite, TourBox Elite | USB serial (plus Bluetooth LE for TourBox Elite) |
| **Ulanzi** | D100H Dial Creative Controller | Bluetooth LE (buttons, dial & turn-while-pressed assignments) |
| **Ulanzi** | Deck Dock D200H | USB HID (13 clickable LCD keys, wide status window & brightness; standard D200 shares layout and USB identifiers) |
| **Ulanzi** | D200X | USB HID (14 LCD keys including wide key, 2 buttons, 3 dials with turn-while-pressed & display brightness) |
| **Work Louder** | Micro Pad, Work Board, Loop Pad, Nano Pad | USB HID (VIA switch matrix and knobs) |
| **Xencelabs** | Quick Keys | USB HID (shortcut keys, dial, OLED key labels & brightness) |
| **XPPen** | Pilot Pro Editing Console (`ACC02-A`) | USB-C wired, 2.4 GHz wireless USB receiver dongle & Bluetooth 5.4 LE (buttons, top-cap touch pads, 3 rotary dials, 8-way/4-way joystick & Hardware Settings for haptics, dial speeds and touch activation) |
| **Yamaha** | Yamaha CC1 (Direct USB) | Direct USB CDC-ACM serial (12 colour 72×72 LCD keys, 15 RGB LEDs, 4 encoders, jog wheel & 100 mm touch-gated motorised fader with Follow/Stay/Off modes, no Yamaha Control Center required) |

---

## Shortcut & Vendor-Assisted Controllers

These surfaces pair cleanly with **CommandPost v3** using their supplied configurator or companion layer.

| Brand | Supported Models | Setup Notes |
| --- | --- | --- |
| **Binepad** | BN003, BN006, BN009, BNK8, BNK9, BNK16 Wired, BNK16 Wireless, BNR1, CandyPad, KN01, knobX1, Pixie | 12 named models paired individually over USB HID using the VIA or Vial function-key layer |
| **BRAIN MAGIC** | Orbital2 | Uses the Orbital2 Core profile exported from Device Options (Orbital Engine and Joystick modes) |
| **Yamaha** | Yamaha CC1 (Control Center hotkeys & Generic MIDI) | 2 vendor-assisted modes — Yamaha Control Center hotkeys and **Yamaha CC1 (Generic MIDI)** on virtual Port 2 — alongside the direct USB driver above |

---

## Optional Vendor-Software Plugins (External Action Bridge)

If you prefer to keep vendor software running alongside CommandPost — or trigger CommandPost actions from Raycast — enable the opt-in local **External Action Bridge** in **Settings** and install the optional signed and notarised Apple silicon User-Domain `.pkg` plugins from [GitHub Releases](https://github.com/CommandPost/CommandPost/releases):

- **Elgato Stream Deck Plugin** (`CommandPost-StreamDeck-Plugin`): Run CommandPost actions and encoder dial adjustments directly inside Elgato's Stream Deck app with live icon tiles and feedback.
- **Logitech Options+ & Loupedeck 6.x Plugin** (`CommandPost-Logitech-Plugin`): Trigger CommandPost actions, adjustments and dynamic folders inside Logitech Options+ and Loupedeck 6.x.
- **Raycast Plugin** (`CommandPost-Raycast-Plugin`): Search and run CommandPost actions directly from Raycast.

---

## Control Surface Features & Hardware Tools

- **Interactive Virtual Device Simulator & Settings Preview Mode:** Test layouts without hardware in a floating non-activating **Virtual Surface** window supporting 40+ modelled surfaces, or turn on **Settings Preview Mode** to preview any selected application layout on your connected hardware while editing.
- **Advanced Control Behaviours:** Configure **Two-State Toggle** keys, **N-State** buttons, separate **Turn Left / Turn Right** dial actions, **Reusable Dial Presets**, **Analogue Stick Dead Zones & Threshold Triggers**, **Shuttle Playback** on any knob, dial, wheel, fader or trackball, **Companion Device Groups** (multi-deck bank sync), **Dim Mode**, **Console Sleep/Lock Blackout** with self-healing wake recovery, and live running/focused dots on App Launcher keys.
- **Artwork, Profiles & Migration:** Build multi-layer button artwork with the built-in **Icon Designer**, custom SVG/PNG **Icon Packs** and per-bank **Page Wallpapers**, share cross-model `.cplayout` files, browse checksum-verified **Community Profiles**, and import CommandPost v2 `.cpStreamDeck`, Loupedeck `.lp5` and Logitech G13 XML profiles.
- **Device Doctor & Control Surface Party Mode:** Troubleshoot permissions, port conflicts and companion software clashes in **Device Doctor** (with redacted Markdown report export), configure per-device **Hardware Settings**, and test lights and motorised faders with **Control Surface Party Mode** in Settings (festive lights, motorised faders and *Jingle Bells* across all connected surfaces).

---

## Mac Inputs, MIDI & Game Controllers

You can trigger any CommandPost action without dedicated editing hardware.

- **Keyboard Shortcuts:** Assign F1 to F19 or modified key combinations globally or per application (including non-Latin keyboard layouts).
- **Physical USB Keyboards:** Pair an individual secondary USB keyboard separately from your main typing keyboard (including QMK and VIA keyboards such as the Work Louder Nomad [E]).
- **Mouse & Trackpad:** Map discrete or continuous scroll wheels and pointer buttons combined with modifier keys.
- **Generic MIDI (1.0 & 2.0):** Connect any CoreMIDI physical or virtual source for notes, 7-bit and 14-bit Control Change, CC button learning, relative encoders, pitch bend, pressure, program change, clock, transport and Song Position, plus explicit MIDI output actions.
- **Game Controllers:** Connect extended and micro gamepads through Apple's Game Controller framework — including PlayStation DualSense and DualShock 4 touchpads, motion, light bar and haptics, and Xbox controllers — with configurable analogue stick dead zones and one-shot threshold triggers.

---

## Companion Apple Devices

Your single CommandPost v3 purchase includes companion control surfaces across Apple's platforms, connecting directly over your local network or cable with **Multi-Mac Pairing** — no router ports, proprietary LateNite servers or third-party account required.

<div class="cp-pairing-strip" role="list" aria-label="Three-step companion device pairing process">
  <div class="cp-pairing-step" role="listitem">
    <span class="cp-pairing-num" aria-hidden="true">1</span>
    <h4>Install on Mac &amp; Companion</h4>
    <p>Install CommandPost v3 on your Apple silicon Mac and on your iPhone, iPad or Apple Vision Pro using your single Universal Purchase. <em>(For Apple Watch, install the Watch app via your paired iPhone.)</em></p>
  </div>
  <div class="cp-pairing-step" role="listitem">
    <span class="cp-pairing-num" aria-hidden="true">2</span>
    <h4>Scan or Enter Pairing Code</h4>
    <p>Open <strong>Settings › iPhone, iPad and Apple Vision Pro</strong> on your Mac to generate a single-use 5-minute code, then scan or enter it on your iPhone, iPad or Vision Pro. <em>(Apple Watch connects automatically through your paired iPhone.)</em></p>
  </div>
  <div class="cp-pairing-step" role="listitem">
    <span class="cp-pairing-num" aria-hidden="true">3</span>
    <h4>Verify Matching Digits &amp; Approve</h4>
    <p>Confirm the 6-digit verification code matches on both screens and click <strong>Allow</strong> on your Mac to pin your iPhone, iPad or Vision Pro over mutual TLS 1.3.</p>
  </div>
</div>

- **CommandPost for iPhone & iPad:** Direct local-network or cable pairing over mutual TLS 1.3, touch button grids with live bank switching and artwork, continuous colour grading wheels, customisable multi-touch and Apple Pencil gestures, and Live A/V Output & 2D Scopes monitoring.
- **CommandPost for Apple Watch:** Independent banks on your wrist with Digital Crown encoder, Double Tap and clutched wrist motion, relayed automatically through your paired iPhone's authenticated TLS 1.3 connection (no separate Mac pairing code or A/V streaming on Watch).
- **CommandPost for Apple Vision Pro:** Direct native visionOS control surface supporting Wi-Fi and the Apple Vision Pro Developer Strap cable over mutual TLS 1.3, Shared Space and dual-hand Full Space gestures with safety clutch, Live A/V Output & interactive NLE window streaming (including HDR, 360° and stereoscopic timelines), and volumetric **3D Colour Cube** and **3D Hectorscope** scopes.

See [Security & Architecture](/commandpost-v3/security/) for details on mutual TLS 1.3 key-pinning and 6-digit verification, [What Needs CommandPost Helper](/commandpost-v3/helper/#what-needs-commandpost-helper) for sandbox vs Helper capabilities, or [Try CommandPost in Your Browser](/commandpost-v3/try-in-browser/) to explore a virtual touch deck right now.

---

## Embedded Host Panels & AI Control

- **Host Panels:** Trigger banks and edit button assignments directly inside **Final Cut Pro** (Workflow Extension), **DaVinci Resolve** (Workflow Integration), **Adobe Premiere Pro** (UXP Panel), **Adobe Photoshop** (UXP Panel) and **Avid Media Composer** (AVPI Panel), including right-click and `Shift-F10` button editing in Resolve, Premiere Pro and Media Composer.
- **Model Context Protocol (MCP):** Enable the opt-in local MCP server (`127.0.0.1`, off by default, with pre-mutation backups, Undo and on-device human approvals for sensitive actions) so Claude, Codex, Copilot or your favourite local LLM can inspect devices, banks and profiles and run the exact same CommandPost actions directly. [Try MCP `action_execute` in your browser →](/commandpost-v3/try-in-browser/)

---

## Hardware Output & Device Control Actions

- **LEGO CyberMaster:** 26 built-in actions to control motors, lights, sounds, tones and sensors on a LEGO CyberMaster brick over a USB serial adapter and RF tower.
- **Insta360 Link Camera:** 11 direct USB actions to read and adjust pan, tilt, zoom, manual focus and autofocus.
- **Sound Devices MixPre-3 II:** 6 direct USB audio actions to select a recorder, inspect settings and adjust clock, USB stream formats and Core Audio buffer.
- **Studio Lighting & Smart Home:** Native sandboxed control for **Elgato Key Light**, **Home Assistant** and **WLED** devices (see [Integrations](/commandpost-v3/integrations/)).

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
