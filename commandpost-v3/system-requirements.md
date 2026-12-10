# System Requirements

## Operating Systems & Hardware

| Platform | Minimum Requirement | Notes |
| --- | --- | --- |
| **Mac** | **Apple silicon Mac** running **macOS Sequoia 15.6** or later | Native `arm64` app written in Swift and SwiftUI. Intel Macs are not supported. **macOS 26** or later is required for on-device **Ask Apple Intelligence** actions. |
| **iPhone & iPad** | **iOS 18.0** / **iPadOS 18.0** or later | Pairs with your Mac over your local network or cable. |
| **Apple Watch** | **watchOS 11.0** or later | Installed alongside the iPhone companion app. |
| **Apple Vision Pro** | **visionOS 26.0** or later | Connects over Wi-Fi or the Apple Vision Pro Developer Strap cable. |

---

## CommandPost Helper (Optional)

**CommandPost v3** on the Mac App Store runs in Apple's App Sandbox and works without any additional software for direct control surfaces, companion devices, MIDI, OSC, HTTP requests, file transforms and sandbox-safe Mac actions.

To control other applications via macOS Accessibility, post keyboard or mouse input, run host scripts, read media sidecar files for Sony Timecode Repair or automatically pair the Adobe Mercury Transmit plug-in, install the matching version of the signed and notarised [CommandPost Helper](/commandpost-v3/helper/).

---

## Supported Host Application Versions

CommandPost v3 can trigger shortcuts, menu items and window actions in any macOS app. Deep integrations require at least these application versions:

| Application | Minimum Supported Version |
| --- | --- |
| **Final Cut Pro** (Standard & Creator Studio) | 12.3 (`fcptool` actions require 13.0 or later) |
| **Motion** (Standard & Creator Studio) | 6.4 |
| **Compressor** (Standard & Creator Studio) | 5.4 |
| **Logic Pro** | 13.0 |
| **MainStage** | 4.3.1 |
| **Pixelmator Pro** | 4.4 |
| **Keynote, Pages & Numbers** | 15.4 |
| **DaVinci Resolve / DaVinci Resolve Studio** | 21.2 (Studio with External scripting set to Local for scripting & Workflow Integration) |
| **Adobe Premiere Pro** | 27.0.0 |
| **Adobe Photoshop** | 28.0.0 |
| **Adobe After Effects** | 27.0.0 |
| **Adobe Audition** | 27.0.0 |
| **Adobe Animate** | 27.0.1 |
| **Adobe Lightroom Classic** | 16.0.1 |
| **Adobe Lightroom (Desktop)** | 10.0 |
| **Avid Media Composer** | 2023.8 |
| **Avid Pro Tools** | 25.6 (2025.06) |
| **Capture One** | 16.9.1 |
| **Toon Boom Harmony & Storyboard Pro** | 25.0 |
| **Jumper** | Build 3658 |

See [Integrations](/commandpost-v3/integrations/) for details on what each app supports and [Control Surfaces](/commandpost-v3/control-surfaces/) for the full list of supported hardware.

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
