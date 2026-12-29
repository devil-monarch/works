(() => {
  "use strict";

  const SHELL = window.MONARCH_SHELL;
  if (!SHELL) return;

  /* ===========================================================================
     STYLE METADATA FOR CONTACT SHEET CATEGORIES & TECH X-RAY TELEMETRY
     =========================================================================== */
  const STYLE_META = {
    "action-spiral":         { cat: "3D & Spatial",       bg: "linear-gradient(135deg,#082f49,#581c87)", pipe: "Three.js · Fresnel Bone Shader · Synaptic Curve",       note: "26 articulated LatheGeometry vertebrae on a sagittal S-curve with card-synced rim bloom & optical DOF." },
    "liquid-reveal":         { cat: "Fluid & Shaders",    bg: "linear-gradient(135deg,#0f172a,#4d7c0f)", pipe: "Three.js · GPU Metaball Field Shader · Offscreen 2D",   note: "18-impulse mathematical metaball field melting me.jpeg into a live animated KVM/eBPF blueprint." },
    "page-flythrough":       { cat: "3D & Spatial",       bg: "linear-gradient(135deg,#1e3a8a,#6b21a8)", pipe: "CSS3D Perspective Conveyor + Three.js Horizon Grid",    note: "Fixed-angle tilted runway with inner translation conveyor so cards maintain locked scale to the horizon." },
    "object-momentum":       { cat: "Interactive Artifacts", bg: "linear-gradient(135deg,#18181b,#65a30d)", pipe: "Three.js PBR · Pairwise Sphere-Collision Physics",     note: "18 hollow-bore cross connectors driven by spring attraction, elastic collisions & cursor impulse." },
    "particle-disintegrate": { cat: "Fluid & Shaders",    bg: "linear-gradient(135deg,#1e293b,#0284c7)", pipe: "Three.js Points · 28k Vertices · Sobel Depth Map",      note: "Real-time depth-mapped 3D bust sampled from me.jpeg with directional normal lighting & click-to-shatter." },
    "genie-scroll":          { cat: "Editorial & Kinetic", bg: "linear-gradient(135deg,#09090b,#3f3f46)", pipe: "DOM Kinetic Engine · Dynamic Polygon Clip-Path",        note: "Velocity-integrated hourglass polygon warp & 3D tilt over monochrome studio editorial posters." },
    "product-flip":          { cat: "3D & Spatial",       bg: "linear-gradient(135deg,#0284c7,#f59e0b)", pipe: "Three.js LatheGeometry · 2048×768 Wrap CanvasTexture",  note: "Sculpted aluminum capsule with front art & back System Specs nutrition table swapped mid-360° spin." },
    "hyperspace-tunnel":     { cat: "3D & Spatial",       bg: "linear-gradient(135deg,#1d4ed8,#db2777)", pipe: "Three.js Curved Cylinder Mosaic · Dynamic FOV Warp",    note: "80 curved arc tiles wrapping infinitely with Z-axis velocity stretch and raycasted click targets." },
    "clip-path-reveal":      { cat: "Editorial & Kinetic", bg: "linear-gradient(135deg,#27272a,#4f46e5)", pipe: "CSS Sticky Clip-Path + GLSL Liquid Silk Shader",        note: "Scroll-scrubbed inset portal housing a real-time dark-chrome fold shader flanked by serif typography." },
    "cylinder-carousel":     { cat: "3D & Spatial",       bg: "linear-gradient(135deg,#0f172a,#0891b2)", pipe: "Three.js Curved Arc Drum · Raycasted Drag Inertia",     note: "12 curved cylinder-segment posters on a sunlit studio stage with drag momentum & live front detection." },
    "agentic-build":         { cat: "Editorial & Kinetic", bg: "linear-gradient(135deg,#450a0a,#09090c)", pipe: "Multi-Agent DOM Choreographer · Live Wireframe Box",    note: "4 autonomous agent cursors tracing pixel bounding boxes and streaming live synthesis logs on scroll." },
    "dot-matrix-reveal":     { cat: "Fluid & Shaders",    bg: "linear-gradient(135deg,#3b0764,#d946ef)", pipe: "WebGLRenderTarget → GPU Halftone Post-Pass Shader",     note: "Live 3D metallic prism rendered offscreen and quantized into a dynamic cursor-reactive dot matrix." },
    "liquid-distortion":     { cat: "Fluid & Shaders",    bg: "linear-gradient(135deg,#52525b,#27272a)", pipe: "Three.js · Viscous Velocity UV-Advection Shader",       note: "20-tap fluid drag shader stretching composite Swiss typography & me.jpeg with chromatic ridge sheen." },
    "particle-morph":        { cat: "3D & Spatial",       bg: "linear-gradient(135deg,#05060a,#0e7490)", pipe: "Three.js Brutalist Room · 22k GPU Morphing Points",     note: "Architectural museum gallery with 6 procedural 3D point sculptures exploding & reforming on scroll." },
    "record-wall":           { cat: "Interactive Artifacts", bg: "linear-gradient(135deg,#9a5e34,#18181b)", pipe: "CSS3D Sleeve Slide · 33⅓ RPM Vinyl & Tonearm",         note: "Oak gallery shelf with 12 vertical spines, procedural album covers, ejecting vinyl & animated tonearm." },
    "rift-transition":       { cat: "Fluid & Shaders",    bg: "linear-gradient(135deg,#431407,#ea580c)", pipe: "GLSL Pixel-Dithered Seam Collapse & Tear Shader",       note: "Quantized micro-pixel amber rift that collapses the active slide inward before tearing open the next." },
    "floral-scramble":       { cat: "Interactive Artifacts", bg: "linear-gradient(135deg,#2563eb,#15803d)", pipe: "Dual-Depth SVG Field · 2D Spring Repulsion Physics",    note: "28 flowers split behind & in front of serif sky typography, dodging cursor movement with elastic bounce." },
    "grid-collage":          { cat: "Editorial & Kinetic", bg: "linear-gradient(135deg,#101116,#2563eb)", pipe: "CSS3D 4×5 Tile Matrix · Perforated Stamp Framing",      note: "me.jpeg sliced across 20 dual-axis 3D flip tiles with cobalt/cream accents and wave flip triggers." },
    "book-flip":             { cat: "Interactive Artifacts", bg: "linear-gradient(135deg,#78350f,#1e3a5f)", pipe: "CSS3D Pivoting Hardcover Spine & Hinged Open Spread",   note: "12 cloth-bound archival volumes pivoting forward on hover and hinging open into a dual-page edition." },
    "warped-grid":           { cat: "Fluid & Shaders",    bg: "linear-gradient(135deg,#05060b,#0284c7)", pipe: "Three.js 64×42 Wireframe · Gravity-Well Vertex Shader", note: "Spacetime wireframe mesh depressed under the cursor with concentric shockwaves on row hover & click." },
    "walkthrough-zoom":      { cat: "3D & Spatial",       bg: "linear-gradient(135deg,#1e294f,#b45309)", pipe: "5-Room CSS3D Z-Axis Flythrough · Parallax Depth",       note: "Architectural camera zoom straight through a twilight glass pavilion into 4 curated gallery rooms." }
  };

  const CATEGORIES = ["All", "3D & Spatial", "Fluid & Shaders", "Editorial & Kinetic", "Interactive Artifacts"];
  const REEL_IDS = [
    "action-spiral", "dot-matrix-reveal", "liquid-reveal", "particle-disintegrate",
    "hyperspace-tunnel", "record-wall", "rift-transition", "floral-scramble",
    "book-flip", "warped-grid", "walkthrough-zoom"
  ];

  /* ===========================================================================
     1. INJECT PRO SUITE STYLES
     =========================================================================== */
  const styleEl = document.createElement("style");
  styleEl.id = "studio-pro-styles";
  styleEl.textContent = `
    /* Navbar Pro Icon Buttons */
    .sp-pro-btn {
      width: 30px; height: 30px; border-radius: 50%; border: none;
      background: rgba(255, 255, 255, 0.08); color: #e2e8f0;
      font-family: "JetBrains Mono", monospace; font-size: 0.72rem; font-weight: 700;
      cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
      transition: all 0.16s ease; flex-shrink: 0;
    }
    .sp-pro-btn:hover, .sp-pro-btn.active { background: #67e8f9; color: #05070e; }
    body.theme-light .sp-pro-btn { background: rgba(12, 12, 14, 0.08); color: #09090b; }
    body.theme-light .sp-pro-btn:hover, body.theme-light .sp-pro-btn.active { background: #09090b; color: #fff; }

    /* Cinema Showreel Top Hairline Progress Bar */
    #proReelBar {
      position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 160;
      background: rgba(255, 255, 255, 0.1); pointer-events: none; opacity: 0;
      transition: opacity 0.25s ease;
    }
    #proReelBar.on { opacity: 1; }
    #proReelFill {
      height: 100%; width: 0%;
      background: linear-gradient(90deg, #67e8f9, #e879f9, #f59e0b);
      box-shadow: 0 0 12px #67e8f9;
    }

    /* Toast Notification */
    #proToast {
      position: fixed; top: 76px; left: 50%; transform: translateX(-50%) translateY(-8px); z-index: 190;
      padding: 8px 16px; border-radius: 999px;
      background: rgba(9, 12, 22, 0.94); border: 1px solid rgba(103, 232, 249, 0.55);
      color: #f8fafc; font-family: "JetBrains Mono", monospace; font-size: 0.68rem; font-weight: 700;
      letter-spacing: 0.06em; backdrop-filter: blur(14px);
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.55);
      opacity: 0; pointer-events: none; transition: opacity 0.2s ease, transform 0.2s ease;
      white-space: nowrap;
    }
    #proToast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

    /* =========================================================================
       VISUAL STYLE CONTACT SHEET OVERLAY (G / Grid Button)
       ========================================================================= */
    #proGridModal {
      position: fixed; inset: 0; z-index: 145;
      background: rgba(5, 7, 14, 0.90); backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
      overflow-y: auto; padding: 30px clamp(16px, 4vw, 52px) 60px;
      opacity: 0; pointer-events: none; transform: scale(1.02);
      transition: opacity 0.24s ease, transform 0.24s ease;
    }
    #proGridModal.open { opacity: 1; pointer-events: auto; transform: scale(1); }
    .pg-inner { max-width: 1240px; margin: 0 auto; }
    .pg-head {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px;
      padding-bottom: 18px; border-bottom: 1px solid rgba(255, 255, 255, 0.14);
    }
    .pg-tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 18px 0 22px; }
    .pg-tab {
      padding: 7px 14px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.04); color: #cbd5e1; cursor: pointer;
      font-family: "JetBrains Mono", monospace; font-size: 0.66rem; font-weight: 700;
      transition: all 0.15s ease;
    }
    .pg-tab.active, .pg-tab:hover { background: #ffffff; color: #05070e; border-color: #fff; }
    .pg-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(235px, 1fr)); gap: 14px;
    }
    .pg-tile {
      position: relative; text-align: left; border-radius: 18px; overflow: hidden; cursor: pointer;
      background: rgba(13, 17, 30, 0.86); border: 1px solid rgba(255, 255, 255, 0.12);
      color: #f8fafc; padding: 0; display: flex; flex-direction: column;
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .pg-tile:hover { transform: translateY(-4px); border-color: #67e8f9; box-shadow: 0 20px 45px rgba(0, 0, 0, 0.55); }
    .pg-tile.is-current { border-color: #e879f9; box-shadow: 0 0 0 1px #e879f9, 0 18px 40px rgba(232, 121, 249, 0.24); }
    .pg-preview {
      height: 88px; width: 100%; position: relative; padding: 12px 14px;
      display: flex; justify-content: space-between; align-items: flex-start;
    }
    .pg-preview::after {
      content: ""; position: absolute; inset: 0;
      background: radial-gradient(circle at 80% 20%, rgba(255,255,255,0.22), transparent 55%);
      pointer-events: none;
    }
    .pg-body { padding: 13px 14px 15px; display: flex; flex-direction: column; gap: 5px; }
    .pg-name { font-family: "Space Grotesk", sans-serif; font-weight: 700; font-size: 0.98rem; color: #fff; }
    .pg-tag { font-size: 0.72rem; color: #94a3b8; line-height: 1.4; }

    /* =========================================================================
       CTRL+K UNIVERSAL COMMAND PALETTE
       ========================================================================= */
    #proCmdBackdrop {
      position: fixed; inset: 0; z-index: 155;
      background: rgba(4, 6, 12, 0.72); backdrop-filter: blur(14px);
      display: flex; align-items: flex-start; justify-content: center; padding: 12vh 16px 24px;
      opacity: 0; pointer-events: none; transition: opacity 0.18s ease;
    }
    #proCmdBackdrop.open { opacity: 1; pointer-events: auto; }
    .pc-shell {
      width: min(620px, 100%); border-radius: 20px; overflow: hidden;
      background: rgba(11, 14, 24, 0.96); border: 1px solid rgba(103, 232, 249, 0.35);
      box-shadow: 0 36px 90px rgba(0, 0, 0, 0.78);
    }
    .pc-input-row {
      display: flex; align-items: center; gap: 10px; padding: 14px 18px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .pc-input {
      flex: 1; border: none; background: transparent; color: #fff; outline: none;
      font-family: "Plus Jakarta Sans", sans-serif; font-size: 0.96rem;
    }
    .pc-results { max-height: 54vh; overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 3px; }
    .pc-item {
      width: 100%; border: 1px solid transparent; background: transparent; color: #cbd5e1;
      padding: 10px 12px; border-radius: 12px; cursor: pointer; text-align: left;
      display: flex; justify-content: space-between; align-items: center; gap: 12px;
      font-size: 0.84rem;
    }
    .pc-item.sel, .pc-item:hover { background: rgba(103, 232, 249, 0.14); border-color: rgba(103, 232, 249, 0.4); color: #fff; }
    .pc-badge {
      font-family: "JetBrains Mono", monospace; font-size: 0.6rem; padding: 3px 8px;
      border-radius: 999px; background: rgba(255, 255, 255, 0.08); color: #94a3b8; white-space: nowrap;
    }
    .pc-foot {
      padding: 9px 16px; border-top: 1px solid rgba(255, 255, 255, 0.08);
      display: flex; justify-content: space-between; font-family: "JetBrains Mono", monospace;
      font-size: 0.6rem; color: #64748b;
    }

    /* =========================================================================
       FLOATING </> TECH X-RAY TELEMETRY HUD
       ========================================================================= */
    #proXrayToggle {
      position: fixed; left: 18px; top: 72px; z-index: 58;
      padding: 5px 11px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.18);
      background: rgba(10, 14, 26, 0.72); color: #94a3b8; cursor: pointer;
      backdrop-filter: blur(12px); font-family: "JetBrains Mono", monospace;
      font-size: 0.62rem; font-weight: 700; letter-spacing: 0.08em;
      transition: all 0.16s ease;
    }
    #proXrayToggle:hover, #proXrayToggle.active { color: #05070e; background: #67e8f9; border-color: #67e8f9; }
    body.theme-light #proXrayToggle { background: rgba(255, 255, 255, 0.82); border-color: rgba(12, 12, 14, 0.16); color: #18181b; }
    body.theme-light #proXrayToggle.active { background: #09090b; color: #fff; border-color: #09090b; }

    #proXrayPanel {
      position: fixed; left: 18px; top: 108px; z-index: 58; width: min(315px, calc(100vw - 36px));
      padding: 14px 16px; border-radius: 16px;
      background: rgba(8, 11, 20, 0.92); border: 1px solid rgba(103, 232, 249, 0.35);
      backdrop-filter: blur(18px); color: #e2e8f0;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
      opacity: 0; pointer-events: none; transform: translateY(-8px);
      transition: opacity 0.2s ease, transform 0.2s ease;
      font-family: "JetBrains Mono", monospace;
    }
    #proXrayPanel.open { opacity: 1; pointer-events: auto; transform: translateY(0); }
    .xr-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px; }
    .xr-fps { font-size: 1.05rem; font-weight: 800; color: #6ee7b7; }
    .xr-q-btn {
      padding: 3px 9px; border-radius: 999px; border: 1px solid rgba(103, 232, 249, 0.45);
      background: rgba(103, 232, 249, 0.12); color: #67e8f9; font: inherit;
      font-size: 0.6rem; font-weight: 800; cursor: pointer;
    }
    .xr-spark { width: 100%; height: 28px; display: block; margin-bottom: 10px; border-radius: 6px; background: rgba(255, 255, 255, 0.04); }
    .xr-pipe { font-size: 0.62rem; color: #f5d0fe; line-height: 1.5; margin-bottom: 6px; }
    .xr-note { font-family: "Plus Jakarta Sans", sans-serif; font-size: 0.74rem; color: #94a3b8; line-height: 1.5; }

    @media (max-width: 780px) {
      #proXrayToggle { top: auto; bottom: 14px; right: 14px; left: auto; }
      #proXrayPanel { top: auto; bottom: 52px; right: 14px; left: auto; }
    }
  `;
  document.head.appendChild(styleEl);

  /* ===========================================================================
     2. MOUNT NAVBAR PRO CONTROLS + GLOBAL DOM OVERLAYS
     =========================================================================== */
  const switcher = document.getElementById("styleSwitcher");
  const navPill = document.getElementById("topNavPill");

  // Add Visual Contact Sheet (⊞) & Share (⎘) right inside the Center Style Switcher
  const gridBtn = document.createElement("button");
  gridBtn.type = "button"; gridBtn.className = "sp-pro-btn"; gridBtn.id = "proGridBtn";
  gridBtn.title = "Visual Contact Sheet of all 21 styles (Shortcut: G)";
  gridBtn.textContent = "⊞";

  const shareBtn = document.createElement("button");
  shareBtn.type = "button"; shareBtn.className = "sp-pro-btn"; shareBtn.id = "proShareBtn";
  shareBtn.title = "Copy direct link to this style";
  shareBtn.textContent = "⎘";

  const reelBtn = document.createElement("button");
  reelBtn.type = "button"; reelBtn.className = "sp-pro-btn"; reelBtn.id = "proReelBtn";
  reelBtn.title = "Toggle Hands-Free Cinema Showreel";
  reelBtn.textContent = "▶";

  if (switcher) {
    switcher.insertBefore(gridBtn, switcher.firstChild);
    switcher.appendChild(reelBtn);
    switcher.appendChild(shareBtn);
  }

  // Add Ctrl+K trigger button to right nav pill
  if (navPill) {
    const cmdBtn = document.createElement("button");
    cmdBtn.type = "button"; cmdBtn.id = "proCmdBtn"; cmdBtn.title = "Command Palette (Ctrl+K)";
    cmdBtn.textContent = "⌘K";
    navPill.insertBefore(cmdBtn, navPill.firstChild);
    cmdBtn.addEventListener("click", () => openCmdPalette());
  }

  // Global Overlays: Reel Progress Bar, Toast, Contact Sheet, Command Palette, Tech X-Ray
  const uiFrag = document.createElement("div");
  uiFrag.innerHTML = `
    <div id="proReelBar"><div id="proReelFill"></div></div>
    <div id="proToast">Copied link ✓</div>

    <section id="proGridModal" aria-hidden="true">
      <div class="pg-inner">
        <div class="pg-head">
          <div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.66rem;letter-spacing:0.18em;color:#67e8f9;">VISUAL CONTACT SHEET // PRESS G OR ESC TO CLOSE</div>
            <h2 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(1.6rem,4vw,2.6rem);margin-top:4px;" id="pgHeading">All 21 Interactive Styles</h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="pg-tab" id="pgShuffleBtn">🎲 Shuffle Style</button>
            <button type="button" class="pg-tab" id="pgReelBtn">▶ Play Showreel</button>
            <button type="button" class="pg-tab active" id="pgCloseBtn">Close ✕</button>
          </div>
        </div>
        <div class="pg-tabs" id="pgTabs"></div>
        <div class="pg-grid" id="pgGrid"></div>
      </div>
    </section>

    <div id="proCmdBackdrop" aria-hidden="true">
      <div class="pc-shell">
        <div class="pc-input-row">
          <span style="color:#67e8f9;font-family:'JetBrains Mono',monospace;font-weight:700;">⌘K</span>
          <input type="text" class="pc-input" id="proCmdInput" placeholder="Jump to any of 21 styles, 12 projects, UI/UX pages, or actions..." autocomplete="off" />
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#64748b;">ESC</span>
        </div>
        <div class="pc-results" id="proCmdResults"></div>
        <div class="pc-foot">
          <span>↑↓ Navigate · ↵ Open</span>
          <span>Shortcuts: G Grid · [ ] Cycle · Ctrl+K Search</span>
        </div>
      </div>
    </div>

    <button type="button" id="proXrayToggle" title="Inspect Live FPS & WebGL/Shader Architecture">&lt;/&gt; X-Ray</button>
    <aside id="proXrayPanel" aria-label="Technical Architecture Inspector">
      <div class="xr-top">
        <div>
          <div style="font-size:0.56rem;color:#64748b;letter-spacing:0.14em;">LIVE TELEMETRY</div>
          <div class="xr-fps"><span id="xrFpsVal">60</span> <span style="font-size:0.62rem;color:#94a3b8;">FPS</span></div>
        </div>
        <button type="button" class="xr-q-btn" id="xrQualityBtn">ULTRA · 2× DPR</button>
      </div>
      <canvas class="xr-spark" id="xrSparkCanvas" width="280" height="28"></canvas>
      <div class="xr-pipe" id="xrPipeText">Three.js · Fresnel Bone Shader</div>
      <div class="xr-note" id="xrNoteText">26 articulated vertebrae on a sagittal S-curve.</div>
    </aside>
  `;
  document.body.appendChild(uiFrag);

  /* --- Toast Helper --- */
  const toastEl = document.getElementById("proToast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  /* ===========================================================================
     3. SHARE DEEP-LINK ACTION
     =========================================================================== */
  function shareCurrentStyle() {
    const eng = SHELL.getActiveEngine();
    const url = `${window.location.origin}${window.location.pathname}${eng ? `#style=${eng.id}` : ""}`;
    if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
    SHELL.SFX.tick(5);
    showToast(`Copied link to "${eng ? eng.name : "Showcase"}" ✓`);
  }
  shareBtn.addEventListener("click", shareCurrentStyle);

  /* ===========================================================================
     4. VISUAL CONTACT SHEET (GRID MODAL + CATEGORIES + SHUFFLE)
     =========================================================================== */
  const gridModal = document.getElementById("proGridModal");
  const pgTabs = document.getElementById("pgTabs");
  const pgGrid = document.getElementById("pgGrid");
  const pgHeading = document.getElementById("pgHeading");
  let activeCat = "All";

  function renderContactSheet() {
    const engines = SHELL.getEngines();
    const curIdx = SHELL.getActiveIndex();
    pgHeading.textContent = `All ${engines.length} Interactive Styles`;

    pgTabs.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pg-tab" + (cat === activeCat ? " active" : "");
      b.textContent = cat;
      b.addEventListener("click", () => { activeCat = cat; renderContactSheet(); });
      pgTabs.appendChild(b);
    });

    pgGrid.innerHTML = "";
    engines.forEach((eng, i) => {
      const meta = STYLE_META[eng.id] || { cat: "Interactive Artifacts", bg: "linear-gradient(135deg,#0f172a,#334155)", pipe: "WebGL / DOM", note: eng.tagline || "" };
      if (activeCat !== "All" && meta.cat !== activeCat) return;

      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "pg-tile" + (i === curIdx ? " is-current" : "");
      tile.innerHTML = `
        <div class="pg-preview" style="background:${meta.bg};">
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;font-weight:800;color:#fff;background:rgba(0,0,0,0.42);padding:3px 8px;border-radius:999px;">${String(i + 1).padStart(2, "0")}</span>
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.56rem;letter-spacing:0.1em;color:rgba(255,255,255,0.88);background:rgba(0,0,0,0.34);padding:3px 8px;border-radius:999px;">${meta.cat.toUpperCase()}</span>
        </div>
        <div class="pg-body">
          <div class="pg-name">${eng.name}</div>
          <div class="pg-tag">${eng.tagline || meta.note}</div>
        </div>
      `;
      tile.addEventListener("click", () => {
        closeContactSheet();
        stopReel(false);
        SHELL.mountStyle(i, true);
      });
      pgGrid.appendChild(tile);
    });
  }

  function openContactSheet() {
    closeCmdPalette();
    renderContactSheet();
    gridModal.classList.add("open");
    gridModal.setAttribute("aria-hidden", "false");
    gridBtn.classList.add("active");
    SHELL.SFX.tick(2);
  }
  function closeContactSheet() {
    gridModal.classList.remove("open");
    gridModal.setAttribute("aria-hidden", "true");
    gridBtn.classList.remove("active");
  }

  gridBtn.addEventListener("click", () => gridModal.classList.contains("open") ? closeContactSheet() : openContactSheet());
  document.getElementById("pgCloseBtn").addEventListener("click", closeContactSheet);
  document.getElementById("pgShuffleBtn").addEventListener("click", () => {
    const engines = SHELL.getEngines();
    if (engines.length < 2) return;
    let pick = SHELL.getActiveIndex();
    while (pick === SHELL.getActiveIndex()) pick = Math.floor(Math.random() * engines.length);
    closeContactSheet();
    stopReel(false);
    SHELL.mountStyle(pick, true);
  });
  document.getElementById("pgReelBtn").addEventListener("click", () => { closeContactSheet(); startReel(); });

  /* ===========================================================================
     5. HANDS-FREE CINEMA SHOWREEL (AUTO-YIELDS ON USER INTERACTION)
     =========================================================================== */
  const reelBar = document.getElementById("proReelBar");
  const reelFill = document.getElementById("proReelFill");
  const REEL_DURATION_MS = 6000;
  let reelActive = false, reelPos = 0, reelStartTs = 0, reelRaf = null;

  function startReel() {
    if (reelActive) return;
    reelActive = true;
    reelStartTs = performance.now();
    reelBar.classList.add("on");
    reelBtn.classList.add("active");
    reelBtn.textContent = "❚❚";
    showToast("Cinema Showreel active — scroll or click to take control");

    const step = (ts) => {
      if (!reelActive) return;
      const elapsed = ts - reelStartTs;
      const pct = Math.min(100, (elapsed / REEL_DURATION_MS) * 100);
      reelFill.style.width = `${pct.toFixed(1)}%`;

      if (elapsed >= REEL_DURATION_MS) {
        reelStartTs = ts;
        const engines = SHELL.getEngines();
        const available = REEL_IDS.map((id) => engines.findIndex((e) => e.id === id)).filter((i) => i >= 0);
        if (available.length) {
          reelPos = (reelPos + 1) % available.length;
          SHELL.mountStyle(available[reelPos], true);
        }
      }
      reelRaf = requestAnimationFrame(step);
    };
    reelRaf = requestAnimationFrame(step);
  }

  function stopReel(notify = true) {
    if (!reelActive) return;
    reelActive = false;
    cancelAnimationFrame(reelRaf);
    reelBar.classList.remove("on");
    reelFill.style.width = "0%";
    reelBtn.classList.remove("active");
    reelBtn.textContent = "▶";
    if (notify) showToast("Showreel paused — manual control active");
  }

  reelBtn.addEventListener("click", (e) => { e.stopPropagation(); reelActive ? stopReel(true) : startReel(); });
  window.addEventListener("wheel", () => { if (reelActive) stopReel(true); }, { passive: true });
  window.addEventListener("pointerdown", (e) => {
    if (reelActive && !e.target.closest("#proReelBtn, #pgReelBtn")) stopReel(true);
  }, { passive: true });

  /* ===========================================================================
     6. UNIVERSAL CTRL+K / CMD+K COMMAND PALETTE
     =========================================================================== */
  const cmdBackdrop = document.getElementById("proCmdBackdrop");
  const cmdInput = document.getElementById("proCmdInput");
  const cmdResults = document.getElementById("proCmdResults");
  let cmdList = [], cmdSel = 0;

  function buildCmdIndex() {
    const out = [];
    SHELL.getEngines().forEach((eng, i) => {
      out.push({
        label: `${String(i + 1).padStart(2, "0")} · ${eng.name}`,
        sub: eng.tagline || "",
        badge: "STYLE",
        run: () => { stopReel(false); SHELL.mountStyle(i, true); }
      });
    });
    SHELL.DATA.ITEMS.forEach((it) => {
      out.push({
        label: it.title,
        sub: it.tags,
        badge: it.type === "uiux" ? "UI/UX PAGE" : "PROJECT",
        run: () => SHELL.openItem(it)
      });
    });
    out.push(
      { label: "About Me — Editorial Monochrome", sub: "Interactive me.jpeg WebGL ripple & Services", badge: "PAGE", run: () => SHELL.openOverlay("about") },
      { label: "Open Visual Style Contact Sheet", sub: "Browse all 21 styles by category (Shortcut: G)", badge: "ACTION", run: () => openContactSheet() },
      { label: reelActive ? "Pause Cinema Showreel" : "Play Hands-Free Cinema Showreel", sub: "Auto-cycle signature WebGL styles", badge: "ACTION", run: () => reelActive ? stopReel(true) : startReel() },
      { label: "Toggle Tech X-Ray Telemetry HUD", sub: "Inspect live FPS & shader pipeline", badge: "ACTION", run: () => toggleXray() },
      { label: `Switch Graphics Quality (${SHELL.getQuality() === "eco" ? "ECO → ULTRA" : "ULTRA → ECO"})`, sub: "Adjust WebGL pixel ratio cap", badge: "GPU", run: () => toggleQuality() },
      { label: "Copy Share Link for Current Style", sub: "Deep-link directly to active aesthetic", badge: "SHARE", run: () => shareCurrentStyle() },
      { label: "Copy Contact Email", sub: SHELL.DATA.EMAIL, badge: "EMAIL", run: () => { navigator.clipboard?.writeText(SHELL.DATA.EMAIL).catch(() => {}); showToast(`Copied ${SHELL.DATA.EMAIL} ✓`); } }
    );
    return out;
  }

  function renderCmdResults(q = "") {
    const clean = q.trim().toLowerCase();
    const all = buildCmdIndex();
    cmdList = clean ? all.filter((x) => (x.label + " " + x.sub + " " + x.badge).toLowerCase().includes(clean)) : all.slice(0, 14);
    cmdSel = 0;

    cmdResults.innerHTML = cmdList.length
      ? cmdList.map((it, i) => `
          <button type="button" class="pc-item ${i === 0 ? "sel" : ""}" data-ci="${i}">
            <div style="min-width:0;">
              <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${it.label}</div>
              <div style="font-size:0.7rem;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${it.sub}</div>
            </div>
            <span class="pc-badge">${it.badge}</span>
          </button>
        `).join("")
      : `<div style="padding:18px;text-align:center;color:#64748b;font-family:'JetBrains Mono',monospace;font-size:0.72rem;">No matching style, project, or action.</div>`;

    cmdResults.querySelectorAll(".pc-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = cmdList[Number(btn.dataset.ci)];
        closeCmdPalette();
        if (target) target.run();
      });
    });
  }

  function openCmdPalette() {
    closeContactSheet();
    cmdBackdrop.classList.add("open");
    cmdBackdrop.setAttribute("aria-hidden", "false");
    cmdInput.value = "";
    renderCmdResults("");
    setTimeout(() => cmdInput.focus(), 20);
  }
  function closeCmdPalette() {
    cmdBackdrop.classList.remove("open");
    cmdBackdrop.setAttribute("aria-hidden", "true");
  }

  cmdBackdrop.addEventListener("click", (e) => { if (e.target === cmdBackdrop) closeCmdPalette(); });
  cmdInput.addEventListener("input", (e) => renderCmdResults(e.target.value));
  cmdInput.addEventListener("keydown", (e) => {
    if (!cmdList.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); cmdSel = (cmdSel + 1) % cmdList.length; }
    else if (e.key === "ArrowUp") { e.preventDefault(); cmdSel = (cmdSel - 1 + cmdList.length) % cmdList.length; }
    else if (e.key === "Enter") { e.preventDefault(); const t = cmdList[cmdSel]; closeCmdPalette(); if (t) t.run(); return; }
    else return;
    cmdResults.querySelectorAll(".pc-item").forEach((el, i) => {
      el.classList.toggle("sel", i === cmdSel);
      if (i === cmdSel) el.scrollIntoView({ block: "nearest" });
    });
  });

  /* ===========================================================================
     7. </> TECH X-RAY TELEMETRY HUD (LIVE FPS SPARKLINE + PIPELINE + ULTRA/ECO)
     =========================================================================== */
  const xrayToggle = document.getElementById("proXrayToggle");
  const xrayPanel = document.getElementById("proXrayPanel");
  const xrFpsVal = document.getElementById("xrFpsVal");
  const xrQualityBtn = document.getElementById("xrQualityBtn");
  const xrPipeText = document.getElementById("xrPipeText");
  const xrNoteText = document.getElementById("xrNoteText");
  const xrCanvas = document.getElementById("xrSparkCanvas");
  const xrCtx = xrCanvas.getContext("2d");

  let xrayOpen = false, fpsHistory = Array(48).fill(60), frames = 0, lastFpsTs = performance.now();

  function syncXrayMeta() {
    const eng = SHELL.getActiveEngine();
    const meta = (eng && STYLE_META[eng.id]) || { pipe: "WebGL / Three.js", note: eng ? eng.tagline : "" };
    xrPipeText.textContent = meta.pipe;
    xrNoteText.textContent = meta.note;
    const isEco = SHELL.getQuality() === "eco";
    xrQualityBtn.textContent = isEco ? "ECO · 1× DPR" : "ULTRA · 2× DPR";
  }

  function toggleQuality() {
    const next = SHELL.getQuality() === "eco" ? "ultra" : "eco";
    SHELL.setQuality(next);
    syncXrayMeta();
    SHELL.SFX.tick(next === "ultra" ? 5 : 1);
    showToast(`Graphics Quality set to ${next.toUpperCase()} ✓`);
  }

  function toggleXray() {
    xrayOpen = !xrayOpen;
    xrayPanel.classList.toggle("open", xrayOpen);
    xrayToggle.classList.toggle("active", xrayOpen);
    if (xrayOpen) syncXrayMeta();
    SHELL.SFX.tick(3);
  }

  xrayToggle.addEventListener("click", toggleXray);
  xrQualityBtn.addEventListener("click", toggleQuality);

  function fpsMonitor(ts) {
    requestAnimationFrame(fpsMonitor);
    if (!xrayOpen) { lastFpsTs = ts; frames = 0; return; }
    frames++;
    if (ts - lastFpsTs >= 350) {
      const fps = Math.min(120, Math.round((frames * 1000) / (ts - lastFpsTs)));
      frames = 0; lastFpsTs = ts;
      xrFpsVal.textContent = String(fps);
      xrFpsVal.style.color = fps >= 50 ? "#6ee7b7" : fps >= 30 ? "#fde047" : "#fb7185";
      fpsHistory.push(fps);
      if (fpsHistory.length > 48) fpsHistory.shift();

      xrCtx.clearRect(0, 0, 280, 28);
      xrCtx.strokeStyle = "#67e8f9";
      xrCtx.lineWidth = 1.6;
      xrCtx.beginPath();
      fpsHistory.forEach((v, i) => {
        const x = (i / (fpsHistory.length - 1)) * 280;
        const y = 26 - Math.min(1, v / 65) * 22;
        if (i === 0) xrCtx.moveTo(x, y); else xrCtx.lineTo(x, y);
      });
      xrCtx.stroke();
    }
  }
  requestAnimationFrame(fpsMonitor);

  /* ===========================================================================
     8. GLOBAL KEYBOARD SHORTCUTS & LIVE SYNC EVENTS
     =========================================================================== */
  window.addEventListener("monarch:stylechange", () => {
    syncXrayMeta();
    if (gridModal.classList.contains("open")) renderContactSheet();
  });
  window.addEventListener("monarch:enginesupdated", () => {
    if (gridModal.classList.contains("open")) renderContactSheet();
  });

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      cmdBackdrop.classList.contains("open") ? closeCmdPalette() : openCmdPalette();
      return;
    }
    if (e.key === "Escape") {
      if (cmdBackdrop.classList.contains("open")) { closeCmdPalette(); return; }
      if (gridModal.classList.contains("open")) { closeContactSheet(); return; }
    }
    if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (!SHELL.getOverlayId() && e.key.toLowerCase() === "g") {
      gridModal.classList.contains("open") ? closeContactSheet() : openContactSheet();
    }
  });

  syncXrayMeta();
})();
