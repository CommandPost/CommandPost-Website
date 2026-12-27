# Release Notes

### CommandPost v3.5.0 (8197)

**🎉 Released:**
- Friday 25th December 2026

**🎉 New Features:**
- Added **Zero-Render FCPXML Timeline Compare & Change List** (`fcp.timeline-compare.*` and `fcpxml_compare_*`) to compare cuts across exported Final Cut Pro timelines without rendering, review recut delta maps across primary and connected storylines, and export structured change lists.
- Added **Conform Preflight & Post-Conform Slip Verification** (`fcp.conform.*` and `conform_*`), featuring **DaVinci Resolve** picture-only preparation and a 1-frame slip rebuild checker, **Pro Tools** and **Logic Pro** editable-versus-rebuild audio audits, a **WAV** and **BWF** sample-slip and drift verifier, and single-clip **Final Cut Pro** ↔ **Logic Pro** round-trip planning.
- Added the **VFX Plate Round-Trip Bridge** (`fcp.vfx.*` and `fcp_vfx_*`) with shot extraction using configurable frame handles, return specifications covering **ProRes 4444**, **ProRes 4444 XQ** and **ProRes 422 HQ** plus **EXR** naming, manifest and sequence-gap checks (not EXR image transcoding), **Watch Folder** return matching with settling verification, and non-destructive connected-lane DTD-validated **FCPXML** return.
- Added the **Freeform Selects & Storyboard Board** (`selects-board.*` and `selects_board_*`), offering an infinite pan-and-zoom canvas stored in versioned `.cpboard` packages with clip and reference cards, colour-coded groups, labelled connections, **Browser Sync** from exported Browser XML that preserves your marks, notes and layout, preparation of **Connect**, **Insert**, **Append** and **Overwrite** timeline edits, DTD-valid string-out **FCPXML** export and AI/MCP auto-layout.
- Added **Audio, Loudness, ADR & Companion Upgrades** (`audio-suite.*` and `audio_suite_*`), including a live read-only third-party **Audio Unit** meter host alongside **Game Audio** loudness presets, an **ADR** cue engine with visual countdown streamers, an **iPad** talent prompter and reviewed take comping, 4-corner **Foley** X/Y blending, a **5.1 surround** role panner with **LFE** gain preview and a 6-channel **ITU-R BS.1770-4** meter (positioning roles without reconfiguring hardware output or the Final Cut Pro mix), and a companion touch automation curve editor across paired **iPhone**, **iPad** and **Apple Vision Pro** devices.
- Added **Final Cut Pro Notes HUD Upgrades** (`fcp.notes.*` and `fcp_notes_*`) featuring timecode-pinned, Mac-only **Voice Notes**, a SHA-256 deduplicated shared media resource tray, and one-click **ZIP** plus **HTML** index handoff export.
- Added the clean-room **Procedural Foley Studio** (`foley_*`) synthesising vehicles (12 engine configurations), footsteps, whooshes, weather, impacts, cloth and room tone with live performance, seeded take replay and Broadcast Wave export, unified with the **Audio Design Suite** (**DAW Sync Bridge** with MTC, MMC and OSC, **Sound Spotter** with Sync-Point Triggers and Smart Replace, **SnapCut**, **Cue Sheets** and **Auto-Level**, 25 paired Audio Design actions and MCP tools, plus 76 Foley Studio assignable actions and 20 direct MCP tools, and a shared Mac and Final Cut Pro Workflow Extension panel). Thanks Justin Wilson!

