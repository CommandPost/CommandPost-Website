# Control Surfaces

**CommandPost v3** connects directly to a wide range of hardware control surfaces, standard Mac inputs, companion Apple devices and embedded host panels.

Most direct hardware surfaces require **no vendor software or drivers**, and CommandPost supports multiple identical units of the same model at the same time.

!!!info Hardware verification during beta
Some newer and rarer models are still undergoing community verification on TestFlight. If you own a supported device and notice a quirk, please let us know on the [FCP Cafe Discord](https://ltnt.tv/discord) or the [issue tracker](https://github.com/CommandPost/CommandPost/issues).
!!!

---

## Direct Hardware Control Surfaces

These control surfaces talk directly to CommandPost v3 without needing vendor background apps running.

| Brand | Supported Models | Connection & Notes |
| --- | --- | --- |
| **3Dconnexion** | SpaceExplorer | USB HID (buttons, 6-axis translation & rotation) |
| **Avid** | Command\|8 | USB MIDI (Native mode on Port 1, motorised faders, encoder rings, displays & LEDs, no Avid software) |
| **Avid** | MC Color (Artist Color) | Direct Ethernet EuCon (no EuControl software, includes one-time guided Controls setup) |
| **Behringer** | BCF2000 | USB MIDI (B-Control mode, motorised faders, encoder rings & key LEDs) |
| **Blackmagic Design** | DaVinci Resolve Speed Editor | USB HID (plus opt-in unverified Bluetooth mode) |
| **Blackmagic Design** | DaVinci Resolve Editor Keyboard | USB HID |
| **Blackmagic Design** | DaVinci Resolve Micro Color Panel | USB HID and Bluetooth LE |
| **Contour Design** | ShuttlePRO v2 | USB HID (buttons, jog wheel & spring-loaded shuttle ring) |
| **DeepDeck** | DeepDeck | Bluetooth LE (with CommandPost layer installed over Wi-Fi from Device Options) |
| **duckyPad** | duckyPad (2020), duckyPad Pro (2024) | USB HID (with CommandPost profile exported from Device Options) |
| **Elgato Stream Deck** | Original, Original V2, Mini, Mini V2, XL, XL revision 2, MK.2, Plus, + XL, Pedal, Neo, Module 6, Module 15, Module 32 | USB HID (14 models with per-key artwork, touch strips, dials, infobar & brightness) |
| **Griffin** | PowerMate | USB HID (press, rotation & LED brightness) |
| **Korg** | nanoKONTROL2 | USB MIDI (CC mode with scene read and External LEDs) |
| **Logitech** | MX Creative Keypad | USB HID (per-key artwork & brightness) |
| **Logitech** | MX Creative Dialpad | Bluetooth LE HID |
| **Logitech** | Craft Crown | USB Unifying receiver and Bluetooth (dial rotation, press, touch, proximity & backlight) |
| **Logitech** | G13 | USB HID (keys, thumbstick, monochrome LCD & RGB backlight) |
| **Loupedeck** | Original Loupedeck, Loupedeck+, Loupedeck CT, Loupedeck CT revision 2, Loupedeck Live, Loupedeck Live S | USB serial, network or CoreMIDI depending on model (plus `.lp5` Loupedeck profile import) |
| **Microsoft** | Surface Dial | Bluetooth HID (rotation, press & haptic click) |
| **Monogram** | Monogram Creative Console | USB serial (Core, Button, Dial, Slider, Essential Keys, Orbiter & Mini modules discovered dynamically) |
| **nOb Control** | nOb | USB HID (taken exclusively for CommandPost so the knob does not move your pointer) |
| **Razer** | Stream Controller | USB serial (touch keys, dials, touch strips & buttons) |
| **Razer** | Nostromo, Orbweaver, Orbweaver Chroma, Tartarus, Tartarus Chroma, Tartarus V2, Tartarus Pro | USB HID (with per-device **Silence Keys** so keypad presses do not type into other apps) |
| **Tangent** | Wave / Wave2, Element Tk, Element Mf, Element Kb, Element Bt, Ripple, Arc Function, Arc Grading, Arc Navigation | Direct USB HID (no Tangent Hub required) |
| **TourBox** | TourBox Original, TourBox Neo, TourBox Lite, TourBox Elite | USB serial (plus Bluetooth LE for TourBox Elite) |
| **Ulanzi** | D100H Dial Creative Controller | Bluetooth LE |
| **Ulanzi** | D200X | USB HID (keys, dial, per-key artwork & display brightness) |
| **Work Louder** | Micro Pad, Work Board, Loop Pad, Nano Pad | USB HID (VIA switch matrix and knobs) |
| **Xencelabs** | Quick Keys | USB HID (shortcut keys, dial, OLED key labels & brightness) |
| **Yamaha** | Yamaha CC1 (Direct USB) | Direct USB CDC-ACM serial (12 colour 72x72 LCD keys, 15 RGB LEDs, 4 encoders, jog wheel & 100 mm touch-gated motorised fader, no Yamaha Control Center required) |

---

## Shortcut & Vendor-Assisted Controllers

These surfaces pair cleanly with CommandPost v3 using their supplied configurator or companion layer.

| Brand | Supported Models | Setup Notes |
| --- | --- | --- |
| **Binepad** | BN003, BN006, BN009, BNK8, BNK9, BNK16 Wired, BNK16 Wireless, BNR1, CandyPad, KN01, knobX1, Pixie | 12 named models paired individually over USB using the VIA or Vial function-key layer |
| **BRAIN MAGIC** | Orbital2 | Uses the Orbital2 Core profile exported from Device Options (Orbital Engine and Joystick modes) |
| **Yamaha** | Yamaha CC1 (Control Center / Generic MIDI) | Also supported via Yamaha Control Center hotkeys or **Yamaha CC1 (Generic MIDI)** on virtual Port 2 alongside the direct USB driver above |

---

## Mac Inputs, MIDI & Game Controllers

You can trigger any CommandPost action without dedicated editing hardware.

- **Keyboard Shortcuts:** Assign F1 to F19 or modified key combinations globally or per application.
- **Physical USB Keyboards:** Pair an individual secondary USB keyboard separately from your main typing keyboard (including QMK and VIA keyboards such as the Work Louder Nomad [E]).
- **Mouse & Trackpad:** Map discrete or continuous scroll wheels and pointer buttons combined with modifier keys.
- **Generic MIDI (1.0 & 2.0):** Connect any CoreMIDI physical or virtual source for notes, 7-bit and 14-bit Control Change, relative encoders, pitch bend, pressure, program change, clock, transport and Song Position, plus explicit MIDI output actions.
- **Game Controllers:** Connect extended and micro gamepads through Apple's Game Controller framework, including PlayStation DualSense and DualShock 4 touchpads, motion, light bar and haptics, and Xbox controllers.

---

## Companion Apple Devices

Your single CommandPost v3 purchase includes companion control surfaces across Apple's platforms, pairing securely over your local network or cable with no cloud account.

- **CommandPost for iPhone & iPad:** Turn any iPhone or iPad into a touch control surface with live bank switching and artwork.
- **CommandPost for Apple Watch:** Trigger actions and switch banks from your wrist through your paired iPhone.
- **CommandPost for Apple Vision Pro:** Native visionOS control surface supporting both Wi-Fi and the Apple Vision Pro Developer Strap cable.

---

## Embedded Host Panels & AI Control

- **Host Panels:** Trigger banks and edit button assignments directly inside **Final Cut Pro** (Workflow Extension), **DaVinci Resolve** (Workflow Integration), **Adobe Premiere Pro** (UXP Panel), **Adobe Photoshop** (UXP Panel) and **Avid Media Composer** (AVPI Panel).
- **Model Context Protocol (MCP):** Enable the opt-in local MCP server to let Claude, Codex, Copilot or your favourite local LLM inspect devices, banks and profiles and run actions directly.

---

## Hardware Output Actions

- **LEGO CyberMaster:** 26 built-in actions to control motors, lights, sounds, tones and sensors on a LEGO CyberMaster brick over a USB serial adapter and RF tower.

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
