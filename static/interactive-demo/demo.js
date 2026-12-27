/* CommandPost v3 Interactive Browser Demo
 * 100% original, self-contained, zero cookies, zero trackers, zero external runtime dependencies.
 * Every Action ID and MCP argument shape below is verified against CommandPost v3 documentation.
 */
(function () {
  "use strict";

  const DURATION_SEC = 12.0;
  const FPS = 24;
  const MIN_CLIP_SEC = 0.45;
  const DAW_MIN_DB = -24.0;
  const DAW_MAX_DB = 6.0;
  const DAW_UNITY_NORM = 0.8; // (0.0 - (-24.0)) / (6.0 - (-24.0))

  const ICONS = {
    play: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4" fill="currentColor" fill-opacity="0.2"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" fill-opacity="0.2"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" fill-opacity="0.2"/></svg>',
    blade: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="3" x2="12" y2="21"/><path d="M7 7l5 5-5 5"/><path d="M17 7l-5 5 5 5"/></svg>',
    undo: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>',
    marker: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v11l-6 7-6-7V3z" fill="currentColor" fill-opacity="0.18"/></svg>',
    snap: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4v8a6 6 0 0 0 12 0V4"/><line x1="4" y1="8" x2="8" y2="8"/><line x1="16" y1="8" x2="20" y2="8"/></svg>',
    scopes: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M5 15c2-5 4-7 7-3s5-1 7-5"/></svg>',
    stop: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" fill-opacity="0.2"/></svg>',
    mute: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',
    solo: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M14.5 9.5c-.5-.8-1.5-1.2-2.6-1.2-1.4 0-2.4.7-2.4 1.7 0 2.1 5 1.4 5 4 0 1.1-1 1.9-2.6 1.9-1.3 0-2.3-.5-2.9-1.3"/></svg>',
    record: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="currentColor" fill-opacity="0.3"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>',
    tile: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
    mic: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><line x1="12" y1="18" x2="12" y2="21"/></svg>'
  };

  const BANKS = {
    video: {
      id: "video",
      appName: "Video Editor",
      bankLabel: "Final Cut Pro · Bank 1",
      docsUrl: "/commandpost-v3/integrations/#video-editing-colour--audio-post",
      docsLabel: "Video Editing & Colour Integrations",
      dial: {
        title: "Colour / Brightness Dial",
        actionID: "fcp.color.wheels.global.brightness.adjust",
        resetActionID: "fcp.color.wheels.global.brightness.reset",
        mcpStepLabel: "+0.20 brightness",
        mcpDelta: 20,
        mcpStep: 0.01,
        min: -1.0,
        max: 1.0,
        step: 0.05,
        largeStep: 0.2,
        neutral: 0.0,
        helperRequired: true,
        docsUrl: "/commandpost-v3/integrations/#video-editing-colour--audio-post",
        docsLabel: "Colour Wheel & Inspector Docs",
        description: "Adjusts Final Cut Pro Color Wheels global brightness (unitless: before + delta * step, default step 0.01). Preview monitor rendering is an illustrative browser simulation.",
        format: function (v) {
          const sign = v > 0 ? "+" : "";
          return sign + v.toFixed(2);
        }
      },
      buttons: [
        {
          key: "play",
          label: "Play / Pause",
          icon: "play",
          stateful: true,
          actionID: "fcp.command.PlayPause",
          helperRequired: true,
          docsUrl: "/commandpost-v3/integrations/#video-editing-colour--audio-post",
          docsLabel: "Final Cut Pro Integration",
          description: "Toggles timeline playback and playhead motion."
        },
        {
          key: "blade",
          label: "Blade / Cut",
          icon: "blade",
          stateful: false,
          actionID: "fcp.command.Blade",
          helperRequired: true,
          docsUrl: "/commandpost-v3/integrations/#video-editing-colour--audio-post",
          docsLabel: "Final Cut Pro Commands",
          description: "Splits the sample clip directly at the current playhead timecode."
        },
        {
          key: "undo",
          label: "Undo",
          icon: "undo",
          stateful: false,
          focusFallbackKey: "blade",
          actionID: "fcp.menu.edit.undo",
          helperRequired: true,
          docsUrl: "/commandpost-v3/helper/#what-needs-commandpost-helper",
          docsLabel: "Helper Menu Bar Actions",
          description: "Reverts the most recent timeline split, marker, or colour adjustment."
        },
        {
          key: "marker",
          label: "Add Marker",
          icon: "marker",
          stateful: false,
          actionID: "fcp.menu.mark.marker.add-marker-and-modify",
          helperRequired: true,
          docsUrl: "/commandpost-v3/integrations/#post-production-media--timeline-toolkits",
          docsLabel: "Markers & Timeline Toolkits",
          description: "Drops a timeline marker at the current playhead position."
        },
        {
          key: "snapping",
          label: "Snapping",
          icon: "snap",
          stateful: true,
          actionID: "fcp.menu.view.snapping",
          helperRequired: true,
          docsUrl: "/commandpost-v3/control-surfaces/#direct-hardware-control-surfaces",
          docsLabel: "Snapping Lamp & Surface Feedback",
          description: "Toggles timeline snapping state with live LED indicator feedback."
        },
        {
          key: "scopes",
          label: "Video Scopes",
          icon: "scopes",
          stateful: true,
          actionID: "fcp.menu.view.show-in-viewer.video-scopes",
          helperRequired: true,
          docsUrl: "/commandpost-v3/integrations/#post-production-media--timeline-toolkits",
          docsLabel: "A/V Output & Scopes",
          description: "Toggles the neutral luma waveform overlay in the preview monitor."
        }
      ]
    },
    daw: {
      id: "daw",
      appName: "Audio DAW",
      bankLabel: "DAW Bridge · Bank 1",
      docsUrl: "/commandpost-v3/integrations/#video-editing-colour--audio-post",
      docsLabel: "Audio Post & DAW Integrations",
      dial: {
        title: "Channel Fader",
        actionID: "daw.track.fader.adjust",
        resetActionID: "daw.track.fader.set",
        mcpStepLabel: "+13 ticks",
        min: DAW_MIN_DB,
        max: DAW_MAX_DB,
        step: 1.0,
        largeStep: 3.0,
        neutral: 0.0,
        helperRequired: false,
        docsUrl: "/commandpost-v3/control-surfaces/#mac-inputs-midi--game-controllers",
        docsLabel: "MIDI & DAW Control Surfaces",
        description: "Adjusts the active audio track fader over the sandboxed DAW Bridge using signed tick adjustments (1/128 travel per tick) and normalised 0–1 absolute set values.",
        format: function (v) {
          const sign = v > 0 ? "+" : "";
          return sign + v.toFixed(1) + " dB";
        }
      },
      buttons: [
        {
          key: "play",
          label: "Play / Pause",
          icon: "play",
          stateful: true,
          actionID: "daw.transport.play",
          helperRequired: false,
          docsUrl: "/commandpost-v3/control-surfaces/#mac-inputs-midi--game-controllers",
          docsLabel: "DAW Transport Actions",
          description: "Starts or pauses DAW transport playback."
        },
        {
          key: "stop",
          label: "Stop & Return",
          icon: "stop",
          stateful: false,
          actionID: "daw.transport.stop",
          helperRequired: false,
          docsUrl: "/commandpost-v3/control-surfaces/#mac-inputs-midi--game-controllers",
          docsLabel: "DAW Transport Actions",
          description: "Stops playback and returns the playhead to the start of the cue."
        },
        {
          key: "marker",
          label: "Drop Cue",
          icon: "marker",
          stateful: false,
          actionID: "daw.transport.marker",
          helperRequired: false,
          docsUrl: "/commandpost-v3/integrations/#video-editing-colour--audio-post",
          docsLabel: "Audio Post Workflows",
          description: "Places a cue marker at the current playhead position."
        },
        {
          key: "mute",
          label: "Mute Track",
          icon: "mute",
          tone: "warn",
          stateful: true,
          actionID: "daw.track.mute.toggle",
          helperRequired: false,
          docsUrl: "/commandpost-v3/control-surfaces/#direct-hardware-control-surfaces",
          docsLabel: "Motorised Fader & Track Controls",
          description: "Toggles mute state on the selected audio strip with live button feedback."
        },
        {
          key: "solo",
          label: "Solo Track",
          icon: "solo",
          tone: "warn",
          stateful: true,
          actionID: "daw.track.solo.toggle",
          helperRequired: false,
          docsUrl: "/commandpost-v3/control-surfaces/#direct-hardware-control-surfaces",
          docsLabel: "Motorised Fader & Track Controls",
          description: "Isolates the selected audio strip for focused mix monitoring."
        },
        {
          key: "recordArm",
          label: "Record Arm",
          icon: "record",
          tone: "danger",
          stateful: true,
          actionID: "daw.track.record-arm.toggle",
          helperRequired: false,
          docsUrl: "/commandpost-v3/integrations/#video-editing-colour--audio-post",
          docsLabel: "Audio DAW Controls",
          description: "Toggles record-arm readiness on the selected audio strip."
        }
      ]
    },
    system: {
      id: "system",
      appName: "System",
      bankLabel: "macOS Utilities · Bank 1",
      docsUrl: "/commandpost-v3/integrations/#macos-automation-ai--protocols",
      docsLabel: "macOS Automation & Utilities",
      dial: {
        title: "System Volume",
        actionID: "mac.volume.adjust",
        resetActionID: "mac.volume.set",
        mcpStepLabel: "+12%",
        min: 0,
        max: 100,
        step: 4,
        largeStep: 12,
        neutral: 68,
        helperRequired: false,
        docsUrl: "/commandpost-v3/integrations/#macos-automation-ai--protocols",
        docsLabel: "Everyday Mac Utilities",
        description: "Adjusts macOS output volume directly from the sandboxed CoreAudio runtime (amount in percentage points for adjust, value 0–100 for set).",
        format: function (v) {
          return Math.round(v) + "%";
        }
      },
      buttons: [
        {
          key: "play",
          label: "Media Play",
          icon: "play",
          stateful: true,
          actionID: "mac.media.play-pause",
          helperRequired: true,
          docsUrl: "/commandpost-v3/helper/#what-needs-commandpost-helper",
          docsLabel: "Helper Media Key Actions",
          description: "Toggles system media playback."
        },
        {
          key: "searchConsole",
          label: "Search Console",
          icon: "search",
          stateful: true,
          actionID: "commandpost.search-console.toggle",
          helperRequired: false,
          docsUrl: "/commandpost-v3/introduction/#powerful-search-console-redefines-navigation",
          docsLabel: "Search Console Overview",
          description: "Opens or closes CommandPost's system-wide Search Console."
        },
        {
          key: "tileWindow",
          label: "Tile Window",
          icon: "tile",
          stateful: true,
          actionID: "mac.window.tile",
          helperRequired: true,
          docsUrl: "/commandpost-v3/integrations/#macos-automation-ai--protocols",
          docsLabel: "Window Workspaces & Tiling",
          description: "Applies explicit window placement: Tile Left Half, Tile Right Half, or Fill Window."
        },
        {
          key: "undoWindow",
          label: "Undo Window",
          icon: "undo",
          stateful: false,
          focusFallbackKey: "tileWindow",
          actionID: "mac.window.undo-move",
          helperRequired: true,
          docsUrl: "/commandpost-v3/integrations/#macos-automation-ai--protocols",
          docsLabel: "Undo Last Window Move",
          description: "Restores the previous window layout in one press."
        },
        {
          key: "sysMute",
          label: "Mute Output",
          icon: "mute",
          tone: "warn",
          stateful: true,
          actionID: "mac.volume.toggle-mute",
          helperRequired: false,
          docsUrl: "/commandpost-v3/integrations/#macos-automation-ai--protocols",
          docsLabel: "CoreAudio Volume Controls",
          description: "Mutes or unmutes Mac audio output inside the App Sandbox."
        },
        {
          key: "micMute",
          label: "Hold Mic Mute",
          icon: "mic",
          tone: "danger",
          stateful: true,
          holdOnly: true,
          actionID: "mac.input-volume.hold-mute",
          helperRequired: false,
          docsUrl: "/commandpost-v3/integrations/#macos-automation-ai--protocols",
          docsLabel: "Hold to Mute Microphone",
          description: "Mutes the Mac microphone only while pressed and held; releasing, leaving the bank, or blurring restores the mic immediately. MCP clients cannot hold an action indefinitely."
        }
      ]
    }
  };

  const mountedRoots = new WeakMap();
  const activeControllers = new Set();

  function createInitialClips() {
    return [
      { id: "c1", label: "A001_WIDE", start: 0.0, end: 4.5, hue: "blue" },
      { id: "c2", label: "A002_MED", start: 4.5, end: 8.6, hue: "teal" },
      { id: "c3", label: "A003_CLOSE", start: 8.6, end: 12.0, hue: "indigo" }
    ];
  }

  function formatTimecode(sec) {
    const clamped = Math.max(0, Math.min(DURATION_SEC, sec));
    const totalFrames = Math.round(clamped * FPS);
    const frames = totalFrames % FPS;
    const totalSeconds = Math.floor(totalFrames / FPS);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60) % 60;
    const pad = function (n) {
      return n < 10 ? "0" + n : String(n);
    };
    return "01:" + pad(minutes) + ":" + pad(seconds) + ":" + pad(frames);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Tokenise raw JSON BEFORE HTML-escaping so keys and string values (including "2.0") highlight accurately without XSS risk. */
  function highlightJson(obj) {
    const raw = JSON.stringify(obj, null, 2);
    const tokenRe = /("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*")(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;
    let out = "";
    let lastIndex = 0;
    let m;

    while ((m = tokenRe.exec(raw)) !== null) {
      if (m.index > lastIndex) {
        out += escapeHtml(raw.slice(lastIndex, m.index));
      }
      if (m[1] !== undefined) {
        if (m[2] !== undefined) {
          out += '<span class="cp-json-k">' + escapeHtml(m[1]) + "</span>" + escapeHtml(m[2]);
        } else {
          out += '<span class="cp-json-s">' + escapeHtml(m[1]) + "</span>";
        }
      } else if (m[3] !== undefined) {
        out += '<span class="cp-json-b">' + escapeHtml(m[3]) + "</span>";
      } else {
        out += '<span class="cp-json-n">' + escapeHtml(m[0]) + "</span>";
      }
      lastIndex = tokenRe.lastIndex;
    }

    if (lastIndex < raw.length) {
      out += escapeHtml(raw.slice(lastIndex));
    }
    return out;
  }

  function initDemo(root) {
    if (!root || !root.isConnected || mountedRoots.has(root)) return;

    const ac = new AbortController();
    const signal = ac.signal;
    let disposed = false;

    const reducedMotionQuery = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : { matches: false };

    function isReducedMotion() {
      return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
    }

    const state = {
      activeTab: "surface",
      activeApp: "video",
      playing: false,
      playhead: 2.5,
      clips: createInitialClips(),
      markers: [1.5, 6.2],
      gainEV: 0.0,
      faderDB: 0.0,
      sysVolume: 68,
      snapping: true,
      scopes: false,
      dawMute: false,
      dawSolo: false,
      dawRecordArm: false,
      searchConsoleOpen: false,
      windowLayout: "full",
      windowHistory: [],
      sysMute: false,
      micMute: false,
      micHoldActive: false,
      undoStack: [],
      selectedAction: BANKS.video.buttons[0],
      rpcId: 0,
      lastLogJson: null,
      toastText: "Ready — press a button, turn the dial, or switch to MCP Client.",
      nextClipSerial: 4
    };

    const refs = {
      tabs: Array.from(root.querySelectorAll('[role="tab"]')),
      panelSurface: root.querySelector("#cp-panel-surface"),
      panelMcp: root.querySelector("#cp-panel-mcp"),
      appBtns: Array.from(root.querySelectorAll("[data-cp-app]")),
      deckBankLabel: root.querySelector("[data-cp-deck-bank]"),
      keyGrid: root.querySelector("[data-cp-key-grid]"),
      dialEl: root.querySelector("[data-cp-dial]"),
      dialArc: root.querySelector("[data-cp-dial-arc]"),
      dialNeedle: root.querySelector("[data-cp-dial-needle]"),
      dialTitle: root.querySelector("[data-cp-dial-title]"),
      dialReadout: root.querySelector("[data-cp-dial-readout]"),
      dialId: root.querySelector("[data-cp-dial-id]"),
      dialDec: root.querySelector("[data-cp-dial-dec]"),
      dialInc: root.querySelector("[data-cp-dial-inc]"),
      dialReset: root.querySelector("[data-cp-dial-reset]"),
      inspName: root.querySelector("[data-cp-insp-name]"),
      inspId: root.querySelector("[data-cp-insp-id]"),
      inspDesc: root.querySelector("[data-cp-insp-desc]"),
      inspDocLink: root.querySelector("[data-cp-insp-doc]"),
      inspHelper: root.querySelector("[data-cp-insp-helper]"),
      mcpActions: root.querySelector("[data-cp-mcp-actions]"),
      mcpLog: root.querySelector("[data-cp-mcp-log]"),
      mcpCopyBtn: root.querySelector("[data-cp-mcp-copy]"),
      mcpClearBtn: root.querySelector("[data-cp-mcp-clear]"),
      editorStage: root.querySelector("[data-cp-editor-stage]"),
      editorAppPill: root.querySelector("[data-cp-editor-app]"),
      editorTc: root.querySelector("[data-cp-editor-tc]"),
      previewGradeGroup: root.querySelector("[data-cp-grade-group]"),
      previewScopesGroup: root.querySelector("[data-cp-scopes-group]"),
      previewScopePath: root.querySelector("[data-cp-scope-path]"),
      previewHudGain: root.querySelector("[data-cp-hud-gain]"),
      previewHudState: root.querySelector("[data-cp-hud-state]"),
      searchOverlay: root.querySelector("[data-cp-search-overlay]"),
      toastOverlay: root.querySelector("[data-cp-toast]"),
      timelineArea: root.querySelector("[data-cp-timeline-area]"),
      timelineClips: root.querySelector("[data-cp-tl-clips]"),
      timelineMarkers: root.querySelector("[data-cp-tl-markers]"),
      timelinePlayhead: root.querySelector("[data-cp-tl-playhead]"),
      timelineAudioBar: root.querySelector("[data-cp-tl-audio-bar]"),
      timelineClipCount: root.querySelector("[data-cp-tl-count]"),
      timelineBadges: root.querySelector("[data-cp-tl-badges]"),
      statusLine: root.querySelector("[data-cp-status-line]"),
      liveRegion: root.querySelector("[data-cp-live-region]"),
      resetDemoBtn: root.querySelector("[data-cp-reset-demo]")
    };

    let rafId = null;
    let lastTick = 0;
    let reducedTimer = null;
    let liveRegionTimer = null;
    let renderedDeckApp = null;
    let renderedMcpApp = null;
    let deckButtonNodes = new Map();
    let mcpButtonNodes = new Map();
    const activeMicPointers = new Set();
    const activeMicKeys = new Set();

    function stopPlaybackTimers() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (reducedTimer !== null) {
        window.clearInterval(reducedTimer);
        reducedTimer = null;
      }
    }

    function dispose() {
      if (disposed) return;
      disposed = true;
      state.playing = false;
      activeMicPointers.clear();
      activeMicKeys.clear();
      state.micHoldActive = false;
      state.micMute = false;
      stopPlaybackTimers();
      if (liveRegionTimer !== null) {
        window.clearTimeout(liveRegionTimer);
        liveRegionTimer = null;
      }
      ac.abort();
      mountedRoots.delete(root);
      activeControllers.delete(controller);
    }

    const controller = { root: root, dispose: dispose };
    mountedRoots.set(root, controller);
    activeControllers.add(controller);

    function announce(message) {
      if (disposed || !root.isConnected) return;
      state.toastText = message;
      if (refs.statusLine) refs.statusLine.textContent = message;
      if (refs.toastOverlay) refs.toastOverlay.textContent = message;
      if (refs.liveRegion) {
        if (liveRegionTimer !== null) window.clearTimeout(liveRegionTimer);
        refs.liveRegion.textContent = "";
        liveRegionTimer = window.setTimeout(function () {
          liveRegionTimer = null;
          if (!disposed && root.isConnected && refs.liveRegion) {
            refs.liveRegion.textContent = message;
          }
        }, 25);
      }
    }

    function pushUndo(summary) {
      state.undoStack.push({
        summary: summary,
        clips: state.clips.map(function (c) {
          return Object.assign({}, c);
        }),
        markers: state.markers.slice(),
        gainEV: state.gainEV
      });
      if (state.undoStack.length > 25) {
        state.undoStack.shift();
      }
    }

    function startPlaybackTimers() {
      stopPlaybackTimers();
      if (disposed || !state.playing || !root.isConnected) return;
      if (isReducedMotion()) {
        reducedTimer = window.setInterval(function () {
          if (disposed || !state.playing || !root.isConnected) {
            if (!root.isConnected) dispose();
            else stopPlaybackTimers();
            return;
          }
          state.playhead = (state.playhead + 1.0) % DURATION_SEC;
          renderTimelineAndMonitor();
        }, 1000);
        return;
      }
      lastTick = performance.now();
      function tick(now) {
        if (disposed || !state.playing || !root.isConnected) {
          if (!root.isConnected) dispose();
          else stopPlaybackTimers();
          return;
        }
        const dt = Math.min(0.1, (now - lastTick) / 1000);
        lastTick = now;
        state.playhead += dt;
        if (state.playhead >= DURATION_SEC) {
          state.playhead = state.playhead % DURATION_SEC;
        }
        renderTimelineAndMonitor();
        if (!disposed && state.playing && root.isConnected) {
          rafId = window.requestAnimationFrame(tick);
        }
      }
      rafId = window.requestAnimationFrame(tick);
    }

    function isMicHeld() {
      return activeMicPointers.size > 0 || activeMicKeys.size > 0;
    }

    function syncMicHoldState(wasHeld, reason) {
      const nowHeld = isMicHeld();
      state.micHoldActive = nowHeld;
      state.micMute = nowHeld;
      if (!wasHeld && nowHeld) {
        const micDef = BANKS.system.buttons.find(function (b) { return b.key === "micMute"; });
        if (micDef) selectInspectorAction(micDef);
        announce("Holding Mic Mute — Mac microphone muted until released.");
        renderAll();
      } else if (wasHeld && !nowHeld) {
        if (reason) {
          announce("Released Hold Mic Mute (" + reason + ") — Mac microphone restored.");
        } else {
          announce("Released Hold Mic Mute — Mac microphone restored.");
        }
        renderAll();
      }
    }

    function beginMicPointerHold(pointerId) {
      const wasHeld = isMicHeld();
      activeMicPointers.add(pointerId);
      syncMicHoldState(wasHeld, null);
    }

    function endMicPointerHold(pointerId, reason) {
      if (!activeMicPointers.has(pointerId)) return;
      const wasHeld = isMicHeld();
      activeMicPointers.delete(pointerId);
      syncMicHoldState(wasHeld, reason);
    }

    function beginMicKeyHold(keyName) {
      const wasHeld = isMicHeld();
      activeMicKeys.add(keyName);
      syncMicHoldState(wasHeld, null);
    }

    function endMicKeyHold(keyName, reason) {
      if (!activeMicKeys.has(keyName)) return;
      const wasHeld = isMicHeld();
      activeMicKeys.delete(keyName);
      syncMicHoldState(wasHeld, reason);
    }

    function releaseMicHold(reason) {
      if (!isMicHeld() && !state.micHoldActive) return;
      const wasHeld = isMicHeld() || state.micHoldActive;
      activeMicPointers.clear();
      activeMicKeys.clear();
      syncMicHoldState(wasHeld, reason);
    }

    function getDialValue() {
      if (state.activeApp === "video") return state.gainEV;
      if (state.activeApp === "daw") return state.faderDB;
      return state.sysVolume;
    }

    function setDialValue(nextVal, source, recordUndo) {
      const bank = BANKS[state.activeApp];
      const d = bank.dial;
      const clamped = Math.max(d.min, Math.min(d.max, Math.round(nextVal / d.step) * d.step));
      const fixed = Number(clamped.toFixed(2));
      let delta = 0;

      if (state.activeApp === "video") {
        delta = Number((fixed - state.gainEV).toFixed(2));
        if (delta === 0) return { changed: false, value: fixed, delta: 0 };
        if (recordUndo) pushUndo("Brightness " + d.format(state.gainEV));
        state.gainEV = fixed;
      } else if (state.activeApp === "daw") {
        delta = Number((fixed - state.faderDB).toFixed(2));
        if (delta === 0) return { changed: false, value: fixed, delta: 0 };
        state.faderDB = fixed;
      } else {
        delta = Number((fixed - state.sysVolume).toFixed(2));
        if (delta === 0) return { changed: false, value: fixed, delta: 0 };
        state.sysVolume = fixed;
        if (fixed > 0 && state.sysMute) state.sysMute = false;
      }

      selectInspectorAction({
        label: d.title,
        actionID: d.actionID,
        helperRequired: d.helperRequired,
        docsUrl: d.docsUrl,
        docsLabel: d.docsLabel,
        description: d.description
      });

      const msg = d.title + " set to " + d.format(fixed) + (source === "mcp" ? " via MCP" : "");
      announce(msg);
      renderAll();
      return { changed: true, value: fixed, delta: delta };
    }

    function resetDial(source) {
      const bank = BANKS[state.activeApp];
      const d = bank.dial;
      let changed = false;

      if (state.activeApp === "video") {
        if (state.gainEV !== d.neutral) {
          pushUndo("Brightness " + d.format(state.gainEV));
          state.gainEV = d.neutral;
          changed = true;
        }
      } else if (state.activeApp === "daw") {
        if (state.faderDB !== d.neutral) {
          state.faderDB = d.neutral;
          changed = true;
        }
      } else {
        if (state.sysVolume !== d.neutral || state.sysMute) {
          state.sysVolume = d.neutral;
          state.sysMute = false;
          changed = true;
        }
      }

      selectInspectorAction({
        label: "Reset " + d.title,
        actionID: d.resetActionID,
        helperRequired: d.helperRequired,
        docsUrl: d.docsUrl,
        docsLabel: d.docsLabel,
        description: "Resets " + d.title.toLowerCase() + " back to its neutral default (" + d.format(d.neutral) + ")."
      });

      const msg = changed
        ? d.title + " reset to " + d.format(d.neutral) + (source === "mcp" ? " via MCP" : "")
        : d.title + " already at default (" + d.format(d.neutral) + ")";
      announce(msg);
      renderAll();

      return {
        status: changed ? "succeeded" : "no_op",
        actionID: d.resetActionID,
        value: state.activeApp === "daw" ? DAW_UNITY_NORM : d.neutral,
        formatted: d.format(d.neutral),
        illustrativeSimulation: true
      };
    }

    function getNextWindowLayoutAction() {
      if (state.windowLayout === "full") {
        return {
          layout: "left",
          actionID: "mac.window.tile",
          parameters: { position: "left-half" },
          label: "Tile Left Half",
          description: "Tiles the active window to the left half of the display (mac.window.tile, position: left-half)."
        };
      }
      if (state.windowLayout === "left") {
        return {
          layout: "right",
          actionID: "mac.window.tile",
          parameters: { position: "right-half" },
          label: "Tile Right Half",
          description: "Tiles the active window to the right half of the display (mac.window.tile, position: right-half)."
        };
      }
      return {
        layout: "full",
        actionID: "mac.window.fill",
        parameters: {},
        label: "Fill Window",
        description: "Expands the active window to fill the visible display area (mac.window.fill)."
      };
    }

    function getResolvedButtonMeta(btnDef) {
      if (btnDef.key === "tileWindow") {
        const step = getNextWindowLayoutAction();
        return Object.assign({}, btnDef, {
          label: step.label,
          actionID: step.actionID,
          description: step.description
        });
      }
      return btnDef;
    }

    function executeAction(actionKey, source) {
      const bank = BANKS[state.activeApp];
      const btnDef = bank.buttons.find(function (b) {
        return b.key === actionKey;
      });
      if (!btnDef) return null;

      const resolvedWindowStep = actionKey === "tileWindow" ? getNextWindowLayoutAction() : null;
      const resolvedMeta = resolvedWindowStep
        ? Object.assign({}, btnDef, {
            label: resolvedWindowStep.label,
            actionID: resolvedWindowStep.actionID,
            description: resolvedWindowStep.description
          })
        : btnDef;

      selectInspectorAction(resolvedMeta);
      const via = source === "mcp" ? " via MCP" : "";
      let resultData = {
        status: "succeeded",
        actionID: resolvedMeta.actionID,
        application: bank.appName,
        source: source === "mcp" ? "mcp" : "virtual-control-surface",
        illustrativeSimulation: true
      };

      switch (actionKey) {
        case "play": {
          state.playing = !state.playing;
          if (state.playing) {
            startPlaybackTimers();
          } else {
            stopPlaybackTimers();
          }
          resultData.state = {
            playing: state.playing,
            timecode: formatTimecode(state.playhead),
            reducedMotionStepping: isReducedMotion()
          };
          announce(
            (state.playing ? "Playing timeline" : "Paused at " + formatTimecode(state.playhead)) +
              (state.playing && isReducedMotion() ? " (1s reduced-motion steps)" : "") +
              via
          );
          break;
        }
        case "stop": {
          state.playing = false;
          stopPlaybackTimers();
          state.playhead = 0.0;
          resultData.state = { playing: false, timecode: formatTimecode(0) };
          announce("Transport stopped and returned to 01:00:00:00" + via);
          break;
        }
        case "blade": {
          const t = state.playhead;
          const idx = state.clips.findIndex(function (c) {
            return t > c.start + MIN_CLIP_SEC && t < c.end - MIN_CLIP_SEC;
          });
          if (idx === -1) {
            resultData.status = "no_op";
            resultData.detail = "Playhead is too close to an existing cut boundary.";
            announce("Move the playhead inside a clip to split it with Blade.");
          } else {
            pushUndo("Split " + state.clips[idx].label + " at " + formatTimecode(t));
            const target = state.clips[idx];
            const baseLabel = target.label.replace(/\s*\(\d+\)$/, "");
            const left = {
              id: target.id + "a",
              label: baseLabel + " (1)",
              start: target.start,
              end: Number(t.toFixed(2)),
              hue: target.hue
            };
            const right = {
              id: "c" + state.nextClipSerial++,
              label: baseLabel + " (2)",
              start: Number(t.toFixed(2)),
              end: target.end,
              hue: target.hue === "blue" ? "teal" : target.hue === "teal" ? "indigo" : "blue"
            };
            state.clips.splice(idx, 1, left, right);
            resultData.state = {
              splitTimecode: formatTimecode(t),
              clipCount: state.clips.length
            };
            announce("Split clip at " + formatTimecode(t) + " (" + state.clips.length + " clips)" + via);
          }
          break;
        }
        case "undo": {
          if (state.undoStack.length === 0) {
            resultData.status = "unavailable";
            resultData.detail = "Undo stack is empty.";
            announce("Nothing to undo.");
          } else {
            const snap = state.undoStack.pop();
            state.clips = snap.clips;
            state.markers = snap.markers;
            state.gainEV = snap.gainEV;
            resultData.state = {
              reverted: snap.summary,
              clipCount: state.clips.length
            };
            announce("Undid: " + snap.summary + via);
          }
          break;
        }
        case "marker": {
          const mt = Number(state.playhead.toFixed(2));
          const exists = state.markers.some(function (m) {
            return Math.abs(m - mt) < 0.15;
          });
          if (exists) {
            resultData.status = "no_op";
            resultData.detail = "A marker already exists at " + formatTimecode(mt) + ".";
            resultData.state = {
              markerTimecode: formatTimecode(mt),
              markerCount: state.markers.length
            };
            announce("Marker already exists at " + formatTimecode(mt) + ".");
          } else {
            if (state.activeApp === "video") {
              pushUndo("Marker at " + formatTimecode(mt));
            }
            state.markers.push(mt);
            state.markers.sort(function (a, b) { return a - b; });
            resultData.state = {
              markerTimecode: formatTimecode(mt),
              markerCount: state.markers.length
            };
            announce("Added marker at " + formatTimecode(mt) + via);
          }
          break;
        }
        case "snapping": {
          state.snapping = !state.snapping;
          resultData.state = { snapping: state.snapping };
          announce("Timeline Snapping " + (state.snapping ? "enabled" : "disabled") + via);
          break;
        }
        case "scopes": {
          state.scopes = !state.scopes;
          resultData.state = { videoScopesVisible: state.scopes };
          announce("Video Scopes overlay " + (state.scopes ? "shown" : "hidden") + via);
          break;
        }
        case "mute": {
          state.dawMute = !state.dawMute;
          resultData.state = { slot: "selected", muted: state.dawMute };
          announce("Track A1 " + (state.dawMute ? "muted" : "unmuted") + via);
          break;
        }
        case "solo": {
          state.dawSolo = !state.dawSolo;
          resultData.state = { slot: "selected", solo: state.dawSolo };
          announce("Track A1 Solo " + (state.dawSolo ? "engaged" : "off") + via);
          break;
        }
        case "recordArm": {
          state.dawRecordArm = !state.dawRecordArm;
          resultData.state = { slot: "selected", recordArmed: state.dawRecordArm };
          announce("Track A1 Record Arm " + (state.dawRecordArm ? "armed" : "disarmed") + via);
          break;
        }
        case "searchConsole": {
          state.searchConsoleOpen = !state.searchConsoleOpen;
          resultData.state = { searchConsoleOpen: state.searchConsoleOpen };
          announce("Search Console " + (state.searchConsoleOpen ? "opened" : "closed") + via);
          break;
        }
        case "tileWindow": {
          const nextStep = resolvedWindowStep || getNextWindowLayoutAction();
          state.windowHistory.push(state.windowLayout);
          state.windowLayout = nextStep.layout;
          resultData.actionID = nextStep.actionID;
          resultData.state = {
            layout: state.windowLayout,
            position: nextStep.parameters.position || "fill"
          };
          announce(nextStep.label + via);
          break;
        }
        case "undoWindow": {
          if (state.windowHistory.length === 0) {
            resultData.status = "no_op";
            announce("No previous window move to undo.");
          } else {
            state.windowLayout = state.windowHistory.pop();
            resultData.state = { layout: state.windowLayout };
            announce("Restored window layout: " + state.windowLayout + via);
          }
          break;
        }
        case "sysMute": {
          state.sysMute = !state.sysMute;
          resultData.state = { outputMuted: state.sysMute, volumePercent: state.sysVolume };
          announce("System audio output " + (state.sysMute ? "muted" : "unmuted") + via);
          break;
        }
        case "micMute": {
          /* MCP cannot sustain an indefinite hold action; physical Tab 1 uses pointer/key press-and-release. */
          activeMicPointers.clear();
          activeMicKeys.clear();
          state.micHoldActive = false;
          state.micMute = false;
          resultData.status = "unavailable";
          resultData.detail = "MCP clients cannot hold an action indefinitely. Hold the control on Tab 1 for press-and-release, or use mac.input-volume.toggle-mute for a toggle.";
          resultData.state = { microphoneMuted: false, holdActionRequiresPhysicalRelease: true };
          announce("Hold Mic Mute requires press-and-release; MCP cannot hold a button indefinitely.");
          break;
        }
        default:
          break;
      }

      renderAll();
      return resultData;
    }

    function appendMcpLog(requestPayload, responsePayload, metaKind) {
      if (!refs.mcpLog || disposed) return;
      state.lastLogJson = { request: requestPayload, illustrativePreview: responsePayload };

      const nowStr = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });

      const reqDiv = document.createElement("div");
      reqDiv.className = "cp-log-entry";
      reqDiv.innerHTML =
        '<div class="cp-log-meta">→ MCP Request #' +
        requestPayload.id +
        " · " +
        nowStr +
        ' · POST /mcp (wire payload)</div><pre class="cp-log-pre">' +
        highlightJson(requestPayload) +
        "</pre>";

      const isWaiting = metaKind === "pending";
      const isUnavailable = metaKind === "unavailable";
      const resDiv = document.createElement("div");
      resDiv.className =
        "cp-log-entry " +
        (isWaiting || isUnavailable ? "cp-log-entry--pending" : "cp-log-entry--response");
      const metaLabel = isWaiting
        ? "← Illustrative Waiting UI State #" +
          responsePayload.id +
          " · Mac Confirmation Pill (not a final wire reply until you click Allow or Cancel on Mac)"
        : "← Illustrative Example Response #" +
          responsePayload.id +
          " · simulated structuredContent.result";
      resDiv.innerHTML =
        '<div class="cp-log-meta">' +
        escapeHtml(metaLabel) +
        '</div><pre class="cp-log-pre">' +
        highlightJson(responsePayload) +
        "</pre>";

      refs.mcpLog.appendChild(reqDiv);
      refs.mcpLog.appendChild(resDiv);
      refs.mcpLog.scrollTop = refs.mcpLog.scrollHeight;
    }

    function triggerMcpAction(actionID, params, extraArgs, runner) {
      state.rpcId += 1;
      const reqId = state.rpcId;
      const argsObj = {
        call: {
          actionID: actionID,
          parameters: params || {}
        }
      };
      if (extraArgs && typeof extraArgs === "object") {
        Object.keys(extraArgs).forEach(function (k) {
          argsObj[k] = extraArgs[k];
        });
      }

      const req = {
        jsonrpc: "2.0",
        id: reqId,
        method: "tools/call",
        params: {
          name: "action_execute",
          arguments: argsObj
        }
      };

      const outcome = runner();
      const isPending = outcome && outcome.status === "pending_confirmation";
      const isUnavailable = outcome && outcome.status === "unavailable";
      const res = isPending
        ? {
            id: reqId,
            illustrativeWaitingUI: true,
            macConfirmationPill: outcome
          }
        : {
            jsonrpc: "2.0",
            id: reqId,
            result: {
              isError: Boolean(isUnavailable),
              structuredContent: {
                result: outcome
              }
            }
          };

      appendMcpLog(req, res, isPending ? "pending" : isUnavailable ? "unavailable" : "ok");
    }

    function getMcpRequestSpecForButton(btnDef) {
      if (btnDef.key === "tileWindow") {
        const nextStep = getNextWindowLayoutAction();
        return { actionID: nextStep.actionID, parameters: nextStep.parameters, extraArgs: null };
      }
      if (
        btnDef.actionID === "daw.track.mute.toggle" ||
        btnDef.actionID === "daw.track.solo.toggle" ||
        btnDef.actionID === "daw.track.record-arm.toggle"
      ) {
        return { actionID: btnDef.actionID, parameters: { slot: "selected" }, extraArgs: null };
      }
      return { actionID: btnDef.actionID, parameters: {}, extraArgs: null };
    }

    function isButtonActive(key) {
      switch (key) {
        case "play":
          return state.playing;
        case "snapping":
          return state.snapping;
        case "scopes":
          return state.scopes;
        case "mute":
          return state.dawMute;
        case "solo":
          return state.dawSolo;
        case "recordArm":
          return state.dawRecordArm;
        case "searchConsole":
          return state.searchConsoleOpen;
        case "tileWindow":
          return state.windowLayout !== "full";
        case "sysMute":
          return state.sysMute;
        case "micMute":
          return state.micHoldActive;
        default:
          return false;
      }
    }

    function isButtonDisabled(key) {
      if (key === "undo") return state.undoStack.length === 0;
      if (key === "undoWindow") return state.windowHistory.length === 0;
      return false;
    }

    function selectInspectorAction(actionMeta) {
      state.selectedAction = actionMeta;
      renderInspector();
    }

    function renderInspector() {
      const a = state.selectedAction;
      if (!a) return;
      if (refs.inspName) refs.inspName.textContent = a.label;
      if (refs.inspId) refs.inspId.textContent = a.actionID;
      if (refs.inspDesc) refs.inspDesc.textContent = a.description;
      if (refs.inspDocLink) {
        refs.inspDocLink.href = a.docsUrl;
        refs.inspDocLink.textContent = a.docsLabel + " →";
      }
      if (refs.inspHelper) {
        refs.inspHelper.textContent = a.helperRequired
          ? "Uses optional CommandPost Helper"
          : "Works in App Sandbox (no Helper needed)";
        refs.inspHelper.className =
          "cp-helper-pill" + (a.helperRequired ? " cp-helper-pill--helper" : "");
      }
    }

    function buildDeckButtonsForBank(bank) {
      if (!refs.keyGrid) return;
      refs.keyGrid.innerHTML = "";
      deckButtonNodes = new Map();

      bank.buttons.forEach(function (btnDef) {
        const btn = document.createElement("button");
        btn.type = "button";
        const toneClass = btnDef.tone ? " cp-key--" + btnDef.tone : "";
        btn.className = "cp-key" + toneClass;
        btn.dataset.cpKey = btnDef.key;

        btn.innerHTML =
          '<span class="cp-key-top"><span class="cp-key-icon" data-cp-icon></span>' +
          '<span class="cp-key-led" aria-hidden="true"></span></span>' +
          '<span class="cp-key-label" data-cp-label></span>' +
          '<span class="cp-key-id" data-cp-id></span>';

        btn.addEventListener("focus", function () {
          selectInspectorAction(getResolvedButtonMeta(btnDef));
        }, { signal: signal });

        if (btnDef.holdOnly) {
          btn.addEventListener("pointerdown", function (e) {
            if (e.button !== 0 && e.pointerType === "mouse") return;
            try { btn.setPointerCapture(e.pointerId); } catch (_) {}
            btn.focus();
            beginMicPointerHold(e.pointerId);
          }, { signal: signal });
          btn.addEventListener("pointerup", function (e) {
            endMicPointerHold(e.pointerId, "released");
          }, { signal: signal });
          btn.addEventListener("pointercancel", function (e) {
            if (activeMicPointers.has(e.pointerId)) {
              endMicPointerHold(e.pointerId, "cancelled");
            } else {
              releaseMicHold("cancelled");
            }
          }, { signal: signal });
          btn.addEventListener("pointerleave", function (e) {
            if (e.pointerType === "mouse" && activeMicPointers.has(e.pointerId)) {
              endMicPointerHold(e.pointerId, "pointer left control");
            }
          }, { signal: signal });
          btn.addEventListener("lostpointercapture", function (e) {
            endMicPointerHold(e.pointerId, "capture lost");
          }, { signal: signal });
          btn.addEventListener("keydown", function (e) {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) {
              e.preventDefault();
              beginMicKeyHold(e.key === " " ? "Space" : "Enter");
            }
          }, { signal: signal });
          btn.addEventListener("keyup", function (e) {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              endMicKeyHold(e.key === " " ? "Space" : "Enter", "key released");
            }
          }, { signal: signal });
          btn.addEventListener("blur", function () {
            releaseMicHold("focus left control");
          }, { signal: signal });
          btn.addEventListener("click", function (e) {
            e.preventDefault();
          }, { signal: signal });
        } else {
          btn.addEventListener("click", function () {
            executeAction(btnDef.key, "surface");
            if (btn.disabled && btnDef.focusFallbackKey) {
              const fallback = deckButtonNodes.get(btnDef.focusFallbackKey);
              if (fallback && !fallback.disabled) fallback.focus();
            }
          }, { signal: signal });
        }

        refs.keyGrid.appendChild(btn);
        deckButtonNodes.set(btnDef.key, btn);
      });

      renderedDeckApp = bank.id;
    }

    function updateDeckButtonsInPlace(bank) {
      bank.buttons.forEach(function (btnDef) {
        const btn = deckButtonNodes.get(btnDef.key);
        if (!btn) return;
        const active = isButtonActive(btnDef.key);
        const disabled = isButtonDisabled(btnDef.key);
        const wasFocused = document.activeElement === btn;

        btn.disabled = disabled;
        if (btnDef.stateful) {
          btn.setAttribute("aria-pressed", active ? "true" : "false");
        } else {
          btn.removeAttribute("aria-pressed");
        }

        let displayLabel = btnDef.label;
        let displayActionID = btnDef.actionID;
        if (btnDef.key === "tileWindow") {
          const nextStep = getNextWindowLayoutAction();
          displayActionID = nextStep.actionID;
          displayLabel = nextStep.label;
        }

        btn.setAttribute("aria-label", displayLabel + " (" + displayActionID + ")");
        const iconSlot = btn.querySelector("[data-cp-icon]");
        const labelSlot = btn.querySelector("[data-cp-label]");
        const idSlot = btn.querySelector("[data-cp-id]");

        const iconMarkup =
          btnDef.key === "play" && state.playing
            ? ICONS.pause
            : ICONS[btnDef.icon] || ICONS.play;

        if (iconSlot && iconSlot.dataset.cpIconKey !== (btnDef.key === "play" && state.playing ? "pause" : btnDef.icon)) {
          iconSlot.innerHTML = iconMarkup;
          iconSlot.dataset.cpIconKey = btnDef.key === "play" && state.playing ? "pause" : btnDef.icon;
        }
        if (labelSlot && labelSlot.textContent !== displayLabel) {
          labelSlot.textContent = displayLabel;
        }
        if (idSlot && idSlot.textContent !== displayActionID) {
          idSlot.textContent = displayActionID;
        }

        if (wasFocused && disabled && btnDef.focusFallbackKey) {
          const fallback = deckButtonNodes.get(btnDef.focusFallbackKey);
          if (fallback && !fallback.disabled) fallback.focus();
        }
      });
    }

    function renderDeck() {
      const bank = BANKS[state.activeApp];
      if (refs.deckBankLabel) refs.deckBankLabel.textContent = bank.bankLabel;

      if (renderedDeckApp !== bank.id) {
        buildDeckButtonsForBank(bank);
      }
      updateDeckButtonsInPlace(bank);

      // Render rotary dial
      const d = bank.dial;
      const val = getDialValue();
      const norm = (val - d.min) / (d.max - d.min);
      const angle = -135 + norm * 270;
      const circumference = 2 * Math.PI * 30;
      const arcSpan = circumference * 0.75;
      const dashLen = Math.max(0.01, arcSpan * norm);

      if (refs.dialTitle) refs.dialTitle.textContent = d.title;
      if (refs.dialReadout) refs.dialReadout.textContent = d.format(val);
      if (refs.dialId) refs.dialId.textContent = d.actionID;
      if (refs.dialArc) {
        refs.dialArc.setAttribute(
          "stroke-dasharray",
          dashLen.toFixed(1) + " " + circumference.toFixed(1)
        );
      }
      if (refs.dialNeedle) {
        refs.dialNeedle.setAttribute("transform", "rotate(" + angle.toFixed(1) + " 39 39)");
      }
      if (refs.dialEl) {
        refs.dialEl.setAttribute("aria-label", d.title + " (" + d.actionID + ")");
        refs.dialEl.setAttribute("aria-valuemin", String(d.min));
        refs.dialEl.setAttribute("aria-valuemax", String(d.max));
        refs.dialEl.setAttribute("aria-valuenow", String(val));
        refs.dialEl.setAttribute("aria-valuetext", d.format(val));
      }
    }

    function buildMcpButtonsForBank(bank) {
      if (!refs.mcpActions) return;
      refs.mcpActions.innerHTML = "";
      mcpButtonNodes = new Map();

      bank.buttons.forEach(function (btnDef) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cp-mcp-trigger";
        btn.innerHTML =
          '<span class="cp-mcp-trigger-title" data-cp-mcp-title></span>' +
          '<span class="cp-mcp-trigger-id" data-cp-mcp-id></span>';
        btn.addEventListener("click", function () {
          const spec = getMcpRequestSpecForButton(btnDef);
          triggerMcpAction(spec.actionID, spec.parameters, spec.extraArgs, function () {
            return executeAction(btnDef.key, "mcp");
          });
          if (btn.disabled && btnDef.focusFallbackKey) {
            const fallback = mcpButtonNodes.get(btnDef.focusFallbackKey);
            if (fallback && !fallback.disabled) fallback.focus();
          }
        }, { signal: signal });
        refs.mcpActions.appendChild(btn);
        mcpButtonNodes.set(btnDef.key, btn);
      });

      const d = bank.dial;
      const stepBtn = document.createElement("button");
      stepBtn.type = "button";
      stepBtn.className = "cp-mcp-trigger";
      stepBtn.innerHTML =
        '<span class="cp-mcp-trigger-title">action_execute · ' +
        escapeHtml(d.title) +
        " (" +
        escapeHtml(d.mcpStepLabel) +
        ')</span><span class="cp-mcp-trigger-id">' +
        escapeHtml(d.actionID) +
        "</span>";
      stepBtn.addEventListener("click", function () {
        let reqParams = {};
        let nextVal = getDialValue() + d.largeStep;
        if (bank.id === "video") {
          const step = d.mcpStep || 0.01;
          const delta = d.mcpDelta || 20;
          reqParams = { delta: delta, step: step };
          nextVal = getDialValue() + delta * step;
        } else if (bank.id === "daw") {
          const ticks = 13; // ~+3.0 dB on 1/128 normalized travel
          reqParams = { slot: "selected", value: ticks };
          nextVal = getDialValue() + (ticks / 128) * (DAW_MAX_DB - DAW_MIN_DB);
        } else {
          reqParams = { amount: d.largeStep };
        }
        triggerMcpAction(d.actionID, reqParams, null, function () {
          const out = setDialValue(nextVal, "mcp", bank.id === "video");
          return {
            status: out.changed ? "succeeded" : "clamped",
            actionID: d.actionID,
            value: bank.id === "daw" ? Number(((out.value - DAW_MIN_DB) / (DAW_MAX_DB - DAW_MIN_DB)).toFixed(3)) : out.value,
            formatted: d.format(out.value),
            source: "mcp",
            illustrativeSimulation: true
          };
        });
      }, { signal: signal });
      refs.mcpActions.appendChild(stepBtn);
      mcpButtonNodes.set("__dialStep", stepBtn);

      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "cp-mcp-trigger";
      resetBtn.innerHTML =
        '<span class="cp-mcp-trigger-title">action_execute · Reset ' +
        escapeHtml(d.title) +
        '</span><span class="cp-mcp-trigger-id">' +
        escapeHtml(d.resetActionID) +
        "</span>";
      resetBtn.addEventListener("click", function () {
        let resetParams = {};
        if (bank.id === "daw") {
          resetParams = { slot: "selected", value: DAW_UNITY_NORM };
        } else if (bank.id === "system") {
          resetParams = { value: d.neutral };
        }
        triggerMcpAction(d.resetActionID, resetParams, null, function () {
          const out = resetDial("mcp");
          out.source = "mcp";
          return out;
        });
      }, { signal: signal });
      refs.mcpActions.appendChild(resetBtn);
      mcpButtonNodes.set("__dialReset", resetBtn);

      // Sensitive action on-device confirmation example (targetApplicationID beside call per MCP.md:7,393)
      const safetyBtn = document.createElement("button");
      safetyBtn.type = "button";
      safetyBtn.className = "cp-mcp-trigger cp-mcp-trigger--safety";
      safetyBtn.innerHTML =
        '<span class="cp-mcp-trigger-title">Preview On-Device Safety Gate · Sensitive Action</span>' +
        '<span class="cp-mcp-trigger-id">mac.keyboard.type-text (targetApplicationID beside call — waits for human Allow on Mac)</span>';
      safetyBtn.addEventListener("click", function () {
        selectInspectorAction({
          label: "Type Text (On-Device Confirmation)",
          actionID: "mac.keyboard.type-text",
          helperRequired: true,
          docsUrl: "/commandpost-v3/security/#on-device-confirmation-for-disruptive-actions",
          docsLabel: "Security & On-Device Confirmation",
          description: "Sensitive MCP actions wait for physical approval on the Mac. AI clients cannot approve their own confirmation prompts."
        });
        triggerMcpAction(
          "mac.keyboard.type-text",
          { text: "SCENE 12 TAKE 4" },
          { targetApplicationID: "com.apple.FinalCut" },
          function () {
            announce("Sensitive action paused: requires physical approval on the Mac.");
            return {
              status: "pending_confirmation",
              actionID: "mac.keyboard.type-text",
              targetApplicationID: "com.apple.FinalCut",
              confirmationRequiredOnMac: true,
              selfApprovalBlocked: true,
              detail: "Illustrative waiting state: on a Mac, CommandPost displays the on-device confirmation pill until you physically click Allow or Cancel."
            };
          }
        );
      }, { signal: signal });
      refs.mcpActions.appendChild(safetyBtn);
      mcpButtonNodes.set("__safety", safetyBtn);

      renderedMcpApp = bank.id;
    }

    function updateMcpButtonsInPlace(bank) {
      bank.buttons.forEach(function (btnDef) {
        const btn = mcpButtonNodes.get(btnDef.key);
        if (!btn) return;
        const disabled = isButtonDisabled(btnDef.key);
        const wasFocused = document.activeElement === btn;
        btn.disabled = disabled;

        let label = btnDef.label;
        let aid = btnDef.actionID;
        if (btnDef.key === "tileWindow") {
          const nextStep = getNextWindowLayoutAction();
          label = nextStep.label;
          aid = nextStep.actionID;
        } else if (btnDef.key === "micMute") {
          label = "Hold Mic Mute (MCP bounded refusal)";
        }

        const tEl = btn.querySelector("[data-cp-mcp-title]");
        const idEl = btn.querySelector("[data-cp-mcp-id]");
        const nextTitle = "action_execute · " + label;
        if (tEl && tEl.textContent !== nextTitle) tEl.textContent = nextTitle;
        if (idEl && idEl.textContent !== aid) idEl.textContent = aid;

        if (wasFocused && disabled && btnDef.focusFallbackKey) {
          const fallback = mcpButtonNodes.get(btnDef.focusFallbackKey);
          if (fallback && !fallback.disabled) fallback.focus();
        }
      });
    }

    function renderMcpButtons() {
      const bank = BANKS[state.activeApp];
      if (renderedMcpApp !== bank.id) {
        buildMcpButtonsForBank(bank);
      }
      updateMcpButtonsInPlace(bank);
    }

    function renderTimelineAndMonitor() {
      if (disposed || !root.isConnected) return;
      const bank = BANKS[state.activeApp];
      if (refs.editorAppPill) refs.editorAppPill.textContent = bank.appName;
      if (refs.editorTc) refs.editorTc.textContent = formatTimecode(state.playhead);

      const brightness = Math.max(0.42, Math.min(1.75, 1 + state.gainEV * 0.55));
      const contrast = 1 + state.gainEV * 0.14;
      if (refs.previewGradeGroup) {
        refs.previewGradeGroup.style.filter =
          "brightness(" + brightness.toFixed(2) + ") contrast(" + contrast.toFixed(2) + ")";
      }

      if (refs.previewHudGain) {
        if (state.activeApp === "video") {
          refs.previewHudGain.textContent = "BRIGHTNESS " + BANKS.video.dial.format(state.gainEV) + " (sim)";
        } else if (state.activeApp === "daw") {
          refs.previewHudGain.textContent =
            "A1 " + (state.dawMute ? "MUTED" : BANKS.daw.dial.format(state.faderDB));
        } else {
          refs.previewHudGain.textContent =
            "VOL " + (state.sysMute ? "MUTED" : Math.round(state.sysVolume) + "%");
        }
      }

      if (refs.previewHudState) {
        const parts = [];
        parts.push(state.playing ? "PLAYING" : "PAUSED");
        if (state.dawRecordArm) parts.push("REC ARM");
        if (state.micMute) parts.push("MIC MUTED (HELD)");
        refs.previewHudState.textContent = parts.join(" · ");
        refs.previewHudState.className =
          "cp-hud-pill" + (state.dawRecordArm || state.micMute ? " cp-hud-pill--rec" : "");
      }

      if (refs.previewScopesGroup) {
        refs.previewScopesGroup.setAttribute("opacity", state.scopes ? "0.92" : "0");
      }
      if (refs.previewScopePath) {
        const lift = -state.gainEV * 34;
        const pts = [
          [26, 134], [72, 118], [120, 102], [168, 88], [220, 96],
          [276, 76], [328, 106], [378, 122], [424, 92], [454, 128]
        ]
          .map(function (p) {
            const y = Math.max(24, Math.min(182, p[1] + lift));
            return p[0] + "," + y.toFixed(1);
          })
          .join(" L ");
        refs.previewScopePath.setAttribute("d", "M " + pts);
      }

      if (refs.editorStage) {
        refs.editorStage.classList.toggle("is-tile-left", state.windowLayout === "left");
        refs.editorStage.classList.toggle("is-tile-right", state.windowLayout === "right");
      }

      if (refs.searchOverlay) {
        refs.searchOverlay.hidden = !state.searchConsoleOpen;
      }

      const trackX = 16;
      const trackW = 528;
      if (refs.timelineClips) {
        const palette = {
          blue: { fill: "#28508c", stroke: "#5c9dff" },
          teal: { fill: "#1e5b68", stroke: "#4fd1c5" },
          indigo: { fill: "#3c3f87", stroke: "#8d93ff" }
        };
        let html = "";
        state.clips.forEach(function (clip) {
          const x = trackX + (clip.start / DURATION_SEC) * trackW;
          const w = Math.max(8, ((clip.end - clip.start) / DURATION_SEC) * trackW - 2);
          const col = palette[clip.hue] || palette.blue;
          html +=
            '<g><rect x="' +
            x.toFixed(1) +
            '" y="26" width="' +
            w.toFixed(1) +
            '" height="34" rx="5" fill="' +
            col.fill +
            '" stroke="' +
            col.stroke +
            '" stroke-width="1.2"/>';
          if (w > 44) {
            html +=
              '<text x="' +
              (x + 7).toFixed(1) +
              '" y="47" fill="#eef4ff" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">' +
              escapeHtml(clip.label) +
              "</text>";
          }
          html += "</g>";
        });
        refs.timelineClips.innerHTML = html;
      }

      if (refs.timelineMarkers) {
        let mHtml = "";
        state.markers.forEach(function (m) {
          const mx = trackX + (m / DURATION_SEC) * trackW;
          mHtml +=
            '<polygon points="' +
            mx.toFixed(1) +
            ",22 " +
            (mx - 4.5).toFixed(1) +
            ",13 " +
            (mx + 4.5).toFixed(1) +
            ',13" fill="#f0ad4e"/>';
        });
        refs.timelineMarkers.innerHTML = mHtml;
      }

      if (refs.timelineAudioBar) {
        const effectiveMuted = state.dawMute || state.sysMute;
        const dbNorm = (state.faderDB - DAW_MIN_DB) / (DAW_MAX_DB - DAW_MIN_DB);
        const volNorm = state.sysVolume / 100;
        const level = effectiveMuted ? 0.04 : Math.max(0.08, Math.min(1, dbNorm * 0.7 + volNorm * 0.3));
        refs.timelineAudioBar.setAttribute("width", (trackW * level).toFixed(1));
        refs.timelineAudioBar.setAttribute(
          "fill",
          effectiveMuted ? "#4a5568" : state.dawSolo ? "#f0ad4e" : "#34b374"
        );
      }

      if (refs.timelinePlayhead) {
        const px = trackX + (state.playhead / DURATION_SEC) * trackW;
        refs.timelinePlayhead.setAttribute("transform", "translate(" + px.toFixed(1) + ", 0)");
      }
      if (refs.timelineArea) {
        refs.timelineArea.setAttribute("aria-valuenow", state.playhead.toFixed(2));
        refs.timelineArea.setAttribute("aria-valuetext", formatTimecode(state.playhead));
      }

      if (refs.timelineClipCount) {
        refs.timelineClipCount.textContent =
          state.clips.length + " clip" + (state.clips.length === 1 ? "" : "s") +
          " · " + state.markers.length + " marker" + (state.markers.length === 1 ? "" : "s");
      }

      if (refs.timelineBadges) {
        const tags = [];
        tags.push(
          '<span class="cp-tl-tag' +
            (state.snapping ? " is-on" : "") +
            '">SNAP ' +
            (state.snapping ? "ON" : "OFF") +
            "</span>"
        );
        if (state.scopes) tags.push('<span class="cp-tl-tag is-on">SCOPES</span>');
        if (state.dawMute) tags.push('<span class="cp-tl-tag is-warn">MUTE</span>');
        if (state.dawSolo) tags.push('<span class="cp-tl-tag is-warn">SOLO</span>');
        if (state.dawRecordArm) tags.push('<span class="cp-tl-tag is-danger">ARM</span>');
        if (state.windowLayout !== "full") {
          tags.push('<span class="cp-tl-tag is-on">TILE ' + state.windowLayout.toUpperCase() + "</span>");
        }
        refs.timelineBadges.innerHTML = tags.join("");
      }
    }

    function renderAll() {
      if (disposed || !root.isConnected) return;
      refs.appBtns.forEach(function (b) {
        const active = b.dataset.cpApp === state.activeApp;
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      renderDeck();
      renderMcpButtons();
      renderInspector();
      renderTimelineAndMonitor();
    }

    function setActiveTab(tabName) {
      if (state.micHoldActive && tabName !== "surface") {
        releaseMicHold("switched tab");
      }
      state.activeTab = tabName;
      refs.tabs.forEach(function (t) {
        const selected = t.dataset.cpTab === tabName;
        t.setAttribute("aria-selected", selected ? "true" : "false");
        t.tabIndex = selected ? 0 : -1;
      });
      if (refs.panelSurface) refs.panelSurface.hidden = tabName !== "surface";
      if (refs.panelMcp) refs.panelMcp.hidden = tabName !== "mcp";
    }

    refs.tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        setActiveTab(tab.dataset.cpTab);
      }, { signal: signal });
      tab.addEventListener("keydown", function (e) {
        let nextIdx = null;
        if (e.key === "ArrowRight") nextIdx = (idx + 1) % refs.tabs.length;
        else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + refs.tabs.length) % refs.tabs.length;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = refs.tabs.length - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          refs.tabs[nextIdx].focus();
          setActiveTab(refs.tabs[nextIdx].dataset.cpTab);
        }
      }, { signal: signal });
    });

    refs.appBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextApp = btn.dataset.cpApp;
        if (!BANKS[nextApp] || nextApp === state.activeApp) return;
        if (state.micHoldActive) releaseMicHold("switched bank");
        state.activeApp = nextApp;
        state.selectedAction = BANKS[nextApp].buttons[0];
        announce(
          "Switched active app to " +
            BANKS[nextApp].appName +
            " — button bank updated automatically."
        );
        renderAll();
      }, { signal: signal });
    });

    if (refs.dialEl) {
      let dragging = false;
      let startX = 0;
      let startY = 0;
      let startVal = 0;
      let undoCaptured = false;

      refs.dialEl.addEventListener("pointerdown", function (e) {
        dragging = true;
        undoCaptured = false;
        startX = e.clientX;
        startY = e.clientY;
        startVal = getDialValue();
        try { refs.dialEl.setPointerCapture(e.pointerId); } catch (_) {}
        refs.dialEl.focus();
      }, { signal: signal });

      refs.dialEl.addEventListener("pointermove", function (e) {
        if (!dragging) return;
        const d = BANKS[state.activeApp].dial;
        const dx = e.clientX - startX;
        const dy = startY - e.clientY;
        const deltaPx = dx + dy;
        const range = d.max - d.min;
        const next = startVal + (deltaPx / 150) * range;
        const shouldRecord = !undoCaptured && state.activeApp === "video";
        const out = setDialValue(next, "surface", shouldRecord);
        if (out.changed && shouldRecord) undoCaptured = true;
      }, { signal: signal });

      function endDrag() {
        dragging = false;
      }
      refs.dialEl.addEventListener("pointerup", endDrag, { signal: signal });
      refs.dialEl.addEventListener("pointercancel", endDrag, { signal: signal });

      refs.dialEl.addEventListener("keydown", function (e) {
        const d = BANKS[state.activeApp].dial;
        const cur = getDialValue();
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          setDialValue(cur + d.step, "surface", state.activeApp === "video");
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          setDialValue(cur - d.step, "surface", state.activeApp === "video");
        } else if (e.key === "PageUp") {
          e.preventDefault();
          setDialValue(cur + d.largeStep, "surface", state.activeApp === "video");
        } else if (e.key === "PageDown") {
          e.preventDefault();
          setDialValue(cur - d.largeStep, "surface", state.activeApp === "video");
        } else if (e.key === "Home" || e.key === "0" || e.key === "Backspace") {
          e.preventDefault();
          resetDial("surface");
        } else if (e.key === "End") {
          e.preventDefault();
          setDialValue(d.max, "surface", state.activeApp === "video");
        }
      }, { signal: signal });
    }

    if (refs.dialDec) {
      refs.dialDec.addEventListener("click", function () {
        const d = BANKS[state.activeApp].dial;
        setDialValue(getDialValue() - d.step, "surface", state.activeApp === "video");
      }, { signal: signal });
    }

    if (refs.dialInc) {
      refs.dialInc.addEventListener("click", function () {
        const d = BANKS[state.activeApp].dial;
        setDialValue(getDialValue() + d.step, "surface", state.activeApp === "video");
      }, { signal: signal });
    }

    if (refs.dialReset) {
      refs.dialReset.addEventListener("click", function () {
        resetDial("surface");
      }, { signal: signal });
    }

    if (refs.timelineArea) {
      let scrubbing = false;
      function scrubToClientX(clientX) {
        const rect = refs.timelineArea.getBoundingClientRect();
        const padLeft = (16 / 560) * rect.width;
        const usableW = (528 / 560) * rect.width;
        const ratio = Math.max(0, Math.min(1, (clientX - rect.left - padLeft) / usableW));
        let nextTime = ratio * DURATION_SEC;
        if (state.snapping) {
          for (let i = 0; i < state.clips.length; i++) {
            const c = state.clips[i];
            if (Math.abs(nextTime - c.start) < 0.14) nextTime = c.start;
            if (Math.abs(nextTime - c.end) < 0.14) nextTime = c.end;
          }
        }
        state.playhead = Number(nextTime.toFixed(2));
        renderTimelineAndMonitor();
      }

      refs.timelineArea.addEventListener("pointerdown", function (e) {
        scrubbing = true;
        try { refs.timelineArea.setPointerCapture(e.pointerId); } catch (_) {}
        scrubToClientX(e.clientX);
      }, { signal: signal });
      refs.timelineArea.addEventListener("pointermove", function (e) {
        if (scrubbing) scrubToClientX(e.clientX);
      }, { signal: signal });
      refs.timelineArea.addEventListener("pointerup", function () {
        scrubbing = false;
      }, { signal: signal });
      refs.timelineArea.addEventListener("pointercancel", function () {
        scrubbing = false;
      }, { signal: signal });
      refs.timelineArea.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          state.playhead = Math.min(DURATION_SEC, Number((state.playhead + 0.25).toFixed(2)));
          renderTimelineAndMonitor();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          state.playhead = Math.max(0, Number((state.playhead - 0.25).toFixed(2)));
          renderTimelineAndMonitor();
        } else if (e.key === "Home") {
          e.preventDefault();
          state.playhead = 0;
          renderTimelineAndMonitor();
        } else if (e.key === "End") {
          e.preventDefault();
          state.playhead = DURATION_SEC;
          renderTimelineAndMonitor();
        }
      }, { signal: signal });
    }

    if (refs.mcpCopyBtn) {
      refs.mcpCopyBtn.addEventListener("click", function () {
        if (!state.lastLogJson || !navigator.clipboard) {
          announce("Trigger an MCP action first to copy its JSON request payload.");
          return;
        }
        navigator.clipboard
          .writeText(JSON.stringify(state.lastLogJson.request, null, 2))
          .then(function () {
            announce("Copied latest MCP action_execute JSON request to clipboard.");
          })
          .catch(function () {
            announce("Could not access clipboard in this browser context.");
          });
      }, { signal: signal });
    }

    if (refs.mcpClearBtn) {
      refs.mcpClearBtn.addEventListener("click", function () {
        if (refs.mcpLog) refs.mcpLog.innerHTML = "";
        state.lastLogJson = null;
        announce("Cleared MCP log.");
      }, { signal: signal });
    }

    if (refs.resetDemoBtn) {
      refs.resetDemoBtn.addEventListener("click", function () {
        state.playing = false;
        stopPlaybackTimers();
        state.playhead = 2.5;
        state.clips = createInitialClips();
        state.markers = [1.5, 6.2];
        state.gainEV = 0.0;
        state.faderDB = 0.0;
        state.sysVolume = 68;
        state.snapping = true;
        state.scopes = false;
        state.dawMute = false;
        state.dawSolo = false;
        state.dawRecordArm = false;
        state.searchConsoleOpen = false;
        state.windowLayout = "full";
        state.windowHistory = [];
        state.sysMute = false;
        activeMicPointers.clear();
        activeMicKeys.clear();
        state.micMute = false;
        state.micHoldActive = false;
        state.undoStack = [];
        announce("Sample timeline and controls reset.");
        renderAll();
      }, { signal: signal });
    }

    if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", function () {
        if (state.playing) startPlaybackTimers();
      }, { signal: signal });
    }

    window.addEventListener("blur", function () {
      if (state.micHoldActive) releaseMicHold("window lost focus");
    }, { signal: signal });

    if (refs.mcpLog) {
      refs.mcpLog.innerHTML = "";
      const seed = document.createElement("div");
      seed.className = "cp-log-entry cp-log-entry--response";
      seed.innerHTML =
        '<div class="cp-log-meta">MCP Session Ready · http://127.0.0.1:51626/mcp (Interactive Example)</div>' +
        '<pre class="cp-log-pre">' +
        highlightJson({
          protocolVersion: "2025-03-26",
          transport: "Streamable HTTP (127.0.0.1 loopback only)",
          tool: "action_execute",
          note: "Requests match real CommandPost v3 action_execute payloads; responses below are illustrative browser simulations."
        }) +
        "</pre>";
      refs.mcpLog.appendChild(seed);
    }

    setActiveTab("surface");
    renderAll();
  }

  function disposeAll() {
    Array.from(activeControllers).forEach(function (ctrl) {
      ctrl.dispose();
    });
  }

  function scanAndMount() {
    Array.from(activeControllers).forEach(function (ctrl) {
      if (!ctrl.root.isConnected) {
        ctrl.dispose();
      }
    });
    const roots = document.querySelectorAll("[data-cp-demo]");
    roots.forEach(function (root) {
      if (root.isConnected && !mountedRoots.has(root)) {
        initDemo(root);
      }
    });
  }

  if (window.__cpInteractiveDemoLoaded) {
    if (typeof window.__cpInteractiveDemoRescan === "function") {
      window.__cpInteractiveDemoRescan();
    }
    return;
  }
  window.__cpInteractiveDemoLoaded = true;
  window.__cpInteractiveDemoRescan = scanAndMount;
  window.__cpInteractiveDemoDisposeAll = disposeAll;

  let scanQueued = false;
  function scheduleScan() {
    if (scanQueued) return;
    scanQueued = true;
    queueMicrotask(function () {
      scanQueued = false;
      scanAndMount();
    });
  }

  if (typeof MutationObserver === "function") {
    const observer = new MutationObserver(function (mutations) {
      for (let i = 0; i < mutations.length; i++) {
        if (mutations[i].addedNodes.length > 0 || mutations[i].removedNodes.length > 0) {
          scheduleScan();
          break;
        }
      }
    });
    const target = document.documentElement || document;
    observer.observe(target, { childList: true, subtree: true });
  }

  document.addEventListener("DOMContentLoaded", scanAndMount);
  window.addEventListener("load", scanAndMount);
  window.addEventListener("pageshow", scanAndMount);
  window.addEventListener("pagehide", disposeAll);
  document.addEventListener("turbo:load", scanAndMount);
  document.addEventListener("turbo:render", scanAndMount);
  document.addEventListener("turbo:before-cache", disposeAll);
  document.addEventListener("turbo:before-render", disposeAll);

  if (document.readyState !== "loading") {
    scanAndMount();
  }
})();
