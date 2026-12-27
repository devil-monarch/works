(() => {
  "use strict";

  window.STYLE_ENGINES = window.STYLE_ENGINES || [];

  const GL = () => window.MONARCH_GL || {
    disposeThree(sc, ren, txs = []) {
      try {
        (txs || []).forEach((t) => t && t.dispose());
        if (ren) { ren.dispose(); ren.forceContextLoss && ren.forceContextLoss(); }
      } catch (_e) {}
    },
    applyThemeAndHash() {}
  };

  function injectBatch1Styles() {
    if (document.getElementById("engines-c-styles")) return;
    const s = document.createElement("style");
    s.id = "engines-c-styles";
    s.textContent = `
      /* --- STYLE 12: DOT MATRIX REVEAL --- */
      .dm-wrap { position: fixed; inset: 0; background: #030306; overflow: hidden; touch-action: none; }
      .dm-canvas { position: fixed; inset: 0; z-index: 2; }
      .dm-top-copy {
        position: fixed; top: 88px; left: 50%; transform: translateX(-50%); z-index: 15;
        text-align: center; pointer-events: none; width: min(680px, 92vw);
      }
      .dm-kicker {
        font-family: "JetBrains Mono", monospace; font-size: 0.64rem; letter-spacing: 0.22em;
        color: #f0abfc; text-transform: uppercase;
      }
      .dm-title {
        font-family: "Space Grotesk", sans-serif; font-size: clamp(1.5rem, 3.6vw, 2.7rem);
        font-weight: 700; letter-spacing: -0.02em; margin-top: 4px; color: #fff;
        text-shadow: 0 6px 30px rgba(217, 70, 239, 0.35);
      }
      .dm-hud {
        position: fixed; left: 50%; bottom: 20px; transform: translateX(-50%); z-index: 22;
        width: min(760px, calc(100vw - 24px)); padding: 14px 18px; border-radius: 20px;
        background: rgba(8, 7, 16, 0.84); border: 1px solid rgba(232, 121, 249, 0.3);
        backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
        display: flex; flex-direction: column; gap: 10px;
      }
      .dm-hud-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
      .dm-scrubber-wrap { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 190px; font-family: "JetBrains Mono", monospace; font-size: 0.62rem; color: #c4b5fd; }
      .dm-scrubber { flex: 1; accent-color: #e879f9; cursor: pointer; }
      .dm-pills { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 2px; }
      .dm-pill {
        border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.05); color: #e2e8f0;
        padding: 5px 11px; border-radius: 999px; font-family: "JetBrains Mono", monospace;
        font-size: 0.62rem; white-space: nowrap; cursor: pointer; transition: all 0.16s ease;
      }
      .dm-pill.active, .dm-pill:hover { background: rgba(232,121,249,0.24); border-color: #e879f9; color: #fff; }

      /* --- STYLE 13: LIQUID DISTORTION --- */
      .ld-wrap { position: fixed; inset: 0; background: #e6e6e3; cursor: grab; overflow: hidden; touch-action: none; }
      .ld-wrap:active { cursor: grabbing; }
      .ld-canvas { position: fixed; inset: 0; z-index: 2; }
      .ld-hud {
        position: fixed; left: 26px; right: 26px; bottom: 22px; z-index: 20;
        display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap;
        pointer-events: none;
      }
      .ld-meta {
        pointer-events: auto; padding: 14px 18px; border-radius: 16px;
        background: rgba(255, 255, 255, 0.84); border: 1px solid rgba(12, 12, 14, 0.14);
        backdrop-filter: blur(14px); color: #09090b; max-width: 420px;
        box-shadow: 0 18px 45px rgba(0, 0, 0, 0.08);
      }
      .ld-actions {
        pointer-events: auto; display: flex; gap: 8px; align-items: center;
      }
      .ld-btn {
        padding: 10px 16px; border-radius: 999px; border: 1.5px solid #09090b;
        background: rgba(255, 255, 255, 0.86); color: #09090b;
        font-family: "JetBrains Mono", monospace; font-size: 0.68rem; font-weight: 700;
        cursor: pointer; transition: all 0.15s ease;
      }
      .ld-btn:hover, .ld-btn.solid { background: #09090b; color: #fff; }

      /* --- STYLE 14: PARTICLE MORPH GALLERY --- */
      .pm-wrap { position: fixed; inset: 0; background: #05060a; overflow: hidden; touch-action: none; }
      .pm-canvas { position: fixed; inset: 0; z-index: 2; cursor: crosshair; }
      .pm-exhibit-card {
        position: fixed; right: clamp(16px, 3.5vw, 44px); top: 50%; transform: translateY(-50%); z-index: 20;
        width: min(330px, calc(100vw - 32px)); padding: 22px; border-radius: 18px;
        background: rgba(9, 11, 18, 0.82); border: 1px solid rgba(255, 255, 255, 0.14);
        border-top: 1px solid rgba(103, 232, 249, 0.55);
        backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); color: #f8fafc;
        box-shadow: 0 30px 75px rgba(0, 0, 0, 0.72);
      }
      .pm-exhibit-kicker { font-family: "JetBrains Mono", monospace; font-size: 0.62rem; letter-spacing: 0.16em; color: #67e8f9; }
      .pm-exhibit-title { font-family: "Space Grotesk", sans-serif; font-size: 1.38rem; line-height: 1.15; margin: 8px 0 8px; }
      .pm-exhibit-desc { font-size: 0.8rem; color: #94a3b8; line-height: 1.55; margin-bottom: 16px; }
      .pm-exhibit-foot { display: flex; gap: 8px; flex-wrap: wrap; }
      .pm-btn {
        padding: 9px 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.2);
        background: rgba(255,255,255,0.06); color: #fff; font-family: "JetBrains Mono", monospace;
        font-size: 0.66rem; font-weight: 700; cursor: pointer;
      }
      .pm-btn.primary { background: #ffffff; color: #060810; border-color: #fff; flex: 1; }
      .pm-hint {
        position: fixed; left: 26px; bottom: 24px; z-index: 20;
        font-family: "JetBrains Mono", monospace; font-size: 0.64rem; letter-spacing: 0.14em;
        color: rgba(203, 213, 225, 0.72); pointer-events: none;
      }

      /* --- STYLE 15: RECORD WALL (VINYL GALLERY + TONEARM + OAK SHELF) --- */
      .rw-wrap {
        position: fixed; inset: 0; overflow: hidden;
        background:
          radial-gradient(ellipse at 50% 10%, rgba(255, 255, 255, 0.95) 0%, rgba(242, 240, 234, 0.88) 48%, #e4e1d8 100%);
        color: #141416; display: flex; flex-direction: column; justify-content: space-between;
      }
      .rw-stage {
        position: relative; flex: 1; display: flex; align-items: center; justify-content: center;
        padding: 92px 24px 16px; gap: clamp(24px, 5vw, 72px);
      }
      .rw-turntable {
        position: relative; width: min(360px, 68vw); aspect-ratio: 1 / 1;
        display: flex; align-items: center; justify-content: center;
      }
      /* Grooved Spinning Vinyl Disc sliding smoothly from behind sleeve */
      .rw-vinyl {
        position: absolute; width: 92%; height: 92%; border-radius: 50%;
        background:
          radial-gradient(circle at 50% 50%, #111 0%, #111 31%, transparent 31.5%),
          repeating-radial-gradient(circle at 50% 50%, #0d0d10 0px, #0d0d10 2px, #1c1d22 3px, #0d0d10 4px);
        box-shadow: 0 26px 60px rgba(0, 0, 0, 0.34), inset 0 0 0 1px rgba(255, 255, 255, 0.12);
        transform: translateX(0%) rotate(0deg);
        transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
        z-index: 2; display: flex; align-items: center; justify-content: center;
      }
      .rw-vinyl.ejected { transform: translateX(46%); }
      .rw-vinyl-sheen {
        position: absolute; inset: 0; border-radius: 50%; pointer-events: none;
        background: conic-gradient(from 35deg, transparent 0deg, rgba(255,255,255,0.16) 28deg, transparent 62deg, transparent 180deg, rgba(255,255,255,0.14) 210deg, transparent 245deg);
      }
      .rw-vinyl-spin {
        width: 100%; height: 100%; border-radius: 50%; position: relative;
        display: flex; align-items: center; justify-content: center;
        animation: rwSpin 3.6s linear infinite; animation-play-state: paused;
      }
      .rw-vinyl.playing .rw-vinyl-spin { animation-play-state: running; }
      @keyframes rwSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      .rw-vinyl-label {
        width: 34%; height: 34%; border-radius: 50%; padding: 8px;
        display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
        color: #fff; font-family: "JetBrains Mono", monospace; font-size: 0.5rem; font-weight: 700;
        position: relative; box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.25);
      }
      .rw-vinyl-label::after {
        content: ""; width: 10px; height: 10px; border-radius: 50%; background: #e8e5dc;
        position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
      }
      /* Square Album Sleeve Cover */
      .rw-sleeve {
        position: relative; z-index: 4; width: 100%; height: 100%; border-radius: 6px;
        overflow: hidden; cursor: pointer;
        box-shadow: -12px 26px 55px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(0, 0, 0, 0.14);
        transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .rw-sleeve:hover { transform: translateY(-4px) scale(1.015); }
      .rw-sleeve canvas { width: 100%; height: 100%; display: block; }
      /* Brushed Aluminum Wall-Mounted Tonearm */
      .rw-tonearm-pivot {
        position: absolute; right: -44%; top: 10%; z-index: 6;
        width: 46px; height: 46px; border-radius: 50%;
        background: radial-gradient(circle at 35% 35%, #ffffff, #a1a1aa 65%, #52525b);
        box-shadow: 0 10px 22px rgba(0, 0, 0, 0.22);
        pointer-events: none;
      }
      .rw-tonearm-rod {
        position: absolute; top: 22px; left: 20px; width: 6px; height: 215px;
        border-radius: 4px; transform-origin: top center;
        background: linear-gradient(90deg, #71717a, #f4f4f5 50%, #52525b);
        box-shadow: 4px 10px 16px rgba(0, 0, 0, 0.2);
        transform: rotate(4deg); transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .rw-tonearm-rod.engaged { transform: rotate(29deg); }
      .rw-tonearm-head {
        position: absolute; bottom: -10px; left: -6px; width: 18px; height: 28px;
        border-radius: 3px; background: #18181b; transform: rotate(18deg);
      }
      /* Track Info & Minimal Playback Strip */
      .rw-info {
        max-width: 340px; display: flex; flex-direction: column; gap: 12px; z-index: 10;
        margin-left: 72px;
      }
      .rw-progress-bar { width: 100%; height: 3px; background: rgba(20, 20, 22, 0.14); border-radius: 99px; overflow: hidden; }
      .rw-progress-fill { height: 100%; width: 0%; background: #141416; }
      .rw-ctrl-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
      .rw-btn {
        padding: 9px 16px; border-radius: 999px; border: 1.5px solid #141416;
        background: transparent; color: #141416; font-family: "JetBrains Mono", monospace;
        font-size: 0.68rem; font-weight: 700; cursor: pointer;
      }
      .rw-btn.solid { background: #141416; color: #f5f4f0; }

      /* Floating Wooden Record Shelf */
      .rw-shelf-zone {
        position: relative; padding: 14px 24px 20px; display: flex; flex-direction: column; align-items: center;
      }
      .rw-spines-row {
        display: flex; align-items: flex-end; justify-content: center; gap: 8px;
        max-width: 100%; overflow-x: auto; padding: 28px 18px 0;
      }
      .rw-spine {
        position: relative; width: 42px; height: 122px; border-radius: 3px 3px 0 0; border: none;
        cursor: pointer; flex-shrink: 0; color: #fff;
        display: flex; align-items: center; justify-content: center;
        box-shadow: -3px 0 8px rgba(0,0,0,0.22), inset 2px 0 0 rgba(255,255,255,0.22);
        transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
      }
      .rw-spine:hover { transform: translateY(-18px); }
      .rw-spine.active { transform: translateY(-26px); box-shadow: 0 18px 28px rgba(0, 0, 0, 0.32); }
      .rw-spine-text {
        writing-mode: vertical-rl; transform: rotate(180deg);
        font-family: "JetBrains Mono", monospace; font-size: 0.58rem; font-weight: 700;
        letter-spacing: 0.1em; white-space: nowrap; overflow: hidden; max-height: 104px;
      }
      .rw-oak-plank {
        width: min(740px, 94vw); height: 18px; border-radius: 3px;
        background: linear-gradient(180deg, #d2a679 0%, #b58352 62%, #8a5e34 100%);
        box-shadow: 0 18px 34px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 240, 220, 0.45);
      }

      /* --- STYLE 16: RIFT TRANSITION --- */
      .rf-wrap { position: fixed; inset: 0; background: #09090b; overflow: hidden; touch-action: none; cursor: pointer; }
      .rf-canvas { position: fixed; inset: 0; z-index: 2; }
      .rf-hud-top {
        position: fixed; top: 82px; left: 26px; right: 26px; z-index: 20;
        display: flex; justify-content: space-between; font-family: "JetBrains Mono", monospace;
        font-size: 0.65rem; letter-spacing: 0.16em; color: #fdba74; pointer-events: none;
      }
      .rf-hud-bot {
        position: fixed; left: 50%; bottom: 22px; transform: translateX(-50%); z-index: 20;
        width: min(720px, calc(100vw - 26px)); padding: 14px 18px; border-radius: 16px;
        background: rgba(12, 10, 10, 0.88); border: 1px solid rgba(251, 146, 60, 0.42);
        backdrop-filter: blur(14px); color: #fff;
        display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;
      }
      .rf-btn {
        padding: 8px 14px; border-radius: 999px; border: 1px solid rgba(251, 146, 60, 0.45);
        background: rgba(251, 146, 60, 0.14); color: #ffedd5;
        font-family: "JetBrains Mono", monospace; font-size: 0.66rem; font-weight: 700; cursor: pointer;
      }
      .rf-btn.solid { background: #f97316; border-color: #f97316; color: #09090b; }

      @media (max-width: 900px) {
        .pm-exhibit-card { top: auto; bottom: 18px; left: 50%; right: auto; transform: translateX(-50%); width: calc(100vw - 28px); }
        .pm-hint { display: none; }
        .rw-stage { flex-direction: column; gap: 18px; padding-top: 84px; }
        .rw-turntable { width: min(230px, 56vw); }
        .rw-tonearm-pivot { display: none; }
        .rw-info { margin-left: 0; align-items: center; text-align: center; }
        .rw-spine { width: 34px; height: 96px; }
      }
    `;
    document.head.appendChild(s);
  }
  injectBatch1Styles();

  /* Shared Vibrant Artwork Helper for Record Covers & Rift Slides */
  const COVER_PALETTES = [
    ["#0284c7", "#f59e0b", "#082f49"], ["#e11d48", "#facc15", "#4c0519"],
    ["#7e22ce", "#fb7185", "#2e1065"], ["#059669", "#38bdf8", "#064e3b"],
    ["#6d28d9", "#f472b6", "#1e1b4b"], ["#2563eb", "#34d399", "#172554"],
    ["#a21caf", "#38bdf8", "#4a044e"], ["#18181b", "#22d3ee", "#09090b"],
    ["#0891b2", "#f472b6", "#164e63"], ["#4f46e5", "#10b981", "#1e1b4b"],
    ["#d97706", "#38bdf8", "#451a03"], ["#db2777", "#fde047", "#500724"]
  ];

  function paintAlbumCover(canvas, item, idx) {
    const g = canvas.getContext("2d"), W = canvas.width, H = canvas.height;
    const [cA, cB, cDark] = COVER_PALETTES[idx % COVER_PALETTES.length];
    const grad = g.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, cDark); grad.addColorStop(0.65, cA); grad.addColorStop(1, cDark);
    g.fillStyle = grad; g.fillRect(0, 0, W, H);

    // Bold mid-century / editorial geometric sleeve art
    g.save();
    g.fillStyle = cB; g.globalAlpha = 0.92;
    if (idx % 3 === 0) {
      g.beginPath(); g.arc(W * 0.68, H * 0.36, W * 0.28, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#fff"; g.lineWidth = 5; g.beginPath(); g.arc(W * 0.38, H * 0.56, W * 0.22, 0, Math.PI * 2); g.stroke();
    } else if (idx % 3 === 1) {
      for (let i = 0; i < 6; i++) {
        g.fillStyle = i % 2 === 0 ? cB : "rgba(255,255,255,0.22)";
        g.fillRect(W * 0.1 + i * (W * 0.13), H * 0.18 + (i % 3) * 28, W * 0.09, H * 0.38);
      }
    } else {
      g.beginPath(); g.moveTo(W * 0.18, H * 0.58); g.lineTo(W * 0.52, H * 0.12); g.lineTo(W * 0.86, H * 0.58); g.closePath(); g.fill();
      g.strokeStyle = "#fff"; g.lineWidth = 4; g.strokeRect(W * 0.12, H * 0.12, W * 0.76, H * 0.48);
    }
    g.restore();

    // Crisp Sleeve Typography
    g.fillStyle = "rgba(0,0,0,0.42)"; g.fillRect(0, H * 0.66, W, H * 0.34);
    g.fillStyle = "#ffffff"; g.textAlign = "left";
    g.font = `700 ${Math.round(W * 0.036)}px 'JetBrains Mono', monospace`;
    g.fillText(`SIDE A · ${String(idx + 1).padStart(2, "0")} // ${item.level}`, W * 0.07, H * 0.74);

    const shortT = item.title.split("—")[0].split("(")[0].trim();
    g.font = `800 ${Math.round(W * 0.082)}px 'Space Grotesk', sans-serif`;
    g.fillText(shortT.slice(0, 16), W * 0.07, H * 0.855);

    g.fillStyle = "rgba(255,255,255,0.78)";
    g.font = `600 ${Math.round(W * 0.032)}px 'JetBrains Mono', monospace`;
    g.fillText(item.tags.slice(0, 34), W * 0.07, H * 0.93);
  }

  /* ===========================================================================
     STYLE 12: DOT MATRIX REVEAL (LIVE 3D RENDER TARGET → HALFTONE DOT SHADER)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "dot-matrix-reveal",
    name: "Dot Matrix Reveal",
    tagline: "GPU Halftone Matrix Sharpening into 3D Metallic Emblem",
    theme: "dark",
    mount(host, api) {
      GL().applyThemeAndHash("dark", "dot-matrix-reveal");
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#e879f9", "#67e8f9");

      host.innerHTML = `
        <div class="dm-wrap" id="dmWrap">
          <div id="dmCanvas" class="dm-canvas"></div>
          <div class="dm-top-copy">
            <div class="dm-kicker" id="dmKicker">STYLE 12 // GPU DOT MATRIX REVEAL</div>
            <h1 class="dm-title" id="dmTitle">${ITEMS[0].title}</h1>
          </div>
          <div class="dm-hud">
            <div class="dm-hud-row">
              <div class="dm-scrubber-wrap">
                <span>DOTS</span>
                <input type="range" id="dmScrub" class="dm-scrubber" min="0" max="100" value="0" />
                <span id="dmPct">0% CRISP</span>
              </div>
              <div style="display:flex;gap:8px;">
                <button type="button" class="dm-pill" id="dmReplayBtn">↻ Replay</button>
                <button type="button" class="dm-pill active" id="dmLaunchBtn">Launch →</button>
              </div>
            </div>
            <div class="dm-pills" id="dmPills"></div>
          </div>
        </div>
      `;

      const canvasHost = host.querySelector("#dmCanvas");
      const scrub = host.querySelector("#dmScrub");
      const pctEl = host.querySelector("#dmPct");
      const titleEl = host.querySelector("#dmTitle");
      const kickerEl = host.querySelector("#dmKicker");
      const pillsWrap = host.querySelector("#dmPills");

      let activeIdx = 0, revealTarget = 1.0, revealCurr = 0.0, autoIntro = true;
      let mx = 0.5, my = 0.5, paused = false, rafId = null;

      let renderer, rt, scene3D, cam3D, emblemGroup, horizonMat, accentLight;
      let postScene, postCam, postMat;

      if (typeof THREE !== "undefined") {
        const W = window.innerWidth, H = window.innerHeight;
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
        renderer.setSize(W, H);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        rt = new THREE.WebGLRenderTarget(Math.floor(W * 0.9), Math.floor(H * 0.9), {
          minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter
        });

        // 1. Offscreen 3D Scene: Metallic Sculpted Monarch Prism + Glowing Magenta-Violet Horizon Arch
        scene3D = new THREE.Scene();
        scene3D.background = new THREE.Color(0x030307);
        cam3D = new THREE.PerspectiveCamera(42, W / H, 0.1, 80);
        cam3D.position.set(0, 0.25, 9.2);

        scene3D.add(new THREE.AmbientLight(0x8b5cf6, 0.7));
        const keyL = new THREE.DirectionalLight(0xffffff, 2.2); keyL.position.set(5, 8, 9); scene3D.add(keyL);
        accentLight = new THREE.PointLight(0xe879f9, 5.5, 32); accentLight.position.set(0, -3.5, 4.5); scene3D.add(accentLight);
        const cyanL = new THREE.PointLight(0x67e8f9, 3.8, 30); cyanL.position.set(-6, 5, 6); scene3D.add(cyanL);

        emblemGroup = new THREE.Group();
        emblemGroup.position.y = 0.45;
        scene3D.add(emblemGroup);

        const chromeMat = new THREE.MeshStandardMaterial({
          color: 0xe2e8f0, metalness: 0.95, roughness: 0.14, emissive: 0x3b0764, emissiveIntensity: 0.32
        });
        const coreMat = new THREE.MeshStandardMaterial({
          color: 0xf5d0fe, metalness: 0.85, roughness: 0.18, emissive: 0xd946ef, emissiveIntensity: 0.55
        });

        // Sculpted Futuristic Crown-Knot Emblem
        emblemGroup.add(new THREE.Mesh(new THREE.TorusKnotGeometry(1.38, 0.34, 140, 22, 2, 3), chromeMat));
        const outerHalo = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.055, 16, 80), coreMat);
        outerHalo.rotation.x = Math.PI * 0.34;
        emblemGroup.add(outerHalo);
        const innerOct = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), coreMat);
        emblemGroup.add(innerOct);

        // Glowing Horizon Curve (matching the magenta/violet arc at 00:02 in the video)
        horizonMat = new THREE.ShaderMaterial({
          uniforms: { uTime: { value: 0 }, uColA: { value: new THREE.Color(0xd946ef) }, uColB: { value: new THREE.Color(0x6366f1) } },
          vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
          fragmentShader: `
            uniform float uTime; uniform vec3 uColA, uColB; varying vec2 vUv;
            void main() {
              float dx = (vUv.x - 0.5) * 2.0;
              float arch = 0.46 - dx * dx * 0.38;
              float dist = abs(vUv.y - arch);
              float line = exp(-dist * dist * 160.0);
              float glow = exp(-dist * 7.5) * smoothstep(0.0, 0.55, vUv.y);
              vec3 col = mix(uColA, uColB, 0.5 + 0.5 * sin(dx * 2.5 + uTime)) * (glow * 0.95 + line * 1.9) + vec3(1.0) * line * 0.7;
              gl_FragColor = vec4(col, clamp(glow + line, 0.0, 1.0));
            }
          `,
          transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
        });
        const horizonPlane = new THREE.Mesh(new THREE.PlaneGeometry(18, 6.2), horizonMat);
        horizonPlane.position.set(0, -2.55, -2.2);
        scene3D.add(horizonPlane);

        // 2. Post-Processing GPU Halftone Dot-Matrix Shader
        postScene = new THREE.Scene();
        postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        postMat = new THREE.ShaderMaterial({
          uniforms: {
            tDiffuse:  { value: rt.texture },
            uRes:      { value: new THREE.Vector2(W, H) },
            uProgress: { value: 0.0 },
            uMouse:    { value: new THREE.Vector2(0.5, 0.5) },
            uTime:     { value: 0.0 }
          },
          vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }`,
          fragmentShader: `
            uniform sampler2D tDiffuse;
            uniform vec2 uRes, uMouse;
            uniform float uProgress, uTime;
            varying vec2 vUv;

            void main() {
              vec3 crisp = texture2D(tDiffuse, vUv).rgb;

              // Dynamic dot grid resolution sharpens as reveal progresses
              float cellPx = mix(15.0, 4.5, clamp(uProgress, 0.0, 1.0));
              vec2 grid = uRes / cellPx;
              vec2 cellUv = (floor(vUv * grid) + 0.5) / grid;
              vec2 local  = fract(vUv * grid) - 0.5;

              // Cursor local ripple magnifies nearby halftone dots
              vec2 dM = (vUv - uMouse) * vec2(uRes.x / uRes.y, 1.0);
              float hoverGlow = exp(-dot(dM, dM) * 26.0);

              vec3 sampled = texture2D(tDiffuse, cellUv).rgb;
              float lum = dot(sampled, vec3(0.299, 0.587, 0.114));

              // Bottom-to-top vertical dot curtain activation
              float wave = smoothstep(vUv.y - 0.18, vUv.y + 0.12, uProgress * 1.35 + 0.08);
              float dotR = clamp(sqrt(lum) * 0.56 + hoverGlow * 0.18, 0.04, 0.52) * wave;
              float dist = length(local);
              float circle = smoothstep(dotR, dotR - 0.09, dist);
              vec3 dotCol = (sampled * 1.45 + vec3(0.18, 0.08, 0.28) * hoverGlow) * circle;

              // Smooth blend from glowing halftone matrix -> crisp specular 3D metal
              float sharpen = smoothstep(0.58, 0.98, uProgress) * (1.0 - hoverGlow * 0.72);
              vec3 finalCol = mix(dotCol, crisp, sharpen);
              gl_FragColor = vec4(finalCol, 1.0);
            }
          `
        });
        postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat));
      }

      function selectItem(idx) {
        activeIdx = idx;
        const it = ITEMS[idx];
        titleEl.textContent = it.title;
        kickerEl.textContent = `STYLE 12 // DOT MATRIX · ${it.badge}`;
        host.querySelector("#dmLaunchBtn").textContent = it.cta;
        pillsWrap.querySelectorAll(".dm-pill").forEach((b, i) => b.classList.toggle("active", i === idx));
        if (horizonMat) {
          horizonMat.uniforms.uColA.value.setHex(it.spineB);
          horizonMat.uniforms.uColB.value.setHex(it.spineA);
        }
        if (accentLight) accentLight.color.setHex(it.spineB);
        api.setAccent(it.accentCss, "#" + it.spineB.toString(16).padStart(6, "0"));
        // Pulse dissolve -> crisp reveal on project switch
        revealCurr = 0.22; revealTarget = 1.0; autoIntro = true;
        api.SFX.tick(idx);
      }

      ITEMS.forEach((item, i) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "dm-pill" + (i === 0 ? " active" : "");
        b.textContent = item.title.split("—")[0].split("(")[0].trim();
        b.addEventListener("click", () => selectItem(i));
        pillsWrap.appendChild(b);
      });

      scrub.addEventListener("input", () => { autoIntro = false; revealTarget = Number(scrub.value) / 100; });
      host.querySelector("#dmReplayBtn").addEventListener("click", () => { revealCurr = 0; revealTarget = 1; autoIntro = true; api.SFX.swell(); });
      host.querySelector("#dmLaunchBtn").addEventListener("click", () => api.openItem(ITEMS[activeIdx]));

      const onWheel = (e) => {
        if (paused) return;
        autoIntro = false;
        revealTarget = Math.max(0.06, Math.min(1, revealTarget - e.deltaY * 0.0008));
      };
      const onMove = (e) => { mx = e.clientX / window.innerWidth; my = 1 - e.clientY / window.innerHeight; };
      const onTM = (e) => { if (e.touches[0]) { mx = e.touches[0].clientX / window.innerWidth; my = 1 - e.touches[0].clientY / window.innerHeight; } };
      const onResize = () => {
        if (!renderer || !cam3D || !postMat || !rt) return;
        const W = window.innerWidth, H = window.innerHeight;
        cam3D.aspect = W / H; cam3D.updateProjectionMatrix();
        renderer.setSize(W, H); rt.setSize(Math.floor(W * 0.9), Math.floor(H * 0.9));
        postMat.uniforms.uRes.value.set(W, H);
      };

      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("touchmove", onTM, { passive: true });
      window.addEventListener("resize", onResize);

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const t = ts * 0.001;
        revealCurr += (revealTarget - revealCurr) * (autoIntro ? 0.024 : 0.14);
        const pct = Math.round(revealCurr * 100);
        scrub.value = String(pct);
        pctEl.textContent = `${pct}% CRISP`;

        if (emblemGroup) {
          emblemGroup.rotation.y = t * 0.55 + (mx - 0.5) * 1.1;
          emblemGroup.rotation.x = Math.sin(t * 0.7) * 0.22 + (0.5 - my) * 0.65;
        }
        if (horizonMat) horizonMat.uniforms.uTime.value = t;
        if (postMat) {
          postMat.uniforms.uProgress.value = revealCurr;
          postMat.uniforms.uMouse.value.set(mx, my);
          postMat.uniforms.uTime.value = t;
        }
        if (renderer && rt && scene3D && cam3D && postScene && postCam) {
          renderer.setRenderTarget(rt);
          renderer.render(scene3D, cam3D);
          renderer.setRenderTarget(null);
          renderer.render(postScene, postCam);
        }
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          window.removeEventListener("wheel", onWheel);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("touchmove", onTM);
          window.removeEventListener("resize", onResize);
          if (rt) rt.dispose();
          GL().disposeThree(scene3D, null);
          GL().disposeThree(postScene, renderer);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 13: LIQUID DISTORTION (SWISS EDITORIAL POSTER + VISCOUS UV DRAG)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "liquid-distortion",
    name: "Liquid Distortion",
    tagline: "Viscous Fluid Stretch Across Portrait & Giant Type",
    theme: "light",
    mount(host, api) {
      GL().applyThemeAndHash("light", "liquid-distortion");
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#09090b", "#6366f1");

      host.innerHTML = `
        <div class="ld-wrap" id="ldWrap">
          <div id="ldCanvas" class="ld-canvas"></div>
          <div class="ld-hud">
            <div class="ld-meta">
              <div style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#52525b;" id="ldBadge"></div>
              <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.12rem;margin:3px 0;" id="ldTitle"></div>
              <div style="font-size:0.78rem;color:#3f3f46;line-height:1.45;" id="ldDesc"></div>
            </div>
            <div class="ld-actions">
              <button type="button" class="ld-btn" id="ldNextBtn">Cycle Work ↻</button>
              <button type="button" class="ld-btn solid" id="ldOpenBtn">Launch ↗</button>
            </div>
          </div>
        </div>
      `;

      const canvasHost = host.querySelector("#ldCanvas");
      let itemIdx = 0, paused = false, rafId = null;

      // Offscreen high-res Swiss Editorial Poster Canvas (compositing giant type + untouched me.jpeg)
      const posterCanvas = document.createElement("canvas");
      posterCanvas.width = 1600; posterCanvas.height = 1000;
      const pCtx = posterCanvas.getContext("2d");

      const photo = new Image();
      photo.crossOrigin = "anonymous";
      let photoLoaded = false;

      let scene, camera, renderer, mat, posterTex;

      function redrawEditorialPoster() {
        const W = 1600, H = 1000;
        const item = ITEMS[itemIdx];
        pCtx.fillStyle = "#e8e8e5";
        pCtx.fillRect(0, 0, W, H);

        // Subtle Swiss architectural guidelines
        pCtx.strokeStyle = "rgba(12,12,14,0.07)"; pCtx.lineWidth = 2;
        pCtx.strokeRect(48, 48, W - 96, H - 96);
        pCtx.beginPath(); pCtx.moveTo(W * 0.5, 48); pCtx.lineTo(W * 0.5, H - 48); pCtx.stroke();

        // Giant Bold Editorial Background Typography (matching 00:05–00:09!)
        pCtx.fillStyle = "#0a0a0c";
        pCtx.textAlign = "center";
        pCtx.font = "800 315px 'Anton', 'Space Grotesk', sans-serif";
        pCtx.fillText("AVINABA", W * 0.5, 375);
        pCtx.fillStyle = "rgba(10,10,12,0.14)";
        pCtx.fillText("MONARCH", W * 0.5, 765);

        // Centered Monochrome Studio Portrait Frame (untouched me.jpeg)
        const pw = 450, ph = 560, px = (W - pw) * 0.5, py = (H - ph) * 0.5 - 10;
        pCtx.save();
        pCtx.shadowColor = "rgba(0,0,0,0.22)"; pCtx.shadowBlur = 45; pCtx.shadowOffsetY = 22;
        pCtx.fillStyle = "#d4d4cf"; pCtx.fillRect(px, py, pw, ph);
        pCtx.restore();

        if (photoLoaded && photo.naturalWidth > 0) {
          pCtx.save();
          pCtx.beginPath(); pCtx.rect(px, py, pw, ph); pCtx.clip();
          const imgA = photo.naturalWidth / photo.naturalHeight, boxA = pw / ph;
          let dw, dh, dx, dy;
          if (boxA > imgA) { dw = pw; dh = pw / imgA; dx = px; dy = py + (ph - dh) * 0.16; }
          else { dh = ph; dw = ph * imgA; dx = px + (pw - dw) * 0.5; dy = py; }
          pCtx.drawImage(photo, dx, dy, dw, dh);
          pCtx.restore();
        }
        pCtx.strokeStyle = "rgba(10,10,12,0.2)"; pCtx.lineWidth = 2;
        pCtx.strokeRect(px, py, pw, ph);

        // Editorial Marginalia
        pCtx.fillStyle = "#18181b"; pCtx.textAlign = "left";
        pCtx.font = "700 20px 'JetBrains Mono', monospace";
        pCtx.fillText("KOLKATA // B.TECH CSE (AI & ML)", 82, 130);
        pCtx.fillText("DRAG OR SWEEP TO DISTORT SURFACE", 82, 162);

        pCtx.textAlign = "right";
        pCtx.fillText(`FEATURED // ${String(itemIdx + 1).padStart(2, "0")}/${ITEMS.length}`, W - 82, 130);
        pCtx.fillStyle = "#52525b";
        pCtx.fillText(item.title.split("—")[0].toUpperCase(), W - 82, 162);

        if (posterTex) posterTex.needsUpdate = true;
      }

      const TRAIL = 20;
      const impulses = Array.from({ length: TRAIL }, () => ({ x: 0.5, y: 0.5, vx: 0, vy: 0, life: 0 }));
      const impPos = Array.from({ length: TRAIL }, () => new THREE.Vector4(0.5, 0.5, 0, 0));
      let ptr = 0, lastNx = 0.5, lastNy = 0.5;

      function pushVelocity(cx, cy) {
        const nx = cx / window.innerWidth, ny = 1 - cy / window.innerHeight;
        const dx = nx - lastNx, dy = ny - lastNy;
        lastNx = nx; lastNy = ny;
        if (Math.hypot(dx, dy) < 0.001) return;
        impulses[ptr] = { x: nx, y: ny, vx: Math.max(-0.12, Math.min(0.12, dx * 2.4)), vy: Math.max(-0.12, Math.min(0.12, dy * 2.4)), life: 1.0 };
        ptr = (ptr + 1) % TRAIL;
      }

      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        redrawEditorialPoster();
        posterTex = new THREE.CanvasTexture(posterCanvas);
        posterTex.minFilter = THREE.LinearFilter;

        mat = new THREE.ShaderMaterial({
          uniforms: {
            uTex: { value: posterTex },
            uAspect: { value: window.innerWidth / window.innerHeight },
            uTexAspect: { value: 1600 / 1000 },
            uImp: { value: impPos },
            uTime: { value: 0 }
          },
          vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }`,
          fragmentShader: `
            uniform sampler2D uTex;
            uniform float uAspect, uTexAspect, uTime;
            uniform vec4 uImp[20];
            varying vec2 vUv;

            vec2 fitPoster(vec2 uv) {
              vec2 s = vec2(1.0);
              if (uAspect > uTexAspect) s.x = uTexAspect / uAspect;
              else s.y = uAspect / uTexAspect;
              return (uv - 0.5) / s + 0.5;
            }

            void main() {
              vec2 disp = vec2(0.0);
              float magSum = 0.0;
              for (int i = 0; i < 20; i++) {
                vec4 imp = uImp[i];
                float spd = length(imp.zw);
                if (spd > 0.0005) {
                  vec2 d = vUv - imp.xy;
                  d.x *= uAspect;
                  float dist2 = dot(d, d);
                  float w = exp(-dist2 * 24.0);
                  // Viscous drag + slight perpendicular swirl
                  vec2 swirl = vec2(-imp.w, imp.z) * 0.25 * sin(dist2 * 30.0 - uTime * 5.0);
                  disp += (imp.zw + swirl) * w * 1.65;
                  magSum += spd * w;
                }
              }

              vec2 warped = vUv - disp;
              vec2 pUv = fitPoster(warped);
              vec2 pUvR = fitPoster(warped + disp * 0.08);
              vec2 pUvB = fitPoster(warped - disp * 0.08);

              // Background fill outside poster aspect bounds matches exact #e8e8e5 canvas
              vec3 bg = vec3(0.91, 0.91, 0.898);
              float inB = step(0.0, pUv.x) * step(pUv.x, 1.0) * step(0.0, pUv.y) * step(pUv.y, 1.0);
              vec3 col;
              col.r = texture2D(uTex, clamp(pUvR, 0.001, 0.999)).r;
              col.g = texture2D(uTex, clamp(pUv,  0.001, 0.999)).g;
              col.b = texture2D(uTex, clamp(pUvB, 0.001, 0.999)).b;
              vec3 outC = mix(bg, col, inB);
              // Subtle liquid ridge specular highlight where drag is strongest
              outC += vec3(0.06) * clamp(magSum * 5.0, 0.0, 0.22);
              gl_FragColor = vec4(outC, 1.0);
            }
          `
        });
        scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));

        photo.onload = () => { photoLoaded = true; redrawEditorialPoster(); };
        photo.src = api.DATA.PORTRAIT;
      }

      function syncHud() {
        const it = ITEMS[itemIdx];
        host.querySelector("#ldBadge").textContent = `${String(itemIdx + 1).padStart(2, "0")}/${ITEMS.length} · ${it.badge}`;
        host.querySelector("#ldTitle").textContent = it.title;
        host.querySelector("#ldDesc").textContent = it.desc;
        host.querySelector("#ldOpenBtn").textContent = it.cta;
        redrawEditorialPoster();
      }
      syncHud();

      host.querySelector("#ldNextBtn").addEventListener("click", () => {
        itemIdx = (itemIdx + 1) % ITEMS.length; api.SFX.tick(itemIdx); syncHud();
      });
      host.querySelector("#ldOpenBtn").addEventListener("click", () => api.openItem(ITEMS[itemIdx]));

      const onMove = (e) => { if (!paused) pushVelocity(e.clientX, e.clientY); };
      const onTS = (e) => { if (!paused && e.touches[0]) { lastNx = e.touches[0].clientX / window.innerWidth; lastNy = 1 - e.touches[0].clientY / window.innerHeight; } };
      const onTM = (e) => { if (!paused && e.touches[0]) pushVelocity(e.touches[0].clientX, e.touches[0].clientY); };
      const onResize = () => { if (!renderer || !mat) return; renderer.setSize(window.innerWidth, window.innerHeight); mat.uniforms.uAspect.value = window.innerWidth / window.innerHeight; };

      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("touchstart", onTS, { passive: true });
      window.addEventListener("touchmove", onTM, { passive: true });
      window.addEventListener("resize", onResize);

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        for (let i = 0; i < TRAIL; i++) {
          const im = impulses[i];
          im.x += im.vx * 0.12; im.y += im.vy * 0.12;
          im.vx *= 0.91; im.vy *= 0.91;
          impPos[i].set(im.x, im.y, im.vx, im.vy);
        }
        if (mat) mat.uniforms.uTime.value = ts * 0.001;
        if (renderer && scene && camera) renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("touchstart", onTS);
          window.removeEventListener("touchmove", onTM);
          window.removeEventListener("resize", onResize);
          GL().disposeThree(scene, renderer, [posterTex]);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 14: PARTICLE MORPH (DARK ARCHITECTURAL GALLERY + 6 SCULPTURES)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "particle-morph",
    name: "Particle Morph",
    tagline: "Dark Architectural Gallery — 24,000 Morphing Particles",
    theme: "dark",
    mount(host, api) {
      GL().applyThemeAndHash("dark", "particle-morph");
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#67e8f9", "#a855f7");

      host.innerHTML = `
        <div class="pm-wrap" id="pmWrap">
          <div id="pmCanvas" class="pm-canvas"></div>
          <div class="pm-hint">STYLE 14 // SCROLL OR CLICK NEXT TO MORPH GALLERY SCULPTURE</div>
          <aside class="pm-exhibit-card">
            <div class="pm-exhibit-kicker" id="pmKicker">EXHIBITION 01 / 12</div>
            <h2 class="pm-exhibit-title" id="pmTitle">${ITEMS[0].title}</h2>
            <p class="pm-exhibit-desc" id="pmDesc">${ITEMS[0].desc}</p>
            <div class="pm-exhibit-foot">
              <button type="button" class="pm-btn" id="pmPrev">←</button>
              <button type="button" class="pm-btn" id="pmNext">Morph →</button>
              <button type="button" class="pm-btn primary" id="pmOpen">${ITEMS[0].cta}</button>
            </div>
          </aside>
        </div>
      `;

      const canvasHost = host.querySelector("#pmCanvas");
      let idx = 0, burst = 0, burstVel = 0, morphT = 1.0, paused = false, rafId = null;
      let mx = 0, my = 0;

      let scene, camera, renderer, pGeo, pMat, spotLight;
      const COUNT = 22000;
      const SHAPES = [];

      // Precompute 6 distinct architectural 3D sculpture point clouds
      function buildGalleryShapes() {
        const make = (fn) => {
          const arr = new Float32Array(COUNT * 3);
          for (let i = 0; i < COUNT; i++) {
            const [x, y, z] = fn(i, COUNT);
            arr[i * 3] = x; arr[i * 3 + 1] = y; arr[i * 3 + 2] = z;
          }
          return arr;
        };
        // 0: Fluted Architectural Data Pillars (matches 00:10 video)
        SHAPES.push(make((i, n) => {
          const pillar = i % 5;
          const px = (pillar - 2) * 0.92;
          const pz = Math.sin(pillar * 1.4) * 0.65;
          const h = 2.6 + (pillar === 2 ? 1.4 : (pillar % 2) * 0.7);
          const a = Math.random() * Math.PI * 2, r = 0.24 + Math.random() * 0.08;
          return [px + Math.cos(a) * r, (Math.random() - 0.5) * h + 0.55, pz + Math.sin(a) * r];
        }));
        // 1: Sculpted Volumetric Toroid / Hypervisor Rings
        SHAPES.push(make((i, n) => {
          const ring = i % 3;
          const R = 1.65 - ring * 0.36, r = 0.28;
          const u = Math.random() * Math.PI * 2, v = Math.random() * Math.PI * 2;
          const x = (R + r * Math.cos(v)) * Math.cos(u), y = (R + r * Math.cos(v)) * Math.sin(u), z = r * Math.sin(v);
          if (ring === 1) return [x, z + 0.55, y];
          if (ring === 2) return [z, y + 0.55, x];
          return [x, y + 0.55, z];
        }));
        // 2: Geometric Crystal Pyramid / Monolith
        SHAPES.push(make((i, n) => {
          const t = Math.pow(Math.random(), 0.6);
          const edge = i % 4;
          const s = (1 - t) * 1.95;
          const side = (Math.random() - 0.5) * 2 * s;
          let x = 0, z = 0;
          if (edge === 0) { x = side; z = s; } else if (edge === 1) { x = side; z = -s; }
          else if (edge === 2) { x = s; z = side; } else { x = -s; z = side; }
          return [x + (Math.random() - 0.5) * 0.14, t * 3.4 - 1.15, z + (Math.random() - 0.5) * 0.14];
        }));
        // 3: Neural Brain Lattice Sphere
        SHAPES.push(make((i, n) => {
          const u = Math.random() * Math.PI * 2, v = Math.acos(2 * Math.random() - 1);
          const rad = 1.85 + Math.sin(u * 6) * Math.cos(v * 6) * 0.32;
          return [rad * Math.sin(v) * Math.cos(u), rad * Math.cos(v) + 0.55, rad * Math.sin(v) * Math.sin(u)];
        }));
        // 4: Möbius Wave Ribbon
        SHAPES.push(make((i, n) => {
          const u = (i / n) * Math.PI * 2, v = (Math.random() - 0.5) * 1.35;
          const x = (1.75 + v * Math.cos(u / 2)) * Math.cos(u);
          const y = (1.75 + v * Math.cos(u / 2)) * Math.sin(u) + 0.55;
          const z = v * Math.sin(u / 2) * 1.6;
          return [x, y, z];
        }));
        // 5: Floating Cube Matrix
        SHAPES.push(make((i, n) => {
          const g = Math.floor(Math.random() * 27);
          const gx = (g % 3 - 1) * 1.15, gy = (Math.floor(g / 3) % 3 - 1) * 1.15 + 0.55, gz = (Math.floor(g / 9) - 1) * 1.15;
          return [gx + (Math.random() - 0.5) * 0.58, gy + (Math.random() - 0.5) * 0.58, gz + (Math.random() - 0.5) * 0.58];
        }));
      }

      if (typeof THREE !== "undefined") {
        buildGalleryShapes();
        scene = new THREE.Scene();
        scene.background = new THREE.Color(0x05060a);
        scene.fog = new THREE.FogExp2(0x05060a, 0.048);

        camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 80);
        camera.position.set(-0.6, 0.8, 9.8);

        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0x334155, 0.75));
        spotLight = new THREE.PointLight(0x67e8f9, 3.8, 28);
        spotLight.position.set(0, 6.2, 2.5);
        scene.add(spotLight);

        // Brutalist Gallery Architecture: Fluted Side Columns, Floor & Overhead Light Canopy
        const wallMat = new THREE.MeshStandardMaterial({ color: 0x0b0d14, roughness: 0.78, metalness: 0.2 });
        const ribGeo = new THREE.BoxGeometry(0.42, 16, 0.65);
        for (let c = -6; c <= 6; c++) {
          const backRib = new THREE.Mesh(ribGeo, wallMat);
          backRib.position.set(c * 1.35, 1.5, -7.2);
          scene.add(backRib);
        }
        const floor = new THREE.Mesh(
          new THREE.PlaneGeometry(36, 36),
          new THREE.MeshStandardMaterial({ color: 0x07080d, roughness: 0.25, metalness: 0.65 })
        );
        floor.rotation.x = -Math.PI / 2; floor.position.y = -3.15; scene.add(floor);

        // Overhead Gridded Museum Skylight Canopy
        const canopyMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.16, wireframe: true });
        const canopy = new THREE.Mesh(new THREE.PlaneGeometry(10, 10, 6, 6), canopyMat);
        canopy.rotation.x = Math.PI / 2; canopy.position.set(0, 5.4, -0.5); scene.add(canopy);

        // Central Matte Black Exhibition Pedestal
        const ped = new THREE.Mesh(
          new THREE.BoxGeometry(2.8, 1.3, 2.8),
          new THREE.MeshStandardMaterial({ color: 0x0d0f17, roughness: 0.35, metalness: 0.45 })
        );
        ped.position.set(0, -2.5, 0); scene.add(ped);
        const pedRim = new THREE.Mesh(
          new THREE.RingGeometry(1.75, 1.82, 4),
          new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.42, side: THREE.DoubleSide })
        );
        pedRim.rotation.x = -Math.PI / 2; pedRim.rotation.z = Math.PI / 4; pedRim.position.set(0, -1.84, 0);
        scene.add(pedRim);

        // Morphing Particle Cloud
        pGeo = new THREE.BufferGeometry();
        const seeds = new Float32Array(COUNT * 3);
        for (let i = 0; i < COUNT * 3; i++) seeds[i] = (Math.random() - 0.5) * 2;
        pGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(SHAPES[0]), 3));
        pGeo.setAttribute("aTarget", new THREE.BufferAttribute(new Float32Array(SHAPES[0]), 3));
        pGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 3));

        pMat = new THREE.ShaderMaterial({
          uniforms: {
            uMorph: { value: 1.0 }, uBurst: { value: 0.0 }, uTime: { value: 0 },
            uMouse: { value: new THREE.Vector2(99, 99) },
            uColA: { value: new THREE.Color(0x67e8f9) }, uColB: { value: new THREE.Color(0xe879f9) }
          },
          vertexShader: `
            attribute vec3 aTarget, aSeed;
            uniform float uMorph, uBurst, uTime;
            uniform vec2 uMouse;
            varying float vHeat;
            void main() {
              float t = smoothstep(0.0, 1.0, uMorph);
              vec3 base = mix(position, aTarget, t);
              float ang = uTime * 0.28;
              float c = cos(ang), s = sin(ang);
              vec3 p = vec3(base.x * c - base.z * s, base.y, base.x * s + base.z * c);

              // Burst turbulence mid-morph + subtle cursor repel
              vec3 curl = vec3(sin(p.y * 2.1 + uTime * 2.5 + aSeed.x * 5.0), cos(p.z * 2.1 - uTime * 2.2 + aSeed.y * 5.0), sin(p.x * 2.1 + uTime * 2.4));
              float dM = distance(p.xy, uMouse);
              float hover = exp(-dM * dM * 0.45);
              p += (aSeed * 2.6 + curl * 1.4) * uBurst + normalize(vec3(p.xy - uMouse, 0.2) + vec3(0.001)) * hover * 0.9;

              vHeat = clamp(uBurst * 1.3 + hover * 0.85, 0.0, 1.0);
              vec4 mv = modelViewMatrix * vec4(p, 1.0);
              gl_PointSize = clamp((17.0 + vHeat * 14.0) / -mv.z, 1.4, 4.8);
              gl_Position = projectionMatrix * mv;
            }
          `,
          fragmentShader: `
            uniform vec3 uColA, uColB; varying float vHeat;
            void main() {
              float d = length(gl_PointCoord - vec2(0.5));
              if (d > 0.5) discard;
              float soft = smoothstep(0.5, 0.08, d);
              vec3 col = mix(vec3(0.86, 0.92, 1.0), mix(uColA, uColB, vHeat), 0.35 + vHeat * 0.65);
              gl_FragColor = vec4(col, soft * 0.9);
            }
          `,
          transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
        });
        scene.add(new THREE.Points(pGeo, pMat));
      }

      let lastMorphTs = 0;
      function morphTo(nextIdx) {
        const now = performance.now(); if (now - lastMorphTs < 240) return;
        lastMorphTs = now;
        const prevShape = SHAPES[idx % SHAPES.length];
        idx = (nextIdx + ITEMS.length) % ITEMS.length;
        const nextShape = SHAPES[idx % SHAPES.length];
        const it = ITEMS[idx];

        if (pGeo) {
          pGeo.attributes.position.array.set(prevShape); pGeo.attributes.position.needsUpdate = true;
          pGeo.attributes.aTarget.array.set(nextShape); pGeo.attributes.aTarget.needsUpdate = true;
        }
        morphT = 0.0; burstVel = 0.26;
        if (pMat) { pMat.uniforms.uColA.value.setHex(it.spineA); pMat.uniforms.uColB.value.setHex(it.spineB); }
        if (spotLight) spotLight.color.setHex(it.spineA);
        api.setAccent(it.accentCss, "#" + it.spineB.toString(16).padStart(6, "0"));
        api.SFX.tick(idx);

        host.querySelector("#pmKicker").textContent = `EXHIBITION ${String(idx + 1).padStart(2, "0")} / ${ITEMS.length} · ${it.level}`;
        host.querySelector("#pmTitle").textContent = it.title;
        host.querySelector("#pmDesc").textContent = it.desc;
        host.querySelector("#pmOpen").textContent = it.cta;
      }

      host.querySelector("#pmPrev").addEventListener("click", () => morphTo(idx - 1));
      host.querySelector("#pmNext").addEventListener("click", () => morphTo(idx + 1));
      host.querySelector("#pmOpen").addEventListener("click", () => api.openItem(ITEMS[idx]));

      const onWheel = (e) => { if (!paused && Math.abs(e.deltaY) >= 14) morphTo(idx + (e.deltaY > 0 ? 1 : -1)); };
      const onMove = (e) => { mx = (e.clientX / window.innerWidth) * 2 - 1; my = -(e.clientY / window.innerHeight) * 2 + 1; };
      const onTM = (e) => { if (e.touches[0]) { mx = (e.touches[0].clientX / window.innerWidth) * 2 - 1; my = -(e.touches[0].clientY / window.innerHeight) * 2 + 1; } };
      const onResize = () => { if (!camera || !renderer) return; camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); };

      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("touchmove", onTM, { passive: true });
      window.addEventListener("resize", onResize);

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        morphT = Math.min(1, morphT + 0.028);
        burst += burstVel; burstVel += (0 - burst) * 0.055; burstVel *= 0.84;
        if (burst < 0) { burst = 0; burstVel = 0; }
        if (pMat) {
          pMat.uniforms.uTime.value = ts * 0.001;
          pMat.uniforms.uMorph.value = morphT;
          pMat.uniforms.uBurst.value = Math.min(1.4, burst);
          pMat.uniforms.uMouse.value.set(mx * 4.5, my * 3.2);
        }
        if (camera) {
          camera.position.x += (-0.6 + mx * 0.8 - camera.position.x) * 0.04;
          camera.position.y += (0.8 + my * 0.45 - camera.position.y) * 0.04;
          camera.lookAt(0, 0.2, 0);
        }
        if (renderer && scene && camera) renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          window.removeEventListener("wheel", onWheel);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("touchmove", onTM);
          window.removeEventListener("resize", onResize);
          GL().disposeThree(scene, renderer);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 15: RECORD WALL (GALLERY VINYL SLEEVE + SPINNING DISC + TONEARM)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "record-wall",
    name: "Record Wall",
    tagline: "Interactive Vinyl Shelf, Spinning Disc & Tonearm",
    theme: "light",
    mount(host, api) {
      GL().applyThemeAndHash("light", "record-wall");
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#141416", "#e11d48");

      host.innerHTML = `
        <div class="rw-wrap">
          <div class="rw-stage">
            <div class="rw-turntable">
              <div class="rw-vinyl ejected playing" id="rwVinyl">
                <div class="rw-vinyl-spin">
                  <div class="rw-vinyl-sheen"></div>
                  <div class="rw-vinyl-label" id="rwVinylLabel" style="background:#0284c7;">
                    <span style="margin-bottom:26px;">SIDE A</span>
                    <span id="rwLabelCode">01</span>
                  </div>
                </div>
              </div>
              <div class="rw-sleeve" id="rwSleeve" title="Click sleeve to open project">
                <canvas id="rwCoverCanvas" width="600" height="600"></canvas>
              </div>
              <div class="rw-tonearm-pivot">
                <div class="rw-tonearm-rod engaged" id="rwArm"><div class="rw-tonearm-head"></div></div>
              </div>
            </div>

            <div class="rw-info">
              <div style="font-family:'JetBrains Mono',monospace;font-size:0.64rem;letter-spacing:0.14em;color:#52525b;" id="rwBadge">RECORD 01 / 12</div>
              <h2 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(1.45rem,3vw,2.15rem);line-height:1.1;" id="rwTitle">${ITEMS[0].title}</h2>
              <p style="font-size:0.84rem;color:#3f3f46;line-height:1.58;" id="rwDesc">${ITEMS[0].desc}</p>
              <div class="rw-progress-bar"><div class="rw-progress-fill" id="rwProg"></div></div>
              <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#71717a;">
                <span id="rwClock">00:00</span><span>33⅓ RPM · STEREO</span><span>03:42</span>
              </div>
              <div class="rw-ctrl-row">
                <button type="button" class="rw-btn" id="rwPlayBtn">⏸ Pause Disc</button>
                <button type="button" class="rw-btn solid" id="rwOpenBtn">${ITEMS[0].cta}</button>
              </div>
            </div>
          </div>

          <div class="rw-shelf-zone">
            <div class="rw-spines-row" id="rwSpines"></div>
            <div class="rw-oak-plank"></div>
          </div>
        </div>
      `;

      const vinyl = host.querySelector("#rwVinyl");
      const arm = host.querySelector("#rwArm");
      const coverCanvas = host.querySelector("#rwCoverCanvas");
      const vinylLabel = host.querySelector("#rwVinylLabel");
      const labelCode = host.querySelector("#rwLabelCode");
      const spinesRow = host.querySelector("#rwSpines");
      const progFill = host.querySelector("#rwProg");
      const clockEl = host.querySelector("#rwClock");
      const playBtn = host.querySelector("#rwPlayBtn");

      let currIdx = 0, playing = true, elapsed = 0, paused = false, rafId = null, swapTimer = null;

      function loadRecord(i, animateEject = true) {
        currIdx = i;
        const it = ITEMS[i];
        const [cA] = COVER_PALETTES[i % COVER_PALETTES.length];
        spinesRow.querySelectorAll(".rw-spine").forEach((sp, si) => sp.classList.toggle("active", si === i));

        host.querySelector("#rwBadge").textContent = `RECORD ${String(i + 1).padStart(2, "0")} / ${ITEMS.length} · ${it.badge}`;
        host.querySelector("#rwTitle").textContent = it.title;
        host.querySelector("#rwDesc").textContent = it.desc;
        host.querySelector("#rwOpenBtn").textContent = it.cta;
        labelCode.textContent = String(i + 1).padStart(2, "0");
        vinylLabel.style.background = cA;
        api.setAccent(cA, "#141416");

        clearTimeout(swapTimer);
        if (animateEject) {
          arm.classList.remove("engaged");
          vinyl.classList.remove("ejected");
          api.SFX.tick(i);
          swapTimer = setTimeout(() => {
            paintAlbumCover(coverCanvas, it, i);
            elapsed = 0;
            vinyl.classList.add("ejected");
            if (playing) { arm.classList.add("engaged"); vinyl.classList.add("playing"); api.SFX.swell(); }
          }, 320);
        } else {
          paintAlbumCover(coverCanvas, it, i);
        }
      }

      ITEMS.forEach((it, i) => {
        const [cA, , cDark] = COVER_PALETTES[i % COVER_PALETTES.length];
        const sp = document.createElement("button");
        sp.type = "button";
        sp.className = "rw-spine" + (i === 0 ? " active" : "");
        sp.style.background = `linear-gradient(180deg, ${cA}, ${cDark})`;
        sp.title = it.title;
        sp.innerHTML = `<span class="rw-spine-text">${String(i + 1).padStart(2, "0")} · ${it.title.split("—")[0].slice(0, 14).toUpperCase()}</span>`;
        sp.addEventListener("click", () => { if (i !== currIdx) loadRecord(i, true); });
        spinesRow.appendChild(sp);
      });

      playBtn.addEventListener("click", () => {
        playing = !playing;
        vinyl.classList.toggle("playing", playing);
        arm.classList.toggle("engaged", playing);
        playBtn.textContent = playing ? "⏸ Pause Disc" : "▶ Drop Needle";
        api.SFX.tick(playing ? 4 : 1);
      });

      host.querySelector("#rwSleeve").addEventListener("click", () => api.openItem(ITEMS[currIdx]));
      host.querySelector("#rwOpenBtn").addEventListener("click", () => api.openItem(ITEMS[currIdx]));

      loadRecord(0, false);

      let lastTs = performance.now();
      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        const dt = Math.min(0.1, (ts - lastTs) / 1000); lastTs = ts;
        if (paused || !playing) return;
        elapsed = (elapsed + dt) % 222;
        progFill.style.width = `${(elapsed / 222) * 100}%`;
        const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
        const ss = String(Math.floor(elapsed % 60)).padStart(2, "0");
        clockEl.textContent = `${mm}:${ss}`;
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          clearTimeout(swapTimer);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 16: RIFT TRANSITION (PIXEL-DITHERED AMBER SEAM COLLAPSE & TEAR OPEN)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "rift-transition",
    name: "Rift Transition",
    tagline: "Pixel-Dithered Amber Rift Collapsing & Tearing Open",
    theme: "dark",
    mount(host, api) {
      GL().applyThemeAndHash("dark", "rift-transition");
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#fb923c", "#fde68a");

      host.innerHTML = `
        <div class="rf-wrap" id="rfWrap">
          <div id="rfCanvas" class="rf-canvas"></div>
          <div class="rf-hud-top">
            <span id="rfTopLeft">RIFT // 01 OF ${ITEMS.length}</span>
            <span>SCROLL OR CLICK ARROWS TO TEAR THE SEAM</span>
          </div>
          <div class="rf-hud-bot">
            <div style="min-width:0;flex:1;">
              <div style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#fb923c;" id="rfBadge">${ITEMS[0].badge}</div>
              <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.1rem;" id="rfTitle">${ITEMS[0].title}</div>
            </div>
            <div style="display:flex;gap:8px;flex-shrink:0;">
              <button type="button" class="rf-btn" id="rfPrev">‹ Prev</button>
              <button type="button" class="rf-btn" id="rfNext">Tear Next ›</button>
              <button type="button" class="rf-btn solid" id="rfOpen">${ITEMS[0].cta}</button>
            </div>
          </div>
        </div>
      `;

      const canvasHost = host.querySelector("#rfCanvas");
      let currIdx = 0, targetIdx = 0, transP = 1.0, transitioning = false, paused = false, rafId = null;

      function createRiftSlideTexture(item, idx) {
        const c = document.createElement("canvas"); c.width = 1600; c.height = 960;
        const g = c.getContext("2d");
        const [cA, cB] = COVER_PALETTES[idx % COVER_PALETTES.length];

        g.fillStyle = "#0a0a0d"; g.fillRect(0, 0, 1600, 960);
        const rg = g.createRadialGradient(800, 460, 40, 800, 480, 680);
        rg.addColorStop(0, cA + "44"); rg.addColorStop(0.55, "#0d0d12"); rg.addColorStop(1, "#070709");
        g.fillStyle = rg; g.fillRect(0, 0, 1600, 960);

        // Brutalist editorial crosshair & framing lines
        g.strokeStyle = "rgba(255,255,255,0.09)"; g.lineWidth = 2;
        g.strokeRect(70, 120, 1460, 720);
        g.beginPath(); g.moveTo(70, 480); g.lineTo(1530, 480); g.stroke();

        // Big high-contrast slide typography
        g.textAlign = "center";
        g.fillStyle = cB;
        g.font = "700 26px 'JetBrains Mono', monospace";
        g.fillText(`${String(idx + 1).padStart(2, "0")} // ${item.badge} // ${item.level}`, 800, 290);

        g.fillStyle = "#ffffff";
        g.font = "800 112px 'Anton', 'Space Grotesk', sans-serif";
        const shortT = item.title.split("—")[0].split("(")[0].trim().toUpperCase();
        g.fillText(shortT.slice(0, 18), 800, 455);

        g.fillStyle = "#cbd5e1";
        g.font = "500 32px 'Plus Jakarta Sans', sans-serif";
        g.fillText(item.desc.slice(0, 58), 800, 575);
        if (item.desc.length > 58) g.fillText(item.desc.slice(58, 114), 800, 622);

        g.fillStyle = cA;
        g.font = "700 24px 'JetBrains Mono', monospace";
        g.fillText(item.tags, 800, 720);

        const tx = new THREE.CanvasTexture(c); tx.minFilter = THREE.LinearFilter; return tx;
      }

      let scene, camera, renderer, mat, textures = [];
      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        textures = ITEMS.map((it, i) => createRiftSlideTexture(it, i));

        mat = new THREE.ShaderMaterial({
          uniforms: {
            uTexFrom: { value: textures[0] },
            uTexTo:   { value: textures[0] },
            uProgress:{ value: 1.0 },
            uTime:    { value: 0 },
            uRes:     { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
          },
          vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }`,
          fragmentShader: `
            uniform sampler2D uTexFrom, uTexTo;
            uniform float uProgress, uTime;
            uniform vec2 uRes;
            varying vec2 vUv;

            float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

            void main() {
              // Quantized micro-pixel grid for authentic jagged glowing pixel rift (00:20-00:24)
              vec2 pixGrid = floor(uRes / 6.0);
              vec2 qUv = floor(vUv * pixGrid) / pixGrid;

              // Snaking organic vertical seam center
              float seamX = 0.5
                + sin(qUv.y * 8.5 + uTime * 1.4) * 0.045
                + sin(qUv.y * 21.0 - uTime * 2.1) * 0.018
                + (hash(vec2(qUv.y * 40.0, floor(uTime * 12.0))) - 0.5) * 0.012;

              float distX = abs(qUv.x - seamX);

              // Phase 1 (0 -> 0.5): current slide collapses inward into the vertical seam
              // Phase 2 (0.5 -> 1.0): next slide tears open horizontally out of the seam
              float p = clamp(uProgress, 0.0, 1.0);
              float openWidth;
              vec3 slideCol;
              if (p < 0.5) {
                float k = 1.0 - (p * 2.0); // 1 -> 0
                openWidth = k * k * 0.62;
                float pull = (1.0 - k) * 0.14 * sign(vUv.x - seamX);
                slideCol = texture2D(uTexFrom, clamp(vUv + vec2(pull, 0.0), 0.001, 0.999)).rgb;
              } else {
                float k = (p - 0.5) * 2.0; // 0 -> 1
                openWidth = (1.0 - pow(1.0 - k, 2.2)) * 0.62;
                float push = (1.0 - k) * 0.12 * sign(vUv.x - seamX);
                slideCol = texture2D(uTexTo, clamp(vUv - vec2(push, 0.0), 0.001, 0.999)).rgb;
              }

              // Pixel-dithered jagged edge mask around the opening boundary
              float dither = (hash(floor(vUv * pixGrid)) - 0.5) * 0.055;
              float edgeDist = distX - openWidth + dither;
              float visibleMask = 1.0 - smoothstep(-0.004, 0.006, edgeDist);

              // Molten amber-orange & incandescent white pixel crack border
              float activeFlare = sin(p * 3.14159);
              float crackGlow = exp(-abs(edgeDist) * (28.0 - activeFlare * 10.0)) * (0.28 + activeFlare * 1.45);
              float centerSeam = exp(-distX * 65.0) * (0.22 + activeFlare * 1.6);

              vec3 ember = vec3(1.0, 0.42, 0.05) * (crackGlow + centerSeam) + vec3(1.0, 0.95, 0.85) * pow(crackGlow + centerSeam, 2.2) * 0.9;
              vec3 voidBg = vec3(0.035, 0.035, 0.045);

              vec3 outC = mix(voidBg, slideCol, visibleMask) + ember;
              gl_FragColor = vec4(outC, 1.0);
            }
          `
        });
        scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
      }

      let lastTearTs = 0;
      function tearTo(nextI) {
        const now = performance.now(); if (now - lastTearTs < 320) return;
        lastTearTs = now;
        const wrapped = (nextI + ITEMS.length) % ITEMS.length;
        if (mat && textures.length) {
          mat.uniforms.uTexFrom.value = textures[currIdx];
          mat.uniforms.uTexTo.value = textures[wrapped];
        }
        targetIdx = wrapped; transP = 0.0; transitioning = true;
        api.SFX.swell();
        const it = ITEMS[wrapped];
        host.querySelector("#rfTopLeft").textContent = `RIFT // ${String(wrapped + 1).padStart(2, "0")} OF ${ITEMS.length}`;
        host.querySelector("#rfBadge").textContent = it.badge;
        host.querySelector("#rfTitle").textContent = it.title;
        host.querySelector("#rfOpen").textContent = it.cta;
      }

      host.querySelector("#rfPrev").addEventListener("click", (e) => { e.stopPropagation(); tearTo(targetIdx - 1); });
      host.querySelector("#rfNext").addEventListener("click", (e) => { e.stopPropagation(); tearTo(targetIdx + 1); });
      host.querySelector("#rfOpen").addEventListener("click", (e) => { e.stopPropagation(); api.openItem(ITEMS[targetIdx]); });
      host.querySelector("#rfWrap").addEventListener("click", (e) => {
        if (!paused && !e.target.closest(".rf-hud-bot, .top-hud")) tearTo(targetIdx + 1);
      });

      const onWheel = (e) => { if (!paused && Math.abs(e.deltaY) >= 14) tearTo(targetIdx + (e.deltaY > 0 ? 1 : -1)); };
      let swipeX = null;
      const onTS = (e) => { if (!paused && e.touches[0]) swipeX = e.touches[0].clientX; };
      const onTE = (e) => {
        if (paused || swipeX === null || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - swipeX;
        if (Math.abs(dx) > 36) tearTo(targetIdx + (dx < 0 ? 1 : -1));
        swipeX = null;
      };
      const onResize = () => { if (!renderer || !mat) return; renderer.setSize(window.innerWidth, window.innerHeight); mat.uniforms.uRes.value.set(window.innerWidth, window.innerHeight); };

      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("touchstart", onTS, { passive: true });
      window.addEventListener("touchend", onTE);
      window.addEventListener("resize", onResize);

      // Play initial crack-open intro on mount
      transP = 0.5; transitioning = true;

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        if (transitioning) {
          transP = Math.min(1.0, transP + 0.022);
          if (transP >= 1.0) { transitioning = false; currIdx = targetIdx; }
        }
        if (mat) {
          mat.uniforms.uTime.value = ts * 0.001;
          mat.uniforms.uProgress.value = transP;
        }
        if (renderer && scene && camera) renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          window.removeEventListener("wheel", onWheel);
          window.removeEventListener("touchstart", onTS);
          window.removeEventListener("touchend", onTE);
          window.removeEventListener("resize", onResize);
          GL().disposeThree(scene, renderer, textures);
          host.innerHTML = "";
        }
      };
    }
  });
})();
