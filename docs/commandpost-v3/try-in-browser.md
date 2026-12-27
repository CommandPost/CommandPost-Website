# Try CommandPost in Your Browser

Explore how **CommandPost v3** connects physical control surfaces, companion touch decks, and local **Model Context Protocol (MCP)** AI clients to the **exact same Action runtime** — right here in your browser.

Switch between the **Virtual Control Surface** tab and the **MCP Client** tab below. Both drive the same sample workspace using verified **CommandPost v3** Action IDs.

<link rel="stylesheet" href="/static/interactive-demo/demo.css">
<script defer src="/static/interactive-demo/demo.js"></script>
<noscript>
<div style="padding:1rem;border:1px solid #d0d8e5;border-radius:10px;margin:1rem 0;">
<strong>Interactive Example requires JavaScript.</strong> Enable JavaScript to try the Virtual Control Surface and MCP Client demo locally in your browser. No external scripts, cookies, or trackers are used.
</div>
</noscript>
<div class="cp-demo" data-cp-demo role="region" aria-label="CommandPost v3 Interactive Browser Example">
  <div class="cp-demo-header">
    <div class="cp-demo-title-wrap">
      <div class="cp-demo-badges">
        <span class="cp-badge">Interactive Example</span>
        <span class="cp-badge cp-badge--neutral">100% Local · Zero Trackers</span>
        <span class="cp-badge cp-badge--motion">Reduced Motion Active</span>
      </div>
      <p class="cp-demo-subtitle">Simulated browser example using real CommandPost v3 Action IDs. No Mac app or network connection required.</p>
    </div>
    <div class="cp-tablist" role="tablist" aria-label="Control mode">
      <button type="button" class="cp-tab" id="cp-tab-surface" role="tab" aria-selected="true" aria-controls="cp-panel-surface" data-cp-tab="surface">
        <span class="cp-tab-dot" aria-hidden="true"></span>Virtual Control Surface
      </button>
      <button type="button" class="cp-tab" id="cp-tab-mcp" role="tab" aria-selected="false" aria-controls="cp-panel-mcp" tabindex="-1" data-cp-tab="mcp">
        <span class="cp-tab-dot" aria-hidden="true"></span>MCP Client (<code>action_execute</code>)
      </button>
    </div>
  </div>
  <div class="cp-app-bar" role="group" aria-label="Foreground application switcher">
    <span class="cp-app-bar-label">Active App Bank</span>
    <div class="cp-app-switcher">
      <button type="button" class="cp-app-btn" data-cp-app="video" aria-pressed="true">Video Editor</button>
      <button type="button" class="cp-app-btn" data-cp-app="daw" aria-pressed="false">Audio DAW</button>
      <button type="button" class="cp-app-btn" data-cp-app="system" aria-pressed="false">System</button>
    </div>
  </div>
  <div class="cp-workspace">
    <div>
      <section class="cp-panel" id="cp-panel-surface" role="tabpanel" aria-labelledby="cp-tab-surface">
        <div class="cp-deck-shell">
          <div class="cp-deck-topbar">
            <span class="cp-deck-status"><span class="cp-live-dot" aria-hidden="true"></span>Virtual Touch Surface</span>
            <span data-cp-deck-bank>Final Cut Pro · Bank 1</span>
          </div>
          <div class="cp-key-grid" data-cp-key-grid role="group" aria-label="Virtual control surface buttons"></div>
          <div class="cp-dial-module">
            <div class="cp-dial-control-wrap">
              <button type="button" class="cp-dial-step" data-cp-dial-dec aria-label="Decrease dial value">−</button>
              <div class="cp-dial" data-cp-dial role="slider" tabindex="0" aria-label="Colour / Brightness Dial" aria-valuemin="-1" aria-valuemax="1" aria-valuenow="0" aria-valuetext="0.00">
                <svg viewBox="0 0 78 78" aria-hidden="true">
                  <circle cx="39" cy="39" r="30" fill="#131822" stroke="#2c364b" stroke-width="5"/>
                  <circle cx="39" cy="39" r="30" fill="none" stroke="#539bf5" stroke-width="5" stroke-linecap="round" transform="rotate(135 39 39)" data-cp-dial-arc stroke-dasharray="70.7 188.5"/>
                  <circle cx="39" cy="39" r="21" fill="#232b3b" stroke="#3a4762" stroke-width="1.5"/>
                  <g data-cp-dial-needle transform="rotate(0 39 39)">
                    <line x1="39" y1="39" x2="39" y2="21" stroke="#8cc2ff" stroke-width="3" stroke-linecap="round"/>
                  </g>
                </svg>
              </div>
              <button type="button" class="cp-dial-step" data-cp-dial-inc aria-label="Increase dial value">+</button>
            </div>
            <div class="cp-dial-meta">
              <div class="cp-dial-title-row">
                <span class="cp-dial-title" data-cp-dial-title>Colour / Brightness Dial</span>
                <span class="cp-dial-readout" data-cp-dial-readout>0.00</span>
              </div>
              <span class="cp-dial-id" data-cp-dial-id>fcp.color.wheels.global.brightness.adjust</span>
              <div class="cp-dial-hint-row">
                <span class="cp-dial-hint">Drag pointer or use Arrow keys</span>
                <button type="button" class="cp-mini-btn" data-cp-dial-reset>Reset</button>
              </div>
            </div>
          </div>
        </div>
        <div class="cp-inspector" aria-label="Selected action details">
          <div class="cp-inspector-row">
            <span class="cp-inspector-label">Selected Action · <strong data-cp-insp-name>Play / Pause</strong></span>
            <code class="cp-inspector-code" data-cp-insp-id>fcp.command.PlayPause</code>
          </div>
          <p class="cp-inspector-desc" data-cp-insp-desc>Toggles timeline playback and playhead motion.</p>
          <div class="cp-inspector-links">
            <span class="cp-helper-pill cp-helper-pill--helper" data-cp-insp-helper>Uses optional CommandPost Helper</span>
            <a class="cp-doc-link" data-cp-insp-doc href="/commandpost-v3/integrations/#video-editing-colour--audio-post">Final Cut Pro Integration →</a>
          </div>
        </div>
      </section>
      <section class="cp-panel" id="cp-panel-mcp" role="tabpanel" aria-labelledby="cp-tab-mcp" hidden>
        <div class="cp-mcp-panel">
          <div class="cp-mcp-endpoint">
            <span class="cp-mcp-url">http://127.0.0.1:51626/mcp</span>
            <span class="cp-badge cp-badge--neutral">Localhost Only · Opt-In</span>
          </div>
          <p class="cp-mcp-note"><strong>Action + MCP parity:</strong> AI clients call <code>action_execute</code> with the exact same verified CommandPost Action IDs used by Tab 1, updating the same workspace below. Request payloads match real CommandPost v3 calls; logged replies and waiting pills are illustrative browser simulations.</p>
          <div class="cp-mcp-actions" data-cp-mcp-actions role="group" aria-label="MCP action_execute triggers"></div>
          <div class="cp-mcp-log-head">
            <span class="cp-mcp-log-title">Live JSON-RPC Request / Illustrative Response Log</span>
            <div class="cp-mcp-log-tools">
              <button type="button" class="cp-mini-btn cp-mini-btn--light" data-cp-mcp-copy>Copy Last Request</button>
              <button type="button" class="cp-mini-btn cp-mini-btn--light" data-cp-mcp-clear>Clear</button>
            </div>
          </div>
          <div class="cp-mcp-log" data-cp-mcp-log role="log" aria-live="polite" aria-label="MCP JSON request and response log"></div>
        </div>
      </section>
    </div>
    <div class="cp-editor" role="region" aria-label="Neutral sample video editor workspace">
      <div class="cp-editor-chrome">
        <span class="cp-window-dots" aria-hidden="true">
          <span class="cp-window-dot"></span>
          <span class="cp-window-dot"></span>
          <span class="cp-window-dot"></span>
        </span>
        <span class="cp-editor-app-pill" data-cp-editor-app>Video Editor</span>
        <span class="cp-editor-tc" data-cp-editor-tc>01:00:02:12</span>
      </div>
      <div class="cp-editor-stage" data-cp-editor-stage>
        <div class="cp-monitor-wrap">
          <svg class="cp-monitor-svg" viewBox="0 0 480 210" role="img" aria-label="Neutral geometric sample video monitor">
            <defs>
              <linearGradient id="cpSkyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#20324d"/>
                <stop offset="55%" stop-color="#3c5d85"/>
                <stop offset="100%" stop-color="#7c96b2"/>
              </linearGradient>
              <linearGradient id="cpRidgeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#273954"/>
                <stop offset="100%" stop-color="#141e2e"/>
              </linearGradient>
              <radialGradient id="cpSunGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#f2e4c9" stop-opacity="0.95"/>
                <stop offset="100%" stop-color="#f2e4c9" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <g data-cp-grade-group>
              <rect x="0" y="0" width="480" height="210" fill="url(#cpSkyGrad)"/>
              <circle cx="348" cy="64" r="42" fill="url(#cpSunGrad)"/>
              <circle cx="348" cy="64" r="15" fill="#f7edd9" opacity="0.92"/>
              <path d="M0 142 L92 92 L174 128 L272 78 L368 122 L480 94 L480 210 L0 210 Z" fill="#324a6b" opacity="0.82"/>
              <path d="M0 156 L116 116 L216 148 L334 108 L480 146 L480 210 L0 210 Z" fill="url(#cpRidgeGrad)"/>
              <rect x="28" y="172" width="180" height="16" rx="3" fill="#0d1118" opacity="0.72"/>
              <rect x="34" y="176" width="24" height="8" rx="1" fill="#1c222d"/>
              <rect x="62" y="176" width="24" height="8" rx="1" fill="#424d61"/>
              <rect x="90" y="176" width="24" height="8" rx="1" fill="#6f7d94"/>
              <rect x="118" y="176" width="24" height="8" rx="1" fill="#9eaac0"/>
              <rect x="146" y="176" width="24" height="8" rx="1" fill="#cdd6e4"/>
              <rect x="174" y="176" width="28" height="8" rx="1" fill="#f2f5fa"/>
            </g>
            <rect x="24" y="18" width="432" height="174" fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-dasharray="4 4"/>
            <g data-cp-scopes-group opacity="0">
              <rect x="20" y="20" width="440" height="170" rx="6" fill="#090d14" fill-opacity="0.62" stroke="#4fd1c5" stroke-opacity="0.4"/>
              <line x1="20" y1="62" x2="460" y2="62" stroke="#4fd1c5" stroke-opacity="0.2"/>
              <line x1="20" y1="105" x2="460" y2="105" stroke="#4fd1c5" stroke-opacity="0.25"/>
              <line x1="20" y1="148" x2="460" y2="148" stroke="#4fd1c5" stroke-opacity="0.2"/>
              <path data-cp-scope-path d="M 26,134 L 72,118 L 120,102 L 168,88 L 220,96 L 276,76 L 328,106 L 378,122 L 424,92 L 454,128" fill="none" stroke="#5ef2d6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
          </svg>
          <div class="cp-monitor-hud">
            <span class="cp-hud-pill" data-cp-hud-state>PAUSED</span>
            <span class="cp-hud-pill" data-cp-hud-gain>BRIGHTNESS 0.00 (sim)</span>
          </div>
          <div class="cp-search-overlay" data-cp-search-overlay hidden>
            <div class="cp-search-overlay-title">CommandPost Search Console</div>
            <ul class="cp-search-overlay-list">
              <li>fcp.command.Blade — Split Clip at Playhead</li>
              <li>fcp.color.wheels.global.brightness.adjust — Colour / Gain</li>
              <li>daw.transport.play — DAW Bridge Play</li>
              <li>mac.window.tile — Tile Active Window</li>
            </ul>
          </div>
          <div class="cp-toast-overlay" data-cp-toast aria-hidden="true">Ready — press a button, turn the dial, or switch to MCP Client.</div>
        </div>
        <div class="cp-timeline-card">
          <div class="cp-timeline-header">
            <span data-cp-tl-count>3 clips · 2 markers</span>
            <div class="cp-timeline-badges" data-cp-tl-badges></div>
          </div>
          <div class="cp-timeline-track-area" data-cp-timeline-area role="slider" tabindex="0" aria-label="Sample timeline playhead" aria-valuemin="0" aria-valuemax="12" aria-valuenow="2.5" aria-valuetext="01:00:02:12">
            <svg class="cp-timeline-svg" viewBox="0 0 560 112" aria-hidden="true">
              <rect x="0" y="0" width="560" height="112" rx="6" fill="#0d1118"/>
              <line x1="16" y1="20" x2="544" y2="20" stroke="#283347" stroke-width="1"/>
              <text x="16" y="11" fill="#7c8da8" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">00:00</text>
              <text x="148" y="11" fill="#7c8da8" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">00:03</text>
              <text x="280" y="11" fill="#7c8da8" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">00:06</text>
              <text x="412" y="11" fill="#7c8da8" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">00:09</text>
              <text x="518" y="11" fill="#7c8da8" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">00:12</text>
              <g data-cp-tl-markers></g>
              <g data-cp-tl-clips></g>
              <rect x="16" y="68" width="528" height="24" rx="4" fill="#17202e" stroke="#263246"/>
              <rect x="16" y="72" width="320" height="16" rx="3" fill="#34b374" opacity="0.72" data-cp-tl-audio-bar/>
              <text x="24" y="83" fill="#e6eefb" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">A1 · DIALOGUE &amp; MIX</text>
              <g data-cp-tl-playhead transform="translate(126, 0)">
                <polygon points="0,12 -6,4 6,4" fill="#ff6b6b"/>
                <line x1="0" y1="12" x2="0" y2="104" stroke="#ff6b6b" stroke-width="2"/>
              </g>
            </svg>
          </div>
        </div>
      </div>
      <div class="cp-editor-footer">
        <p class="cp-status-line" data-cp-status-line>Ready — press a button, turn the dial, or switch to MCP Client.</p>
        <button type="button" class="cp-mini-btn" data-cp-reset-demo>Reset Sample</button>
      </div>
    </div>
  </div>
  <div class="cp-sr-only" aria-live="polite" aria-atomic="true" data-cp-live-region></div>
