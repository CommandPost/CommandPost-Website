# Security & Architecture

**CommandPost v3** is engineered around least-privilege local control: the main Mac app runs inside Apple's Mac App Store App Sandbox, companion surfaces connect directly over your local network with mutual TLS 1.3 key-pinning, and sensitive automation requires physical confirmation on your Mac.

---

## Companion Device Security

### Mutual TLS 1.3 with Public-Key Pinning on Both Devices

Every Mac and direct companion Apple device (iPhone, iPad and Apple Vision Pro) generates its own P-256 cryptographic identity stored in the device's local Keychain (`kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly` on iOS, iPadOS and visionOS, and the login Keychain on macOS). *(Apple Watch communicates over Apple's WatchConnectivity through your paired iPhone's authenticated, pinned TLS 1.3 session rather than pairing directly to the Mac.)*

- Connections require **TLS 1.3** and enforce **mutual authentication** (both the Mac and the companion present certificates).
- **Authenticated reconnection:** After pairing, both sides validate the peer strictly by its **pinned SHA-256 public-key hash** — an unpinned device or a mismatched key fails the handshake immediately.
- **First-time pairing:** Only while you have explicitly opened a single-use pairing code on your Mac does the Mac accept a new, unpinned device key — and even then, traffic is restricted strictly to the pairing handshake with zero Mac name, layout or action data sent until you approve it on the Mac.
- Removing a device on your Mac deletes its pin and closes the session immediately; **Remove All** also rotates the Mac's identity key.

### Matching 6-Digit Pairing Verification

Pairing a new iPhone, iPad or Apple Vision Pro requires physical confirmation on both screens:

1. Opening **Pair** on your Mac creates a **single-use pairing code** (QR and manual code) that expires automatically after **five minutes**.
2. Once the companion connects and proves the code, both devices independently derive a **6-digit verification code** from the TLS 1.3 session exporter (`EXPORTER-CommandPost-pairing-v1`) bound to **both devices' public-key hashes**.
3. A different device attempting to reuse a code seen on a screen share derives different digits on its own TLS session — and if a second device presents the same code while pairing is open, CommandPost **cancels the pairing immediately**. Three failed proofs close the code.
4. No Mac name, button layout or action execution is available before approval. Access is granted only after you compare both screens, verify the 6 digits match, and click **Allow** on your Mac.

### Direct Local-Network Transport

Companion device control travels **directly over your local network or cable** — Wi-Fi, Ethernet, USB Ethernet adapter or the Apple Vision Pro Developer Strap — with:

- **No router port forwarding** and **no VPN or cellular relay transit** (companion sessions are restricted to local network interfaces and loopback).
- **No proprietary LateNite servers** and **no third-party account required** for companion control or hardware operation.
- **Zero pre-pairing leakage:** Bonjour discovery advertises only the constant name `"CommandPost"` with an empty TXT record. Your Mac's name, active application, button titles and artwork are never sent until a device is pinned and approved.
- **Instant listener off-switch:** Turning off **Allow iPhone, iPad and Apple Vision Pro on the local network** stops the listener and disconnects every paired companion immediately.

---

## Local AI (MCP) & External Bridge Isolation

- **Loopback-only transport by default:** Both the local **Model Context Protocol (MCP)** server (`http://127.0.0.1:51626/mcp`) and the **External Action Bridge** bind strictly to `127.0.0.1` and stay **off by default** until you enable them. *(Optional network-capable actions that you explicitly configure — such as HTTP Request actions, Slack/Discord delivery, or API-backed AI Ask actions — connect only to the destinations you choose.)*
- **Scoped, revocable credentials:** Each named MCP client holds only the scopes you choose (`read`, `configure`, `execute` or `administration`). CommandPost stores only credential digests in Keychain and lets you revoke any client independently without affecting others.
- **Human-only setup & pairing boundaries:** macOS privacy/permission prompts, companion device pairing, and approval confirmations cannot be performed by MCP clients or imported profiles — no MCP tool can pair, approve, list or relink a companion device.

---

## macOS Per-App Permissions & Sandbox Boundary

**CommandPost v3** separates sandbox-safe capabilities from system-wide macOS automation:

- **App Sandbox first:** Direct USB/HID/MIDI/Ethernet control surfaces, companion devices, MIDI/OSC/HTTP actions, built-in Media Extensions and local media toolkits run inside Apple's App Sandbox without Accessibility permission.
- **Optional signed & notarised Helper:** Features that control other apps via macOS Accessibility, post keyboard/pointer input, run host scripts, render Motion Quick Look previews or drive DeckLink/AJA playout run through the optional Developer ID signed and notarised [CommandPost Helper](/commandpost-v3/helper/#what-needs-commandpost-helper).
- **Per-app macOS permissions (`Choose Apps`):** On macOS 27.3 and later, CommandPost Helper supports **System Settings › Privacy & Security › System & App Protection Override › Choose Apps**. You can authorise individual target apps (such as Final Cut Pro) as **Always** without granting unrestricted full-Mac override access. Unlisted or **Ask First** targets are explicitly flagged and refused rather than misrouted, and actions that genuinely require global Mac access are distinguished clearly in **Settings › CommandPost Helper** and **Device Doctor**.

---

## On-Device Confirmation for Disruptive Actions

Even when an AI client (via MCP) or external plugin holds permission to execute supported assignable actions, **CommandPost v3** keeps a human in the loop for sensitive or disruptive operations:

- **Interactive Mac confirmation pill:** Sensitive MCP actions, external plugin calls to protected tools, text typing (`mac.keyboard.type-text`) and drive-mode UI element interactions pause in an on-device confirmation pill on your Mac showing the client name, target application and exact action details.
- **No self-approval by AI or remote triggers:** Only the person physically at the Mac can answer a confirmation. `safety.confirm.approve` and `safety.confirm.cancel` are refused for every client and scope, and synthetic keyboard, pointer or MIDI events generated by CommandPost can never trigger approval.
- **Cooldown & panic stop:** Declining a sensitive confirmation triggers a **30-second refusal cooldown** for the client, and **Stop All** halts active automation immediately.
- **Application-locked companion taps:** Every companion layout records the tracked regular foreground application, layout generation and configuration revision it was rendered for. If the tracked foreground application or configuration revision changes before a tap reaches the Mac, CommandPost refuses the outdated tap instead of firing it into the wrong application.

---

## Further Reading

- [Try CommandPost in Your Browser](/commandpost-v3/try-in-browser/) — test the Virtual Control Surface and MCP `action_execute` parity (including the on-device safety gate preview).
- [Control Surfaces & Companion Pairing](/commandpost-v3/control-surfaces/#companion-apple-devices) — 3-step pairing flow and supported hardware list.
- [What Needs CommandPost Helper](/commandpost-v3/helper/#what-needs-commandpost-helper) — side-by-side table of standalone sandbox features vs optional Helper capabilities.
- [Privacy Policy](/commandpost-v3/privacy/) — CommandPost collects zero app telemetry or analytics (see the Privacy Policy for Apple App Store and GitHub hosting notes).
