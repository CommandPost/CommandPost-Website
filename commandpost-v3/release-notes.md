# Release Notes

!!!info TestFlight Beta History
CommandPost v3 is currently in TestFlight beta across **Mac**, **iPhone**, **iPad**, **Apple Watch** and **Apple Vision Pro**. Join the [FCP Cafe Discord](https://ltnt.tv/discord) to request TestFlight access.

For macOS automation and host application control, install the matching **CommandPost Helper** build via **Settings → Software Updates** or from the [CommandPost Helper](/commandpost-v3/helper/) page.
!!!

### CommandPost v3.1.3 (Build 8180)

**🎉 Released:**
- Tuesday 1st December 2026 (TestFlight: Mac, iPhone, iPad, Apple Watch, Apple Vision Pro)

**🎉 New Features**
- Added **Avid Artist Color (Euphonix MC Color)** native Ethernet support with 59 assignable controls, in-app **Set Up Controls** guided setup, per-unit learned maps, scrubbed setup recording export and Final Cut Pro starters (no EuControl or vendor driver required).
- Added pure-Swift **OpenTimelineIO** (`.otio`) support, including FCPXML-to-OTIO conversion for four destination profiles, `.otio` cuts back to FCPXML, four `.otio` file actions, `.fcpxmld` watch folders, DaVinci Resolve OTIO import options and **Send as** (Automatic, Final Cut Pro 7 XML or OpenTimelineIO) in **Send Current Project to Adobe Premiere Pro**.
- Added **Sony Timecode Repair** for zero-start Sony MP4 clips in FCPXML 1.13 to 1.15 using sidecar or MP4 metadata, available in **Send Current Project to DaVinci Resolve**, **Repair Sony Timecode in FCPXML File** and the FCP 7 XML and OpenTimelineIO converters.
- Added **Shuttle Playback** on any knob, fader, shuttle ring, dial, jog wheel or trackball, with configurable centre stop zone, rate bands, step/hold/spring-back behaviour, fastest rate and reverse direction.
- Added **Restore Default** in **Assignments For** and **Manage Banks** (and MCP `bank_restore_default`) to reset one application's starter bank with Undo without affecting other banks or apps.
- Added **Make Layout**, **Copy All Applications Assignments** (with Undo) and **Remove Layout** in the **Layout** menu and MCP.
- Added Final Cut Pro actions for Color Board aspect resets, Find and Replace Title Text buttons, Inspector section expand and collapse, Custom Speed direction/ripple/duration, **Reveal Timeline Playhead**, **List Timeline Clips at Time**, **Activate Secondary Display Window** and **Read Selected Workspace**.
- Added **Reset Quick Develop** actions for Adobe Lightroom Classic Library.
- Added an opt-in **Use over Bluetooth** diagnostic switch for Blackmagic Speed Editor, Bluetooth firmware and serial diagnostics for TourBox Elite, read-only HID++ lighting diagnostics for Logitech MX Creative Dialpad and duckyPad firmware range warnings.

**🔨 Improvements**
- Enforced strict **All Applications** scoping: once an application has a layout on a device, unassigned controls show blank rather than inheriting from All Applications, across Mac, iPhone, iPad, Apple Watch and Apple Vision Pro.
- Updated **Blackmagic Micro Color Panel** trackball axis mapping ([#3578](https://github.com/CommandPost/CommandPost/issues/3578)) and refreshed starter layouts (`Colour Wheels`, momentary `BYPASS`, `Comparison Viewer` on `H/LITE` and `Enhance Light and Colour` on `AUTO COLOR`, [#3567](https://github.com/CommandPost/CommandPost/issues/3567)).
- Improved **Two Actions, One Each Way** to run every earned step with bounded catch-up, optional **Accelerate fast turns** and diagonal trackball rolls ([#3579](https://github.com/CommandPost/CommandPost/issues/3579)).
- Paired dual-axis **Speed** pointer moves for diagonal motion on game controller sticks, Logitech G13, 3Dconnexion SpaceMouse and Monogram Orbiter ([#3569](https://github.com/CommandPost/CommandPost/issues/3569)).
- Coalesced fast turns on **Adjust Workflow Extension Playhead**, added automatic Workflow Extension opening for **Send Current Project**, and added single-attempt recovery for stalled extension windows.
- Improved **Scrubby Zoom** ([#3576](https://github.com/CommandPost/CommandPost/issues/3576)) across short pauses with clearer refusal messages.
- Enabled Adobe Photoshop 28.x typed panel confirmation across TestFlight builds and switched new Premiere Pro 27.x starters to English menu actions for markers and Add Edit.
- Added Browser filter rating confirmation, Browser List wheel-scroll fallback, Camera LUT route logging and RAW popup settle retries in Final Cut Pro.

**⬇️ CommandPost Helper**
- [CommandPost Helper 3.1.3 (Build 8180)](https://github.com/CommandPost/CommandPost/releases/tag/3.1.3-build-8180)

---

### CommandPost v3.1.3 (Build 8179)

**🎉 Released:**
- Monday 30th November 2026 (TestFlight: Mac, iPhone, iPad, Apple Watch, Apple Vision Pro)

**🎉 New Features**
- Added **Behringer BCF2000** support with read-only active preset inspection, motorised faders and encoder rings supporting **Follow**, **Stay** and **Off** modes plus **Pause Output**.
- Added **Avid (Digidesign) Command|8** USB support with touch-sensitive motorised faders and guided Hardware Test support.
- Added **Adobe Photoshop** dial actions (**Scrubby Zoom**, **Brush Size** and **Brush Hardness by Dial**) under **Mac → Mouse → Adobe Photoshop** ([#3576](https://github.com/CommandPost/CommandPost/issues/3576)).
- Added right-click and `Shift-F10` button editing (assign, rename, change icon, copy, paste, remove and move, with Undo in CommandPost) inside the CommandPost panel for **Avid Media Composer**, **Adobe Premiere Pro** and **DaVinci Resolve**.

**🔨 Improvements**
- Improved Final Cut Pro clip volume on dials ([#3575](https://github.com/CommandPost/CommandPost/issues/3575)) with bounded `-96` to `+12 dB` `0.1 dB` steps, no queued pile-up, optional **Add a keyframe at the playhead** and updated Micro Color Panel fine volume steps.
- Updated iPhone, iPad, Apple Watch and Apple Vision Pro companion builds for CommandPost 3.1.3 (8179).

**🐞 Bug Fixes**
- Closed the Final Cut Pro Timeline Index column chooser automatically if a Notes column visibility change fails instead of leaving it open.

**⬇️ CommandPost Helper**
- [CommandPost Helper 3.1.3 (Build 8179)](https://github.com/CommandPost/CommandPost/releases/tag/3.1.3-build-8179)

---

### CommandPost v3.1.3 (Build 8178)

**🎉 Released:**
- Sunday 29th November 2026 (TestFlight: Mac, iPhone, iPad, Apple Watch, Apple Vision Pro)

**🎉 New Features**
- Added **Capture One 16.9.1+** integration with Exposure and adjustment dials, ratings, colour tags, next/previous image, key actions and default starter banks.
- Added **Ulanzi D100H** direct Bluetooth dial support in **Add Devices**.
- Expanded **LEGO CyberMaster** support with 23 new actions covering sounds, tones, three sensor inputs, both wheel motors, external motor/light, battery and Stop All braking.
- Added **Activity Export** (PDF and plain text) for sharing structured bug reports.
- Added **Follow Final Cut Pro Color Inspector** in **Manage Banks**, **Reset Color Wheels** actions and right-click Copy, Paste and Remove Assignment plus drag-and-drop Control List tiles with Undo.

**🔨 Improvements**
- Aligned **Blackmagic Micro Color Panel** trackballs to match Tangent Element colour puck movement, with refreshed Final Cut Pro starter banks (finer knobs, 360° Hue wrap, `PREV`/`NEXT CLIP` and full wheel resets).
- Updated all host panels (Premiere Pro, Photoshop, Media Composer and DaVinci Resolve) to version 3.1.3.
- Made **Add Devices** batch additions roughly five times faster and sped up reading long Final Cut Pro timelines.
- Enabled **Move the Playhead by Frames** on rings and trackballs, improved **Two Actions, One Each Way**, extended **Add Correction If Missing** to Color Adjustments and Curves, and added diagonal trackball pointer movement.
- Allowed removing an **All Applications** assignment from a single application.

**🐞 Bug Fixes**
- Fixed 7-bit MIDI knobs spanning Final Cut Pro colour ranges without command flooding.
- Fixed **Play Around** on US keyboards and preserved the **Group** column in List View.
- Fixed DaVinci Resolve **Set Clip Volume** and audio clip value writes, and added **Reset Clip** actions.
- Prevented Workflow Extension **Notes** from overwriting a folder after an interrupted folder change.

**⬇️ CommandPost Helper**
- [CommandPost Helper 3.1.3 (Build 8178)](https://github.com/CommandPost/CommandPost/releases/tag/3.1.3-build-8178)

---

### CommandPost v3.1.3 (Build 8177)

**🎉 Released:**
- Saturday 28th November 2026 (TestFlight: Mac, iPhone, iPad, Apple Watch, Apple Vision Pro)

**🎉 New Features**
- Added **Choose Frame Size** with 33 searchable presets, custom dimensions and safe-area canvas preview for Final Cut Pro project and compound clip actions.
- Added **Batch Rename** recipes with step pipelines, live previews, per-clip exclusion and saved reusable recipes across Final Cut Pro, Premiere Pro, DaVinci Resolve and Media Composer panels.
- Expanded the **Avid Media Composer**, **Adobe Premiere Pro** and **DaVinci Resolve** panels with **Pasteboard Buffer**, **Batch Rename**, **Notes**, **Code Editor** (FCPXML, Final Cut Pro 7 XML and EDL) and **Pasteboard Editor**.
- Added bidirectional **FCPXML ↔ Final Cut Pro 7 XML** timeline conversion actions.
- Added **Workflow Extension Pasteboard Buffer** export, import and iCloud Drive / file-provider sharing for editor-to-editor collaboration.
- Added **Ulanzi D200X**, **Yamaha CC1** (Generic MIDI and Control Center hotkeys), named **Binepad** models and **Brainmagic Orbital2** to **Add Devices**.

**🔨 Improvements**
- Reduced Tangent Element dial and trackball settle time on Final Cut Pro colour grades from over 5 seconds to 362 ms.
- Sped up large-profile bank switching and validation in profiles with tens of thousands of bindings (from 266 ms to 107 ms in memory).

**🐞 Bug Fixes**
- Fixed dial overlay highlight sizing so positive and negative steps render the same circle size ([#3560](https://github.com/CommandPost/CommandPost/issues/3560)).

**⬇️ CommandPost Helper**
- [CommandPost Helper 3.1.3 (Build 8177)](https://github.com/CommandPost/CommandPost/releases/tag/3.1.3-build-8177)

---

### CommandPost v3.1.2 (Build 8176)

**🎉 Released:**
- Friday 27th November 2026 (TestFlight: Mac, iPhone, iPad, Apple Watch, Apple Vision Pro)

**🔨 Improvements**
- Improved **Avid Media Composer** panel connectivity (fixing 3.2.2 stuck on "Waiting for CommandPost") and introduced the hosted 3.3.0 Media Composer panel interface.
- Improved **Tangent Element** (Tk, Bt, Kb and Mf) physical display updates, factory Final Cut Pro Colour bank sensitivity and keyboard navigation in **Test Hardware** diagrams.
- Updated **Adobe Premiere Pro** UXP panel to 3.3.2 with automatic reconnection when CommandPost restarts.
- Improved **DaVinci Resolve Studio** Workflow Integration panel page switching and **Open a Page** reliability.
- Updated the **Apple Watch** and **Apple Vision Pro** app icons to fit cleanly within their circular icon masks.
- Improved UI responsiveness when sorting, filtering and inspecting profiles with many configured devices.

**⬇️ CommandPost Helper**
- [CommandPost Helper 3.1.2 (Build 8176)](https://github.com/CommandPost/CommandPost/releases/tag/3.1.2-build-8176)

---

### CommandPost v3.1.1 (Build 8175)

**🎉 Released:**
- Friday 27th November 2026 (TestFlight: Mac, iPhone, iPad, Apple Watch, Apple Vision Pro)

**🎉 New Features**
- Added **Fill Empty Controls** to populate unassigned controls on an existing device bank without overwriting custom assignments, labels or artwork.
- Added **LEGO CyberMaster** serial connection check action (**Check CyberMaster Connection**).

**🔨 Improvements**
- Separated original **Loupedeck CT** (`PID 0x0003`) and **Loupedeck CT Revision 2** (`PID 0x0007`) USB detection in **Add Devices**, with DaVinci Resolve Editing starter banks.
- Updated **DaVinci Resolve Studio**, **Adobe Premiere Pro** (3.2.1 with custom Creative Cloud plugin artwork) and **Avid Media Composer** (3.2.2) host panels.
- Continued companion polish across iPhone, iPad, Apple Watch and Apple Vision Pro.

**⬇️ CommandPost Helper**
- [CommandPost Helper 3.1.1 (Build 8175)](https://github.com/CommandPost/CommandPost/releases/tag/3.1.1-build-8175)

---

### CommandPost v3.1.1 (Build 8174)

**🎉 Released:**
- Friday 27th November 2026 (TestFlight: Mac, iPhone, iPad, Apple Watch, Apple Vision Pro)

**🎉 New Features**
- Added **Replace Selected Title Text**, **List Command Editor Commands** and **Read Keyword Shortcut Assignments** for Final Cut Pro.
- Added named **BRAW Toolbox**, **RED RAW** and **ProRes RAW** controls and ISO staging actions for Final Cut Pro.

**🔨 Improvements**
- Improved Final Cut Pro Browser focus detection, named clip reveal and Timeline Clips Index column reads.
- Improved **Activate Main Window** explicit edition targeting across Standard and Creator Studio Final Cut Pro.
- Updated iPhone, iPad, Apple Watch and Apple Vision Pro companion builds for 3.1.1 (8174).

**⬇️ CommandPost Helper**
- [CommandPost Helper 3.1.1 (Build 8174)](https://github.com/CommandPost/CommandPost/releases/tag/3.1.1-build-8174)

---

### CommandPost v3.1.1 (Build 8173)

**🎉 Released:**
- Friday 27th November 2026 (TestFlight: Mac, iPhone, iPad, Apple Watch, Apple Vision Pro)

**🎉 New Features**
- Added **Korg nanoKONTROL2** CoreMIDI CC-mode discovery, scene reading and control mapping.
- Added **CommandPost 2 `.cpLoupedeckCT`** layout import preview and **Set Control Feedback** automation action.
- Added **Adobe Premiere Pro**, **Adobe Photoshop**, **Adobe Lightroom Classic**, **Avid Media Composer** and **DaVinci Resolve Studio** panel installs and typed actions (including Premiere sequence playhead stepping, Lightroom Classic Library/Develop preset actions and Media Composer project/bin commands).
- Added **Settings → Language Model API Keys** for **Ask Claude with an API Key** and **Ask Codex with an API Key**.
- Added **Remember Bank for Each Application** in **Manage Banks** and **Settings** search filtering.
- Added **Adjust Custom Speed** dial support and **Highlights Tint**, **Highlights Warmth** and **Midtones Warmth** actions for Final Cut Pro.

**🔨 Improvements**
- Added **Loupedeck CT** wheel swipe and side-screen double-tap gestures plus held-Fn base-bank fallback for wheel turns.
- Improved **Logitech Craft** Crown connection status and turn/press reliability.

**⬇️ CommandPost Helper**
- [CommandPost Helper 3.1.1 (Build 8173)](https://github.com/CommandPost/CommandPost/releases/tag/3.1.1-build-8173)

---

### CommandPost v3.1.1 (Build 8172)

**🎉 Released:**
- Thursday 26th November 2026 (TestFlight: Mac, iPhone, iPad, Apple Watch, Apple Vision Pro)

**🎉 New Features**
- Added **Add Default Layouts** preview in **Device Options** to inspect and apply starter layouts for supported applications alongside existing custom banks.
- Added **Export Timeline Index as CSV** and **Export Browser Columns as CSV** for Final Cut Pro.
- Added **Jumper** settings and licence status integration.
- Added **DaVinci Resolve Studio** scripting, key, menu and Fusion **Step Forward One Frame** actions.

**🔨 Improvements**
- Improved diagonal trackball and joystick Color Board movement (including **Tangent Ripple** fine diagonal moves and **Monogram** dial Turn, Press and Release).
- Improved Final Cut Pro Inspector banks for video, audio and title clips, plus Creator Studio multicam effect application.

**🐞 Bug Fixes**
- Fixed an **Apple Watch** companion crash when delivering layouts from a paired iPhone.

**⬇️ CommandPost Helper**
- [CommandPost Helper 3.1.1 (Build 8172)](https://github.com/CommandPost/CommandPost/releases/tag/3.1.1-build-8172)

---

### CommandPost v3.1.0 (Build 8171)

**🎉 Released:**
- Wednesday 25th November 2026 (TestFlight: Mac, iPhone, iPad, Apple Watch, Apple Vision Pro)

**🎉 New Features**
- Added **CommandPost for Apple Watch** (embedded in the iPhone and iPad build, requiring watchOS 11 or later), mirroring the paired iPhone's buttons and banks.

**🔨 Improvements**
- Simplified **Apple Vision Pro** pairing with **Copy Pairing Code** on Mac and **Paste** on Vision Pro (in addition to manual entry and saved QR code images).

**⬇️ CommandPost Helper**
- [CommandPost Helper 3.1.0 (Build 8171)](https://github.com/CommandPost/CommandPost/releases/tag/3.1.0-build-8171)

---

### CommandPost v3.1.0 (Build 8170)

**🎉 Released:**
- Tuesday 24th November 2026 (TestFlight: Mac, iPhone, iPad, Apple Vision Pro)

**🎉 New Features**
- Launched **CommandPost for iPhone and iPad** and **CommandPost for Apple Vision Pro** as native remote control surface companions over the local network, with **Try the Sample** mode.
- Added support for **DeepDeck**, **duckyPad** and **duckyPad Pro**, **Work Louder** (Work Board, Loop Pad, Nano Pad and Micro Pad) and **nOb** control surfaces.
- Added **Import Loupedeck Profile** (`.lp5`) for Loupedeck CT, Live, Live S and Razer Stream Controller with dry-run preview and **Undo Import**.
- Added **Vibrate on Button Press** and **Vibrate on Knob Turn** with selectable haptic patterns across Loupedeck, Razer Stream Controller, Surface Dial, TourBox Elite, game controllers and iPhone.
- Added **Hold Keyboard Shortcut** using CommandPost Helper's virtual keyboard.
- Added **Ask Apple Intelligence**, **Ask Claude** and **Ask Codex** actions with explicit prompt approval.
- Enabled every action in **Automations**, **Triggers** and **Watch Folders**.
- Added **Two Actions, One Each Way** for dials, smooth **Adjust Timeline Zoom** without reopening Timeline Appearance on each detent and **Timeline Clip Height** actions for Final Cut Pro.
- Added **Silence Keys** for Razer keypads, **Copy Assignments** between applications and Final Cut Pro editions, manual/alphabetical sidebar sorting, profile deletion and a floating Spotlight-style **Search Console**.
- Lowered minimum macOS requirement to **macOS 15.6** on Apple silicon.

**🔨 Improvements**
- Moved profiles to a stable `Application Support/CommandPost/Profiles` folder with automatic migration from 3.0.0.
- Added plain-English device connection failure reasons, the **CommandPost Helper Setup** checklist and expanded MCP tools (`layout_get`, `layout_apply`, `assignments_copy`, `loupedeck_profile_import`, `profile_delete`).

**⬇️ CommandPost Helper**
- [CommandPost Helper 3.1.0 (Build 8170)](https://github.com/CommandPost/CommandPost/releases/tag/3.1.0-build-8170)

---

### CommandPost v3.0.0 (Build 8169)

**🎉 Released:**
- Friday 20th November 2026 (TestFlight: Mac)

**🎉 New Features**
- Exposed Final Cut Pro **Workflow Extension** tools (**Pasteboard Buffer**, **Notes**, **FCPXML Editor** and **Batch Rename**) as 18 standalone actions usable from any button, automation or MCP client.
- Added **Read Workflow Extension Timeline**, **Set Workflow Extension Playhead** and **Adjust Workflow Extension Playhead** actions.
- Added **Set Final Cut Pro Language** and **Read Final Cut Pro Language**.
- Added 15 MCP tools for reading and constructing full control surface layouts in one request.
- Added reviewed support for **Final Cut Pro 13.0 Creator Studio**.

**🔨 Improvements**
- Improved the Workflow Extension panel with bank switching, inline button editing, Pasteboard Buffer thumbnails/custom artwork, XML syntax highlighting and auto-launching CommandPost.
- Sped up Final Cut Pro dial steps to under half a second with rapid-turn coalescing and fast empty-selection feedback.
- Automatically refreshed new **Motion Templates** and effect presets in the action browser within seconds.
- Redesigned device **Hardware Settings** with direct brightness sliders, colour wells and switches, and simplified Helper status in Settings.

**🐞 Bug Fixes**
- Fixed applying titles, generators, effects and transitions in Final Cut Pro 12.4 and 13.0, and fixed Browser Search in the Workflow Extension on Final Cut Pro 13.
- Fixed **Razer** keypad connections on macOS 27.

**⬇️ CommandPost Helper**
- [CommandPost Helper 3.0.0 (Build 8169)](https://github.com/CommandPost/CommandPost/releases/tag/3.0.0-build-8169)

---

### CommandPost v3.0.0 (Build 8168)

**🎉 Released:**
- Thursday 19th November 2026 (TestFlight: Mac)

**🎉 New Features**
- Added macOS built-in application actions covering **Open** for 48 apps, menu commands for 25 apps and 82 **System Settings** panels.
- Added **Send HTTP Request** with Keychain-stored secret headers.
- Added bidirectional **Shortcuts** integration (**Run Automation** and **Stop All** in Shortcuts and Spotlight, plus file input support).
- Added global and per-app **Keyboard Shortcuts** with modifiers, new **Triggers** (time of day, interval, app launch, device connection, disk mount, displays, audio devices and power source) and **If**, **Otherwise** and **Wait Until** automation steps.
- Added reviewed support for **Standard Final Cut Pro 13.0** and FCPXML 1.15.

**⬇️ CommandPost Helper**
- [CommandPost Helper 3.0.0 (Build 8168)](https://github.com/CommandPost/CommandPost/releases/tag/3.0.0-build-8168)

---

### CommandPost v3.0.0 (Build 8167)

**🎉 Released:**
- Thursday 19th November 2026 (TestFlight: Mac)

**🎉 New Features**
- Added initial support for **Final Cut Pro 13.0** (both Standard and Creator Studio editions), including 15 actions backed by Final Cut Pro 13's `fcptool` and keyless Share automation.
- Added sidebar search and automatic single-unit hardware pairing when a matching device is connected.

**🔨 Improvements**
- Improved the guided **Test Hardware** verification flow and included numerous stability and bug fixes from the first TestFlight round.

---

### CommandPost v3.0.0 (Build 8166)

**🎉 Released:**
- Wednesday 18th November 2026 (TestFlight: Mac)

**🎉 Initial TestFlight Release**
- First public TestFlight release of **CommandPost v3**, a complete ground-up rewrite and redesign in Swift and SwiftUI for Apple silicon Macs.
- Introduced **Profiles**, **Search Console**, direct driverless control surface support (Loupedeck, Stream Deck, Tangent, Blackmagic Speed Editor & Micro Color Panel, TourBox, Monogram, Xencelabs Quick Keys, Razer, MIDI and more), **Banks** with hold layers, **Automations**, **Custom Menus**, **Triggers**, **Watch Folders**, local **MCP** server and the optional **CommandPost Helper** for Final Cut Pro 12.3/12.4 and macOS Accessibility automation.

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