</div>

---

## Why Action + MCP Parity Matters

In **CommandPost v3**, supported assignable actions are registered once in a shared catalogue and exposed consistently across:

- **Direct Hardware Control Surfaces** — 74 dedicated hardware models across 25 brands (see [Control Surfaces](/commandpost-v3/control-surfaces/)).
- **Apple Companion Devices** — iPhone, iPad and Apple Vision Pro connected directly over your local network or cable with mutual TLS 1.3 key-pinning, plus Apple Watch relayed through your paired iPhone (see [Security & Architecture](/commandpost-v3/security/)).
- **Embedded Host Panels & Search Console** — native panels inside Final Cut Pro, DaVinci Resolve, Adobe Premiere Pro, Adobe Photoshop and Avid Media Composer (see [Integrations](/commandpost-v3/integrations/)).
- **Local Model Context Protocol (MCP)** — opt-in loopback server (`127.0.0.1`) so Claude, Codex, Copilot or local models can trigger supported assignable Action IDs with scoped credentials, while macOS permission grants, companion pairing and on-device sensitive-action approvals remain strictly under human control on your Mac.

Ready to install? See [Buy on Mac App Store](/commandpost-v3/buy/) or review [What Needs CommandPost Helper](/commandpost-v3/helper/#what-needs-commandpost-helper).