**🔨 Improvements:**
- Added **83 new assignable Actions** across the **Post Workflow Suite**, each paired 1:1 with a matching MCP tool, spanning the Mac app, **Final Cut Pro Workflow Extension** and **iPhone**, **iPad** and **Apple Vision Pro** Companions, and expanded the Mac-only microphone purpose description to cover **Voice Notes** and **ADR Cue Recording** alongside Screen Recording and Push-to-Talk Voice Commands while keeping the **Final Cut Pro Workflow Extension** microphone-free.
- Added macOS 27.3 per-app **System & App Protection Override › Choose Apps** support in **CommandPost Helper** so targeted keyboard shortcuts, text typing, paste actions, **Final Cut Pro** commands and installed content, supported host app shortcuts and MCP workflows (reporting `perTargetAccessActive: true` in `settings_get`, `commandpost://settings`, `helper_refresh` and `action_discover`, and accepting `targetApplicationID` in `action_execute`) run cleanly for apps authorised as **Always** without requiring unrestricted full-Mac override access, while clearly flagging and refusing unlisted or **Ask First** targets and actions that still require global Mac override access ([#3669](https://github.com/CommandPost/CommandPost/issues/3669)). Thanks Mohamed Amine!
- Added adjustable **Loupedeck CT** and **CT v2** wheel and 12 touch-button indicator and label sizes (`wheelLabel`, `wheelIndicator`, `touchLabel` and `touchIndicator`) with clipping protection, **Hardware Settings › Display Sizes** sliders, a **Reset Display Sizes** button, live Mac app previews, four assignable actions (`commandpost.settings.loupedeck-ct-sizes-get`, `-set`, `-adjust` and `-reset`) and four direct MCP tools (`loupedeck_ct_sizes_get`, `_set`, `_adjust` and `_reset`) ([#3646](https://github.com/CommandPost/CommandPost/issues/3646)). Thanks Nariman Gafurov!
- Added an optional `connectVideo` (**Connect rendered video above original**) mode to **Final Cut Pro** **Bounce in Place (Render and Import)** (`fcp.timeline.bounce-in-place` and `fcp_timeline_bounce_in_place`) that verifies timeline timing via **CommandPost Helper**, switches to Video Only, auto-connects the rendered video on lane 1 directly above the original clip at the matching timecode while keeping original audio intact, and attempts to restore your previous **Edit › Source Media** choice (warning if it cannot confirm restoration) ([#3646](https://github.com/CommandPost/CommandPost/issues/3646)). Thanks Nariman Gafurov!

**🐞 Bug Fixes:**
- Fixed **Loupedeck CT** and **CT v2** wheel artwork being covered by `"Unreadable"` overlays on value-less turns (such as **Go Forward 10 Frames**) and **Shuttle Playback** turns, fixed the greater-than-5-second post-turn shuttle restoration delay so artwork restores two seconds after the final rate result, and added a **Show Wheel and Dial Values** toggle in **Hardware Settings** (on by default, so you can turn it off whenever you want) with three assignable actions (`commandpost.settings.loupedeck-turn-values-get`, `-set` and `-toggle`) and three direct MCP tools (`loupedeck_turn_values_get`, `_set` and `_toggle`) ([#3670](https://github.com/CommandPost/CommandPost/issues/3670)). Thanks lwflaxman!

---

### CommandPost v3.4.0 (8196)

**🎉 Released:**
- Thursday 24th December 2026

**🎉 New Features:**
- Added native direct **DaVinci Resolve Advanced Panel** control surface support via a pure-Swift 6 multi-module USB driver spanning all three console modules — **Left** (`1edb:da02`), **Centre** (`1edb:da04`) and **Right** (`1edb:da00`) — with 195 keys, 165 RGB-lit keys (16-entry colour palette per module), 39 turn-and-push knobs, four trackballs and rings, a T-bar, a jog/shuttle search dial and five pixel-addressed `640×480` colour LCD screens (60 soft controls with differential updates). Includes local per-Mac module grouping in **Hardware Settings** (**Console Modules** › **Group Modules**, never written to profiles, exports or MCP replies), cold-start and ownership diagnostics without bundling or uploading firmware, automatic handback to **DaVinci Resolve**, **DaVinci Control Panels Setup**, panel firmware updates and the DaVinci panel service, quit, sleep and screen-lock blackout, a 3-piece graphical vector device panel with **Left**, **Centre** and **Right** tabs and switchable **Original** and **2020** key legends, an interactive simulator, **Final Cut Pro** starter layouts (Colour Wheels, Colour Board, Colour Adjustments and Editing) and full Action and MCP parity (`surface.hardware.blackmagic.advanced-panel.*`). Built and tested against a simulated console only (no physical console has been tested yet) — TestFlight and App Store users with physical Advanced Panel hardware are invited to test all six hardware checklist areas and share their copied diagnostic report: (1) cold start from full power loss, (2) Mac App Store sandbox USB access and Resolve/daemon ownership handback, (3) physical input across every key, knob, trackball, ring, T-bar and search dial (Original and 2020 caps), (4) RGB lamps and all five LCD screens, (5) quit blackout and sleep/wake lifecycle, and (6) agreement between the diagram, simulator and physical console in Final Cut Pro.
- Added **Auto Sequence** for **Final Cut Pro** (`fcp.xml.auto-sequence`) to rebuild exported FCPXML 1.13–1.15 projects in original source timecode order for source-timecode sync maps and Metadata Burn-In dailies sequences that preserve exact source timecode for clean relinking, stacking overlapping clips as connected clips with transitive overlap grouping, preserving sequence formats on moved clips, supporting optional **Remove Gaps**, handling untrimmed clips, standard clips, compound, multicam and synchronised clips, auditions and linear retimes, validating output against Apple’s FCPXML DTDs, and reporting every omitted item with its reason ([#3667](https://github.com/CommandPost/CommandPost/issues/3667)). Thanks iván de paz!
- Added **Titles to Keywords** (`fcp.xml.titles-to-keywords`) and **Create Titles from Text** (`fcp.xml.titles-from-text`) alongside a unified **FCPXML Tools** window (with drag-and-drop, paste, report preview, direct send to Final Cut Pro, drag-out and save), turning titles connected over a timeline into merged keyword ranges on the underlying Browser clips (including compound, multicam and synchronised clips) with configurable frame handles, optional `FAVORITE` and `REJECT` rating conversion, new-event or merge-into-existing-event output, Basic Title project generation from text lists (up to 500 titles), Watch Folder support, assignable actions and five dedicated MCP tools ([#3667](https://github.com/CommandPost/CommandPost/issues/3667)). Thanks iván de paz!
- Added deep **Adobe InDesign** desktop support (`indesign.*` for Adobe InDesign 22.0.1 and later via the optional **CommandPost Helper**, with zero new entitlements and zero Adobe cloud calls), featuring 57 fixed scripted actions (documents, pages and spreads, view and zoom, layers, tools, preflight, and non-overwriting PDF and IDML export), 54 reviewed English menu bar items, 50 reviewed Default shortcut-set keys guarded against typing into active text stories, dialogs or sheets, 9 bounded idle display state fields (document name, unsaved changes, current page, current spread, zoom, active layer, active tool, selection kind and preflight errors), an opt-in local `.jsx` and `.idjs` **Run Script File** runner (`indesign.script.run-file`, verified per run by canonical path, user ownership, size limit, compiled-script refusal and SHA-256 digest, cleared on layout export and off by default for AI assistants, external plug-ins and automations), and full Action and MCP parity; English menus are required for menu and shortcut-set actions, and live Apple Event and Accessibility desk verification remains owed once Automation consent is allowed ([#3668](https://github.com/CommandPost/CommandPost/issues/3668)). Thanks Iain Anderson!
- Added an opt-in **Resting Clock** wheel widget for **Loupedeck CT** and **CT v2** in **Hardware Settings** (off by default, stored locally per profile and device without altering portable layouts) displaying local time and configurable date formats (`System`, `12-hour` or `24-hour` time; `Day and month`, `Month and day`, `Year-month-day` or `No date`) after five seconds of wheel inactivity with live timezone and locale refresh, instant first-gesture control restoration, priority preservation for preview, Party Mode, power management and quit blanking, three assignable actions (**Read**, **Set** and **Toggle Resting Clock**) and three scoped MCP tools (`loupedeck_wheel_clock_get`, `loupedeck_wheel_clock_set`, `loupedeck_wheel_clock_toggle`), alongside **Google Antigravity** support in **AI Coding Agent Status** (`mac.ai-agent.status` and **All Agents**) via per-conversation atomic signal-folder JSON files or the authenticated loopback webhook, with **Copy Google Antigravity Hook Snippet** in **Settings › AI Coding Agents** (`~/.gemini/config/hooks.json` `PreInvocation` and `Stop` handlers) and a matching assignable action; physical CT checks and live Antigravity hook testing remain queued, and two separate clarifying questions remain open on [#3646](https://github.com/CommandPost/CommandPost/issues/3646). Thanks Nariman Gafurov!
- Added optional **AJA SDI and HDMI** Rec. 709 SDR video playout support alongside **Blackmagic Design DeckLink** in **Settings › A/V Output** and the **A/V Output Monitor** inspector, powered by a dedicated, separately signed bridge process inside **CommandPost Helper** (build 8196 or later) and the user’s separately installed **AJA Retail Driver**, with shared single-route hardware reservation across AJA and DeckLink, live owner health monitoring, four assignable actions and the read-only `aja_status_get` MCP tool. This initial release covers Rec. 709 SDR video playout only (capture, HDR, audio and embedded timecode are not yet included); driver access and physical SDI/HDMI hardware verification (including multi-channel format switching) remain subject to live hardware testing.

**🔨 Improvements:**
- The **Final Cut Pro Workflow Extension** now persists your active panel selection (including the **Roles Mixer** and every extension tool) across closing and reopening the window and relaunching Final Cut Pro, holding the Roles Mixer’s place while reconnecting to a mix, retrying Automation access checks cleanly, and adding assignable **Show Workflow Extension Panel** and **Read Workflow Extension Panel** actions with MCP support through `action_execute`.
- Extended the **Roles-Based Final Cut Pro Audio Mixer** **Load FCPXML** action (`fcp.mixer.load`) and MCP workflow to accept inline FCPXML project text directly alongside local file selection.

**🐞 Bug Fixes:**
- Fixed the **Roles-Based Final Cut Pro Audio Mixer** empty-state message sitting off-centre in both the standalone console and compact Workflow Extension HUD by centring it across the visible canvas independently of the scrolling strip deck while respecting the Loudness sidebar.
- Fixed dragging **Final Cut Pro** Library projects onto the **Roles-Based Audio Mixer** by adding a shared drag-and-drop canvas across both the standalone window and the Workflow Extension panel (empty and loaded states) supporting Final Cut Pro projects, `.fcpxml` files and `.fcpxmld` bundles up to 4 MiB with visual drop highlighting.
- Fixed the **Load FCPXML** file chooser failing to appear visibly or ignoring repeat clicks by presenting anchored, cancellable host-window file panels in both CommandPost and the Workflow Extension.
- Fixed **Follow Project** in the **Roles-Based Audio Mixer** hiding the `.fcpbundle` permission sheet behind Final Cut Pro or dropping updates mid-read by bringing CommandPost forward when a new read-only library grant is needed, remembering verified library grants per Final Cut Pro edition for silent repeat reuse, validating the active project before replacing an existing watch, keeping per-edition tracking across panel reconnections, and replaying pending timeline changes once a Follow check finishes.

---

### CommandPost v3.3.0 (8195)

**🎉 Released:**
- Wednesday 23rd December 2026

**🎉 New Features:**
- Added a **Roles-Based Final Cut Pro Audio Mixer & Loudness Suite** with a Dark Mode broadcast console and a compact **Workflow Extension** HUD, embedding 8 live Role Bus AUv3 strips plus a Master Bus inside one sandbox-safe **CommandPost Role Strip** extension with an explicit **Make Share Safe** live-audition safeguard, a WAL-safe library role index with exact active-project matching and live role-reassignment detection, FCPXML **Commit**, **Bake**, **Auto-Duck** and **Mix Stage** finishing, a full **ITU-R BS.1770-4 Loudness Suite** (11 delivery presets plus Custom, a 3-state **Hit Target** LED, role-anchored dialogue loudness, standalone **Check Export**, **Export Watcher** and a non-destructive audio-only remux fix), assignable action and MCP support, and motorised control-surface integration with clean quit reset.
- Added a standalone **ALE/CSV Metadata Import Tool** for existing **Final Cut Pro** clips, importing technical camera and colour metadata (including focal length, `ASC_SOP` and `ASC_SAT`) and custom **CommandPost Metadata View** properties alongside FCPXML without syncing, while carrying grading comments through to cuts-only EDLs, complete with preview and apply actions and MCP tools ([#3665](https://github.com/CommandPost/CommandPost/issues/3665)). Thanks iván de paz!
- Added a **Favourites** menu to the CommandPost app menu bar (next to **Control**), a separate **Favourites** sub-menu in the menu bar icon right-click contextual menu (after **Settings**), a **Favourites** section in Settings, assignable Favourites actions and scoped MCP tools. Thanks Iain Anderson!
- Added **Audio Layback** to replace the soundtrack of a **ProRes MOV** master with a revised **WAV** or **BWF** mix while passing through the original compressed picture and keeping source files intact, featuring sample-exact BWF timecode alignment, discrete or grouped mono, stereo, 5.1 and 7.1 channel routing, reusable delivery presets, waveform and meter auditioning, batch and **Watch Folder** intake, independent readback verification, **BS.1770** loudness, true-peak, silence, clipping and phase QC reports (CSV and PDF with SHA-256 checksums), assignable actions and MCP tools.
- Added the **CommandPost Motion Utilities** FxPlug 4 power pack for **Final Cut Pro** and **Apple Motion**, featuring an Inspector UI and built-in documentation, **Smart Drop Zone** and **Multi-Source Switcher**, **Smart Text** and typography controls, shapes, masks, safe-zone guides, auto-layout and a `.cube` **LUT Loader**, **Vision** object tracking and frame analysis, a **Motion Utilities** Settings view, 21 assignable actions and 9 MCP tools.
- Added **Script Alignment** to match **Fountain**, **Final Draft**, PDF and plain-text screenplays to recorded takes using **Final Cut Pro** transcripts, **DaVinci Resolve** Media Pool transcripts, transcript files or cached on-device speech recognition, with per-line take navigation across **Final Cut Pro**, **DaVinci Resolve**, **Adobe Premiere Pro** and **Avid Media Composer**, **Start / Reset / End** detection (including opt-in **Sync Footage** markers), **O.S. / O.C. / V.O.** and action cue markers, Media Composer line markers and subclips, PDF, HTML and CSV coverage and pickup reports, 19 assignable actions and 16 MCP tools.
- Added clean-room **Matroska** (`.mkv`) and **WebM** (`.webm`) reading to the **Cinema Format Reader** Media Extension alongside pure-Swift bitstream inspection for **HDR10**, **HDR10+**, **Dolby Vision** and **E-AC-3 JOC** metadata, plus three assignable actions and read-only MCP tools to check system decoder support and inspect media metadata.
- Added local-network **AirPlay** adaptive HLS Clean Feed streaming from **A/V Output** (with assignable actions, MCP controls and A/V Output toolbar and Settings controls) alongside the bundled `commandpost-cli` command-line tool inside **CommandPost Helper** (supporting `probe`, `mhl verify`, `fcpxml inspect`, `markers export`, `action list`, `action run` and `doctor`), installed via a non-destructive save-panel symlink installer with a Terminal command fallback.
- Added a **Pro Media Quick Look Player** inside **CommandPost Helper**’s Quick Look preview for supported video formats (including clips decoded by enabled Media Extensions), with play/pause, **J/K/L** shuttle and frame stepping, thumbnail scrubbing, source timecode, loop, mute, volume, audio level meters, format, codec, resolution, frame-rate and HDR badges and auto-hiding controls, while preserving the metadata card for stills, FCPXML and non-playable files, plus Settings defaults, an assignable action and MCP configuration.
- Expanded **FCPXML-to-AAF** audio turnover with an interactive pre-flight check, silent and unused clip handling choices, marker exports, **Pro Tools** clip comments and metadata, **Find Media** relinking, reusable delivery presets, batch export, assignable actions and MCP tools.
- Added native direct **DaVinci Resolve Mini Panel** support over USB and Ethernet with per-key lighting, dual 5-inch structured LCD labels, a graphical device panel, **Final Cut Pro** starter layouts, seven assignable Action and MCP hardware operations, a per-device ownership toggle, sleep and lock blackout, and automatic handback to **DaVinci Resolve** and **DaVinci Control Panels Setup**.
- Added **Blackmagic ATEM** switcher control, live tally button lighting, a live **Cut Logger** (compatible with ATEM Exporter logs) and **ATEM ISO** `.drp` to **Final Cut Pro** FCPXML 1.15 multicam or flattened project export, including camera originals and external audio attachment, audio routing presets, key and fade-to-black overlay reconstruction, offline export, media relinking, saved `.cpatem` projects, 31 assignable actions and matching MCP tools.
- Expanded **A/V Output Monitor** reference display QC with opt-in external display **refresh-rate matching** (with automatic restoration on pause, close, move or quit), **per-display SDR and HDR PQ `.cube` calibration** profiles, a real-time GPU **Field Combing QC** overlay and telemetry, and adaptive **GPU resource budget** controls across the monitor and **Pro Scopes**.
- Added sandboxed **Pro Media Spotlight** indexing (preserving nested folder grants, offline claims and Watch Folder arrivals) alongside **CommandPost Helper** Spotlight importer and Quick Look thumbnail/preview extensions covering 18 cinema and post-production formats, with Settings controls, assignable actions and MCP tools.
- Added a dark-mode **Diagnostics Console** accessible from the Menu Bar, Help menu, Activity, Settings and Search Console, featuring live error and status capture across actions, workflows, Watch Folders, CommandPost Helper, hardware, MCP and the External Action Bridge, automatic credential redaction, Copy Filtered, Plain Text, JSONL and PDF export, an on-demand `OSLogStore` snapshot, four assignable actions and three MCP tools ([#3635](https://github.com/CommandPost/CommandPost/issues/3635)). Thanks Producer Ben!
- Expanded **Watch Folders** with eight assignable actions and four MCP tools to create and retarget Watch Folders, route imports to the active **Final Cut Pro** library and event, perform guarded Connect, Append and Insert timeline placement, send opt-in review notifications with Approve and Skip buttons, and triage items from the Menu Bar or **Watch Folder Review** window ([#3635](https://github.com/CommandPost/CommandPost/issues/3635)). Thanks Producer Ben!
- Added **Final Cut Pro Timeline Multicam Clip & Angle Selection** actions and MCP tools to index and select timeline cuts by multicam source and active camera angle with atomic Helper selection and readback ([#3635](https://github.com/CommandPost/CommandPost/issues/3635)). Thanks Producer Ben!
- Added **Settings › Integrations** (with assignable actions and MCP controls) so you can choose which application, control surface and service integrations load on the next launch, including a streamlined **Final Cut Pro + Loupedeck CT** preset ([#3647](https://github.com/CommandPost/CommandPost/issues/3647)). Thanks Nariman Gafurov!
- Extended **Move Mouse to Screen Coordinates** with nine calculated screen position presets (top-left through bottom-right on either the main display or the display under the pointer) across assignments, the SwiftUI editor, Search Console help and MCP ([#3636](https://github.com/CommandPost/CommandPost/issues/3636)). Thanks David Peterson!
- Added single-action **Toggle Viewer Grid** and **Toggle Draggable Viewer Guide** actions (with MCP parity) to toggle the grid or individual guides without disturbing other active Final Cut Pro Viewer overlays ([#3634](https://github.com/CommandPost/CommandPost/issues/3634)). Thanks Bruce Snyder (Captvid)!
- Added a polite Mac App Store rating prompt using Apple’s native StoreKit review request after regular use when Settings opens, a permanent **Rate CommandPost on the Mac App Store** link in **Settings › Diagnostics & Licenses**, Search Console help and matching assignable actions and MCP controls.

**🔨 Improvements:**
- Added seamless **TourBox Elite** USB-to-Bluetooth handover so a single unit preserves its assignments, banks and vibration settings across cable swaps without changing profile storage, including linking units without a Bluetooth Device Information serial via **Find Over Bluetooth**, recognising `FFF3` characteristics and scan-response names, deferring the first-use **Find Over Bluetooth** countdown while macOS requests Bluetooth permission, redacting `00000001` factory serials in diagnostics, and keeping TourBox ports excluded from CyberMaster serial adapter listings.
- Updated new **Final Cut Pro** clip volume MIDI fader assignments (in both standard and Creator Studio editions) to map the full range from silence (−96 dB / −∞) through +12 dB with exact 0 dB unity and finer steps above −10 dB, while keeping existing saved mappings unchanged ([#3663](https://github.com/CommandPost/CommandPost/issues/3663)). Thanks Iain Anderson!
- Numbered **Monogram Core** buttons as **Button 1** and **Button 2** (preserving saved control IDs) and matched new **Scroll Mouse** and relative mouse move/drag defaults under **Speed** to the **Monogram Orbiter** and gamepad stick axes ([#3662](https://github.com/CommandPost/CommandPost/issues/3662)). Thanks Iain Anderson!
- Combined **Profiles** and **Startup** into a single **Profiles & Startup** section at the top of Settings (with **Show Welcome Again**, **What’s New**, login and profile folder controls), keeping existing section assignments, Search Console help and MCP section routing compatible.
- Updated **Help › CommandPost Help** (with matching `commandpost.help.open` action and MCP parity) to open the online CommandPost documentation directly in your default browser.
- Added **Avid Command|8** motorised fader motion to **Party Mode**, sharing Port 1 fairly between faders and visuals, retrying unavailable outputs and protecting fader parking.
- Expanded **Yamaha CC1** motorised fader support with per-track volume, gain and automation controls across **Adobe Audition** and **Logic Pro** (including **Logic Control** mode with optional DAW banks, ordered fader touch and unassigned-fader protection), plus broader fader-assignable actions and MCP parity ([#3639](https://github.com/CommandPost/CommandPost/issues/3639)). Thanks Juox Aeon!
- Updated **Send Final Cut Pro Library to iPad** to support **Final Cut Pro 13.0.1** (both standard and Creator Studio libraries) targeting **Final Cut Pro for iPad 4.0**, covering upgraded libraries and unsupported version pairs.
- Improved **Modify Marker** and **Marker Type Change** refusal diagnostics in **Final Cut Pro** to name the exact cause (such as no selected clip, multiple selected items, a storyline, unreadable clip timing, an unreadable playhead or a playhead outside the clip) ([#3655](https://github.com/CommandPost/CommandPost/issues/3655)). Thanks Vigneswaran Rajkumar!
- Added searchable **Search Console** help topics with direct action links for **Pro Media Spotlight & Quick Look**, **Motion Utilities** and **Safety**, improved equal-match ranking to prioritise the frontmost application and favour directly runnable actions over commands without a default shortcut, and added `AI`, `AI Help` and `Apple Intelligence` search keywords to **Settings › Menu Bar** ([#3658](https://github.com/CommandPost/CommandPost/issues/3658)). Thanks freppair!
- Upgraded **Final Cut Pro Draggable Viewer Guides** with 24-point numbered grips, hover and pressed hand cursors and reliable first-click dragging that keeps Final Cut Pro active, and expanded **Search Console** keywords and help for Viewer Grid and Guide actions ([#3634](https://github.com/CommandPost/CommandPost/issues/3634)). Thanks Bruce Snyder (Captvid)!
- Added assignable Read, Set and Reset actions and scoped MCP read/write controls for **Loupedeck CT** continuous 2D wheel screen dragging, and sorted MCP JSON reply keys deterministically ([#3646](https://github.com/CommandPost/CommandPost/issues/3646), [#3647](https://github.com/CommandPost/CommandPost/issues/3647)). Thanks Nariman Gafurov!
- Improved **Final Cut Pro** Motion Template and content scan error diagnostics in Settings and `fcp.content.rescan` with clear typed failure details and catalogue retention status ([#3634](https://github.com/CommandPost/CommandPost/issues/3634)). Thanks Bruce Snyder (Captvid)!
- Hardened baseline stability and compatibility across archive packaging, embedded Media Extensions, Motion OpenFX conversions, SRT and AirPlay VoiceOver labels, persistent import dialogs, ordered undo and MIDI delivery, moved blocking media sample reads onto a shared cancellation-safe decode pool, and refined **Keyboard Shortcuts** permission checklist wording on macOS 27.3.

**🐞 Bug Fixes:**
- Fixed **ALEXA Classic ARRIRAW** (`.ari`) sequences showing false colour, variable truncated clip lengths and intermittent black clips by negotiating 16-bit half-float (`64RGBAHalf`) intermediates exclusively, opening sequence frames on demand with retry handling and bounding playback sibling readers ([#3661](https://github.com/CommandPost/CommandPost/issues/3661)). Thanks jeffreysundin!
- Fixed the **Logitech Options+ and Loupedeck 6.5** (`LogiPluginService` 6.5) plugin failing to locate `CommandPostLogiBridge` when loaded from a detached plugin path, and added **CommandPost v2** **Loupedeck CT** Trim and Select migration guidance ([#3664](https://github.com/CommandPost/CommandPost/issues/3664)). Thanks FlowEdit!
- Fixed filled **SF Symbols** losing their interior cutouts and square SF Symbols stretching in the **Icon Designer** and on hardware labels by drawing symbols in monochrome at their natural proportions with uniform scaling and alpha-preserving tinting ([#3660](https://github.com/CommandPost/CommandPost/issues/3660)). Thanks Iain Anderson!
- Fixed the **Icon Designer** `+ Add` layer menu clipping at narrow pane widths and improved layer toolbar, selection and nudge layout in compact Settings panes.
- Fixed **Party Mode** stop cleanup (restoring profile pixels, clearing Tangent Arc displays and parking temporary sessions cleanly) and added a universal quit reset across assigned control surfaces that blanks screens, turns off button lights and parks eligible motorised faders to the bottom while respecting **Motors Off** and **Pause Output** settings.
- Fixed the **A/V Output Monitor** stretching the video frame in Fit mode, losing responsive controls and failing to draw Overlays and Safe Guides after closing, reopening and resizing the window, and aligned toolbar, action and MCP **Safe Guides** to the corrected 93% and 90% frames ([#3642](https://github.com/CommandPost/CommandPost/issues/3642)). Thanks FernKraft!
- Fixed repeated **Final Cut Pro** **Adjust Custom Speed** turns from the **Loupedeck CT** stalling on subsequent turns by protecting pending speed text drafts, verifying the selected clip and speed handle before confirming changes, and negotiating ordered turns with CommandPost Helper ([#3643](https://github.com/CommandPost/CommandPost/issues/3643)). Thanks Nariman Gafurov!
- Fixed **Move the Playhead by Frames** stalling in **Final Cut Pro** Compound and Multicam clips by fencing relative moves against sequence identity and timing when no project UID is reported ([#3652](https://github.com/CommandPost/CommandPost/issues/3652)). Thanks Robert Black!
- Fixed **Batch Rename** failing on **Final Cut Pro** Browser projects when the Info Inspector switches to Project Properties by editing and verifying the Browser Name field against the project header and reporting multi-selection restoration status cleanly ([#3653](https://github.com/CommandPost/CommandPost/issues/3653)). Thanks Vigneswaran Rajkumar!
- Fixed **Device Doctor** falsely listing `WindowServer` and macOS system processes as port or USB conflicts for **duckyPad**, updated the status badge to **Permission required**, and updated Input Monitoring guidance so **Allow Input Monitoring** opens System Settings and prompts you to relaunch CommandPost ([#3654](https://github.com/CommandPost/CommandPost/issues/3654)). Thanks Vigneswaran Rajkumar!
- Fixed **Search Console** listing hidden or drifted **Final Cut Pro** Logic audio effects (such as `DeEsser` instead of `DeEsser 2`) and failing to apply audio effects like **Compressor** due to mismatched theme prefixes, updating Logic and Audio Unit rules to match Final Cut Pro 12.3–13.0.1 ([#3656](https://github.com/CommandPost/CommandPost/issues/3656), [#3657](https://github.com/CommandPost/CommandPost/issues/3657)). Thanks freppair!
- Fixed **Search Console** effects failing with `"The Timeline visibility is not readable from a live control"` and stalling the Effects pane when large **Final Cut Pro** libraries are open by omitting Browser Filmstrip clips and List selection from installed-content reads ([#3659](https://github.com/CommandPost/CommandPost/issues/3659)). Thanks freppair!
- Fixed a **CommandPost Helper** Accessibility `AXChildren` 2,048-item snapshot limit that could block **Adjust Timeline Zoom** and Audio Inspector **Set / Adjust Volume** when large Final Cut Pro Browser filmstrips are open.
- Fixed portrait (9:16) **Final Cut Pro** projects stretching horizontally over **A/V Output** and on iPhone by adding native `1080×1920` and `2160×3840` vertical rasters across all colour spaces, preserving aspect geometry through the Mac relay, clean feed, encoder and iPhone Fit and Fill viewer, and reading format clean apertures directly ([#3649](https://github.com/CommandPost/CommandPost/issues/3649)). Thanks muyusufatay!
- Fixed **Final Cut Pro 13.0.1** (both standard and Creator Studio editions) being excluded from **Final Cut Pro Advanced Preferences**, ensured copies in the Trash are skipped when reading closed editions, and kept the **Quick-Toggle Toolbar** bound to the frontmost edition ([#3648](https://github.com/CommandPost/CommandPost/issues/3648), [#3649](https://github.com/CommandPost/CommandPost/issues/3649)). Thanks Matthieu Laclau and muyusufatay!
- Fixed **Search Console** failing to apply installed Final Cut Pro effects, markers, timeline and project actions and panel toggles when the **Timeline** toolbar button is absent (such as in **Final Cut Pro Creator Studio 13.0.1**), and allowed the Effects browser grid to redraw after restoring filters before hiding remembered browsers and the Timeline ([#3650](https://github.com/CommandPost/CommandPost/issues/3650), [#3629](https://github.com/CommandPost/CommandPost/issues/3629)). Thanks freppair!
- Fixed intermittent **No Signal** warnings in **OmniScope** and other A/V Output consumers when pausing a **Final Cut Pro** timeline or Browser clip by continuously pacing held frames with monotonic timestamps across pauses, handovers, late-joining readers and format switches ([#3637](https://github.com/CommandPost/CommandPost/issues/3637)). Thanks FernKraft!
- Fixed **A/V Output Monitor** **HML Split** vectorscopes stretching horizontally and overlapping labels by keeping all three plots 1:1 circular with aligned traces, graticules, pill labels and colour pins across wide, square and portrait panes (switching cleanly between 3-column horizontal and 3-row vertical layouts) on macOS, iPadOS and visionOS ([#3638](https://github.com/CommandPost/CommandPost/issues/3638)). Thanks FernKraft!
- Fixed greyed-out **Final Cut Pro** library packages in the **Master Library Search** destination picker and fixed multicam import timing, black playback and disabled-angle or stale-ID preflight warnings across 23.976, 24 and 29.97 DF/NDF projects ([#3640](https://github.com/CommandPost/CommandPost/issues/3640), [#3641](https://github.com/CommandPost/CommandPost/issues/3641)). Thanks FernKraft!
- Fixed the **CommandPost** menu bar menu and Attached or Floating **Search Console** opening on the wrong display in multi-display setups, including stacked and overlapping screens, hidden or obstructed menu bars and disconnected displays ([#3645](https://github.com/CommandPost/CommandPost/issues/3645)). Thanks Nariman Gafurov!
- Hardened **CommandPost Helper** lifecycle, queue, status and command-set cache memory management (bounding command-set invalidation, retiring cancelled Final Cut Pro waiters, skipping redundant cold status file probes, refreshing localisation lists after bundle updates and fixing Italian, Korean and Traditional Chinese command-set matching) ([#3644](https://github.com/CommandPost/CommandPost/issues/3644)). Thanks Nariman Gafurov!
- Fixed intermittent stalls and duplicate overwrite prompts in **Export Timeline Index as CSV** and **Export Browser Columns as CSV** by checking saved-folder filename collisions off the main thread, showing live Activity progress with Cancel and Show Dialog, and letting the native Save panel handle Replace once ([#3635](https://github.com/CommandPost/CommandPost/issues/3635)). Thanks Producer Ben!
- Fixed **Find Paired Dial** (and TourBox and Pilot Pro Bluetooth searches) returning silently while Settings preview mode is active, fixed Bluetooth discovery of renamed **Ulanzi D100H** dials and remembered **TourBox Elite** aliases, and fixed **Final Cut Pro Advanced Preferences** per-edition readback past 40 rows and stale-read overwrites ([#3634](https://github.com/CommandPost/CommandPost/issues/3634)). Thanks Bruce Snyder (Captvid)!

---

### CommandPost v3.2.3 (8194)

**🎉 Released:**
- Wednesday 16th December 2026

**🎉 New Features:**
- Added an expanded **A/V Output Monitor** QC and colour-inspection suite featuring an **HDR Nit Inspector**, **Clip Check Zebras**, **Rec. 709** and **Display P3** gamut warnings, live **Peak / Avg / MaxCLL / MaxFALL** telemetry with clickable telemetry pills, a **Hover Pixel Probe** and persistent **Colour Pins**, **A/B Difference QC**, GPU 3D `.cube` **Viewing LUTs** with camera log presets, single-key **Raw Bypass** and **LUT Split Wipe**, an **8× Detail Loupe**, **Multi-View Monitor Windows**, **Golden Ratio**, **Golden Spiral**, **Diagonal** and **Symmetry** framing guides, and frame and scope reuse when paused to reduce GPU work.
- Added a summonable **Radial Shuttle & Jog Wheel HUD** across **Final Cut Pro**, **Adobe Premiere Pro**, **DaVinci Resolve**, **Avid Media Composer** and **Logic Pro**, with Force Touch trackpad haptics.
- Added **Companion Review** with live GPU **Ink** and ephemeral **Laser** draw-over across **iPad**, **iPhone**, **Apple Vision Pro** and **Mac**, timecode-pinned **Frame Notes** and a view-only **NDA Watermark** preset.
- Added a sandboxed **Zero-Compression ZIP64 Packager** available in the Everyday Mac UI, via **Finder Selection** and **Watch Folders**, and through assignable actions and MCP.
- Added an **A/V Output Monitor** GPU **Blanking QC** overlay and **SDR / HDR Calibration Test Patterns**, with optional Clean Feed and **Blackmagic Design DeckLink** routing.
- Added 9 cross-NLE **Timeline Playhead Bookmarks** across **DaVinci Resolve**, **Final Cut Pro**, **Adobe Premiere Pro** and **Avid Media Composer** with live control surface feedback, plus a **Baked-Master Notcher** for XML, EDL, FCP 7 XML and OpenTimelineIO (OTIO) with DTD-validated **FCPXML** export.
- Expanded the **DaVinci Resolve Toolkit** with one-tap **Clip Property Cycling**, quick timeline and database project utilities, a searchable parametric **Timeline Index** with **Autocolour**, **Autogroup** and **Autoflag**, a **Clip & Media Pool Metadata Inspector**, **Marker Toolbox** sync with filtered batch editing, CSV and HTML colour swatch reports and **Batch Render from Markers**, local on-device Vision visual clip clustering to copy grades and Fusion compositions between timelines or apply grades from Gallery stills, and an opt-in read-only local-LAN **Web Companion** dashboard.
- Added a sandboxed **Dolby Vision XML QC Inspector** (CM 2.9, 4.0 and 5.1.0) with an **L1 Peak-Luminance Heatmap**, custom deliverable validation presets, trimmed subclip XML and **CMX 3600 EDL** export, batch folder processing and optional **DaVinci Resolve** playhead sync.
- Added **Push-to-Talk Voice Commands** and **Instant Action Grammar** with on-device speech recognition, a non-focus-stealing HUD, contextual repeat phrases, an optional local loopback Whisper server (127.0.0.1 / [::1]) and opt-in Search Console AI Help fallback.
- Added **Guide Mode** and a click-through visual overlay anchored to application windows, including **Show Me** directly from **Search Console**.
- Added **CommandPost Helper** UI element inspection and precision actions, automation execution modes (**Dry Run**, **Background** and **Drive**) with window-occlusion safety checks, a **Double-Escape Kill Switch** (working in CommandPost, or in any app when CommandPost Helper's global kill switch is armed) with **User-Input-Wins** priority for input-posting automations, a **Floating Safety Confirmation Pill**, **Private Single-App Capture** and **Screen Change Triggers**, **Per-App Automation Notes**, automatic secret redaction, a live **What Leaves Your Mac** privacy disclosure, **Diagnostics Doctor** and a 6-stage **Action Latency Profiler**.

---

### CommandPost v3.2.2 (8193)

**🎉 Released:**
- Tuesday 15th December 2026

**🎉 New Features:**
- Added an opt-in, App Sandbox-safe **Virtual Mackie Control** (`CommandPost MCU`) CoreMIDI **DAW Bridge** in **Settings › Control Surfaces › DAW Bridge** (off by default), letting control surfaces and companion devices drive DAWs with a **Logic Pro** MCU starter layout, interactive **Self-Test**, port conflict checks, diagnostics and read-only MCP status.
- Added **Virtual HUI** (`CommandPost HUI`) surface mode to the **DAW Bridge** with **Generic HUI**, **Pro Tools** and **Cubase or Nuendo** host mappings, 14-bit motorised faders with reflection quarantine and volume guards, scoped automation controls with local confirmation in Settings, a **Pro Tools** HUI + PTSL starter layout, interactive HUI **Self-Test**, diagnostics and redacted MCP status.
- Added **Gemini Image Studio** (generate, edit, outpaint and split layers using your Gemini API key with opt-in cloud consent) alongside **Prompt-to-Icon** in the Icon Designer and **Prompt-to-Wallpaper** in the Page Wallpaper editor, layered **Final Cut Pro** (`.fcpxmld`) and **Apple Motion** (`.motn`) subject cutout exports, an **AI Still** proxy in the Final Cut Pro Workflow Extension, **Cross-NLE Clean-Feed Capture** directly into Gemini Image Studio, optional **DaVinci Resolve Media Pool** sRGB still import via CommandPost Helper, and approval-gated actions and MCP tools.
- Added a native **USB-C & Hardware Port Inspector** for Apple Silicon Macs displaying cable e-marker ratings, USB Power Delivery, Thunderbolt and DisplayPort link speeds, and port health counters, with custom port labels, health warning alerts (cable limits, overcurrent events and rapid reconnects), automation triggers, live surface feedback, actions and MCP tools.
- Added a custom **Final Cut Pro** **Clip Export** share destination and **ProRes Extraction** window for lossless ProRes clip extraction from timelines and standalone movies, complete with clip filters, job review, assignable actions and MCP tools.
- Added native sandboxed **Dyson Purifier** (`HP09` Hot+Cool and `TP09` Cool) local-network MQTT control and Bonjour discovery in **Settings › Studio Lighting & Smart Home**, with 33 assignable actions, coalesced dials, live button labels, Keychain password storage and MCP tools.
- Added an optional one-time **Import from MyDyson…** sheet in **Settings › Studio Lighting & Smart Home** using email, password and verification-code sign-in to fetch local MQTT credentials for Dyson purifiers without a Wi-Fi password sticker; account details live only in memory for the sheet and are never stored or logged.
- Added **Semantic Button Lights** with live state and role-based colour feedback across supported control surfaces (including Yamaha CC1, Loupedeck, X-Touch One, nanoKONTROL2, Mackie HUI, Command|8 and BCF2000), plus the read-only `button_lights_get` MCP tool.
- Added a pure-Swift **EDL Engine** with multi-event match preflight review and verified cuts-only outbound EDL export (**CMX 3600**, **File32** and **File129**).
- Added an **Avid EDL to Final Cut Pro** conform engine that conforms resolved EDL reviews into browser-linked **FCPXML** Sync Clips and Multicam Clips, preserving J/L split edits, retimes and sound-only edits with sandboxed preview and publication.
- Added the **Pro Tools EDL Bridge** with upgraded EDL preflight, media-free **Offline Guide AAF** export, **Reconform Change Markers** and live Pro Tools session and marker handoff (Pro Tools 2025.06 or later for live actions; offline guide AAF export works without Pro Tools).
- Added **Compressor** CLI MXF proxy preparation with reel metadata annotations, MobID-clean naming and post-render verification of reel, filename, duration and timecode.
- Added an assignable and MCP-callable **Final Cut Pro** pasteboard action that wraps copied clips in an alternate-size, DTD-valid **Sync Clip**, leaving non-XML clipboard contents untouched.
- Added **Play Trackpad Haptic Tap** (`mac.haptic.perform` under **Mac › Sound**) using public macOS Force Touch trackpad haptics (Generic, Alignment and Level Change), opt-in **AI Coding Agents** trackpad haptic cues in Settings with matching MCP tools, and a shared `HapticRateGovernor` rate cap covering both Force Touch trackpad and Loupedeck vibration calls.

**🔨 Improvements:**
- Added an always-visible **Source**, **Category**, **Subcategory** and **Clear** filter bar directly underneath the **Search Console** search field ([#3633](https://github.com/CommandPost/CommandPost/issues/3633)). Thanks Matthieu Laclau!
- **Search Console** now saves your active drill-down filter, hidden sources and an opt-in **Hide Uninstalled Apps** toggle across relaunches strictly as global preferences on your Mac, with new controls in **Settings › Menu Bar**, a **Sources Shown** menu, five setting actions and optional MCP preference fields ([#3630](https://github.com/CommandPost/CommandPost/issues/3630)). Thanks freppair!
- Expanded native **Elgato Key Light** support across **Key Light**, **Key Light Air**, **Key Light Mini**, **Key Light Neo**, **Key Light Pro**, **Ring Light** and **Light Strip** with full HSB colour, brightness and temperature control (21 actions), live semantic feedback and four dedicated MCP tools.
- Expanded **Footage Sync** with dynamic continuity metadata passthrough and matching Final Cut Pro Metadata View export, multi-event bin planning and writing (matching Avid MobID names and duplicate sound files), tab-delimited **ALE** export, and opt-in offline audio enhancements (**Voice Isolation** and **Loudness** on external sound).
- Added offline **FCPXML** pre-parse DTD validation covering Apple’s official FCPXML 1.0–1.15 DTDs (`fcp.xml.validate-dtd`) and a direct **FCPXML 1.13** OpenTimelineIO-to-FCPXML writer gated by DTD, semantic and readback verification, with full action and MCP parity.
- Improved **Yamaha CC1** support with companion software conflict diagnosis, sleep and lock blackout power policy, updated setup documentation and a **Logic Pro** starter bank.

**🐞 Bug Fixes:**
- Fixed **Final Cut Pro** Effects and Transitions panes staying visible after running **Search Console** Apply commands by restoring pane visibility reliably even after slow timeline re-reads or project changes ([#3629](https://github.com/CommandPost/CommandPost/issues/3629)). Thanks freppair!
- Prevented Camera Extension update status text from truncating in **Settings › A/V Output** ([#3631](https://github.com/CommandPost/CommandPost/issues/3631)).
- Protected **Final Cut Pro** Inspector and menu edits in **CommandPost Helper** so adjustments stop safely instead of targeting the wrong control when the selected clip or Inspector controls change mid-edit.
- Restored **Final Cut Pro** Reorient 360 **Convergence** adjustments when both a slider and a numeric field appear together in the Video Inspector.
- Fixed **Adobe Audition 2027** workspace focus detection blocking `audition.key.*` shortcut actions and eliminated a **CommandPost Helper** shortcut XML polling spike by caching unchanged shortcut presets ([#3632](https://github.com/CommandPost/CommandPost/issues/3632)). Thanks Juox Aeon!

---

### CommandPost v3.2.1 (8192)

**🎉 Released:**
- Monday 14th December 2026

**🎉 New Features:**
- Use the new sidebar in **Settings** to browse categories or search for a setting. Select a category to see its options on the right.
- Added **Learn** to **Press Keyboard Shortcut** and **Hold Keyboard Shortcut**. Click Learn and press a shortcut on your keyboard to fill in the key and its modifiers together. Thanks Scott Simmons!
- The new Welcome window opens with a Power On animation and chime, finds supported devices and apps, and helps you set up Apple companion surfaces and Custom Menus. When you update, Welcome opens once if you haven’t seen this tour. You can close it, revisit Welcome or replay the opening animation from Help. Special thanks to Iain Anderson for all his ideas and support!
- Type a timecode calculation such as `01:00:00:00 + 00:00:10:00` straight into **Search Console**. Choose the frame rate to see the result in timecode, frames and elapsed time. Press Return to copy the timecode. There’s also an assignable **Timecode Calculator** action and a read-only MCP tool (`timecode_calculate`).
- When **Search Console** finds no matching action, click **Ask** or press Return to ask a question about CommandPost. **AI Help** can use Apple Intelligence where available or a cloud provider you approve. Choose a provider or turn off AI Help in **Settings › Menu Bar**.
- Added native **Behringer X-Touch One** control surface support in **MidiRel** mode over USB, with an offline-editable panel diagram, a **Final Cut Pro** Editing starter bank, motorised fader feedback, 13-segment encoder ring, eight-position level meter, 12-cell segment display and two-line scribble strip ([#3627](https://github.com/CommandPost/CommandPost/issues/3627)). Thanks CaptainNibbers!
- Added **Blackmagic Design DeckLink** and **UltraStudio** options to **A/V Output**. Choose a device and display mode in **Settings › A/V Output** or the **A/V Output Monitor** inspector. Four assignable actions control output, and MCP can read its status (`decklink_status_get`). This feature requires the optional **CommandPost Helper** and **Blackmagic Desktop Video**.
- Added 27 **Final Cut Pro** actions for use with **CommandPost Helper**. For example, you can select the active library, list **Command Editor** groups, use **Replace All** in just the selected title and read **Timeline Duration**. The new actions also cover Browser clips and columns, **Photos, Videos, and Audio**, **Keyword Shortcuts**, **Timeline Solo**, **Project History** and **Inspector Full Height**.
- Save the positions of your Mac displays and your choice of main display in named layouts. Seven assignable actions in **Mac › Displays** also work over MCP. You can inspect, list, save, restore or apply layouts and turn automatic recall on or off. Automatic recall by port is off by default. If a dock or adaptor hides the port, apply a named layout to the same compatible displays.
- Customise Tangent labels for a whole control, a single event such as Press or Turn, or a bank heading. The Set Tangent Display Text action lets you change or clear a label from a control or automation. Thanks Matt Cohen!
- With the CommandPost panel connected in Premiere Pro, **Read Lumetri Colour State** shows the selected video count and the first selected video’s settings. Apply Lumetri Colour to ungraded clips or adjust Exposure on selected video clips. If a clip has several Lumetri effects, adjustments target the last one.
- With CommandPost Helper, reset Capture One white balance to Shot, adjust Colour Balance hue and Keystone, or check the active layer.

**🔨 Improvements:**
- In **Search Console**, start a search with the app’s full name to prioritise matching commands for that app. With **Compressor** frontmost, `final cut pro go to end` selects Final Cut Pro’s **Go to End**. Typing `go to end` selects the Compressor command.
- The **action catalogue** returns matches faster as you type.
- **Send FCPXML to Logic Pro** and **Send Current Project to Logic Pro** can now open the exported AAF in **Logic Pro Creator Studio**. If both Logic Pro editions are running, CommandPost prefers the active one. The **Mackie HUI** port warning also recognises Creator Studio.
- Updated **Logic Pro Creator Studio 13.0.1** menu actions to recognise more titles in German, Spanish, French, Italian, Japanese, Korean, Portuguese, Simplified Chinese and Traditional Chinese. You can now assign **Logic Pro › Intelligence Features › Reset Permissions**. A saved **File › Share › Song to iTunes…** assignment also works when the menu shows **Song to Music…** with Tracks focused.
- **Settings › Software Updates** now shows a green tick beside **Installed Helper** when it matches CommandPost. The Helper and virtual keyboard settings show less routine status text and still explain problems that need attention.
- Grouped related controls in **Settings** for **Slack**, **Discord**, **OBS Studio**, **Studio Lighting & Smart Home** and other integrations so they’re easier to read in narrow windows. When a control can’t run an action, its message stays visible for the same length of time even if you switch windows. Where relevant, it links to **CommandPost Helper** setup.

**🐞 Bug Fixes:**
- Fixed a crash that could prevent CommandPost from opening on macOS 15 Sequoia (thanks for reporting Stig Håvard Dirdal!).
- Right-clicking or Control-clicking the **CommandPost menu bar icon** now opens its menu directly beneath the highlighted icon. A regular click still toggles the **Search Console**. Thanks Vigneswaran Rajkumar!
- Fixed full-screen image updates on the **Elgato Stream Deck Neo Infobar**, the small display between the two touch points.
- Improved automatic detection for **Loupedeck CT Revision 2** units where the upper screen stayed blank while the wheel updated. On the **Loupedeck CT** and **CT Revision 2**, choose **Automatic**, **Original Loupedeck** or **Razer** in **Hardware Settings → Top Screen Method**. CommandPost remembers your choice for each device. Thanks M. F. Ruckus!
- In the **A/V Output Monitor**, project and clip captions now follow the incoming picture when no timeline is selected. An Avid SRT picture shows **Avid Media Composer (SRT)**, including in Automatic mode. You can switch between clean and burned-in programme output without titles from the previous setting reappearing on the stream.
- **Settings › Avid Media Composer** now recognises the released, unsigned 1.0.0 `CommandPost.avpi` panel after a manual install. Settings can update that copy when a replacement is available and leaves modified or unknown panel files in place.
- Fixed **Tangent Element** panels rejecting the first display command after connection. CommandPost can now write text or clear a line as soon as the panel is ready.
- Fixed **Monogram Core** failing to reconnect when part of an earlier USB reply was still in its buffer. The Core also stays connected when firmware 2.0.18 returns error 203 during a brightness change.
- Fixed the size of USB commands sent to the wired **XPPen Pilot Pro (ACC02-A)** during startup and when changing dial speed or haptic strength.
- Fixed **Physical USB Keyboard** failing to list assignable keys on the **Work Louder Nomad [E]** typing interface and the **Logitech Unifying USB receiver** with product ID `C52B`.
- Fixed an intermittent problem in Final Cut Pro where choosing a sound effects source immediately after listing the sources could leave the previous source selected.
- Fixed a problem where pressing Return in Search Console could run an earlier search result after you changed the search or closed the window.
- In Final Cut Pro, CommandPost Helper checks the selected Browser clip again when reading RAW settings.
- Fixed a problem adjusting **Reorient 360** Convergence on a stereo clip in Final Cut Pro Creator Studio.

---

### CommandPost v3.2.0 (8191)

**🎉 Released:**
- Friday 11th December 2026

**🎉 New Features:**
- Added **Analysed Final Cut Pro Library Search** so **Master Library Search** finds analysed transcripts, Find People results and visually similar clips across analysed Final Cut Pro 13.0 libraries, and imports matching clips, multicams and keywords ([#3626](https://github.com/CommandPost/CommandPost/issues/3626)). Thanks FernKraft!
- Added **Open**, **Toggle** and **Close Search Console** actions (`CommandPost › Search Console`) to open or hide the Search Console from any control surface button, Custom Menu or automation, matching the shortcut in **Settings › Menu Bar** in either the attached or floating presentation.
- Added **Full Action & MCP Parity** across menus, the menu bar, windows, Settings controls and companion devices: eligible CommandPost menu commands, window pages, diagnostics and Settings controls can now be assigned to a control surface, Custom Menu or automation, or run over MCP (with Settings actions and device sorting requiring the `administration` MCP scope). Examples include **Open CommandPost**, Settings sections, **Activity**, **Welcome**, **What’s New**, **Virtual Surface**, **Open A/V Output Scopes Window**, **Copy** and **Save Diagnostics**, **Pause** and **Resume Triggers** and **Watch Folders**, **Sort Devices By**, **Party Mode** and **Show Bank Changes**, plus new **iPhone**, **iPad** and **Apple Vision Pro** actions on your Mac to remotely switch paired companions between modes such as **Live A/V Monitor**, **Editing Windows**, **Grading Pads**, **Scopes**, **3D Scopes** and **Grading Deck**.
- Added native **Mackie HUI** support for the Mackie HUI, Baby HUI and controllers in HUI mode, with motorised faders, V-Pots, scribble strips, timecode and meters.
- Added **Final Cut Pro Appearance, Marker & Import Windows** control, so the Timeline and Browser **Clip Appearance** popovers, the **Marker Editor**, the **Transcode Media** sheet and the **Media Import** window can be driven with the Window or Inspector actions across all ten supported Final Cut Pro interface languages. Marker and Transcode changes stay staged until you choose **Done** or **OK**.
- Added a **Clear All** button in Settings that clears every function of the selected control in one undoable step. Thanks Larrie X!
- Added **After Effects** animation preset, mask feather, opacity and expansion, **Show Render Queue** and **Start Render** actions, and **Avid Pro Tools** AudioSuite actions that follow the Flat List and Manufacturer layouts.
- Added **Mercury Transmit Auto-Pairing**: with CommandPost Helper installed, the Mercury Transmit plug-in in Adobe Premiere Pro, After Effects and Audition pairs automatically once CommandPost has verified Adobe's signature.
- Expanded control surface support with **Sleep and Lock Blackout** on the **Ulanzi D200H** and **D200X**, **Logitech G13**, **Xencelabs Quick Keys** and **Avid MC Color**, **MIDI 2.0** groups and per-note controls, and **DualSense adaptive trigger** actions.

**🔨 Improvements:**
- Improved **Final Cut Pro** Inspector and scroll dial responsiveness: switching between **Scale** and **Position X and Y** dials in the same Inspector section now reuses the narrowed Inspector read instead of rebuilding the Inspector on every switch (re-validating the live window, section and destination field before committing), and waiting **Scroll Mouse** line turns on TourBox, Loupedeck, Stream Deck +, MIDI and other surfaces batch into a shared waiting scroll while one is running. Thanks Larrie X!
- Restored fast-turn joining for **After Effects** transform dials, **Premiere Pro** position and transport dials (preserving reversals at limits and jog-before-button order while keeping bounded Opacity, Scale and Volume clip adjustments as individual steps) and held-drag dial turns on non-panel surfaces, and **Tangent** and **Blackmagic Micro Color Panel** trackballs now pair held drags on both axes.
- Hardened **Final Cut Pro** reference-surface recognition and verification across all ten supported Final Cut Pro interface languages, including Timeline and Browser Clip Appearance, Marker Editor, Transcode Media and Media Import surfaces, Browser column and filmstrip identity, RAW focus and sheet cleanup.
- Added a revertible **Loupedeck** placeholder upgrade notice, Loupedeck CT 2D wheel drag in printed bank sheets and **Work Louder** status in Hardware Settings. Razer keypads now stay lit in Manual Off when a control is set to Run While Off.
- Listed the Duplicate Color Mask, Color Mask type and softness, single-view wheel and curve, and Match Color Apply and Cancel actions from Build 8181 in the Final Cut Pro action register.
- Made **Rec. 601** sources read the same in the 2D and 3D **Pro Scopes**, and Premiere Pro captions now read as plain text in project inspections.
- Container presets, effects and transitions, the dial turns and new Final Cut Pro windows, Mercury Transmit auto-pairing and the After Effects and Pro Tools actions need the updated **CommandPost Helper**.

**🐞 Bug Fixes:**
- Fixed effects, transitions, titles and generators not applying reliably from the **Search Console** and **Loupedeck CT** with large third-party plug-in libraries, including when Final Cut Pro is not in front ([#3623](https://github.com/CommandPost/CommandPost/issues/3623)). Thanks Jonathan Kesselman and Nariman Gafurov!
- Fixed **Final Cut Pro Creator Studio** effects and colour presets saved in its container folder not appearing as actions ([#3622](https://github.com/CommandPost/CommandPost/issues/3622)). Thanks TechMixr!
- Fixed a control that only inherits thresholds not being removable from All Applications. Thanks Larrie X!
- Fixed stale **CommandPost Helper** feedback remaining visible after a Helper restart succeeds, and ensured authenticated Helper sessions that still require permissions report clear permission guidance.
- Fixed **A/V Output Monitor** responsive window layout, scopes toolbar overlap, inspector clipping and popover positioning across narrow and right-to-left layouts.

---

### CommandPost v3.1.4 (8190)

**🎉 Released:**
- Thursday 10th December 2026

**🎉 New Features:**
- Added direct USB and Bluetooth support for the **XPPen Pilot Pro Editing Console** (`ACC02-A`), verified **Ulanzi Deck Dock D200H** support ([#3520](https://github.com/CommandPost/CommandPost/issues/3520)), and added the **Razer Stream Controller X**. Thanks Scott Simmons and captvid-cmd!
- Added **Multi-NLE Interactive Streaming & Native Clean Feeds** to stream interactive windows (with per-app audio, saved crop regions and View-Only click protection) from Final Cut Pro, Adobe Premiere Pro, DaVinci Resolve and Avid Media Composer to Apple Vision Pro, iPad and iPhone, plus native Clean Program / A/V Output feeds via the new **Adobe Mercury Transmit** plug-in (Premiere Pro, After Effects and Audition) and built-in **Avid Media Composer SRT** ingest with automatic NLE failover.
- Added **Pro 2D Scopes & Apple Vision Pro Volumetric 3D Scopes** (including a dedicated Vision Pro Scopes window with 3D Colour Cube and 3D Hectorscope) alongside **Customisable Companion Gestures** across Apple Vision Pro (Shared Space & dual-hand Full Space with safety clutch), iPad/iPhone multi-touch pads and Apple Watch (Digital Crown, Double-Tap and clutched wrist motion).
- Added deep **Avid Pro Tools** support with 178 direct actions (transport, edit modes, tools, zoom presets and custom commands), 543 menu actions, automation event triggers and tailored starter layouts.
- Added a companion **Cinema Format Reader** Media Extension supporting ARRI ARRIRAW (`.ari` and `.mxfcp`), Phantom (`.cine`), Magic Lantern (`.mlv`), Lossless JPEG CinemaDNG, Nikon N-RAW (`.nev`) and R3D NE (`.r3dcp`).
- Added a major **Control Surface & Loupedeck Pro Upgrade**:
  - **Interactive Virtual Device Simulator** across 40+ modelled surfaces, **Settings Preview Mode** (previewing the selected app layout on connected surfaces while editing in Settings), unified **Device Doctor**, and **Control Surface Party Mode** in Settings (festive lights, motorised faders and *Jingle Bells* across all connected surfaces).
  - **Two-State Toggle** keys, **N-State** buttons, **Companion Device Groups** (multi-deck sync), **Loupedeck CT** interactive 240×240 wheel widgets (2D colour wheel, live slider ring and haptic list scrub) and hardware **Fn** Hold/Latch shift layer, per-dial side **Strip Tap** zones with Bar/Arc gauges, **Loupedeck Live S** dial overlays, independent knob pages, **Reusable Dial Presets**, **TogglePage / Select & Last Profile** actions, **Dim mode** and **Console Sleep/Lock Blackout** with self-healing wake recovery.
  - Multi-layer **Icon Designer** templates and custom SVG/PNG **Icon Packs**, per-bank **Page Wallpapers**, cross-model `.cplayout` import, a checksum-verified **Community Profiles** browser, and expanded `.lp5` profile import.
- Added a major **Final Cut Pro & Workflow Extension Suite**:
  - **14 Editor Quick-Win Actions** (including Match Frame Multicam to Source and Reverse Match Frame), opt-in **Auto-Trim to Selected Clip** on pasted items/titles/generators, a curated **Final Cut Pro Advanced Preferences** pane, **Floating Timeline Quick-Toggle Strip**, **Live Timeline Minimap**, **Quick-Title & Quick-Inspector HUDs**, **Bounce in Place** and **1-Click Save Video Thumbnail**.
  - **Workflow Extension** upgrades adding a Master File Browser, opt-in Clipboard History Manager, Per-Library/Project Notes & PDF HUD, and an Always-Visible Project Tabs Bar.
  - Sandboxed **Pro Media, Audio & Post-Production Toolkits**: Trimmed Media Manager, Offline Cross-Library Searchable Database, Complete Project Dependency Archiver, Force Relink & Volume Path Remapper, Final Cut Pro Crash Report & Plug-in Culprit Analyser, Offline Audio Ducker, MarkerToolbox exports (CSV/Markdown/YouTube/PDF and Gap Marker Track), Batch Multicam Flatten and 1-Click Send to Logic Pro.
- Added **Beat Grid Markers, Footage Sync, NLE Project Toolkits & Media Integrity** (all sandboxed): offline beat/downbeat markers and Cut-to-Beat QC, upgraded audio cross-correlation and clock-drift sync, offline **Premiere Pro** (`.prproj`/`.mogrt`/proxy) and read-only **DaVinci Resolve** (`.drp`/`.drt`/`.dra`) project toolkits, **ASC MHL v2.0** and legacy `.mhl` verification with MHL-safe Finder Batch Rename, a **Camera Telemetry Inspector**, dark/print HTML-to-PDF reports, cloud-evicted media and mount guards, and AI/MCP visual QC tools.
- Added native sandboxed **Slack**, **Discord**, **OBS Studio** (WebSocket 5), **Elgato Key Light**, **Home Assistant** and **WLED** actions, **OffShoot Pro / EditReady Pro / LucidLink** automations, **Capture One** custom shortcut sets, **Lightroom Classic** export presets and module-following banks, and **Claude Code / Codex** live status & haptic keys.
- Added **Live-Saving Automations** (with context menu, search, filtering, sorting and `.cpautomation` import/export), **Any SF Symbol / Emoji / Icon Designer** profile icons, live **Stopwatch**, custom audio **Soundboard** toggle, **Mac System Meters** & Clock/Date widgets, CoreAudio active-device lit keys, and an **MCP Safety Net** (pre-mutation backups, Undo and sensitive-action approvals).

**🔨 Improvements:**
- Added separate **Turn Left / Turn Right** dial actions in Settings so dials can trigger independent actions in each direction ([#3624](https://github.com/CommandPost/CommandPost/issues/3624)). Thanks Jonathan Kesselman!
- Added smooth 2D and diagonal dragging on the **Loupedeck CT** wheel touchscreen ([#3625](https://github.com/CommandPost/CommandPost/issues/3625)). Thanks Nariman Gafurov!
- Remembered each open and browse file dialog’s last folder independently, audited default control surface layouts across all models (including iPad starter banks), and added diagram zoom (50–300%) with hover tooltips, **Try Action**, Copy/Paste Bank, Duplicate Profile, live running/focused dots on App Launcher keys, RGB565 dithering, Loupedeck haptic safety guards and CT outer-rim ghost-touch filtering.

**🐞 Bug Fixes:**
- Fixed **Adobe Audition** editor focus detection and **Yamaha CC1** starter mappings ([#3620](https://github.com/CommandPost/CommandPost/issues/3620)). Thanks E-nigma-77!
- Fixed **Blackmagic Micro Color Panel** and **Tangent Ripple** colour wheels slowing down with no timeline clip selected when Browser items are selected ([#3621](https://github.com/CommandPost/CommandPost/issues/3621)). Thanks Iain Anderson!
- Fixed **Final Cut Pro Audio Inspector** volume actions failing under French and other non-English region settings ([#3624](https://github.com/CommandPost/CommandPost/issues/3624)). Thanks Jonathan Kesselman!
- Fixed intermittent **Final Cut Pro Adjust Custom Speed** updates during rapid **Loupedeck CT** wheel turns ([#3625](https://github.com/CommandPost/CommandPost/issues/3625)). Thanks Nariman Gafurov!
- Fixed **Full Disk Access** detection and recovery on macOS 26.7.3 / 27.3 and updated CommandPost to cleanly quit **CommandPost Helper** whenever CommandPost quits.
- Fixed a Settings window minimum-width overflow caused by the Final Cut Pro Advanced Preferences category picker.

---

### CommandPost v3.1.4 (8189)

**🎉 Released:**
- Monday 7th December 2026 on TestFlight

**🎉 New Features:**
- Added **Multi-Display ProRes Screen Recording & 5-Angle Final Cut Pro Multicam** to record left and right 5K displays (plus optional bottom-right webcam picture-in-picture) alongside webcam video and Sound Devices MixPre audio to ProRes, then build a DTD-valid five-angle Final Cut Pro multicam timeline directly in a new or existing library.
- Added **Universal Pasteboard & Motion Template Relinker** ([#47](https://github.com/CommandPost/CommandPost/issues/47), [#3049](https://github.com/CommandPost/CommandPost/issues/3049), [#2785](https://github.com/CommandPost/CommandPost/issues/2785)) to convert copied Final Cut Pro items for Apple Motion and Apple Motion `OZPasteListType` back to Final Cut Pro, convert Final Cut Pro clips and keyframes for Adobe Premiere Pro and After Effects, inspect active pasteboard formats and relink missing Motion Templates directly on the pasteboard.
- Added **Copy Table Under Pointer** ([#2448](https://github.com/CommandPost/CommandPost/issues/2448)) to copy any table or outline beneath the mouse cursor as TSV or RFC 4180 CSV via CommandPost Helper.
- Added **Edit Clip in Adobe Audition** ([#1891](https://github.com/CommandPost/CommandPost/issues/1891)) to resolve a selected Final Cut Pro timeline or browser clip's media file and open it directly in Adobe Audition.
- Added a **Scan For Motion Templates** button in Settings and an assignable `fcp.content.rescan` action so newly installed templates and presets can be rescanned on demand ([#3618](https://github.com/CommandPost/CommandPost/issues/3618)). Thanks TechMixr!
- Published all seven matching signed and notarised companion installers on the [3.1.4-build-8189 release](https://github.com/CommandPost/CommandPost/releases/tag/3.1.4-build-8189): [CommandPost Helper](https://github.com/CommandPost/CommandPost/releases/download/3.1.4-build-8189/CommandPost-Helper-3.1.4-8189.dmg), Apple Motion plug-ins for [DaVinci Resolve](https://github.com/CommandPost/CommandPost/releases/download/3.1.4-build-8189/CommandPost-Motion-Resolve-3.1.4-8189.pkg), [Adobe Premiere Pro](https://github.com/CommandPost/CommandPost/releases/download/3.1.4-build-8189/CommandPost-Motion-Premiere-3.1.4-8189.pkg) and [Avid Media Composer](https://github.com/CommandPost/CommandPost/releases/download/3.1.4-build-8189/CommandPost-Motion-Avid-3.1.4-8189.pkg), plus External Action Plugins for [Elgato Stream Deck](https://github.com/CommandPost/CommandPost/releases/download/3.1.4-build-8189/CommandPost-StreamDeck-Plugin-3.1.4-8189.pkg), [Logitech Options+ & Loupedeck 6.x](https://github.com/CommandPost/CommandPost/releases/download/3.1.4-build-8189/CommandPost-Logitech-Plugin-3.1.4-8189.pkg) and [Raycast](https://github.com/CommandPost/CommandPost/releases/download/3.1.4-build-8189/CommandPost-Raycast-Plugin-3.1.4-8189.pkg).

**🔨 Improvements:**
- Sped up **Blackmagic Micro Color Panel** and **Tangent Ripple** colour wheel updates when no clip is selected (playhead target) via an anchored playhead fast path, and raised Tangent Ripple outer trackball normal sensitivity to match Midtones and Micro Color Panel ([#3617](https://github.com/CommandPost/CommandPost/issues/3617)). Thanks Iain Anderson!

**🐞 Bug Fixes:**
- Fixed saved `.effectsPreset` items failing as unavailable in Final Cut Pro, traversed non-localised and symlinked Motion Template directories safely and improved preset category resolution ([#3618](https://github.com/CommandPost/CommandPost/issues/3618)). Thanks TechMixr!
- Fixed inline **Automation** step and numeric parameter edits being lost on navigation or duplication by automatically debouncing and flushing live edits and adding `Cmd+S` save without affecting modal binding sheets ([#3619](https://github.com/CommandPost/CommandPost/issues/3619)). Thanks TechMixr!

---

### CommandPost v3.1.4 (8188)

**🎉 Released:**
- Monday 7th December 2026 on TestFlight

**🎉 New Features:**
- Added deep **Adobe Audition 2027**, **Adobe Lightroom (Desktop)** and **Adobe Animate 2027** support with native typed actions, shortcuts, menus, state feedback and starter control surface layouts for all three applications, keeping Lightroom desktop separate from Lightroom Classic.
- Added **Canon `.rmf` Cinema RAW Controls** in Final Cut Pro with clean-room Media Extension RAW processing (10 parameters, 7 output colour spaces and persistent sidecars).
- Added **Automations Duplication & Inline Creation** ([#3614](https://github.com/CommandPost/CommandPost/issues/3614), [#3615](https://github.com/CommandPost/CommandPost/issues/3615)) to duplicate whole automations and individual steps (including nested steps), and create a new automation seeded with the selected action directly from the binding editor. Thanks Iain Anderson!
- Added **Multi-Mac Companion Pairing & Vision Pro Control Access** on iPhone, iPad and Apple Vision Pro so you can pair with another Mac or switch between paired Macs without forgetting existing pairings, follow the active paired Mac for Live A/V Output, and open Settings or Control Surface directly from the Vision Pro A/V Monitor bottom ornament and status overlay.
- Published all seven matching signed and notarised companion installers on the [3.1.4-build-8188 release](https://github.com/CommandPost/CommandPost/releases/tag/3.1.4-build-8188): [CommandPost Helper](https://github.com/CommandPost/CommandPost/releases/download/3.1.4-build-8188/CommandPost-Helper-3.1.4-8188.dmg), Apple Motion plug-ins for [DaVinci Resolve](https://github.com/CommandPost/CommandPost/releases/download/3.1.4-build-8188/CommandPost-Motion-Resolve-3.1.4-8188.pkg), [Adobe Premiere Pro](https://github.com/CommandPost/CommandPost/releases/download/3.1.4-build-8188/CommandPost-Motion-Premiere-3.1.4-8188.pkg) and [Avid Media Composer](https://github.com/CommandPost/CommandPost/releases/download/3.1.4-build-8188/CommandPost-Motion-Avid-3.1.4-8188.pkg), plus External Action Plugins for [Elgato Stream Deck](https://github.com/CommandPost/CommandPost/releases/download/3.1.4-build-8188/CommandPost-StreamDeck-Plugin-3.1.4-8188.pkg), [Logitech Options+ & Loupedeck 6.x](https://github.com/CommandPost/CommandPost/releases/download/3.1.4-build-8188/CommandPost-Logitech-Plugin-3.1.4-8188.pkg) and [Raycast](https://github.com/CommandPost/CommandPost/releases/download/3.1.4-build-8188/CommandPost-Raycast-Plugin-3.1.4-8188.pkg).

**🔨 Improvements:**
- Defaulted newly assigned **Blackmagic Micro Color Panel** relative controls to `0.1` sensitivity ([#3616](https://github.com/CommandPost/CommandPost/issues/3616)). Thanks Iain Anderson!
- Hardened execution deadlines, cancellation, queues, host panels and error handling across Final Cut Pro, Adobe Creative Cloud, DaVinci Resolve, Avid Media Composer, Capture One, Toon Boom, Everyday Mac, Creator Studio and Core Bridges.

**🐞 Bug Fixes:**
- Fixed false host-language mismatch errors in **Lightroom Classic** and automatically resolved Library and Develop module `Settings` counterparts (such as `Paste Settings from Previous`) ([#3616](https://github.com/CommandPost/CommandPost/issues/3616)). Thanks Iain Anderson!
- Resolved **Apple Vision Pro A/V Output** VideoToolbox encoder crashes, Vision Pro black-screen recovery, clean-feed IOSurface pool exhaustion, Final Cut Pro audio capture, unexpanded overlay fallback tokens and locale formatting on ports and process IDs.
- Fixed **Apple Motion** plug-in animated template parameter XML curve patching, Adobe Premiere Pro frame-0 scrubbing stalls and Dark Mode contrast in Edit Template Settings.

---

### CommandPost v3.1.3 (8187)

**🎉 Released:**
- Sunday 6th December 2026 on the App Store

**🎉 New Features:**
- Added **Live A/V Output Remote Streaming** to stream real-time Final Cut Pro A/V Output to Apple Vision Pro, iPhone and iPad, including HDR, 360° and stereoscopic timelines over Wi-Fi or Developer Strap.
- Added **Final Cut Pro Team Collaboration** ([#3553](https://github.com/CommandPost/CommandPost/issues/3553)) to package, merge and synchronise Final Cut Pro library and event changes with versioned snapshots, SHA-256 open-library safety guards and built-in conflict review. Thanks fleelife!
- Added **External Action Bridge & Optional Plugins** with an opt-in loopback bridge in Settings, interactive Allow pairing and sensitive-action gating, plus optional notarised User-Domain `.pkg` installers on the [3.1.3-build-8187 release](https://github.com/CommandPost/CommandPost/releases/tag/3.1.3-build-8187) for [Elgato Stream Deck](https://github.com/CommandPost/CommandPost/releases/download/3.1.3-build-8187/CommandPost-StreamDeck-Plugin-3.1.3-8187.pkg), [Logitech Options+ & Loupedeck 6.x](https://github.com/CommandPost/CommandPost/releases/download/3.1.3-build-8187/CommandPost-Logitech-Plugin-3.1.3-8187.pkg) and [Raycast](https://github.com/CommandPost/CommandPost/releases/download/3.1.3-build-8187/CommandPost-Raycast-Plugin-3.1.3-8187.pkg). Thanks Scott Simmons!
- Added **Apple Motion Quick Look Extensions** for Finder thumbnails and animated Quick Look views of `.motn`, `.moti`, `.moef` and `.motr` files rendered through CommandPost Helper.
- Added a floating **Tangent Ripple HUD** ([#3608](https://github.com/CommandPost/CommandPost/issues/3608)) displaying assigned Ripple controls and live control values. Thanks Iain Anderson!
- Added **Analogue Stick Dead Zones & Threshold Triggers** ([#3610](https://github.com/CommandPost/CommandPost/issues/3610), [#3612](https://github.com/CommandPost/CommandPost/issues/3612)), including per-controller analogue dead zones, clearer Speed vs Move assignment guidance and configurable one-shot threshold triggers on analogue sticks, triggers, sliders and faders. Thanks Iain Anderson!
- Added **Lightroom Classic Develop Temperature** Set, Adjust and Reset actions for global Develop Temperature. Thanks Iain Anderson!

**🔨 Improvements:**
- Improved dial and trackball responsiveness on **Tangent Ripple** and **Blackmagic Micro Color Panel** ([#3608](https://github.com/CommandPost/CommandPost/issues/3608), [#3547](https://github.com/CommandPost/CommandPost/issues/3547)). Thanks Iain Anderson!
- Cached active **Final Cut Pro Command Set** lookup to eliminate rapid-trigger timeouts and preserve ordered trigger bursts ([#3611](https://github.com/CommandPost/CommandPost/issues/3611)). Thanks Iain Anderson!

**🐞 Bug Fixes:**
- Fixed **Korg nanoKONTROL2** `CTRL` port matching and generic MIDI CC button learning ([#3609](https://github.com/CommandPost/CommandPost/issues/3609), [#3613](https://github.com/CommandPost/CommandPost/issues/3613)). Thanks Iain Anderson!

---

### CommandPost v3.1.3 (8186)

**🎉 Released:**
- Saturday 5th December 2026 on TestFlight

**🎉 New Features:**
- Added **Final Cut Pro A/V Output Monitor** (sandboxed CoreMediaIO Camera Extension with GPU scopes, anamorphic desqueeze, framing mattes, metadata burn-ins and fullscreen reference displays), plus optional **Blackmagic DeckLink** bridge support in CommandPost Helper.
- Added built-in **Multi-Format Media Extensions** supporting Canon `.rmf` Cinema RAW clips (with Metal/CPU debayering and `.wav` sidecars) and 24 `.*cp` RAW still and image sequence formats (`dngcp`, `nefcp`, `cr2cp`, `cr3cp`, `arwcp` and more).
- Added optional notarised **Apple Motion plug-in** installers (Build 5, Apple Silicon) on the [3.1.3-build-8186 release](https://github.com/CommandPost/CommandPost/releases/tag/3.1.3-build-8186) for [DaVinci Resolve](https://github.com/CommandPost/CommandPost/releases/download/3.1.3-build-8186/CommandPost-Motion-Resolve-5.pkg), [Adobe Premiere Pro](https://github.com/CommandPost/CommandPost/releases/download/3.1.3-build-8186/CommandPost-Motion-Premiere-5.pkg) and [Avid Media Composer](https://github.com/CommandPost/CommandPost/releases/download/3.1.3-build-8186/CommandPost-Motion-Avid-5.pkg).
- Added Final Cut Pro workflow actions including **Jumper Selects**, **Timeline QC**, **Compare Two Cuts**, **Preview Timeline Handoff**, eased **Motion & Speed Presets**, **Export Open Project to AAF**, **Import AAF Audio to FCPXML** (with reusable mixer layouts), **Viewer Guides**, **Keyword Editor Sets**, **Timeline Lanes**, **Multicam** angle/component bindings, **Distinct-Source Transcoding** and **Clipboard Captions**.
- Added **Everyday Mac** actions including **Countdown Timers**, **Hold to Mute Mac Microphone**, saved **Window Workspaces**, **Undo Last Window Move**, **Copy Text from Screen**, **Clipboard Slots**, **Clean Clipboard Text**, **Join Next Meeting**, **Compare Times Across Cities**, **Make Shareable Images from Finder**, **Batch Rename Finder Selection** and **Run Automation on Finder Selection**.
- Added **Adobe Premiere Pro 27** timeline editing and turnover actions and **Premiere Pro Project Downgrader**.
- Added direct USB **Insta360 Link** camera controls and assignable hand gestures, **Sound Devices MixPre-3 II** USB audio settings, **Search Console** pinned/hidden actions and named macro/Shortcut/menu discovery, five-step first-install onboarding overview, and a post-update **What’s New** screen.

**🔨 Improvements:**
- Added **Logitech G13** Logitech Gaming Software XML profile import, custom button labels showing assigned shortcuts, 4-way assignable thumb-stick directions and live application/bank LCD status ([#3605](https://github.com/CommandPost/CommandPost/issues/3605)). Thanks Adkimery!
- Added **Blackmagic Speed Editor** Timeline Snapping lamp feedback, **Binepad BNK16 Wireless** HID boot-keyboard pairing, and per-file **Watch Folder** review before dispatch.
- Enabled automatic **CommandPost Helper** updates by default once installed so staged matching Helper updates finish in place when idle. Thanks Larrie X!
- Improved **Workflow Extension** playhead scrubbing speed and responsiveness, renamed the extension entry cleanly to **CommandPost v3** in Final Cut Pro, remembered the last selected source in **Assign Press**, fitted device diagrams cleanly beside the inspector and wrapped the **Assignments For** layout status note. Thanks Larrie X!

**🐞 Bug Fixes:**
- Fixed **Tangent Ripple** starter dial direction so clockwise turns increase brightness and saturation ([#3606](https://github.com/CommandPost/CommandPost/issues/3606)), and corrected Button **A** and Button **B** positions between the trackballs in the Ripple diagram ([#3607](https://github.com/CommandPost/CommandPost/issues/3607)). Thanks Iain Anderson!
- Fixed AppKit control assignment drag-and-drop initiation and compatible drop-target highlighting ([#3565](https://github.com/CommandPost/CommandPost/issues/3565)). Thanks Iain Anderson!
- Fixed **Adobe Premiere Pro 27** native **Apply Preset** delivery across both normal and wide Effects panels using unmodified pointer events and Effect Controls confirmation.
- Fixed Final Cut Pro **Choose Workspace**, **Colour Wheels** Temperature and Tint live refresh and reset, and optional Final Cut Pro workspace recall in **Select Bank**. Thanks Larrie X!
- Fixed paired iPhone, iPad, Apple Watch and Apple Vision Pro button availability refreshing on Mac foreground application switches and clearer unavailable-control explanations. Thanks Alister Robbie!

---

### CommandPost v3.1.3 (8185)

**🎉 Released:**
- Thursday 3rd December 2026 on TestFlight

**🎉 New Features:**
- Added 525 actions for **Toon Boom Harmony** and 469 for **Toon Boom Storyboard Pro**. Install the bridge from the app’s section in CommandPost Settings, restart the Toon Boom app and try assigning a Harmony drawing command or a Storyboard Pro panel command to a button.
- Six of the Storyboard Pro actions are under **Conformation**. Round-trip a copy of a storyboard edit through Final Cut Pro using FCPXML 1.13 to 1.15, or through Premiere Pro, DaVinci Resolve or Media Composer using OpenTimelineIO. These file actions run without the Helper and can carry panel IDs, shot IDs and captions back into Storyboard Pro.

**🔨 Improvements:**
- Updated the iPhone, iPad and Apple Vision Pro app icons. On a companion, try switching banks, triggering a Toon Boom action and checking the result in Activity on the Mac.
- **Final Cut Pro Smart Trim** now checks the source in and out points after each trim. **Window Layout Snapshots** now capture the selected library or event when saving a Libraries sidebar layout.
- Improved import of large CommandPost 2 Stream Deck layouts, including layouts with empty buttons and custom artwork ([#3603](https://github.com/CommandPost/CommandPost/issues/3603)). Thanks stopedog!
- To retest assignment editing on an existing layout, try **Copy Assignment**, **Paste Assignment** and **Remove from All Applications**, then drag a tile to reorder the Control List ([#3565](https://github.com/CommandPost/CommandPost/issues/3565)). Thanks Iain Anderson!

**🐞 Bug Fixes:**
- Fixed MIDI devices failing to connect when CoreMIDI takes longer to start. The **Avid (Digidesign) Command\|8** now enables its faders as soon as the unit answers, without needing a button press or fader touch first.
- Fixed **Find Paired Dial** on the **Ulanzi D100H** returning before Bluetooth had finished looking up connected devices. Pair the dial in **System Settings › Bluetooth**, allow CommandPost Bluetooth access and try **Find Paired Dial** again.

---

### CommandPost v3.1.3 (8184)

**🎉 Released:**
- Thursday 3rd December 2026 on TestFlight

**🎉 New Features:**
- Added **Final Cut Pro › Browser › Close Library by Name**. If two open libraries have the same name, choose the one you want using its reference from **List Open Libraries**. CommandPost checks the name in the File menu before closing the library and confirms it has left the sidebar.

**🔨 Improvements:**
- **Restore Window Layout Snapshot** now restores Final Cut Pro’s Browser sidebar mode. In Libraries mode it also restores the List or Filmstrip view, clip filter and search text.
- Selecting a **Lightroom Classic Develop** tool now checks which tool Lightroom actually selected. Try switching between Crop, Masking and Point Color from an assigned bank.
- Updated **Keyboard Shortcuts** setup on macOS 27.3 to point to **System Settings › Privacy & Security › System & App Protection Override**. If the permission still appears to be missing after you grant it, choose **Retry Helper Setup** or relaunch CommandPost Helper ([#3591](https://github.com/CommandPost/CommandPost/issues/3591)). Thanks Nitin Nazeer!

---

### CommandPost v3.1.3 (8183)

**🎉 Released:**
- Thursday 3rd December 2026 on TestFlight

**🎉 New Features:**
- Added **Marker Toolbox** to import, annotate and export Final Cut Pro markers, and **Metaburner** to turn timeline metadata into burn-ins inside a compound clip. **Footage Sync** aligns multicam footage and separately recorded audio using embedded timecode or an LTC audio track. All three run without the Helper.
- Added actions to inspect Motion project files, convert legacy Final Cut Pro 7 `.fcp` projects to XML or OpenTimelineIO, inspect and transform Final Cut Pro libraries, and send a Mac library to Final Cut Pro for iPad.
- Added **Ask Google Antigravity** through CommandPost Helper and **Ask Gemini with an API Key**. The Gemini key in **Settings › Language Model API Keys** also works in Marker Toolbox.
- Import a CommandPost 2 `.cpStreamDeck` layout from **Device Options**, or select individual starter banks when adding default or application layouts ([#3603](https://github.com/CommandPost/CommandPost/issues/3603), [#3600](https://github.com/CommandPost/CommandPost/issues/3600)). Thanks stopedog and Iain Anderson!

**🔨 Improvements:**
- Moving the playhead in a 500-clip Final Cut Pro 13 timeline took about one second in testing, down from five. Added **Commit Multicam** and improved marker navigation on large timelines.
- Enabled 12 more **DaVinci Resolve Fusion** actions, including jumping to the render range’s start or end and toggling motion blur. Supported Resolve toggles show a tick on your control surface when active, so you can see whether **Linked Selection** is on while playback is stopped ([#3599](https://github.com/CommandPost/CommandPost/issues/3599)). Thanks usky89!
- Added bank cycling from a knob and per-bank LED colours on **Loupedeck CT**, and made shortcuts work with non-Latin keyboard layouts ([#3602](https://github.com/CommandPost/CommandPost/issues/3602)).
- The **Avid Media Composer** panel now keeps the same `1.0.0` portal installed as CommandPost updates its panel interface.

**🐞 Bug Fixes:**
- Fixed **Shuttle Playback** continuing on an endless ring after you move another control, and the **Logitech MX Creative Keypad** display going blank while another app is in front ([#3601](https://github.com/CommandPost/CommandPost/issues/3601), [#3604](https://github.com/CommandPost/CommandPost/issues/3604)). Thanks Iain Anderson and jeetrc!
- Fixed **Send Current Project** timeline import in DaVinci Resolve and sequence naming in Premiere Pro. Lightroom Classic **Quick Develop** resets now wait for the setting to reset before returning to Library.

---

### CommandPost v3.1.3 (8182)

**🎉 Released:**
- Wednesday 2nd December 2026 on TestFlight

**🎉 New Features:**
- Added **DaVinci Resolve › Audio › Toggle Mute on Selected Audio Track** (also searchable as `Mute Selected Track`), reading whichever timeline clip(s) are currently selected via DaVinci Resolve Studio's Scripting API and toggling DaVinci Resolve's native **M (Mute)** button on those audio track(s) directly from the Edit page with no hardcoded track numbers ([#3598](https://github.com/CommandPost/CommandPost/issues/3598)). Thanks usky89!
- Added a **Clear** toolbar button to the Activity window that clears displayed log entries while preserving replay guards, running automations, retained workflow runs and pending Language Model approvals ([#3597](https://github.com/CommandPost/CommandPost/issues/3597)). Thanks TechMixr!

**🔨 Improvements:**
- Added `mute` and `unmute` search keywords to DaVinci Resolve **Turn Track On or Off** and **Toggle Track On or Off** ([#3598](https://github.com/CommandPost/CommandPost/issues/3598)). Thanks usky89!
- Updated iPhone, iPad, Apple Watch and Apple Vision Pro companion builds for CommandPost 3.1.3 (8182), removing back-deployed 27.2 `Date` comparison symbols during remote pairing expiry checks.

**🐞 Bug Fixes:**
- Fixed an immediate launch crash on earlier macOS 27.2 builds (such as Apple's review seed `26B5086k`) caused by Xcode 27.2 weak-linking Foundation's back-deployed `Date.<=` and `Date.>=` symbols across CommandPost, CommandPost Helper and companion apps, and added an archive validation guard to prevent regressions.
- Fixed Final Cut Pro Effects browser application on large third-party effect libraries by retrying transient `kAXErrorCannotComplete` macOS Accessibility busy responses, skipping full linear grid scans on grids over 128 items, reading category sidebar rows via batched attributes without walking offscreen rows, and filtering post-search grid tiles directly by title ([#3597](https://github.com/CommandPost/CommandPost/issues/3597)). Thanks TechMixr!

---

### CommandPost v3.1.3 (8181)

**🎉 Released:**
- Wednesday 2nd December 2026 on TestFlight

**🎉 New Features:**
- Added pure-Swift **Export Final Cut Pro Timeline to AAF** (`AAFKit`, zero third-party AAF libraries or Python runtime) for **Pro Tools**, **DaVinci Resolve (Fairlight)**, **Logic Pro** and **Adobe Audition**, supporting embedded 16-bit or 24-bit PCM audio with configurable handles or linked Broadcast Wave files while preserving audio roles, volume automation, fades, crossfades, pan and timeline markers.
- Added **Yamaha CC1 (Direct USB)** native USB CDC-ACM serial driver with direct access to all 12 colour 72x72 LCD keys, 15 RGB button LEDs, 4 rotary encoders, jog wheel, 100 mm touch-gated motorised fader (**Follow**, **Stay** or **Off**) and four Final Cut Pro starter banks with no vendor driver required.
- Added **Smart Trim** actions, 20 new **Command Editor** and **Colour Inspector** actions (single-view switching for Color Wheels, Color Curves and Hue/Saturation Curves, Match Color source read, Apply and Cancel, and Color Mask duplicate, type, softness, colour and onscreen toggle), generic Inspector direct **Reset** and row button presses, and Browser state capture in **Window Layout Snapshots** for Final Cut Pro.
- Added signed-verified DaVinci Resolve Fusion **Step Back One Frame** beside **Step Forward One Frame**.
- Added an **Adobe Premiere Pro 27** C++ Control Surface SDK transport bridge with 17 `premiere.transport.*` actions and transparent routing of 20 transport key actions with automatic Helper fallback.

**🔨 Improvements:**
- Completed **Razer** (`0x00`) and **Tangent Element** LED dimming across control surfaces.
- Updated **Blackmagic Micro Color Panel** starter bindings with Jog, Play/Pause, Previous/Next Edit and Play Selection ([#3590](https://github.com/CommandPost/CommandPost/issues/3590)), finer tenth-step Color Adjustments ([#3592](https://github.com/CommandPost/CommandPost/issues/3592)), smooth coalescing **Temperature** and **Tint** scrubbers ([#3588](https://github.com/CommandPost/CommandPost/issues/3588)), ~340 ms **Toggle Color Correction** ([#3589](https://github.com/CommandPost/CommandPost/issues/3589)) and 0.2 s ring stillness ([#3593](https://github.com/CommandPost/CommandPost/issues/3593)). Thanks Iain Anderson!
- Added `fcptool` XML validation for OpenTimelineIO-to-FCPXML round-trips and completed live verification across DaVinci Resolve Studio 21.2.0.6, Adobe Lightroom Classic 16.0.1, all eight English Apple Creator Studio apps, Jumper, Yamaha CC1 and Korg nanoKONTROL2.
- Updated iPhone, iPad, Apple Watch and Apple Vision Pro companion builds for CommandPost 3.1.3 (8181).

**🐞 Bug Fixes:**
- Fixed Helper updater recovery so stale or interrupted Helper update transactions no longer block permanently with `"A different Helper update is awaiting completion"`, bypassed cached Info.plist and trust lookups so manual Helper replacement in `/Applications` is picked up immediately on Check Now, and added clearer Gatekeeper approval guidance for quarantined downloads ([#3596](https://github.com/CommandPost/CommandPost/issues/3596)).
- Allowed deleting an active device without stalling or failing ([#3586](https://github.com/CommandPost/CommandPost/issues/3586)). Thanks Iain Anderson!
- Fixed **Reset Color Wheels** actions to act on the clip under the playhead without requiring explicit selection first ([#3587](https://github.com/CommandPost/CommandPost/issues/3587)). Thanks Iain Anderson!
- Routed Final Cut Pro Audio Inspector volume adjustments through `AXValue` plus `AXConfirm` so live-playback volume rides do not pause playback ([#3575](https://github.com/CommandPost/CommandPost/issues/3575)), and fixed playhead-clip audio keyframe insertion when Browser rows are selected ([#3594](https://github.com/CommandPost/CommandPost/issues/3594)). Thanks Iain Anderson!
- Fixed **Adjust Output Volume** to carry sub-step turns cleanly on quantised CoreAudio devices ([#3595](https://github.com/CommandPost/CommandPost/issues/3595)). Thanks Iain Anderson!
- Fixed Final Cut Pro full-screen Space-transition settling and closed-menu pruning for nested custom Camera LUT folders in CommandPost Helper.

---

### CommandPost v3.1.3 (8180)

**🎉 Released:**
- Tuesday 1st December 2026 on TestFlight

**🎉 New Features:**
- Added **Avid Artist Color (Euphonix MC Color)** native Ethernet support with 59 assignable controls, in-app **Set Up Controls** guided setup, per-unit learned maps, scrubbed setup recording export and Final Cut Pro starters (no EuControl or vendor driver required).
- Added pure-Swift **OpenTimelineIO** (`.otio`) support, including FCPXML-to-OTIO conversion for four destination profiles, `.otio` cuts back to FCPXML, four `.otio` file actions, `.fcpxmld` watch folders, DaVinci Resolve OTIO import options and **Send as** (Automatic, Final Cut Pro 7 XML or OpenTimelineIO) in **Send Current Project to Adobe Premiere Pro**.
- Added **Sony Timecode Repair** for zero-start Sony MP4 clips in FCPXML 1.13 to 1.15 using sidecar or MP4 metadata, available in **Send Current Project to DaVinci Resolve**, **Repair Sony Timecode in FCPXML File** and the FCP 7 XML and OpenTimelineIO converters.
- Added **Shuttle Playback** on any knob, fader, shuttle ring, dial, jog wheel or trackball, with configurable centre stop zone, rate bands, step/hold/spring-back behaviour, fastest rate and reverse direction. Thanks Iain Anderson!
- Added **Restore Default** in **Assignments For** and **Manage Banks** (and MCP `bank_restore_default`) to reset one application's starter bank with Undo without affecting other banks or apps.
- Added **Make Layout**, **Copy All Applications Assignments** (with Undo) and **Remove Layout** in the **Layout** menu and MCP. Thanks Iain Anderson!
- Added Final Cut Pro actions for Color Board aspect resets, Find and Replace Title Text buttons, Inspector section expand and collapse, Custom Speed direction/ripple/duration, **Reveal Timeline Playhead**, **List Timeline Clips at Time**, **Activate Secondary Display Window** and **Read Selected Workspace**.
- Added **Reset Quick Develop** actions for Adobe Lightroom Classic Library.
- Added an opt-in **Use over Bluetooth** diagnostic switch for Blackmagic Speed Editor, Bluetooth firmware and serial diagnostics for TourBox Elite, read-only HID++ lighting diagnostics for Logitech MX Creative Dialpad and duckyPad firmware range warnings.

**🔨 Improvements:**
- Enforced strict **All Applications** scoping: once an application has a layout on a device, unassigned controls show blank rather than inheriting from All Applications, across Mac, iPhone, iPad, Apple Watch and Apple Vision Pro. Thanks Iain Anderson!
- Updated **Blackmagic Micro Color Panel** trackball axis mapping ([#3578](https://github.com/CommandPost/CommandPost/issues/3578)) and refreshed starter layouts (`Colour Wheels`, momentary `BYPASS`, `Comparison Viewer` on `H/LITE` and `Enhance Light and Colour` on `AUTO COLOR`, [#3567](https://github.com/CommandPost/CommandPost/issues/3567)). Thanks Iain Anderson!
- Improved **Two Actions, One Each Way** to run every earned step with bounded catch-up, optional **Accelerate fast turns** and diagonal trackball rolls ([#3579](https://github.com/CommandPost/CommandPost/issues/3579)). Thanks Iain Anderson!
- Paired dual-axis **Speed** pointer moves for diagonal motion on game controller sticks, Logitech G13, 3Dconnexion SpaceMouse and Monogram Orbiter ([#3569](https://github.com/CommandPost/CommandPost/issues/3569)). Thanks Iain Anderson!
- Coalesced fast turns on **Adjust Workflow Extension Playhead**, added automatic Workflow Extension opening for **Send Current Project**, and added single-attempt recovery for stalled extension windows.
- Improved **Scrubby Zoom** ([#3576](https://github.com/CommandPost/CommandPost/issues/3576)) across short pauses with clearer refusal messages. Thanks Iain Anderson!
- Enabled Adobe Photoshop 28.x typed panel confirmation across TestFlight builds and switched new Premiere Pro 27.x starters to English menu actions for markers and Add Edit.
- Added Browser filter rating confirmation, Browser List wheel-scroll fallback, Camera LUT route logging and RAW popup settle retries in Final Cut Pro.

---

### CommandPost v3.1.3 (8179)

**🎉 Released:**
- Monday 30th November 2026 on TestFlight

**🎉 New Features:**
- Added **Behringer BCF2000** support with read-only active preset inspection, motorised faders and encoder rings supporting **Follow**, **Stay** and **Off** modes plus **Pause Output**.
- Added **Avid (Digidesign) Command|8** USB support with touch-sensitive motorised faders and guided Hardware Test support.
- Added **Adobe Photoshop** dial actions (**Scrubby Zoom**, **Brush Size** and **Brush Hardness by Dial**) under **Mac → Mouse → Adobe Photoshop** ([#3576](https://github.com/CommandPost/CommandPost/issues/3576)). Thanks Iain Anderson!
- Added right-click and `Shift-F10` button editing (assign, rename, change icon, copy, paste, remove and move, with Undo in CommandPost) inside the CommandPost panel for **Avid Media Composer**, **Adobe Premiere Pro** and **DaVinci Resolve**.

**🔨 Improvements:**
- Improved Final Cut Pro clip volume on dials ([#3575](https://github.com/CommandPost/CommandPost/issues/3575)) with bounded `-96` to `+12 dB` `0.1 dB` steps, no queued pile-up, optional **Add a keyframe at the playhead** and updated Micro Color Panel fine volume steps. Thanks Iain Anderson!
- Updated iPhone, iPad, Apple Watch and Apple Vision Pro companion builds for CommandPost 3.1.3 (8179).

**🐞 Bug Fixes:**
- Closed the Final Cut Pro Timeline Index column chooser automatically if a Notes column visibility change fails instead of leaving it open.

---

### CommandPost v3.1.3 (8178)

**🎉 Released:**
- Sunday 29th November 2026 on TestFlight

**🎉 New Features:**
- Added **Capture One 16.9.1+** integration with Exposure and adjustment dials, ratings, colour tags, next/previous image, key actions and default starter banks.
- Added **Ulanzi D100H** direct Bluetooth dial support in **Add Devices**.
- Expanded **LEGO CyberMaster** support with 23 new actions covering sounds, tones, three sensor inputs, both wheel motors, external motor/light, battery and Stop All braking.
- Added **Activity Export** (PDF and plain text) for sharing structured bug reports.
- Added **Follow Final Cut Pro Color Inspector** in **Manage Banks**, **Reset Color Wheels** actions and right-click Copy, Paste and Remove Assignment plus drag-and-drop Control List tiles with Undo. Thanks Iain Anderson!

**🔨 Improvements:**
- Aligned **Blackmagic Micro Color Panel** trackballs to match Tangent Element colour puck movement, with refreshed Final Cut Pro starter banks (finer knobs, 360° Hue wrap, `PREV`/`NEXT CLIP` and full wheel resets). Thanks Iain Anderson!
- Updated all host panels (Premiere Pro, Photoshop, Media Composer and DaVinci Resolve) to version 3.1.3.
- Made **Add Devices** batch additions roughly five times faster and sped up reading long Final Cut Pro timelines.
- Enabled **Move the Playhead by Frames** on rings and trackballs, improved **Two Actions, One Each Way**, extended **Add Correction If Missing** to Color Adjustments and Curves, and added diagonal trackball pointer movement. Thanks Iain Anderson!
- Allowed removing an **All Applications** assignment from a single application. Thanks Iain Anderson!

**🐞 Bug Fixes:**
- Fixed 7-bit MIDI knobs spanning Final Cut Pro colour ranges without command flooding. Thanks Iain Anderson!
- Fixed **Play Around** on US keyboards and preserved the **Group** column in List View. Thanks Iain Anderson!
- Fixed DaVinci Resolve **Set Clip Volume** and audio clip value writes, and added **Reset Clip** actions. Thanks usky89!
- Prevented Workflow Extension **Notes** from overwriting a folder after an interrupted folder change.

---

### CommandPost v3.1.3 (8177)

**🎉 Released:**
- Saturday 28th November 2026 on TestFlight

**🎉 New Features:**
- Added **Choose Frame Size** with 33 searchable presets, custom dimensions and safe-area canvas preview for Final Cut Pro project and compound clip actions.
- Added **Batch Rename** recipes with step pipelines, live previews, per-clip exclusion and saved reusable recipes across Final Cut Pro, Premiere Pro, DaVinci Resolve and Media Composer panels.
- Expanded the **Avid Media Composer**, **Adobe Premiere Pro** and **DaVinci Resolve** panels with **Pasteboard Buffer**, **Batch Rename**, **Notes**, **Code Editor** (FCPXML, Final Cut Pro 7 XML and EDL) and **Pasteboard Editor**.
- Added bidirectional **FCPXML ↔ Final Cut Pro 7 XML** timeline conversion actions.
- Added **Workflow Extension Pasteboard Buffer** export, import and iCloud Drive / file-provider sharing for editor-to-editor collaboration.
- Added **Ulanzi D200X**, **Yamaha CC1** (Generic MIDI and Control Center hotkeys), named **Binepad** models and **Brainmagic Orbital2** to **Add Devices**.

**🔨 Improvements:**
- Reduced Tangent Element dial and trackball settle time on Final Cut Pro colour grades from over 5 seconds to 362 ms.
- Sped up large-profile bank switching and validation in profiles with tens of thousands of bindings (from 266 ms to 107 ms in memory).

**🐞 Bug Fixes:**
- Fixed dial overlay highlight sizing so positive and negative steps render the same circle size ([#3560](https://github.com/CommandPost/CommandPost/issues/3560)). Thanks Iain Anderson!

---

### CommandPost v3.1.2 (8176)

**🎉 Released:**
- Friday 27th November 2026 on TestFlight

**🔨 Improvements:**
- Improved **Avid Media Composer** panel connectivity (fixing 3.2.2 stuck on "Waiting for CommandPost") and introduced the hosted 3.3.0 Media Composer panel interface.
- Improved **Tangent Element** (Tk, Bt, Kb and Mf) physical display updates, factory Final Cut Pro Colour bank sensitivity and keyboard navigation in **Test Hardware** diagrams.
- Updated **Adobe Premiere Pro** UXP panel to 3.3.2 with automatic reconnection when CommandPost restarts.
- Improved **DaVinci Resolve Studio** Workflow Integration panel page switching and **Open a Page** reliability.
- Updated the **Apple Watch** and **Apple Vision Pro** app icons to fit cleanly within their circular icon masks.
- Improved UI responsiveness when sorting, filtering and inspecting profiles with many configured devices.

---

### CommandPost v3.1.1 (8175)

**🎉 Released:**
- Friday 27th November 2026 on TestFlight

**🎉 New Features:**
- Added **Fill Empty Controls** to populate unassigned controls on an existing device bank without overwriting custom assignments, labels or artwork.
- Added **LEGO CyberMaster** serial connection check action (**Check CyberMaster Connection**).

**🔨 Improvements:**
- Separated original **Loupedeck CT** (`PID 0x0003`) and **Loupedeck CT Revision 2** (`PID 0x0007`) USB detection in **Add Devices**, with DaVinci Resolve Editing starter banks.
- Updated **DaVinci Resolve Studio**, **Adobe Premiere Pro** (3.2.1 with custom Creative Cloud plugin artwork) and **Avid Media Composer** (3.2.2) host panels.
- Continued companion polish across iPhone, iPad, Apple Watch and Apple Vision Pro.

---

### CommandPost v3.1.1 (8174)

**🎉 Released:**
- Friday 27th November 2026 on TestFlight

**🎉 New Features:**
- Added **Replace Selected Title Text**, **List Command Editor Commands** and **Read Keyword Shortcut Assignments** for Final Cut Pro.
- Added named **BRAW Toolbox**, **RED RAW** and **ProRes RAW** controls and ISO staging actions for Final Cut Pro.

**🔨 Improvements:**
- Improved Final Cut Pro Browser focus detection, named clip reveal and Timeline Clips Index column reads.
- Improved **Activate Main Window** explicit edition targeting across Standard and Creator Studio Final Cut Pro.
- Updated iPhone, iPad, Apple Watch and Apple Vision Pro companion builds for 3.1.1 (8174).

---

### CommandPost v3.1.1 (8173)

**🎉 Released:**
- Friday 27th November 2026 on TestFlight

**🎉 New Features:**
- Added **Korg nanoKONTROL2** CoreMIDI CC-mode discovery, scene reading and control mapping.
- Added **CommandPost 2 `.cpLoupedeckCT`** layout import preview and **Set Control Feedback** automation action.
- Added **Adobe Premiere Pro**, **Adobe Photoshop**, **Adobe Lightroom Classic**, **Avid Media Composer** and **DaVinci Resolve Studio** panel installs and typed actions (including Premiere sequence playhead stepping, Lightroom Classic Library/Develop preset actions and Media Composer project/bin commands).
- Added **Settings → Language Model API Keys** for **Ask Claude with an API Key** and **Ask Codex with an API Key**.
- Added **Remember Bank for Each Application** in **Manage Banks** and **Settings** search filtering.
- Added **Adjust Custom Speed** dial support and **Highlights Tint**, **Highlights Warmth** and **Midtones Warmth** actions for Final Cut Pro.

**🔨 Improvements:**
- Added **Loupedeck CT** wheel swipe and side-screen double-tap gestures plus held-Fn base-bank fallback for wheel turns.
- Improved **Logitech Craft** Crown connection status and turn/press reliability.

---

### CommandPost v3.1.1 (8172)

**🎉 Released:**
- Thursday 26th November 2026 on TestFlight

**🎉 New Features:**
- Added **Add Default Layouts** preview in **Device Options** to inspect and apply starter layouts for supported applications alongside existing custom banks.
- Added **Export Timeline Index as CSV** and **Export Browser Columns as CSV** for Final Cut Pro.
- Added **Jumper** settings and licence status integration.
- Added **DaVinci Resolve Studio** scripting, key, menu and Fusion **Step Forward One Frame** actions.

**🔨 Improvements:**
- Improved diagonal trackball and joystick Color Board movement (including **Tangent Ripple** fine diagonal moves and **Monogram** dial Turn, Press and Release). Thanks Iain Anderson!
- Improved Final Cut Pro Inspector banks for video, audio and title clips, plus Creator Studio multicam effect application.

**🐞 Bug Fixes:**
- Fixed an **Apple Watch** companion crash when delivering layouts from a paired iPhone.

---

### CommandPost v3.1.0 (8171)

**🎉 Released:**
- Wednesday 25th November 2026 on TestFlight

**🎉 New Features:**
- Added **CommandPost for Apple Watch** (embedded in the iPhone and iPad build, requiring watchOS 11 or later), mirroring the paired iPhone's buttons and banks.

**🔨 Improvements:**
- Simplified **Apple Vision Pro** pairing with **Copy Pairing Code** on Mac and **Paste** on Vision Pro (in addition to manual entry and saved QR code images).

---

### CommandPost v3.1.0 (8170)

**🎉 Released:**
- Tuesday 24th November 2026 on TestFlight

**🎉 New Features:**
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

**🔨 Improvements:**
- Moved profiles to a stable `Application Support/CommandPost/Profiles` folder with automatic migration from 3.0.0.
- Added plain-English device connection failure reasons, the **CommandPost Helper Setup** checklist and expanded MCP tools (`layout_get`, `layout_apply`, `assignments_copy`, `loupedeck_profile_import`, `profile_delete`).

---

### CommandPost v3.0.0 (8169)

**🎉 Released:**
- Friday 20th November 2026 on TestFlight

**🎉 New Features:**
- Exposed Final Cut Pro **Workflow Extension** tools (**Pasteboard Buffer**, **Notes**, **FCPXML Editor** and **Batch Rename**) as 18 standalone actions usable from any button, automation or MCP client.
- Added **Read Workflow Extension Timeline**, **Set Workflow Extension Playhead** and **Adjust Workflow Extension Playhead** actions.
- Added **Set Final Cut Pro Language** and **Read Final Cut Pro Language**.
- Added 15 MCP tools for reading and constructing full control surface layouts in one request.
- Added reviewed support for **Final Cut Pro 13.0 Creator Studio**.

**🔨 Improvements:**
- Improved the Workflow Extension panel with bank switching, inline button editing, Pasteboard Buffer thumbnails/custom artwork, XML syntax highlighting and auto-launching CommandPost.
- Sped up Final Cut Pro dial steps to under half a second with rapid-turn coalescing and fast empty-selection feedback.
- Automatically refreshed new **Motion Templates** and effect presets in the action browser within seconds.
- Redesigned device **Hardware Settings** with direct brightness sliders, colour wells and switches, and simplified Helper status in Settings.

**🐞 Bug Fixes:**
- Fixed applying titles, generators, effects and transitions in Final Cut Pro 12.4 and 13.0, and fixed Browser Search in the Workflow Extension on Final Cut Pro 13.
- Fixed **Razer** keypad connections on macOS 27.

---

### CommandPost v3.0.0 (8168)

**🎉 Released:**
- Thursday 19th November 2026 on TestFlight

**🎉 New Features:**
- Added macOS built-in application actions covering **Open** for 48 apps, menu commands for 25 apps and 82 **System Settings** panels.
- Added **Send HTTP Request** with Keychain-stored secret headers.
- Added bidirectional **Shortcuts** integration (**Run Automation** and **Stop All** in Shortcuts and Spotlight, plus file input support).
- Added global and per-app **Keyboard Shortcuts** with modifiers, new **Triggers** (time of day, interval, app launch, device connection, disk mount, displays, audio devices and power source) and **If**, **Otherwise** and **Wait Until** automation steps.
- Added reviewed support for **Standard Final Cut Pro 13.0** and FCPXML 1.15.

---

### CommandPost v3.0.0 (8167)

**🎉 Released:**
- Thursday 19th November 2026 on TestFlight

**🎉 New Features:**
- Added initial support for **Final Cut Pro 13.0** (both Standard and Creator Studio editions), including 15 actions backed by Final Cut Pro 13's `fcptool` and keyless Share automation.
- Added sidebar search and automatic single-unit hardware pairing when a matching device is connected.

**🔨 Improvements:**
- Improved the guided **Test Hardware** verification flow and included numerous stability and bug fixes from the first TestFlight round.

---

### CommandPost v3.0.0 (8166)

**🎉 Released:**
- Wednesday 18th November 2026 on TestFlight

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
