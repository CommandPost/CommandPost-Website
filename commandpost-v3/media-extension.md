# Media Extension

**CommandPost v3** includes built-in, Apple-sandboxed macOS **Media Extensions** for **Apple silicon Macs**. Once enabled in macOS System Settings, they bring native playback, import and live non-destructive Camera RAW development for cinema RAW formats, RAW still images and RAW image sequences to **Final Cut Pro**, **Motion**, **Compressor**, **QuickTime Player** and other macOS applications built on Apple's AVFoundation and VideoToolbox frameworks.

!!!info Bundled Directly Inside CommandPost v3
All four Media Extensions ship inside `CommandPost.app` (in both Mac App Store and Direct Distribution builds) — there is **no separate installer** and **no [CommandPost Helper](/commandpost-v3/helper/) required** for importing, playing back or manually adjusting RAW clips. *(Automating Final Cut Pro's RAW Processor Settings window from a control surface, shortcut or MCP uses the optional CommandPost Helper.)*
!!!

---

## Built-in Extensions

CommandPost v3 embeds **four** sandboxed macOS ExtensionKit bundles built on Apple's `MediaExtension` framework:

| Extension | Role | What It Handles |
| --- | --- | --- |
| **CommandPost Media Format Reader** | Format Reader | Reads Canon Cinema RAW (`.rmf` with `.wav` audio sidecars), non-clashing camera RAW stills and CinemaDNG image sequences (`.dngcp`, `.nefcp`, `.cr3cp`, `.cr2cp`, `.arwcp`, `.rafcp`, `.cpraw`), and `.cprawsidecar` adjustment files. |
| **CommandPost Cinema Format Reader** | Format Reader | Reads uncompressed ARRI ARRIRAW (`.ari` image sequences and collision-free OP1a `.mxfcp`), Vision Research Phantom Cine (`.cine`), Magic Lantern RAW (`.mlv`), Nikon N-RAW (`.nev`), Nikon R3D NE (`.r3dcp`), and `.cprawsidecar` adjustment files. |
| **CommandPost Media Video Decoder** | Video Decoder | Decodes all six CommandPost RAW formats into scene-referred linear 16-bit half-float frames (`64RGBAHalf`, with `32BGRA` fallback) using **Apple silicon Metal GPU** acceleration (with automatic CPU fallback) and reduced-resolution decoding (`1x`, `1/2x`, `1/4x`) for responsive scrubbing and playback. |
| **CommandPost Media RAW Processor** | RAW Processor | Performs real-time, non-destructive RAW colour development on **Apple silicon Metal GPU** (with automatic CPU fallback), exposing live Camera RAW controls and output colour spaces in Final Cut Pro's **RAW Processor Settings** (`Edit RAW Properties`) window with `.cprawsidecar` persistence. |

macOS enforces a maximum of 10 compatible file extensions per Format Reader extension. Splitting container reading across **CommandPost Media Format Reader** and **CommandPost Cinema Format Reader** keeps every format, image sequence and sidecar cleanly within macOS validation limits.

---

## Supported Formats & File Extensions

| Format | File Extensions | Audio & Timecode | Capabilities & Notes |
| --- | --- | --- | --- |
| **Canon Cinema RAW** | `.rmf` | `.wav` BWF audio sidecars & embedded SMPTE timecode | Standalone frames or numbered `.rmf` sequences; 10-bit, 12-bit and 16-bit uncompressed Bayer with Metal GPU and CPU debayering. |
| **RAW Stills & CinemaDNG Sequences** | `.dngcp`, `.nefcp`, `.cr3cp`, `.cr2cp`, `.arwcp`, `.rafcp`, `.cpraw` | Optional `.wav` audio sidecars for sequences & embedded DNG timecode | Single stills or numbered image sequences. Uncompressed (8/10/12/14/16-bit) and Lossless JPEG (`SOF3` / `LJ92`) Bayer DNG/CinemaDNG decode directly on Metal GPU/CPU; DNGs with opcode lists, lossy DNGs (such as Apple ProRAW) and camera RAW stills decode via macOS Core Image RAW (`CIRAWFilter`). |
| **ARRI ARRIRAW (Uncompressed)** | `.ari`, `.mxfcp` | Embedded SMPTE timecode (`.ari` & `.mxfcp`); embedded 16/24/32-bit LPCM audio in `.mxfcp` | Uncompressed 12-bit ALEV III and 13-bit ALEV 4 `.ari` image sequences and collision-free OP1a `.mxfcp` containers. Compressed ARRIRAW HDE and ARRICORE are not supported. |
| **Vision Research Phantom Cine** | `.cine` | Trigger-time SMPTE timecode | Single-file uncompressed 8, 10, 12, 14 and 16-bit Bayer and monochrome clips (both top-down and bottom-up scanline layouts). Legacy JPEG-compressed `.cine` files are not supported. |
| **Magic Lantern RAW** | `.mlv` | Embedded LPCM audio (`AUDF`) & SMPTE timecode | Single-file MLV v2.0 containers supporting 10, 12 and 14-bit uncompressed and Lossless JPEG (`LJ92`) video. Delta and LZMA-compressed MLV streams are not supported. |
| **Nikon N-RAW & Nikon R3D NE** | `.nev`, `.r3dcp` | Embedded 24-bit integer or 32-bit float LPCM audio & SMPTE timecode (including `119.88` fps drop-frame) | Apple silicon Metal GPU-accelerated playback and live RAW development for Nikon N-RAW (`.nev`) and Nikon R3D NE (`.r3dcp`) clips. Standard RED `.r3d` files are intentionally rejected even if renamed to `.r3dcp`. |

### Non-Clashing Extensions (`.*cp`, `.mxfcp`, `.r3dcp` & `.cpraw`)

Some formats use dedicated CommandPost file extensions (matched case-insensitively on macOS, so `.dngcp` and `.dngCP` work identically) so you can opt specific clips into CommandPost's Media Extensions without disrupting macOS or other apps:

- **RAW Stills & Sequences (`.*cp` and `.cpraw`):** Rename a RAW still or numbered image sequence to `.dngcp`, `.nefcp`, `.cr3cp`, `.cr2cp`, `.arwcp` or `.rafcp` — or rename any other macOS-supported camera RAW format (such as Panasonic `.rw2`, Olympus/OM System `.orf`, Pentax `.pef`, Phase One `.iiq`, Hasselblad `.3fr`/`.fff`, Leica `.rwl` or Samsung `.srw`) to **`.cpraw`** — to import it as a playable RAW clip with live Camera RAW controls while leaving normal Finder previews, Photos and Final Cut Pro's built-in still importer untouched.
- **Uncompressed ARRIRAW MXF (`.mxfcp`):** Rename uncompressed OP1a ARRIRAW `.mxf` files to **`.mxfcp`** so Apple's built-in MXF importer continues handling all standard `.mxf` media without interference.
- **Nikon R3D NE (`.r3dcp`):** Rename Nikon R3D NE clips to **`.r3dcp`** so standard RED `.r3d` workflows remain completely unaffected.

### Intentional Exclusions (Zero-Conflict Design)

CommandPost v3's Media Extensions are deliberately scoped so they never clash with Apple's built-in importers or third-party Media Extensions:

- **Standard RED `.r3d`:** Never claimed by CommandPost — left to Final Cut Pro's built-in RED support and RED workflows. Standard RED `.r3d` files are rejected cleanly even if renamed to `.r3dcp`.
- **Blackmagic RAW (`.braw`):** Never claimed by CommandPost — left to dedicated extensions such as **BRAW Toolbox** with zero conflict.
- **Standard `.mxf`:** Never claimed by CommandPost — left to Apple's built-in MXF importer and other MXF workflows.
- **Standard still RAW extensions (`.dng`, `.nef`, `.cr3`, `.cr2`, `.arw`, `.raf`, etc.):** Left to macOS, Finder, Photos and Final Cut Pro's native still importer; use `.*cp` or `.cpraw` when you want Media Extension playback and live RAW processing.
- **Unsupported compressed variants:** Compressed ARRIRAW HDE, ARRICORE, Sony X-OCN MXF, JPEG-compressed `.cine` and Delta/LZMA-compressed `.mlv` files are rejected cleanly with an unsupported-format error.

---

## Live RAW Processing Controls & Output Colour Spaces

Every supported format passes scene-referred linear frames from **CommandPost Media Video Decoder** to **CommandPost Media RAW Processor**, giving you real-time, non-destructive controls in Final Cut Pro's **RAW Processor Settings** (`Edit RAW Properties`) window.

All six formats include these core controls:

- **Exposure Offset** (`-5.0` to `+5.0` EV)
- **White Balance** — **Colour Temperature** (`2000 K` to `15000 K`) and **Tint** (`-150` to `+150`)
- **Tone & Highlights** — **Highlight Recovery**, **Tone Curve** (linear to filmic contrast) and **Shadow Boost**
- **Detail** — **Noise Reduction** and **Sharpness**
- **Output Colour Space**

| Format | Total Controls | Sensitivity Control | Output Colour Spaces |
| --- | --- | --- | --- |
| **Canon Cinema RAW (`.rmf`)** | 10 | **ISO** (`100`–`25600`) | `Rec. 709`, `Canon Log 2 (Cinema Gamut)`, `Canon Log 3 (Cinema Gamut)`, `Apple Log (Rec. 2020)`, `Display P3`, `Linear Rec. 709`, `Linear Rec. 2020` |
| **RAW Stills & CinemaDNG (`.*cp`, `.cpraw`)** | 9 | — | `Rec. 709`, `Apple Log`, `Display P3`, `Linear Rec. 709`, `Linear Rec. 2020` |
| **ARRI ARRIRAW (`.ari`, `.mxfcp`)** | 10 | **Exposure Index (EI)** (`160`–`6400`) | `Rec. 709`, `ARRI LogC3 (Wide Gamut 3)`, `ARRI LogC4 (Wide Gamut 4)`, `Apple Log (Rec. 2020)`, `Display P3`, `Linear Rec. 709`, `Linear Rec. 2020` |
| **Phantom Cine (`.cine`)** | 9 | — | `Rec. 709`, `Apple Log (Rec. 2020)`, `Display P3`, `Linear Rec. 709`, `Linear Rec. 2020` |
| **Magic Lantern RAW (`.mlv`)** | 10 | **ISO** (`100`–`25600`) | `Rec. 709`, `Canon Log 2 (Cinema Gamut)`, `Canon Log 3 (Cinema Gamut)`, `Apple Log (Rec. 2020)`, `Display P3`, `Linear Rec. 709`, `Linear Rec. 2020` |
| **Nikon N-RAW (`.nev`) & R3D NE (`.r3dcp`)** | 10 | **ISO** (`64`–`25600`) | `Rec. 709`, `Nikon N-Log (Rec. 2020)`, `RED Log3G10 (REDWideGamutRGB)`, `Apple Log (Rec. 2020)`, `Display P3`, `Linear Rec. 709`, `Linear Rec. 2020` |

### Sidecars & Resetting Adjustments

- **Persistent `.cprawsidecar` files:** Adjustments can be stored alongside your clip in a JSON `.cprawsidecar` file in the same folder. CommandPost automatically reads existing `.cprawsidecar` files when opening clips on macOS 15.6 or later, and supports Final Cut Pro's **Save Sidecar File** button on **macOS 26 or later** (Final Cut Pro 13.0 or later).
- **Revert To:** Final Cut Pro's **Revert To** menu lets you switch back to **Original Camera Values**, **Neutral Values** or **Initial Values** at any time.

---

## Working with Image Sequences & Sidecar Audio

Numbered image sequences are supported for **Canon `.rmf`**, **RAW stills / CinemaDNG (`.*cp`, `.cpraw`)** and **ARRI `.ari`**:

- Keep all numbered frames (for example `_000001` or `.0000001`) in the **same folder** with a matching filename prefix and extension.
- **Open or import the first numbered frame** in the folder. CommandPost automatically discovers and stitches all matching sequential frames — along with embedded timecode and matching `.wav` audio sidecars for `.rmf` and `.*cp`/CinemaDNG sequences — into a single playable clip.
- Opening a standalone single frame (or opening a frame other than the first frame in a sequence) opens cleanly as a single-frame clip without duplicating tracks.
- Single-file cinema containers (`.mxfcp`, `.cine`, `.mlv`, `.nev`, `.r3dcp`) carry their video, timecode and embedded LPCM audio (where recorded) directly inside the clip file.

---

## Requirements & Compatible Applications

- **Hardware:** **Apple silicon Mac** (`arm64` only; Intel Macs and Rosetta are not supported).
- **macOS:** **macOS Sequoia 15.6 or later** (see [System Requirements](/commandpost-v3/system-requirements/)). Saving sidecars via Final Cut Pro's **Save Sidecar File** button requires **macOS 26 or later** and **Final Cut Pro 13.0 or later**.
- **Applications:** **Final Cut Pro** (Standard & Creator Studio), **Motion**, **Compressor**, **QuickTime Player**, and any other macOS application built on Apple's **AVFoundation**, **VideoToolbox** and **MediaExtension** frameworks. Interactive **Edit RAW Properties** adjustments are available in apps that host Apple's RAW processor interface, such as Final Cut Pro.

---

## How to Enable & Use on macOS

1. **Install and launch CommandPost v3:** Make sure `CommandPost.app` is in `/Applications` and launch it at least once so macOS registers the bundled Media Extensions.
2. **Enable the extensions in System Settings:**
   - Open **System Settings › General › Login Items & Extensions**.
   - Scroll to **Media Extensions** and click the info (**ⓘ**) button.
   - Turn on all four CommandPost extensions:
     - **CommandPost Media Format Reader**
     - **CommandPost Cinema Format Reader**
     - **CommandPost Media Video Decoder**
     - **CommandPost Media RAW Processor**
3. **Check Final Cut Pro's extension settings (if needed):**
   - Quit and relaunch **Final Cut Pro** (or QuickTime Player, Motion or Compressor) after turning on the extensions.
   - If Final Cut Pro shows a Media Extension warning in the Info Inspector, open **Final Cut Pro › Settings › Extensions** (or click **Extension Settings** in the Info Inspector) and confirm CommandPost's extensions are enabled.
4. **Import and adjust clips:**
   - Import your supported clips into Final Cut Pro (or open them in QuickTime Player, Motion or Compressor).
   - Select a clip in Final Cut Pro, open the **Info Inspector**, check that CommandPost's extensions appear enabled under **Media Extensions**, and click **Edit RAW Properties** to open **RAW Processor Settings**. Adjustments apply live to every clip that references the media file.

---

## How It Fits with CommandPost v3

CommandPost v3's Media Extensions work alongside the rest of the CommandPost ecosystem:

- **Control Surfaces, Shortcuts & MCP:** Drive Final Cut Pro's **RAW Processor Settings** window — opening it, listing controls, reading values and adjusting sliders or pop-up menus — from supported [Control Surfaces](/commandpost-v3/control-surfaces/), keyboard shortcuts or MCP *(requires the optional [CommandPost Helper](/commandpost-v3/helper/) for Final Cut Pro UI automation)*.
- **Media Management & Diagnostics:** CommandPost v3's sandboxed **Trimmed Media Manager** recognises CommandPost's cinema RAW extensions (`.rmf`, `.ari`, `.mxfcp`, `.cine`, `.mlv`, `.nev`, `.r3dcp`), and **Final Cut Pro Crash & Library Diagnostics** analyses Apple `.ips` crash reports to pinpoint whether a third-party Media Extension, FxPlug or Audio Unit was involved.
- **Full Workflow Ecosystem:** Pair native RAW playback with CommandPost's A/V Output Monitor, 2D & 3D Pro Scopes, Final Cut Pro Workflow Extension and host app integrations — see [Integrations](/commandpost-v3/integrations/) for the complete overview.

---

## Troubleshooting & Notes

- **Clips will not import or extensions are missing:** Confirm `CommandPost.app` is in `/Applications`, launch CommandPost once, verify all four extensions are turned on in **System Settings › General › Login Items & Extensions › Media Extensions**, then quit and relaunch Final Cut Pro or QuickTime Player.
- **"Format Reader is Off", "Video Decoder is Off" or "RAW Processor is Off":** Open **System Settings › General › Login Items & Extensions › Media Extensions** and **Final Cut Pro › Settings › Extensions**, and make sure all four CommandPost extensions are enabled.
- **"Multiple Media Extensions are Turned On" or conflicting extensions:** If another app installs a Media Extension claiming the same format (for example `.ari` or `.nev`), disable the competing extension in **System Settings › General › Login Items & Extensions › Media Extensions** so only one Format Reader, Video Decoder and RAW Processor is active for that format.
- **Image sequence imports as a single frame:** Make sure you select and import the **first numbered frame** in the sequence, and that all frames sit in the same folder with the same filename prefix and extension.
- **Sidecar audio or `.cprawsidecar` files are ignored:** Because macOS Media Extensions run inside Apple's strict App Sandbox, `.wav` audio sidecars and `.cprawsidecar` files must be located in the **same directory** as the media files.
- **Unsupported file errors:** Compressed ARRIRAW HDE, ARRICORE, Sony X-OCN `.mxf`, standard RED `.r3d`, JPEG-compressed `.cine` and Delta/LZMA-compressed `.mlv` clips are outside the scope of CommandPost's Media Extensions and are rejected cleanly.
- **Need help?** Visit [Support](/commandpost-v3/support/) or join the [FCP Cafe Discord](https://ltnt.tv/discord).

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
