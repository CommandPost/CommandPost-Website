/* CommandPost v3 Interactive Browser Demo
 * 100% original, self-contained, zero cookies, zero trackers, zero external runtime dependencies.
 * Every Action ID below is verified against CommandPost v3 documentation.
 */
(function () {
  "use strict";

  const DURATION_SEC = 12.0;
  const FPS = 24;
  const MIN_CLIP_SEC = 0.45;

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
      docsUrl: "/commandpost-v3/integrations/#video-editing-colour-audio-post",
      docsLabel: "Video Editing & Colour Integrations",
      dial: {
        title: "Colour / Gain Dial",
        actionID: "fcp.color.wheels.global.brightness.adjust",
        resetActionID: "fcp.color.wheels.global.brightness.reset",
        min: -1.0,
        max: 1.0,
        step: 0.05,
        largeStep: 0.2,
        neutral: 0.0,
        helperRequired: true,
        docsUrl: "/commandpost-v3/integrations/#video-editing-colour-audio-post",
        docsLabel: "Colour Wheel & Inspector Docs",
        description: "Adjusts global exposure / gain on the neutral sample grade using the same continuous dial binding as physical encoders.",
        format: function (v) {
          const sign = v > 0 ? "+" : "";
          return sign + v.toFixed(2) + " EV";
        }
      },
      buttons: [
        {
          key: "play",
          label: "Play / Pause",
          icon: "play",
          actionID: "fcp.command.PlayPause",
          helperRequired: true,
          docsUrl: "/commandpost-v3/integrations/#video-editing-colour-audio-post",
          docsLabel: "Final Cut Pro Integration",
          description: "Toggles timeline playback and playhead motion."
        },
        {
          key: "blade",
          label: "Blade / Cut",
          icon: "blade",
          actionID: "fcp.command.Blade",
          helperRequired: true,
          docsUrl: "/commandpost-v3/integrations/#video-editing-colour-audio-post",
          docsLabel: "Final Cut Pro Commands",
          description: "Splits the sample clip directly at the current playhead timecode."
        },
        {
          key: "undo",
          label: "Undo",
          icon: "undo",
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
          actionID: "fcp.menu.mark.marker.add-marker-and-modify",
          helperRequired: true,
          docsUrl: "/commandpost-v3/integrations/#post-production-media-timeline-toolkits",
          docsLabel: "Markers & Timeline Toolkits",
          description: "Drops a timeline marker at the current playhead position."
        },
        {
          key: "snapping",
          label: "Snapping",
          icon: "snap",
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
          actionID: "fcp.menu.view.show-in-viewer.video-scopes",
          helperRequired: true,
          docsUrl: "/commandpost-v3/integrations/#post-production-media-timeline-toolkits",
          docsLabel: "A/V Output & Scopes",
          description: "Toggles the neutral luma waveform overlay in the preview monitor."
        }
      ]
    },
    daw: {
      id: "daw",
      appName: "Audio DAW",
      bankLabel: "DAW Bridge · Bank 1",
      docsUrl: "/commandpost-v3/integrations/#video-editing-colour-audio-post",
      docsLabel: "Audio Post & DAW Integrations",
      dial: {
        title: "Channel Fader",
        actionID: "daw.track.fader.adjust",
        resetActionID: "daw.track.fader.set",
        min: -24.0,
        max: 6.0,
        step: 1.0,
        largeStep: 3.0,
        neutral: 0.0,
        helperRequired: false,
        docsUrl: "/commandpost-v3/control-surfaces/#mac-inputs-midi-game-controllers",
        docsLabel: "MIDI & DAW Control Surfaces",
        description: "Adjusts the active audio track fader over the sandboxed DAW Bridge without vendor drivers.",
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
          actionID: "daw.transport.play",
          helperRequired: false,
          docsUrl: "/commandpost-v3/control-surfaces/#mac-inputs-midi-game-controllers",
          docsLabel: "DAW Transport Actions",
          description: "Starts or pauses DAW transport playback."
        },
        {
          key: "stop",
          label: "Stop & Return",
          icon: "stop",
          actionID: "daw.transport.stop",
          helperRequired: false,
          docsUrl: "/commandpost-v3/control-surfaces/#mac-inputs-midi-game-controllers",
          docsLabel: "DAW Transport Actions",
          description: "Stops playback and returns the playhead to the start of the cue."
        },
        {
          key: "marker",
          label: "Drop Cue",
          icon: "marker",
          actionID: "daw.transport.marker",
          helperRequired: false,
          docsUrl: "/commandpost-v3/integrations/#video-editing-colour-audio-post",
          docsLabel: "Audio Post Workflows",
          description: "Places a cue marker at the current playhead position."
        },
        {
          key: "mute",
          label: "Mute Track",
          icon: "mute",
          tone: "warn",
          actionID: "daw.track.mute.toggle",
          helperRequired: false,
          docsUrl: "/commandpost-v3/control-surfaces/#direct-hardware-control-surfaces",
          docsLabel: "Motorised Fader & Track Controls",
          description: "Toggles mute state on Track A1 with live button feedback."
        },
        {
          key: "solo",
          label: "Solo Track",
          icon: "solo",
          tone: "warn",
          actionID: "daw.track.solo.toggle",
          helperRequired: false,
          docsUrl: "/commandpost-v3/control-surfaces/#direct-hardware-control-surfaces",
          docsLabel: "Motorised Fader & Track Controls",
          description: "Isolates Track A1 for focused mix monitoring."
        },
        {
          key: "recordArm",
          label: "Record Arm",
          icon: "record",
          tone: "danger",
          actionID: "daw.track.record-arm.toggle",
          helperRequired: false,
          docsUrl: "/commandpost-v3/integrations/#video-editing-colour-audio-post",
          docsLabel: "Audio DAW Controls",
          description: "Toggles record-arm readiness on the selected audio strip."
        }
      ]
    },
    system: {
      id: "system",
      appName: "System",
      bankLabel: "macOS Utilities · Bank 1",
      docsUrl: "/commandpost-v3/integrations/#macos-automation-ai-protocols",
      docsLabel: "macOS Automation & Utilities",
      dial: {
        title: "System Volume",
        actionID: "mac.volume.adjust",
        resetActionID: "mac.volume.set",
        min: 0,
        max: 100,
        step: 4,
        largeStep: 12,
        neutral: 68,
        helperRequired: false,
        docsUrl: "/commandpost-v3/integrations/#macos-automation-ai-protocols",
        docsLabel: "Everyday Mac Utilities",
        description: "Adjusts macOS output volume directly from the sandboxed CoreAudio runtime.",
        format: function (v) {
          return Math.round(v) + "%";
        }
      },
      buttons: [
        {
          key: "play",
          label: "Media Play",
          icon: "play",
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
          actionID: "mac.window.tile",
          helperRequired: true,
          docsUrl: "/commandpost-v3/integrations/#macos-automation-ai-protocols",
          docsLabel: "Window Workspaces & Tiling",
          description: "Cycles window placement between Full, Left Half, and Right Half."
        },
        {
          key: "undoWindow",
          label: "Undo Window",
          icon: "undo",
          actionID: "mac.window.undo-move",
          helperRequired: true,
          docsUrl: "/commandpost-v3/integrations/#macos-automation-ai-protocols",
          docsLabel: "Undo Last Window Move",
          description: "Restores the previous window layout in one press."
        },
        {
          key: "sysMute",
          label: "Mute Output",
          icon: "mute",
          tone: "warn",
          actionID: "mac.volume.toggle-mute",
          helperRequired: false,
          docsUrl: "/commandpost-v3/integrations/#macos-automation-ai-protocols",
          docsLabel: "CoreAudio Volume Controls",
          description: "Mutes or unmutes Mac audio output inside the App Sandbox."
        },
        {
          key: "micMute",
          label: "Mute Mic",
          icon: "mic",
          tone: "danger",
          actionID: "mac.input-volume.hold-mute",
          helperRequired: false,
          docsUrl: "/commandpost-v3/integrations/#macos-automation-ai-protocols",
          docsLabel: "Hold to Mute Microphone",
          description: "Toggles Mac microphone mute status with lit-key feedback."
        }
      ]
    }
  };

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

  function highlightJson(obj) {
    const raw = JSON.stringify(obj, null, 2);
    const escaped = escapeHtml(raw);
    return escaped.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
      function (match) {
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            return '<span class="cp-json-k">' + match + "</span>";
          }
          return '<span class="cp-json-s">' + match + "</span>";
        }
        if (/true|false|null/.test(match)) {
          return '<span class="cp-json-b">' + match + "</span>";
        }
        return '<span class="cp-json-n">' + match + "</span>";
      }
    );
  }

  function initDemo(root) {
    if (!root || root.dataset.cpDemoInit === "1") return;
    root.dataset.cpDemoInit = "1";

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

    function announce(message) {
      state.toastText = message;
      if (refs.statusLine) refs.statusLine.textContent = message;
      if (refs.toastOverlay) refs.toastOverlay.textContent = message;
      if (refs.liveRegion) {
        refs.liveRegion.textContent = "";
        window.setTimeout(function () {
          if (refs.liveRegion) refs.liveRegion.textContent = message;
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

    function startPlaybackTimers() {
      stopPlaybackTimers();
      if (!state.playing) return;
      if (isReducedMotion()) {
        reducedTimer = window.setInterval(function () {
          if (!state.playing) {
            stopPlaybackTimers();
            return;
          }
          state.playhead = (state.playhead + 1.0) % DURATION_SEC;
          renderTimelineAndMonitor();
        }, 1000);
        return;
      }
      lastTick = performance.now();
      function tick(now) {
        if (!state.playing) return;
        const dt = Math.min(0.1, (now - lastTick) / 1000);
        lastTick = now;
        state.playhead += dt;
        if (state.playhead >= DURATION_SEC) {
          state.playhead = state.playhead % DURATION_SEC;
        }
        renderTimelineAndMonitor();
        rafId = window.requestAnimationFrame(tick);
      }
      rafId = window.requestAnimationFrame(tick);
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
        if (recordUndo) pushUndo("Gain " + d.format(state.gainEV));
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
      const prev = getDialValue();
      if (state.activeApp === "video" && prev !== d.neutral) {
        pushUndo("Gain " + d.format(prev));
        state.gainEV = d.neutral;
      } else if (state.activeApp === "daw") {
        state.faderDB = d.neutral;
      } else {
        state.sysVolume = d.neutral;
      }
      selectInspectorAction({
        label: "Reset " + d.title,
        actionID: d.resetActionID,
        helperRequired: d.helperRequired,
        docsUrl: d.docsUrl,
        docsLabel: d.docsLabel,
        description: "Resets " + d.title.toLowerCase() + " back to its neutral default (" + d.format(d.neutral) + ")."
      });
      const msg = d.title + " reset to " + d.format(d.neutral) + (source === "mcp" ? " via MCP" : "");
      announce(msg);
      renderAll();
      return {
        status: "succeeded",
        actionID: d.resetActionID,
        value: d.neutral,
        formatted: d.format(d.neutral)
      };
    }

    function executeAction(actionKey, source) {
      const bank = BANKS[state.activeApp];
      const btnDef = bank.buttons.find(function (b) {
        return b.key === actionKey;
      });
      if (!btnDef) return null;

      selectInspectorAction(btnDef);
      const via = source === "mcp" ? " via MCP" : "";
      let resultData = {
        status: "succeeded",
        actionID: btnDef.actionID,
        application: bank.appName,
        source: source === "mcp" ? "mcp" : "virtual-control-surface"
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
          if (state.activeApp === "video") {
            pushUndo("Marker at " + formatTimecode(mt));
          }
          if (!state.markers.some(function (m) { return Math.abs(m - mt) < 0.15; })) {
            state.markers.push(mt);
            state.markers.sort(function (a, b) { return a - b; });
          }
          resultData.state = {
            markerTimecode: formatTimecode(mt),
            markerCount: state.markers.length
          };
          announce("Added marker at " + formatTimecode(mt) + via);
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
          resultData.state = { track: "A1", muted: state.dawMute };
          announce("Track A1 " + (state.dawMute ? "muted" : "unmuted") + via);
          break;
        }
        case "solo": {
          state.dawSolo = !state.dawSolo;
          resultData.state = { track: "A1", solo: state.dawSolo };
          announce("Track A1 Solo " + (state.dawSolo ? "engaged" : "off") + via);
          break;
        }
        case "recordArm": {
          state.dawRecordArm = !state.dawRecordArm;
          resultData.state = { track: "A1", recordArmed: state.dawRecordArm };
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
          const order = ["full", "left", "right"];
          state.windowHistory.push(state.windowLayout);
          const nextIdx = (order.indexOf(state.windowLayout) + 1) % order.length;
          state.windowLayout = order[nextIdx];
          resultData.state = { layout: state.windowLayout };
          announce("Window tiled: " + state.windowLayout + via);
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
          state.micMute = !state.micMute;
          resultData.state = { microphoneMuted: state.micMute };
          announce("Mac microphone " + (state.micMute ? "muted" : "live") + via);
          break;
        }
        default:
          break;
      }

      renderAll();
      return resultData;
    }

    function appendMcpLog(requestPayload, responsePayload, isPending) {
      if (!refs.mcpLog) return;
      state.lastLogJson = { request: requestPayload, response: responsePayload };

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
        ' · POST /mcp</div><pre class="cp-log-pre">' +
        highlightJson(requestPayload) +
        "</pre>";

      const resDiv = document.createElement("div");
      resDiv.className = "cp-log-entry " + (isPending ? "cp-log-entry--pending" : "cp-log-entry--response");
      resDiv.innerHTML =
        '<div class="cp-log-meta">← CommandPost Response #' +
        responsePayload.id +
        (isPending ? " · On-Device Confirmation Required" : " · structuredContent.result") +
        '</div><pre class="cp-log-pre">' +
        highlightJson(responsePayload) +
        "</pre>";

      refs.mcpLog.appendChild(reqDiv);
      refs.mcpLog.appendChild(resDiv);
      refs.mcpLog.scrollTop = refs.mcpLog.scrollHeight;
    }

    function triggerMcpAction(actionID, params, runner) {
      state.rpcId += 1;
      const reqId = state.rpcId;
      const req = {
        jsonrpc: "2.0",
        id: reqId,
        method: "tools/call",
        params: {
          name: "action_execute",
          arguments: {
            call: {
              actionID: actionID,
              parameters: params || {}
            }
          }
        }
      };

      const outcome = runner();
      const res = {
        jsonrpc: "2.0",
        id: reqId,
        result: {
          isError: outcome && outcome.status === "unavailable",
          structuredContent: {
            result: outcome
          }
        }
      };
      appendMcpLog(req, res, outcome && outcome.status === "pending_confirmation");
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
          return state.micMute;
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

    function renderDeck() {
      const bank = BANKS[state.activeApp];
      if (refs.deckBankLabel) refs.deckBankLabel.textContent = bank.bankLabel;

      if (refs.keyGrid) {
        refs.keyGrid.innerHTML = "";
        bank.buttons.forEach(function (btnDef) {
          const btn = document.createElement("button");
          btn.type = "button";
          const active = isButtonActive(btnDef.key);
          const disabled = isButtonDisabled(btnDef.key);
          const toneClass = btnDef.tone ? " cp-key--" + btnDef.tone : "";
          btn.className = "cp-key" + toneClass;
          btn.disabled = disabled;
          btn.setAttribute("aria-pressed", active ? "true" : "false");
          btn.setAttribute(
            "aria-label",
            btnDef.label + " (" + btnDef.actionID + ")"
          );

          const iconMarkup =
            btnDef.key === "play" && state.playing
              ? ICONS.pause
              : ICONS[btnDef.icon] || ICONS.play;

          btn.innerHTML =
            '<span class="cp-key-top"><span class="cp-key-icon">' +
            iconMarkup +
            '</span><span class="cp-key-led" aria-hidden="true"></span></span>' +
            '<span class="cp-key-label">' +
            escapeHtml(btnDef.label) +
            "</span>" +
            '<span class="cp-key-id">' +
            escapeHtml(btnDef.actionID) +
            "</span>";

          btn.addEventListener("focus", function () {
            selectInspectorAction(btnDef);
          });
          btn.addEventListener("click", function () {
            executeAction(btnDef.key, "surface");
          });

          refs.keyGrid.appendChild(btn);
        });
      }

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

    function renderMcpButtons() {
      if (!refs.mcpActions) return;
      const bank = BANKS[state.activeApp];
      refs.mcpActions.innerHTML = "";

      bank.buttons.forEach(function (btnDef) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cp-mcp-trigger";
        btn.disabled = isButtonDisabled(btnDef.key);
        btn.innerHTML =
          '<span class="cp-mcp-trigger-title">action_execute · ' +
          escapeHtml(btnDef.label) +
          '</span><span class="cp-mcp-trigger-id">' +
          escapeHtml(btnDef.actionID) +
          "</span>";
        btn.addEventListener("click", function () {
          triggerMcpAction(btnDef.actionID, {}, function () {
            return executeAction(btnDef.key, "mcp");
          });
        });
        refs.mcpActions.appendChild(btn);
      });

      // Dial +step and Reset via MCP
      const d = bank.dial;
      const stepBtn = document.createElement("button");
      stepBtn.type = "button";
      stepBtn.className = "cp-mcp-trigger";
      stepBtn.innerHTML =
        '<span class="cp-mcp-trigger-title">action_execute · ' +
        escapeHtml(d.title) +
        " (+" +
        d.largeStep +
        ')</span><span class="cp-mcp-trigger-id">' +
        escapeHtml(d.actionID) +
        "</span>";
      stepBtn.addEventListener("click", function () {
        const next = getDialValue() + d.largeStep;
        triggerMcpAction(
          d.actionID,
          { delta: d.largeStep },
          function () {
            const out = setDialValue(next, "mcp", state.activeApp === "video");
            return {
              status: out.changed ? "succeeded" : "clamped",
              actionID: d.actionID,
              value: out.value,
              formatted: d.format(out.value),
              source: "mcp"
            };
          }
        );
      });
      refs.mcpActions.appendChild(stepBtn);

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
        triggerMcpAction(d.resetActionID, {}, function () {
          const out = resetDial("mcp");
          out.source = "mcp";
          return out;
        });
      });
      refs.mcpActions.appendChild(resetBtn);

      // Sensitive action on-device confirmation example
      const safetyBtn = document.createElement("button");
      safetyBtn.type = "button";
      safetyBtn.className = "cp-mcp-trigger cp-mcp-trigger--safety";
      safetyBtn.innerHTML =
        '<span class="cp-mcp-trigger-title">Preview On-Device Safety Gate · Sensitive Action</span>' +
        '<span class="cp-mcp-trigger-id">mac.keyboard.type-text (waits for human Allow on Mac — never self-approved by AI)</span>';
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
          { text: "SCENE 12 TAKE 4", targetApplicationID: "com.apple.FinalCut" },
          function () {
            announce("Sensitive action paused: requires physical approval on the Mac.");
            return {
              status: "pending_confirmation",
              actionID: "mac.keyboard.type-text",
              confirmationRequiredOnMac: true,
              selfApprovalBlocked: true,
              detail: "Waiting for on-device human confirmation in the CommandPost pill."
            };
          }
        );
      });
      refs.mcpActions.appendChild(safetyBtn);
    }

    function renderTimelineAndMonitor() {
      const bank = BANKS[state.activeApp];
      if (refs.editorAppPill) refs.editorAppPill.textContent = bank.appName;
      if (refs.editorTc) refs.editorTc.textContent = formatTimecode(state.playhead);

      // Neutral grade visual shift on preview monitor
      const brightness = Math.max(0.42, Math.min(1.75, 1 + state.gainEV * 0.55));
      const contrast = 1 + state.gainEV * 0.14;
      if (refs.previewGradeGroup) {
        refs.previewGradeGroup.style.filter =
          "brightness(" + brightness.toFixed(2) + ") contrast(" + contrast.toFixed(2) + ")";
      }

      if (refs.previewHudGain) {
        if (state.activeApp === "video") {
          refs.previewHudGain.textContent =
            "GAIN " + BANKS.video.dial.format(state.gainEV);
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
        if (state.micMute) parts.push("MIC MUTED");
        refs.previewHudState.textContent = parts.join(" · ");
        refs.previewHudState.className =
          "cp-hud-pill" + (state.dawRecordArm || state.micMute ? " cp-hud-pill--rec" : "");
      }

      // Waveform scope overlay responds to Gain EV
      if (refs.previewScopesGroup) {
        refs.previewScopesGroup.setAttribute("opacity", state.scopes ? "0.92" : "0");
      }
      if (refs.previewScopePath) {
        const lift = -state.gainEV * 34;
        const pts = [
          [26, 134],
          [72, 118],
          [120, 102],
          [168, 88],
          [220, 96],
          [276, 76],
          [328, 106],
          [378, 122],
          [424, 92],
          [454, 128]
        ]
          .map(function (p) {
            const y = Math.max(24, Math.min(182, p[1] + lift));
            return p[0] + "," + y.toFixed(1);
          })
          .join(" L ");
        refs.previewScopePath.setAttribute("d", "M " + pts);
      }

      // Window tile preview
      if (refs.editorStage) {
        refs.editorStage.classList.toggle("is-tile-left", state.windowLayout === "left");
        refs.editorStage.classList.toggle("is-tile-right", state.windowLayout === "right");
      }

      // Search Console overlay
      if (refs.searchOverlay) {
        refs.searchOverlay.hidden = !state.searchConsoleOpen;
      }

      // Timeline clips SVG (viewBox 0 0 560 116; track x: 16..544 = width 528)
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

      // Timeline markers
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

      // Audio track meter width responds to faderDB & mute
      if (refs.timelineAudioBar) {
        const effectiveMuted = state.dawMute || state.sysMute;
        const dbNorm = (state.faderDB + 24) / 30;
        const volNorm = state.sysVolume / 100;
        const level = effectiveMuted ? 0.04 : Math.max(0.08, Math.min(1, dbNorm * 0.7 + volNorm * 0.3));
        refs.timelineAudioBar.setAttribute("width", (trackW * level).toFixed(1));
        refs.timelineAudioBar.setAttribute(
          "fill",
          effectiveMuted ? "#4a5568" : state.dawSolo ? "#f0ad4e" : "#34b374"
        );
      }

      // Playhead line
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
      state.activeTab = tabName;
      refs.tabs.forEach(function (t) {
        const selected = t.dataset.cpTab === tabName;
        t.setAttribute("aria-selected", selected ? "true" : "false");
        t.tabIndex = selected ? 0 : -1;
      });
      if (refs.panelSurface) refs.panelSurface.hidden = tabName !== "surface";
      if (refs.panelMcp) refs.panelMcp.hidden = tabName !== "mcp";
    }

    // Tab clicks & keyboard navigation (ArrowLeft / ArrowRight / Home / End)
    refs.tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        setActiveTab(tab.dataset.cpTab);
      });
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
      });
    });

    // App switcher clicks
    refs.appBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextApp = btn.dataset.cpApp;
        if (!BANKS[nextApp] || nextApp === state.activeApp) return;
        state.activeApp = nextApp;
        state.selectedAction = BANKS[nextApp].buttons[0];
        announce(
          "Switched active app to " +
            BANKS[nextApp].appName +
            " — button bank updated automatically."
        );
        renderAll();
      });
    });

    // Dial pointer drag & keyboard control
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
        refs.dialEl.setPointerCapture(e.pointerId);
        refs.dialEl.focus();
      });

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
      });

      function endDrag() {
        dragging = false;
      }
      refs.dialEl.addEventListener("pointerup", endDrag);
      refs.dialEl.addEventListener("pointercancel", endDrag);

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
      });
    }

    if (refs.dialDec) {
      refs.dialDec.addEventListener("click", function () {
        const d = BANKS[state.activeApp].dial;
        setDialValue(getDialValue() - d.step, "surface", state.activeApp === "video");
      });
    }

    if (refs.dialInc) {
      refs.dialInc.addEventListener("click", function () {
        const d = BANKS[state.activeApp].dial;
        setDialValue(getDialValue() + d.step, "surface", state.activeApp === "video");
      });
    }

    if (refs.dialReset) {
      refs.dialReset.addEventListener("click", function () {
        resetDial("surface");
      });
    }

    // Timeline scrubbing (pointer + keyboard)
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
        refs.timelineArea.setPointerCapture(e.pointerId);
        scrubToClientX(e.clientX);
      });
      refs.timelineArea.addEventListener("pointermove", function (e) {
        if (scrubbing) scrubToClientX(e.clientX);
      });
      refs.timelineArea.addEventListener("pointerup", function () {
        scrubbing = false;
      });
      refs.timelineArea.addEventListener("pointercancel", function () {
        scrubbing = false;
      });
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
      });
    }

    // MCP log utility buttons
    if (refs.mcpCopyBtn) {
      refs.mcpCopyBtn.addEventListener("click", function () {
        if (!state.lastLogJson || !navigator.clipboard) {
          announce("Trigger an MCP action first to copy its JSON payload.");
          return;
        }
        navigator.clipboard
          .writeText(JSON.stringify(state.lastLogJson, null, 2))
          .then(function () {
            announce("Copied latest MCP JSON request & response to clipboard.");
          })
          .catch(function () {
            announce("Could not access clipboard in this browser context.");
          });
      });
    }

    if (refs.mcpClearBtn) {
      refs.mcpClearBtn.addEventListener("click", function () {
        if (refs.mcpLog) refs.mcpLog.innerHTML = "";
        state.lastLogJson = null;
        announce("Cleared MCP log.");
      });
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
        state.micMute = false;
        state.undoStack = [];
        announce("Sample timeline and controls reset.");
        renderAll();
      });
    }

    // Seed an initial explanatory MCP log item
    if (refs.mcpLog) {
      const seed = document.createElement("div");
      seed.className = "cp-log-entry cp-log-entry--response";
      seed.innerHTML =
        '<div class="cp-log-meta">MCP Session Ready · http://127.0.0.1:51626/mcp (Interactive Example)</div>' +
        '<pre class="cp-log-pre">' +
        highlightJson({
          protocolVersion: "2025-03-26",
          transport: "Streamable HTTP (127.0.0.1 loopback only)",
          tool: "action_execute",
          hint: "Choose any action above to run the exact same CommandPost Action ID on the live editor."
        }) +
        "</pre>";
      refs.mcpLog.appendChild(seed);
    }

    setActiveTab("surface");
    renderAll();
  }

  function boot() {
    const roots = document.querySelectorAll("[data-cp-demo]");
    roots.forEach(initDemo);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
