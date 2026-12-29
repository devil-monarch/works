(() => {
  "use strict";

  const SHELL = window.MONARCH_SHELL;
  if (!SHELL) return;

  /* ===========================================================================
     METADATA: 21 STYLES, 4 PALETTE REMIXES & 12 ENGINEERING ARCHITECTURE BRIEFS
     =========================================================================== */
  const STYLE_META = {
    "action-spiral":         { cat: "3D & Spatial",          bg: "linear-gradient(135deg,#082f49,#581c87)", pipe: "Three.js · Fresnel Bone Shader · Synaptic Curve",       note: "26 articulated LatheGeometry vertebrae on a sagittal S-curve with card-synced rim bloom & optical DOF." },
    "liquid-reveal":         { cat: "Fluid & Shaders",       bg: "linear-gradient(135deg,#0f172a,#4d7c0f)", pipe: "Three.js · GPU Metaball Field Shader · Offscreen 2D",   note: "18-impulse mathematical metaball field melting me.jpeg into a live animated KVM/eBPF blueprint." },
    "page-flythrough":       { cat: "3D & Spatial",          bg: "linear-gradient(135deg,#1e3a8a,#6b21a8)", pipe: "CSS3D Perspective Conveyor + Three.js Horizon Grid",    note: "Fixed-angle tilted runway with inner translation conveyor so cards maintain locked scale to the horizon." },
    "object-momentum":       { cat: "Interactive Artifacts", bg: "linear-gradient(135deg,#18181b,#65a30d)", pipe: "Three.js PBR · Pairwise Sphere-Collision Physics",     note: "18 hollow-bore cross connectors driven by spring attraction, elastic collisions & cursor impulse." },
    "particle-disintegrate": { cat: "Fluid & Shaders",       bg: "linear-gradient(135deg,#1e293b,#0284c7)", pipe: "Three.js Points · 28k Vertices · Sobel Depth Map",      note: "Real-time depth-mapped 3D bust sampled from me.jpeg with directional normal lighting & click-to-shatter." },
    "genie-scroll":          { cat: "Editorial & Kinetic",   bg: "linear-gradient(135deg,#09090b,#3f3f46)", pipe: "DOM Kinetic Engine · Dynamic Polygon Clip-Path",        note: "Velocity-integrated hourglass polygon warp & 3D tilt over monochrome studio editorial posters." },
    "product-flip":          { cat: "3D & Spatial",          bg: "linear-gradient(135deg,#0284c7,#f59e0b)", pipe: "Three.js LatheGeometry · 2048×768 Wrap CanvasTexture",  note: "Sculpted aluminum capsule with front art & back System Specs nutrition table swapped mid-360° spin." },
    "hyperspace-tunnel":     { cat: "3D & Spatial",          bg: "linear-gradient(135deg,#1d4ed8,#db2777)", pipe: "Three.js Curved Cylinder Mosaic · Dynamic FOV Warp",    note: "80 curved arc tiles wrapping infinitely with Z-axis velocity stretch and raycasted click targets." },
    "clip-path-reveal":      { cat: "Editorial & Kinetic",   bg: "linear-gradient(135deg,#27272a,#4f46e5)", pipe: "CSS Sticky Clip-Path + GLSL Liquid Silk Shader",        note: "Scroll-scrubbed inset portal housing a real-time dark-chrome fold shader flanked by serif typography." },
    "cylinder-carousel":     { cat: "3D & Spatial",          bg: "linear-gradient(135deg,#0f172a,#0891b2)", pipe: "Three.js Curved Arc Drum · Raycasted Drag Inertia",     note: "12 curved cylinder-segment posters on a sunlit studio stage with drag momentum & live front detection." },
    "agentic-build":         { cat: "Editorial & Kinetic",   bg: "linear-gradient(135deg,#450a0a,#09090c)", pipe: "Multi-Agent DOM Choreographer · Live Wireframe Box",    note: "4 autonomous agent cursors tracing pixel bounding boxes and streaming live synthesis logs on scroll." },
    "dot-matrix-reveal":     { cat: "Fluid & Shaders",       bg: "linear-gradient(135deg,#3b0764,#d946ef)", pipe: "WebGLRenderTarget → GPU Halftone Post-Pass Shader",     note: "Live 3D metallic prism rendered offscreen and quantized into a dynamic cursor-reactive dot matrix." },
    "liquid-distortion":     { cat: "Fluid & Shaders",       bg: "linear-gradient(135deg,#52525b,#27272a)", pipe: "Three.js · Viscous Velocity UV-Advection Shader",       note: "20-tap fluid drag shader stretching composite Swiss typography & me.jpeg with chromatic ridge sheen." },
    "particle-morph":        { cat: "3D & Spatial",          bg: "linear-gradient(135deg,#05060a,#0e7490)", pipe: "Three.js Brutalist Room · 22k GPU Morphing Points",     note: "Architectural museum gallery with 6 procedural 3D point sculptures exploding & reforming on scroll." },
    "record-wall":           { cat: "Interactive Artifacts", bg: "linear-gradient(135deg,#9a5e34,#18181b)", pipe: "CSS3D Sleeve Slide · 33⅓ RPM Vinyl & Tonearm",         note: "Oak gallery shelf with 12 vertical spines, procedural album covers, ejecting vinyl & animated tonearm." },
    "rift-transition":       { cat: "Fluid & Shaders",       bg: "linear-gradient(135deg,#431407,#ea580c)", pipe: "GLSL Pixel-Dithered Seam Collapse & Tear Shader",       note: "Quantized micro-pixel amber rift that collapses the active slide inward before tearing open the next." },
    "floral-scramble":       { cat: "Interactive Artifacts", bg: "linear-gradient(135deg,#2563eb,#15803d)", pipe: "Dual-Depth SVG Field · 2D Spring Repulsion Physics",    note: "28 flowers split behind & in front of serif sky typography, dodging cursor movement with elastic bounce." },
    "grid-collage":          { cat: "Editorial & Kinetic",   bg: "linear-gradient(135deg,#101116,#2563eb)", pipe: "CSS3D 4×5 Tile Matrix · Perforated Stamp Framing",      note: "me.jpeg sliced across 20 dual-axis 3D flip tiles with cobalt/cream accents and wave flip triggers." },
    "book-flip":             { cat: "Interactive Artifacts", bg: "linear-gradient(135deg,#78350f,#1e3a5f)", pipe: "CSS3D Pivoting Hardcover Spine & Hinged Open Spread",   note: "12 cloth-bound archival volumes pivoting forward on hover and hinging open into a dual-page edition." },
    "warped-grid":           { cat: "Fluid & Shaders",       bg: "linear-gradient(135deg,#05060b,#0284c7)", pipe: "Three.js 64×42 Wireframe · Gravity-Well Vertex Shader", note: "Spacetime wireframe mesh depressed under the cursor with concentric shockwaves on row hover & click." },
    "walkthrough-zoom":      { cat: "3D & Spatial",          bg: "linear-gradient(135deg,#1e294f,#b45309)", pipe: "5-Room CSS3D Z-Axis Flythrough · Parallax Depth",       note: "Architectural camera zoom straight through a twilight glass pavilion into 4 curated gallery rooms." }
  };

  const PALETTES = {
    cyan:    { name: "Monarch Cyan",     a: "#67e8f9", b: "#e879f9", filter: "" },
    crimson: { name: "Obsidian Crimson", a: "#ef4444", b: "#f59e0b", filter: "hue-rotate(142deg) saturate(1.18) contrast(1.06)" },
    acid:    { name: "Acid Lime",        a: "#a3e635", b: "#22d3ee", filter: "hue-rotate(-72deg) saturate(1.24)" },
    bone:    { name: "Editorial Mono",   a: "#f8fafc", b: "#94a3b8", filter: "grayscale(0.92) contrast(1.12)" }
  };

  const ARCH_BRIEFS = {
    "kvm":         { problem: "Understanding hardware-assisted virtualization beyond high-level QEMU abstractions.", arch: "Built a minimal C11 Linux /dev/kvm hypervisor configuring 16-bit Real Mode and 64-bit Long Mode with 4-level CR3→PML4→PDPT→PD→PT paging and KVM_EXIT_IO serial trapping verified in GitHub CI.", stack: ["C11", "Linux /dev/kvm", "x86-64 NASM", "GitHub Actions CI"], repo: "https://github.com/devil-monarch/tiny-kvm-vmm", role: "recruiter" },
    "systems":     { problem: "Kernel scheduling, virtual memory translation, and syscall filtering are hard to inspect statically.", arch: "Engineered a 7-module zero-backend browser workbench simulating Round-Robin/SJF scheduling, Intel VT-x/EPT 2-stage address translation, x86 debugging, and eBPF/Seccomp rule enforcement.", stack: ["Vanilla JS", "CPU/MMU Simulation", "VT-x / EPT", "eBPF / Seccomp"], repo: "https://github.com/devil-monarch/devil-monarch.github.io", role: "recruiter" },
    "ai-lab":      { problem: "ML concepts like backpropagation and Transformer self-attention often feel like black boxes.", arch: "Implemented live browser-side forward/backward neural network passes, interactive Q·Kᵀ/√dₖ attention heatmaps, A* pathfinding, K-Means clustering, and a drawable 0–9 digit classifier.", stack: ["JavaScript", "Canvas 2D", "Matrix Math", "Self-Attention"], repo: "https://github.com/devil-monarch/devil-monarch.github.io", role: "recruiter" },
    "os":          { problem: "Standard static resumes fail to demonstrate real UI architecture and systems fluency.", arch: "Built a bootable Arch/Hyprland-inspired web OS featuring a 2s BIOS splash, window manager with drag/z-index stacking, live GitHub telemetry pulse, and a native eBPF guard simulator.", stack: ["HTML5", "CSS Glassmorphism", "Window Manager", "GitHub API"], repo: "https://github.com/devil-monarch/devil-monarch.github.io", role: "recruiter" },
    "net-lab":     { problem: "Network protocols and DDoS mitigation are rarely interactive outside packet captures.", arch: "Visualized stateful TCP 3-Way Handshakes with configurable packet drop & RTO retransmission, live TLS 1.3 Diffie-Hellman key exchange math, and a token-bucket firewall.", stack: ["TCP/IP State Machine", "TLS 1.3 Math", "Token Bucket", "Canvas"], repo: "https://github.com/devil-monarch/devil-monarch.github.io", role: "recruiter" },
    "ide":         { problem: "Running real Python algorithms in a portfolio normally requires paying for sandboxed backend containers.", arch: "Integrated Pyodide WebAssembly to run genuine CPython 3.12 directly inside the browser tab with preloaded Dijkstra, Perceptron ML, and web-scraping presets.", stack: ["Pyodide WASM", "CPython 3.12", "Zero Backend", "Code Editor"], repo: "https://github.com/devil-monarch/devil-monarch.github.io", role: "recruiter" },
    "world":       { problem: "Most 3D portfolios lock users onto rails instead of letting them explore space freely.", arch: "Created a walkable Three.js sanctuary with 9 interactive project monoliths, live minimap radar, collectible Monarch Shards, and an eBPF dome defense mini-event.", stack: ["Three.js", "WebGL", "First-Person Controls", "Spatial Radar"], repo: "https://github.com/devil-monarch/devil-monarch.github.io", role: "recruiter" },
    "games":       { problem: "Shipping smooth arcade mechanics across both desktop and mobile browsers offline.", arch: "Built 15 standalone games (Boss Rush, 3D Endless Runner, Rhythm, Tower Defense, Drift Racer, Ghost Co-Op) packaged as an offline-capable PWA with shared local high-score tracking.", stack: ["HTML5 Canvas", "Three.js", "Web Audio", "Offline PWA"], repo: "https://github.com/devil-monarch/devil-monarch.github.io", role: "client" },
    "ui-aurelia":  { problem: "Financial dashboards often feel cluttered or overly sterile.", arch: "Designed a Swiss-grid treasury interface on a warm bone canvas (#F6F5F0) with tabular monospace balances, live multi-currency conversion, and instant card freeze state.", stack: ["Figma Systems", "Swiss Grid", "Tabular Type", "Design Tokens"], repo: "https://github.com/devil-monarch/works", role: "client" },
    "ui-kuro":     { problem: "Luxury e-commerce suffers when generic template chrome overpowers the garment.", arch: "Crafted an asymmetric 58/42 editorial storefront pairing Cormorant Garamond italic drama with 1px brutalist hairlines and live textile colorway switching.", stack: ["Editorial UI", "Colorway State", "Hairline Grids", "Typography"], repo: "https://github.com/devil-monarch/works", role: "client" },
    "ui-solstice": { problem: "Audio apps rarely communicate acoustic warmth through their interface.", arch: "Built a frosted spatial glass player with aurora ambient lighting, reactive track queues, and tactile reverb depth controls.", stack: ["Spatial Glass UI", "Aurora Gradients", "Audio Controls"], repo: "https://github.com/devil-monarch/works", role: "client" },
    "ui-linearis": { problem: "Issue trackers slow engineers down when visual noise competes with ticket state.", arch: "Engineered a monochrome dark SaaS workspace with low-elevation borders, live instant filtering, and one-click semantic status cycling.", stack: ["SaaS UI", "Dense Tables", "Instant Filter", "State Pills"], repo: "https://github.com/devil-monarch/works", role: "client" }
  };

  const CATEGORIES = ["All", "3D & Spatial", "Fluid & Shaders", "Editorial & Kinetic", "Interactive Artifacts"];
  const REEL_IDS = [
    "action-spiral", "dot-matrix-reveal", "liquid-reveal", "particle-disintegrate",
    "hyperspace-tunnel", "record-wall", "rift-transition", "floral-scramble",
    "book-flip", "warped-grid", "walkthrough-zoom"
  ];

  /* ===========================================================================
     1. STYLES FOR PRO SUITE V2
     =========================================================================== */
  const styleEl = document.createElement("style");
  styleEl.id = "studio-pro-styles";
  styleEl.textContent = `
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

    /* Audio-Reactive Subtle Stage Aura */
    #proAudioAura {
      position: fixed; inset: 0; z-index: 4; pointer-events: none; opacity: 0;
      background: radial-gradient(circle at 50% 50%, rgba(103,232,249,0.22), rgba(232,121,249,0.12) 45%, transparent 72%);
      mix-blend-mode: screen; transition: opacity 0.25s ease;
    }

    /* One-Time First-Visit Discovery Nudge */
    #proNudge {
      position: fixed; top: 68px; left: 50%; transform: translateX(-50%) translateY(-6px); z-index: 70;
      display: inline-flex; align-items: center; gap: 10px;
      padding: 8px 14px; border-radius: 999px;
      background: rgba(10, 14, 28, 0.92); border: 1px solid rgba(103, 232, 249, 0.55);
      backdrop-filter: blur(16px); color: #f8fafc;
      font-family: "JetBrains Mono", monospace; font-size: 0.66rem; letter-spacing: 0.05em;
      box-shadow: 0 18px 45px rgba(0, 0, 0, 0.55), 0 0 24px rgba(103, 232, 249, 0.18);
      opacity: 0; pointer-events: none; transition: opacity 0.3s ease, transform 0.3s ease;
      white-space: nowrap;
    }
    #proNudge.show { opacity: 1; pointer-events: auto; transform: translateX(-50%) translateY(0); }
    #proNudge::before {
      content: ""; position: absolute; top: -6px; left: 50%; transform: translateX(-50%) rotate(45deg);
      width: 10px; height: 10px; background: rgba(10, 14, 28, 0.95);
      border-top: 1px solid rgba(103, 232, 249, 0.55); border-left: 1px solid rgba(103, 232, 249, 0.55);
    }
    #proNudgeClose { background: none; border: none; color: #94a3b8; cursor: pointer; font-size: 0.8rem; padding: 0 2px; }

    /* Cinema Showreel Progress Bar */
    #proReelBar { position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 160; background: rgba(255,255,255,0.1); pointer-events: none; opacity: 0; transition: opacity 0.25s ease; }
    #proReelBar.on { opacity: 1; }
    #proReelFill { height: 100%; width: 0%; background: linear-gradient(90deg, #67e8f9, #e879f9, #f59e0b); box-shadow: 0 0 12px #67e8f9; }

    /* Toast */
    #proToast {
      position: fixed; top: 76px; left: 50%; transform: translateX(-50%) translateY(-8px); z-index: 195;
      padding: 8px 16px; border-radius: 999px;
      background: rgba(9, 12, 22, 0.94); border: 1px solid rgba(103, 232, 249, 0.55);
      color: #f8fafc; font-family: "JetBrains Mono", monospace; font-size: 0.68rem; font-weight: 700;
      backdrop-filter: blur(14px); box-shadow: 0 14px 36px rgba(0, 0, 0, 0.55);
      opacity: 0; pointer-events: none; transition: opacity 0.2s ease, transform 0.2s ease; white-space: nowrap;
    }
    #proToast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

    /* Contact Sheet Modal */
    #proGridModal {
      position: fixed; inset: 0; z-index: 145;
      background: rgba(5, 7, 14, 0.91); backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
      overflow-y: auto; padding: 30px clamp(16px, 4vw, 52px) 60px;
      opacity: 0; pointer-events: none; transform: scale(1.02);
      transition: opacity 0.24s ease, transform 0.24s ease;
    }
    #proGridModal.open { opacity: 1; pointer-events: auto; transform: scale(1); }
    .pg-inner { max-width: 1240px; margin: 0 auto; }
    .pg-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px; padding-bottom: 18px; border-bottom: 1px solid rgba(255,255,255,0.14); }
    .pg-tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 16px 0 20px; align-items: center; }
    .pg-tab {
      padding: 7px 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.16);
      background: rgba(255,255,255,0.04); color: #cbd5e1; cursor: pointer;
      font-family: "JetBrains Mono", monospace; font-size: 0.66rem; font-weight: 700; transition: all 0.15s ease;
    }
    .pg-tab.active, .pg-tab:hover { background: #ffffff; color: #05070e; border-color: #fff; }
    .pg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(235px, 1fr)); gap: 14px; }
    .pg-tile {
      position: relative; text-align: left; border-radius: 18px; overflow: hidden; cursor: pointer;
      background: rgba(13, 17, 30, 0.86); border: 1px solid rgba(255,255,255,0.12);
      color: #f8fafc; padding: 0; display: flex; flex-direction: column;
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .pg-tile:hover { transform: translateY(-4px); border-color: #67e8f9; box-shadow: 0 20px 45px rgba(0,0,0,0.55); }
    .pg-tile.is-current { border-color: #e879f9; box-shadow: 0 0 0 1px #e879f9, 0 18px 40px rgba(232,121,249,0.24); }
    .pg-preview { height: 84px; width: 100%; position: relative; padding: 12px 14px; display: flex; justify-content: space-between; align-items: flex-start; }
    .pg-preview::after { content: ""; position: absolute; inset: 0; background: radial-gradient(circle at 80% 20%, rgba(255,255,255,0.22), transparent 55%); pointer-events: none; }
    .pg-body { padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 5px; }
    .pg-name { font-family: "Space Grotesk", sans-serif; font-weight: 700; font-size: 0.98rem; color: #fff; }
    .pg-tag { font-size: 0.72rem; color: #94a3b8; line-height: 1.4; }

    /* Command Palette */
    #proCmdBackdrop {
      position: fixed; inset: 0; z-index: 155;
      background: rgba(4, 6, 12, 0.74); backdrop-filter: blur(14px);
      display: flex; align-items: flex-start; justify-content: center; padding: 10vh 16px 24px;
      opacity: 0; pointer-events: none; transition: opacity 0.18s ease;
    }
    #proCmdBackdrop.open { opacity: 1; pointer-events: auto; }
    .pc-shell { width: min(640px, 100%); border-radius: 20px; overflow: hidden; background: rgba(11,14,24,0.97); border: 1px solid rgba(103,232,249,0.35); box-shadow: 0 36px 90px rgba(0,0,0,0.78); }
    .pc-input-row { display: flex; align-items: center; gap: 10px; padding: 14px 18px; border-bottom: 1px solid rgba(255,255,255,0.1); }
    .pc-input { flex: 1; border: none; background: transparent; color: #fff; outline: none; font-family: "Plus Jakarta Sans", sans-serif; font-size: 0.95rem; }
    .pc-lens-bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 16px; background: rgba(255,255,255,0.03); border-bottom: 1px solid rgba(255,255,255,0.08); font-family: "JetBrains Mono", monospace; font-size: 0.62rem; color: #94a3b8; flex-wrap: wrap; }
    .pc-lens-pills { display: flex; gap: 4px; }
    .pc-lens-btn { border: 1px solid rgba(255,255,255,0.14); background: transparent; color: #cbd5e1; padding: 4px 10px; border-radius: 999px; font: inherit; font-weight: 700; cursor: pointer; }
    .pc-lens-btn.active { background: #67e8f9; color: #05070e; border-color: #67e8f9; }
    .pc-results { max-height: 50vh; overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 3px; }
    .pc-item { width: 100%; border: 1px solid transparent; background: transparent; color: #cbd5e1; padding: 9px 12px; border-radius: 12px; cursor: pointer; text-align: left; display: flex; justify-content: space-between; align-items: center; gap: 12px; font-size: 0.84rem; }
    .pc-item.sel, .pc-item:hover { background: rgba(103,232,249,0.14); border-color: rgba(103,232,249,0.4); color: #fff; }
    .pc-badge { font-family: "JetBrains Mono", monospace; font-size: 0.58rem; padding: 3px 8px; border-radius: 999px; background: rgba(255,255,255,0.08); color: #94a3b8; white-space: nowrap; }
    .pc-foot { padding: 9px 16px; border-top: 1px solid rgba(255,255,255,0.08); display: flex; justify-content: space-between; font-family: "JetBrains Mono", monospace; font-size: 0.6rem; color: #64748b; }

    /* Tech X-Ray + Live Shader Mixer + GitHub Telemetry HUD */
    #proXrayToggle {
      position: fixed; left: 18px; top: 72px; z-index: 58;
      padding: 5px 11px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.18);
      background: rgba(10,14,26,0.72); color: #94a3b8; cursor: pointer;
      backdrop-filter: blur(12px); font-family: "JetBrains Mono", monospace;
      font-size: 0.62rem; font-weight: 700; letter-spacing: 0.08em; transition: all 0.16s ease;
    }
    #proXrayToggle:hover, #proXrayToggle.active { color: #05070e; background: #67e8f9; border-color: #67e8f9; }
    body.theme-light #proXrayToggle { background: rgba(255,255,255,0.82); border-color: rgba(12,12,14,0.16); color: #18181b; }
    body.theme-light #proXrayToggle.active { background: #09090b; color: #fff; border-color: #09090b; }

    #proXrayPanel {
      position: fixed; left: 18px; top: 108px; z-index: 58; width: min(332px, calc(100vw - 36px));
      max-height: calc(100vh - 132px); overflow-y: auto;
      padding: 14px 16px; border-radius: 16px;
      background: rgba(8, 11, 20, 0.94); border: 1px solid rgba(103, 232, 249, 0.35);
      backdrop-filter: blur(18px); color: #e2e8f0; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
      opacity: 0; pointer-events: none; transform: translateY(-8px);
      transition: opacity 0.2s ease, transform 0.2s ease; font-family: "JetBrains Mono", monospace;
    }
    #proXrayPanel.open { opacity: 1; pointer-events: auto; transform: translateY(0); }
    .xr-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
    .xr-fps { font-size: 1.05rem; font-weight: 800; color: #6ee7b7; }
    .xr-q-btn { padding: 3px 9px; border-radius: 999px; border: 1px solid rgba(103,232,249,0.45); background: rgba(103,232,249,0.12); color: #67e8f9; font: inherit; font-size: 0.58rem; font-weight: 800; cursor: pointer; }
    .xr-spark { width: 100%; height: 26px; display: block; margin-bottom: 9px; border-radius: 6px; background: rgba(255,255,255,0.04); }
    .xr-pipe { font-size: 0.61rem; color: #f5d0fe; line-height: 1.45; margin-bottom: 5px; }
    .xr-note { font-family: "Plus Jakarta Sans", sans-serif; font-size: 0.72rem; color: #94a3b8; line-height: 1.45; }
    .xr-sec { margin-top: 11px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.1); }
    .xr-label { font-size: 0.56rem; letter-spacing: 0.14em; color: #64748b; margin-bottom: 6px; display: flex; justify-content: space-between; }
    .xr-pal-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; }
    .xr-pal-btn {
      padding: 5px 4px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12);
      background: rgba(255,255,255,0.04); color: #cbd5e1; font: inherit; font-size: 0.56rem;
      cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 4px;
    }
    .xr-pal-btn.active { border-color: #67e8f9; background: rgba(103,232,249,0.16); color: #fff; }
    .xr-swatch { width: 18px; height: 6px; border-radius: 999px; }
    .xr-actions-row { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 8px; }
    .xr-act-btn {
      padding: 6px 8px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.16);
      background: rgba(255,255,255,0.05); color: #e2e8f0; font: inherit; font-size: 0.6rem;
      font-weight: 700; cursor: pointer; text-align: center;
    }
    .xr-act-btn:hover, .xr-act-btn.active { background: #67e8f9; color: #05070e; border-color: #67e8f9; }
    .xr-gh-box { font-size: 0.6rem; color: #cbd5e1; line-height: 1.55; padding: 8px 10px; border-radius: 10px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); }

    /* Role Lens Floating Dock (Active in Recruiter / Client Modes) */
    #proLensDock {
      position: fixed; right: 18px; top: 72px; z-index: 57;
      width: min(300px, calc(100vw - 36px)); padding: 13px 14px; border-radius: 16px;
      background: rgba(8, 11, 20, 0.9); border: 1px solid rgba(232, 121, 249, 0.42);
      backdrop-filter: blur(16px); color: #f8fafc;
      box-shadow: 0 22px 55px rgba(0, 0, 0, 0.55);
      display: none; flex-direction: column; gap: 9px;
      font-family: "JetBrains Mono", monospace;
    }
    #proLensDock.show { display: flex; }
    .ld-chip-list { display: flex; flex-wrap: wrap; gap: 5px; }
    .ld-chip {
      padding: 5px 9px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.16);
      background: rgba(255,255,255,0.06); color: #e2e8f0; font: inherit; font-size: 0.6rem;
      cursor: pointer; text-decoration: none;
    }
    .ld-chip:hover { border-color: #67e8f9; color: #fff; background: rgba(103,232,249,0.16); }
    .ld-chip.primary { background: #ffffff; color: #05070e; border-color: #fff; font-weight: 800; }

    /* Quick Architecture Preview Drawer */
    #proBriefBackdrop {
      position: fixed; inset: 0; z-index: 165;
      background: rgba(4, 6, 12, 0.65); backdrop-filter: blur(10px);
      display: flex; justify-content: flex-end;
      opacity: 0; pointer-events: none; transition: opacity 0.22s ease;
    }
    #proBriefBackdrop.open { opacity: 1; pointer-events: auto; }
    .pb-drawer {
      width: min(460px, 100vw); height: 100%; overflow-y: auto;
      background: rgba(9, 12, 22, 0.98); border-left: 1px solid rgba(103, 232, 249, 0.35);
      padding: 26px 24px 36px; color: #f8fafc;
      transform: translateX(30px); transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
      display: flex; flex-direction: column; justify-content: space-between; gap: 18px;
    }
    #proBriefBackdrop.open .pb-drawer { transform: translateX(0); }
    .pb-block { padding: 13px 15px; border-radius: 14px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.09); margin-top: 10px; }
    .pb-h { font-family: "JetBrains Mono", monospace; font-size: 0.6rem; letter-spacing: 0.16em; color: #67e8f9; margin-bottom: 5px; }
    .pb-p { font-size: 0.84rem; line-height: 1.6; color: #cbd5e1; }
    .pb-pills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
    .pb-pill { font-family: "JetBrains Mono", monospace; font-size: 0.62rem; padding: 4px 10px; border-radius: 999px; background: rgba(103,232,249,0.12); border: 1px solid rgba(103,232,249,0.3); color: #bae6fd; }
    .pb-nav-list { display: flex; gap: 5px; overflow-x: auto; padding-bottom: 4px; margin-top: 8px; }
    .pb-mini-tab { border: 1px solid rgba(255,255,255,0.14); background: transparent; color: #94a3b8; padding: 4px 9px; border-radius: 999px; font-family: "JetBrains Mono", monospace; font-size: 0.58rem; cursor: pointer; white-space: nowrap; }
    .pb-mini-tab.active { background: #fff; color: #05070e; border-color: #fff; font-weight: 700; }

    @media (max-width: 780px) {
      #proXrayToggle { top: auto; bottom: 14px; right: 14px; left: auto; }
      #proXrayPanel { top: auto; bottom: 52px; right: 14px; left: auto; max-height: 68vh; }
      #proLensDock { top: auto; bottom: 56px; left: 14px; right: auto; width: calc(100vw - 28px); }
      #proNudge { top: 112px; font-size: 0.6rem; }
    }
  `;
  document.head.appendChild(styleEl);

  /* ===========================================================================
     2. MOUNT NAVBAR PRO CONTROLS & GLOBAL OVERLAYS
     =========================================================================== */
  const switcher = document.getElementById("styleSwitcher");
  const navPill = document.getElementById("topNavPill");
  const modeHost = document.getElementById("modeHost");

  const gridBtn = document.createElement("button");
  gridBtn.type = "button"; gridBtn.className = "sp-pro-btn"; gridBtn.id = "proGridBtn";
  gridBtn.title = "Visual Contact Sheet of all 21 styles (Shortcut: G)"; gridBtn.textContent = "⊞";

  const reelBtn = document.createElement("button");
  reelBtn.type = "button"; reelBtn.className = "sp-pro-btn"; reelBtn.id = "proReelBtn";
  reelBtn.title = "Toggle Hands-Free Cinema Showreel"; reelBtn.textContent = "▶";

  const shareBtn = document.createElement("button");
  shareBtn.type = "button"; shareBtn.className = "sp-pro-btn"; shareBtn.id = "proShareBtn";
  shareBtn.title = "Copy direct share link (including active palette)"; shareBtn.textContent = "⎘";

  if (switcher) {
    switcher.insertBefore(gridBtn, switcher.firstChild);
    switcher.appendChild(reelBtn);
    switcher.appendChild(shareBtn);
  }

  let synthNavBtn = null;
  if (navPill) {
    const cmdBtn = document.createElement("button");
    cmdBtn.type = "button"; cmdBtn.id = "proCmdBtn"; cmdBtn.title = "Command Palette & Role Lens (Ctrl+K)";
    cmdBtn.textContent = "⌘K";
    cmdBtn.addEventListener("click", () => openCmdPalette());

    synthNavBtn = document.createElement("button");
    synthNavBtn.type = "button"; synthNavBtn.id = "proSynthNavBtn";
    synthNavBtn.title = "Toggle Generative Ambient Synth & Audio-Reactive Pulse";
    synthNavBtn.textContent = "♪";

    navPill.insertBefore(synthNavBtn, navPill.firstChild);
    navPill.insertBefore(cmdBtn, navPill.firstChild);
  }

  const uiFrag = document.createElement("div");
  uiFrag.innerHTML = `
    <div id="proAudioAura" aria-hidden="true"></div>
    <div id="proReelBar"><div id="proReelFill"></div></div>
    <div id="proToast">Ready ✓</div>

    <div id="proNudge" role="status">
      <span>✦ <strong>21 live styles</strong> inside — press <strong>G</strong> or click <strong>›</strong></span>
      <button type="button" id="proNudgeClose" aria-label="Dismiss tip">✕</button>
    </div>

    <section id="proGridModal" aria-hidden="true">
      <div class="pg-inner">
        <div class="pg-head">
          <div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.66rem;letter-spacing:0.18em;color:#67e8f9;">VISUAL CONTACT SHEET // PRESS G OR ESC TO CLOSE</div>
            <h2 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(1.6rem,4vw,2.6rem);margin-top:4px;" id="pgHeading">All 21 Interactive Styles</h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="pg-tab" id="pgBriefsBtn">📋 Architecture Briefs</button>
            <button type="button" class="pg-tab" id="pgShuffleBtn">🎲 Shuffle</button>
            <button type="button" class="pg-tab" id="pgReelBtn">▶ Showreel</button>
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
          <input type="text" class="pc-input" id="proCmdInput" placeholder="Search 21 styles, 12 architecture briefs, palettes, or actions..." autocomplete="off" />
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#64748b;">ESC</span>
        </div>
        <div class="pc-lens-bar">
          <span>VIEWING LENS:</span>
          <div class="pc-lens-pills" id="proCmdLensPills">
            <button type="button" class="pc-lens-btn active" data-lens="explorer">Explorer</button>
            <button type="button" class="pc-lens-btn" data-lens="recruiter">Recruiter</button>
            <button type="button" class="pc-lens-btn" data-lens="client">Client</button>
          </div>
        </div>
        <div class="pc-results" id="proCmdResults"></div>
        <div class="pc-foot">
          <span>↑↓ Navigate · ↵ Open</span>
          <span>G Grid · [ ] Cycle · Shift+Click Brief · Ctrl+K Search</span>
        </div>
      </div>
    </div>

    <button type="button" id="proXrayToggle" title="Inspect Live FPS, Shader Mixer, Audio & GitHub">&lt;/&gt; X-Ray</button>
    <aside id="proXrayPanel" aria-label="Technical Architecture & Shader Mixer">
      <div class="xr-top">
        <div>
          <div style="font-size:0.56rem;color:#64748b;letter-spacing:0.14em;">LIVE TELEMETRY</div>
          <div class="xr-fps"><span id="xrFpsVal">60</span> <span style="font-size:0.62rem;color:#94a3b8;">FPS</span></div>
        </div>
        <button type="button" class="xr-q-btn" id="xrQualityBtn">ULTRA · 2× DPR</button>
      </div>
      <canvas class="xr-spark" id="xrSparkCanvas" width="290" height="26"></canvas>
      <div class="xr-pipe" id="xrPipeText">Three.js · Fresnel Bone Shader</div>
      <div class="xr-note" id="xrNoteText">26 articulated vertebrae on a sagittal S-curve.</div>

      <div class="xr-sec">
        <div class="xr-label"><span>LIVE SHADER / PALETTE MIXER</span><span id="xrIntVal">100%</span></div>
        <div class="xr-pal-row" id="xrPalRow"></div>
        <input type="range" id="xrIntSlider" min="60" max="140" value="100" style="width:100%;margin-top:8px;accent-color:#67e8f9;cursor:pointer;" />
      </div>

      <div class="xr-sec">
        <div class="xr-label"><span>STUDIO TOOLS</span><span id="xrAudioState">AUDIO: IDLE</span></div>
        <div class="xr-actions-row">
          <button type="button" class="xr-act-btn" id="xrSynthBtn">♪ Ambient Synth</button>
          <button type="button" class="xr-act-btn" id="xrMicBtn">🎙 Mic Sync</button>
          <button type="button" class="xr-act-btn" id="xrSnapBtn">📸 Capture PNG</button>
          <button type="button" class="xr-act-btn" id="xrBriefBtn">📋 Arch Briefs</button>
        </div>
      </div>

      <div class="xr-sec">
        <div class="xr-label"><span>LIVE GITHUB TELEMETRY</span><span>@devil-monarch</span></div>
        <div class="xr-gh-box" id="xrGhBox">Syncing public GitHub stats…</div>
      </div>
    </aside>

    <aside id="proLensDock" aria-label="Curated Role Lens"></aside>

    <div id="proBriefBackdrop" aria-hidden="true">
      <aside class="pb-drawer" id="proBriefDrawer" aria-label="Project Architecture Preview"></aside>
    </div>
  `;
  document.body.appendChild(uiFrag);

  const toastEl = document.getElementById("proToast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2300);
  }

  /* ===========================================================================
     3. ONE-TIME FIRST-VISIT DISCOVERY NUDGE
     =========================================================================== */
  const nudgeEl = document.getElementById("proNudge");
  function dismissNudge() {
    nudgeEl.classList.remove("show");
    try { localStorage.setItem("monarch_nudge_seen", "1"); } catch (_e) {}
  }
  const alreadySawNudge = (() => { try { return localStorage.getItem("monarch_nudge_seen") === "1"; } catch (_e) { return false; } })();
  if (!alreadySawNudge) {
    setTimeout(() => { if (!SHELL.getOverlayId()) nudgeEl.classList.add("show"); }, 1100);
    setTimeout(dismissNudge, 7200);
    document.getElementById("proNudgeClose").addEventListener("click", dismissNudge);
    ["swNextBtn", "swPrevBtn", "swLabelBtn", "proGridBtn"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", dismissNudge, { once: true });
    });
  }

  /* ===========================================================================
     4. LIVE SHADER / PALETTE MIXER + INTENSITY + URL QUERY SYNC
     =========================================================================== */
  let activePalette = "cyan";
  let activeIntensity = 100;
  let audioEnergy = 0;

  const xrPalRow = document.getElementById("xrPalRow");
  const xrIntSlider = document.getElementById("xrIntSlider");
  const xrIntVal = document.getElementById("xrIntVal");

  function applyStageFilter() {
    if (!modeHost) return;
    const pal = PALETTES[activePalette] || PALETTES.cyan;
    const mult = activeIntensity / 100;
    const parts = [];
    if (pal.filter) parts.push(pal.filter);
    if (Math.abs(mult - 1) > 0.02 || audioEnergy > 0.04) {
      const sat = (mult + audioEnergy * 0.25).toFixed(2);
      const bri = (0.94 + mult * 0.06 + audioEnergy * 0.1).toFixed(2);
      parts.push(`saturate(${sat}) brightness(${bri})`);
    }
    modeHost.style.filter = parts.length ? parts.join(" ") : "none";
  }

  function setPalette(key, syncUrl = true) {
    if (!PALETTES[key]) key = "cyan";
    activePalette = key;
    const pal = PALETTES[key];
    document.documentElement.style.setProperty("--accent-a", pal.a);
    document.documentElement.style.setProperty("--accent-b", pal.b);
    applyStageFilter();
    xrPalRow.querySelectorAll(".xr-pal-btn").forEach((b) => b.classList.toggle("active", b.dataset.pal === key));

    if (syncUrl) {
      try {
        const u = new URL(window.location.href);
        if (key === "cyan") u.searchParams.delete("palette");
        else u.searchParams.set("palette", key);
        history.replaceState(null, "", u.pathname + u.search + u.hash);
      } catch (_e) {}
    }
  }

  Object.entries(PALETTES).forEach(([key, pal]) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "xr-pal-btn" + (key === "cyan" ? " active" : "");
    b.dataset.pal = key;
    b.innerHTML = `<span class="xr-swatch" style="background:linear-gradient(90deg,${pal.a},${pal.b});"></span><span>${key.toUpperCase()}</span>`;
    b.addEventListener("click", () => { setPalette(key, true); SHELL.SFX.tick(4); showToast(`Palette: ${pal.name}`); });
    xrPalRow.appendChild(b);
  });

  xrIntSlider.addEventListener("input", (e) => {
    activeIntensity = Number(e.target.value);
    xrIntVal.textContent = `${activeIntensity}%`;
    applyStageFilter();
  });

  // Read ?palette= from URL on boot
  try {
    const initPal = new URLSearchParams(window.location.search).get("palette");
    if (initPal && PALETTES[initPal]) setPalette(initPal, false);
  } catch (_e) {}

  /* ===========================================================================
     5. PROCEDURAL AMBIENT SYNTH & AUDIO-REACTIVE PULSE (+ OPTIONAL MIC SYNC)
     =========================================================================== */
  const audioAura = document.getElementById("proAudioAura");
  const xrSynthBtn = document.getElementById("xrSynthBtn");
  const xrMicBtn = document.getElementById("xrMicBtn");
  const xrAudioState = document.getElementById("xrAudioState");
  const brandOrb = document.querySelector(".brand-orb");

  let audioCtx = null, analyser = null, freqBins = null, masterGain = null;
  let synthNodes = [], chimeTimer = null, micStream = null, micSource = null;
  let audioMode = "off"; // "off" | "synth" | "mic"

  function ensureAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      freqBins = new Uint8Array(analyser.frequencyBinCount);
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.08;
      masterGain.connect(analyser);
      analyser.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function stopAllAudio() {
    synthNodes.forEach((n) => { try { n.stop && n.stop(); n.disconnect && n.disconnect(); } catch (_e) {} });
    synthNodes = [];
    clearInterval(chimeTimer); chimeTimer = null;
    if (micSource) { try { micSource.disconnect(); } catch (_e) {} micSource = null; }
    if (micStream) { micStream.getTracks().forEach((t) => t.stop()); micStream = null; }
    audioMode = "off";
    audioEnergy = 0;
    audioAura.style.opacity = "0";
    if (brandOrb) brandOrb.style.transform = "";
    xrSynthBtn.classList.remove("active");
    xrMicBtn.classList.remove("active");
    synthNavBtn && synthNavBtn.classList.remove("active");
    xrAudioState.textContent = "AUDIO: IDLE";
    applyStageFilter();
  }

  function startAmbientSynth() {
    stopAllAudio();
    const c = ensureAudioCtx();
    if (!c) { showToast("Web Audio unavailable"); return; }

    const filter = c.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    filter.Q.value = 2.4;
    filter.connect(masterGain);

    // Slow breathing LFO on lowpass cutoff
    const lfo = c.createOscillator(), lfoGain = c.createGain();
    lfo.frequency.value = 0.14; lfoGain.gain.value = 240;
    lfo.connect(lfoGain); lfoGain.connect(filter.frequency);
    lfo.start();
    synthNodes.push(lfo, lfoGain, filter);

    // Warm D-minor-9 ambient pad oscillators
    [73.42, 110.0, 164.81, 174.61].forEach((freq, i) => {
      const osc = c.createOscillator(), g = c.createGain();
      osc.type = i < 2 ? "sine" : "triangle";
      osc.frequency.value = freq;
      osc.detune.value = (i - 1.5) * 7;
      g.gain.value = i < 2 ? 0.24 : 0.09;
      osc.connect(g); g.connect(filter);
      osc.start();
      synthNodes.push(osc, g);
    });

    // Soft sparse pentatonic glass chimes
    const scale = [293.66, 349.23, 440.0, 523.25, 659.25, 880.0];
    chimeTimer = setInterval(() => {
      if (audioMode !== "synth" || !audioCtx) return;
      const now = audioCtx.currentTime;
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(scale[Math.floor(Math.random() * scale.length)], now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
      o.connect(g); g.connect(filter);
      o.start(now); o.stop(now + 1.85);
    }, 2200);

    audioMode = "synth";
    xrSynthBtn.classList.add("active");
    synthNavBtn && synthNavBtn.classList.add("active");
    xrAudioState.textContent = "SYNTH: LIVE";
    showToast("Ambient Synth + Audio-Reactive Pulse ON ♪");
  }

  async function startMicReactive() {
    stopAllAudio();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast("Microphone API unavailable in this browser");
      return;
    }
    try {
      const c = ensureAudioCtx();
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micSource = c.createMediaStreamSource(micStream);
      micSource.connect(analyser); // connect to analyser only (no speaker feedback!)
      audioMode = "mic";
      xrMicBtn.classList.add("active");
      xrAudioState.textContent = "MIC: REACTIVE";
      showToast("Mic Audio-Reactive Mode Active 🎙");
    } catch (_err) {
      showToast("Microphone permission declined");
    }
  }

  xrSynthBtn.addEventListener("click", () => audioMode === "synth" ? (stopAllAudio(), showToast("Ambient Synth OFF")) : startAmbientSynth());
  xrMicBtn.addEventListener("click", () => audioMode === "mic" ? (stopAllAudio(), showToast("Mic Sync OFF")) : startMicReactive());
  if (synthNavBtn) synthNavBtn.addEventListener("click", () => audioMode === "synth" ? (stopAllAudio(), showToast("Ambient Synth OFF")) : startAmbientSynth());

  /* ===========================================================================
     6. LIVE GITHUB TELEMETRY SYNC (@devil-monarch, 30-MIN SESSION CACHE)
     =========================================================================== */
  const xrGhBox = document.getElementById("xrGhBox");
  let ghTelemetry = {
    repos: 18, stars: 12, latestRepo: "tiny-kvm-vmm", latestWhen: "recent",
    langs: "C · Python · JavaScript · GLSL", live: false
  };

  function timeAgo(iso) {
    if (!iso) return "recent";
    const diffH = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 3600000));
    if (diffH < 24) return `${diffH}h ago`;
    const d = Math.floor(diffH / 24);
    return d < 30 ? `${d}d ago` : `${Math.floor(d / 30)}mo ago`;
  }

  function renderGhTelemetry() {
    xrGhBox.innerHTML = `
      <div style="display:flex;justify-content:space-between;">
        <span>REPOS: <strong style="color:#fff;">${ghTelemetry.repos}</strong></span>
        <span>STARS: <strong style="color:#fde047;">★ ${ghTelemetry.stars}</strong></span>
      </div>
      <div style="margin-top:4px;color:#67e8f9;">LAST PUSH: ${ghTelemetry.latestRepo} (${ghTelemetry.latestWhen})</div>
      <div style="margin-top:2px;color:#94a3b8;font-size:0.56rem;">${ghTelemetry.langs}</div>
    `;
    renderLensDock();
  }

  async function syncGitHub() {
    const CACHE_KEY = "monarch_gh_v1";
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (cached && Date.now() - cached.ts < 1800000) {
        ghTelemetry = cached.data;
        renderGhTelemetry();
        return;
      }
    } catch (_e) {}

    try {
      const [uRes, rRes] = await Promise.all([
        fetch("https://api.github.com/users/devil-monarch"),
        fetch("https://api.github.com/users/devil-monarch/repos?sort=pushed&per_page=10")
      ]);
      if (!uRes.ok || !rRes.ok) throw new Error("rate-limit");
      const user = await uRes.json();
      const repos = await rRes.json();
      const stars = Array.isArray(repos) ? repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0) : 0;
      const latest = Array.isArray(repos) && repos[0] ? repos[0] : null;
      const langCounts = {};
      (Array.isArray(repos) ? repos : []).forEach((r) => { if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1; });
      const topLangs = Object.entries(langCounts).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k]) => k).join(" · ") || "C · Python · JS";

      ghTelemetry = {
        repos: user.public_repos || 12,
        stars,
        latestRepo: latest ? latest.name : "works",
        latestWhen: latest ? timeAgo(latest.pushed_at) : "recent",
        langs: topLangs,
        live: true
      };
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: ghTelemetry })); } catch (_e) {}
    } catch (_err) {
      // Graceful cached/static telemetry fallback
    }
    renderGhTelemetry();
  }
  syncGitHub();

  /* ===========================================================================
     7. QUICK ARCHITECTURE PREVIEW DRAWER (PROBLEM -> ARCHITECTURE -> STACK)
     =========================================================================== */
  const briefBackdrop = document.getElementById("proBriefBackdrop");
  const briefDrawer = document.getElementById("proBriefDrawer");

  function openBriefDrawer(itemId) {
    const items = SHELL.DATA.ITEMS;
    const item = items.find((x) => x.id === itemId) || items[0];
    const br = ARCH_BRIEFS[item.id] || {
      problem: "Delivering interactive, zero-friction engineering software directly in the browser.",
      arch: item.desc,
      stack: item.tags.split("•").map((s) => s.trim()),
      repo: "https://github.com/devil-monarch"
    };

    briefDrawer.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;letter-spacing:0.16em;color:#67e8f9;">ARCHITECTURE BRIEF // ${item.level}</span>
          <button type="button" id="pbCloseBtn" style="background:none;border:none;color:#94a3b8;font-size:1.1rem;cursor:pointer;">✕</button>
        </div>
        <h2 style="font-family:'Space Grotesk',sans-serif;font-size:1.55rem;line-height:1.12;margin-top:8px;">${item.title}</h2>
        <div style="font-family:'JetBrains Mono',monospace;font-size:0.64rem;color:#f5d0fe;margin-top:4px;">${item.badge}</div>

        <div class="pb-nav-list" id="pbMiniTabs">
          ${items.map((x) => `<button type="button" class="pb-mini-tab ${x.id === item.id ? "active" : ""}" data-bid="${x.id}">${x.title.split("—")[0].split("(")[0].trim()}</button>`).join("")}
        </div>

        <div class="pb-block">
          <div class="pb-h">01 // PROBLEM STATEMENT</div>
          <div class="pb-p">${br.problem}</div>
        </div>
        <div class="pb-block">
          <div class="pb-h">02 // SYSTEM ARCHITECTURE</div>
          <div class="pb-p">${br.arch}</div>
        </div>
        <div class="pb-block">
          <div class="pb-h">03 // CORE STACK</div>
          <div class="pb-pills">${br.stack.map((t) => `<span class="pb-pill">${t}</span>`).join("")}</div>
        </div>
        <div class="pb-block" style="border-color:rgba(16,185,129,0.3);background:rgba(16,185,129,0.06);">
          <div class="pb-h" style="color:#6ee7b7;">GITHUB PULSE // @devil-monarch</div>
          <div class="pb-p" style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;">${ghTelemetry.repos} public repos · ★ ${ghTelemetry.stars} · Last push: ${ghTelemetry.latestRepo} (${ghTelemetry.latestWhen})</div>
        </div>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:14px;border-top:1px solid rgba(255,255,255,0.1);">
        <button type="button" id="pbLaunchBtn" style="flex:1;padding:11px 16px;border-radius:999px;border:none;background:#ffffff;color:#05070e;font-family:'JetBrains Mono',monospace;font-size:0.7rem;font-weight:800;cursor:pointer;">${item.cta}</button>
        <a href="${br.repo}" target="_blank" rel="noopener noreferrer" style="padding:11px 16px;border-radius:999px;border:1px solid rgba(255,255,255,0.22);color:#fff;text-decoration:none;font-family:'JetBrains Mono',monospace;font-size:0.7rem;font-weight:700;">Source ↗</a>
      </div>
    `;

    briefDrawer.querySelector("#pbCloseBtn").addEventListener("click", closeBriefDrawer);
    briefDrawer.querySelector("#pbLaunchBtn").addEventListener("click", () => { closeBriefDrawer(); SHELL.openItem(item); });
    briefDrawer.querySelectorAll(".pb-mini-tab").forEach((b) => b.addEventListener("click", () => openBriefDrawer(b.dataset.bid)));

    briefBackdrop.classList.add("open");
    briefBackdrop.setAttribute("aria-hidden", "false");
    SHELL.SFX.tick(3);
  }

  function closeBriefDrawer() {
    briefBackdrop.classList.remove("open");
    briefBackdrop.setAttribute("aria-hidden", "true");
  }
  briefBackdrop.addEventListener("click", (e) => { if (e.target === briefBackdrop) closeBriefDrawer(); });
  document.getElementById("xrBriefBtn").addEventListener("click", () => openBriefDrawer("kvm"));

  // Shift+Click anywhere on the stage opens the Architecture Brief drawer for quick inspection
  window.addEventListener("click", (e) => {
    if (!e.shiftKey) return;
    if (e.target.closest("#proBriefBackdrop, #proCmdBackdrop, #proGridModal")) return;
    e.preventDefault();
    openBriefDrawer("kvm");
  });

  /* ===========================================================================
     8. ROLE-BASED LENS (EXPLORER / RECRUITER / CLIENT)
     =========================================================================== */
  const lensDock = document.getElementById("proLensDock");
  let activeLens = "explorer";

  function renderLensDock() {
    document.querySelectorAll(".pc-lens-btn").forEach((b) => b.classList.toggle("active", b.dataset.lens === activeLens));
    if (activeLens === "explorer") {
      lensDock.classList.remove("show");
      return;
    }
    lensDock.classList.add("show");
    if (activeLens === "recruiter") {
      lensDock.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:0.6rem;color:#67e8f9;letter-spacing:0.14em;">RECRUITER LENS // SWE &amp; AI</span>
          <button type="button" id="lensExitBtn" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:0.75rem;">✕</button>
        </div>
        <div style="font-size:0.62rem;color:#cbd5e1;line-height:1.45;">
          B.Tech CSE (AI/ML) · <strong>${ghTelemetry.repos}</strong> repos · Last push: <strong>${ghTelemetry.latestRepo}</strong> (${ghTelemetry.latestWhen})
        </div>
        <div class="ld-chip-list">
          <a href="${SHELL.DATA.OG}/avinaba_maity_cv.pdf" target="_blank" rel="noopener noreferrer" class="ld-chip primary">ATS CV ↓</a>
          <button type="button" class="ld-chip" data-brief="kvm">KVM Hypervisor</button>
          <button type="button" class="ld-chip" data-brief="systems">Systems/eBPF</button>
          <button type="button" class="ld-chip" data-brief="ai-lab">AI/ML Lab</button>
          <button type="button" class="ld-chip" data-brief="os">MONARCH OS</button>
          <button type="button" class="ld-chip" id="lensAboutBtn">About Me</button>
        </div>
      `;
    } else {
      lensDock.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:0.6rem;color:#f5d0fe;letter-spacing:0.14em;">CLIENT LENS // FREELANCE &amp; UI/UX</span>
          <button type="button" id="lensExitBtn" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:0.75rem;">✕</button>
        </div>
        <div style="font-size:0.62rem;color:#cbd5e1;line-height:1.45;">
          Custom Python Discord Bots, Playwright Scrapers &amp; Figma UI/UX — 2–5 day delivery.
        </div>
        <div class="ld-chip-list">
          <a href="https://www.fiverr.com/devilmonarch" target="_blank" rel="noopener noreferrer" class="ld-chip primary">Fiverr Escrow ↗</a>
          <a href="${SHELL.DATA.OG}/studio.html" target="_blank" rel="noopener noreferrer" class="ld-chip">Instant Quote ↗</a>
          <button type="button" class="ld-chip" data-brief="ui-aurelia">Aurelia UI</button>
          <button type="button" class="ld-chip" data-brief="ui-kuro">Kuro UI</button>
          <button type="button" class="ld-chip" id="lensCopyEmail">Copy Email ❐</button>
        </div>
      `;
    }

    lensDock.querySelector("#lensExitBtn")?.addEventListener("click", () => setLens("explorer"));
    lensDock.querySelector("#lensAboutBtn")?.addEventListener("click", () => SHELL.openOverlay("about"));
    lensDock.querySelector("#lensCopyEmail")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(SHELL.DATA.EMAIL).catch(() => {});
      showToast(`Copied ${SHELL.DATA.EMAIL} ✓`);
    });
    lensDock.querySelectorAll("[data-brief]").forEach((b) => b.addEventListener("click", () => openBriefDrawer(b.dataset.brief)));
  }

  function setLens(lens) {
    activeLens = lens;
    renderLensDock();
    SHELL.SFX.tick(2);
    if (lens !== "explorer") showToast(`${lens.toUpperCase()} Lens Active`);
  }

  document.querySelectorAll("#proCmdLensPills .pc-lens-btn").forEach((b) => {
    b.addEventListener("click", () => { setLens(b.dataset.lens); renderCmdResults(cmdInput.value); });
  });

  /* ===========================================================================
     9. GALLERY SNAPSHOT EXPORTER (1920x1080 PNG WITH EDITORIAL STAMP)
     =========================================================================== */
  function captureEditorialSnapshot() {
    const eng = SHELL.getActiveEngine() || { id: "showcase", name: "Action Spiral", tagline: "Interactive Portfolio", theme: "dark" };
    const idxStr = String(SHELL.getActiveIndex() + 1).padStart(2, "0");
    const pal = PALETTES[activePalette] || PALETTES.cyan;

    const out = document.createElement("canvas");
    out.width = 1920; out.height = 1080;
    const ctx = out.getContext("2d");

    // Backdrop fill
    const bgGrad = ctx.createRadialGradient(960, 480, 60, 960, 540, 1100);
    if (eng.theme === "light") {
      bgGrad.addColorStop(0, "#ffffff"); bgGrad.addColorStop(1, "#e5e5e0");
    } else {
      bgGrad.addColorStop(0, "#121a30"); bgGrad.addColorStop(1, "#05070e");
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1920, 1080);

    // Draw live WebGL / 2D canvases inside #modeHost if present
    const canvases = Array.from(modeHost ? modeHost.querySelectorAll("canvas") : []).filter((c) => c.width > 0 && c.height > 0);
    let drewCanvas = false;
    if (canvases.length) {
      ctx.save();
      if (modeHost && modeHost.style.filter && modeHost.style.filter !== "none") ctx.filter = modeHost.style.filter;
      canvases.forEach((src) => {
        try {
          const sA = src.width / src.height, dA = 1920 / 980;
          let dw = 1920, dh = 980, dx = 0, dy = 0;
          if (dA > sA) { dw = 980 * sA; dx = (1920 - dw) * 0.5; }
          else { dh = 1920 / sA; dy = (980 - dh) * 0.5; }
          ctx.drawImage(src, dx, dy, dw, dh);
          drewCanvas = true;
        } catch (_e) {}
      });
      ctx.restore();
    }

    // Styled editorial poster card fallback for pure-DOM styles (Book Flip, Record Wall, Floral, etc.)
    if (!drewCanvas) {
      ctx.fillStyle = eng.theme === "light" ? "#111318" : "#ffffff";
      ctx.textAlign = "center";
      ctx.font = "700 28px 'JetBrains Mono', monospace";
      ctx.fillText(`STYLE ${idxStr} / ${SHELL.getEngines().length}  //  ${pal.name.toUpperCase()}`, 960, 410);
      ctx.font = "800 124px 'Space Grotesk', sans-serif";
      ctx.fillText(eng.name.toUpperCase(), 960, 540);
      ctx.fillStyle = eng.theme === "light" ? "#52525b" : "#94a3b8";
      ctx.font = "500 34px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(eng.tagline || "Interactive Portfolio Engine", 960, 615);
    }

    // Crisp Editorial Footer Stamp Bar
    ctx.fillStyle = "rgba(6, 9, 18, 0.92)";
    ctx.fillRect(0, 980, 1920, 100);
    ctx.fillStyle = pal.a;
    ctx.fillRect(0, 980, 1920, 3);

    ctx.textAlign = "left";
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 26px 'Space Grotesk', sans-serif";
    ctx.fillText(`AVINABA MAITY  //  ${idxStr} · ${eng.name.toUpperCase()}`, 54, 1040);

    ctx.textAlign = "right";
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 22px 'JetBrains Mono', monospace";
    ctx.fillText(`PALETTE: ${pal.name.toUpperCase()}  •  DEVIL-MONARCH.GITHUB.IO/WORKS`, 1866, 1040);

    try {
      const a = document.createElement("a");
      a.download = `avinaba-${idxStr}-${eng.id}.png`;
      a.href = out.toDataURL("image/png");
      a.click();
      SHELL.SFX.swell();
      showToast(`Saved avinaba-${idxStr}-${eng.id}.png 📸`);
    } catch (_e) {
      showToast("Snapshot blocked by canvas security policy");
    }
  }
  document.getElementById("xrSnapBtn").addEventListener("click", captureEditorialSnapshot);

  /* ===========================================================================
     10. SHARE DEEP-LINK (INCLUDES PALETTE)
     =========================================================================== */
  function shareCurrentStyle() {
    const eng = SHELL.getActiveEngine();
    const qs = activePalette !== "cyan" ? `?palette=${activePalette}` : "";
    const url = `${window.location.origin}${window.location.pathname}${qs}${eng ? `#style=${eng.id}` : ""}`;
    if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
    SHELL.SFX.tick(5);
    showToast(`Copied link to "${eng ? eng.name : "Showcase"}" ✓`);
  }
  shareBtn.addEventListener("click", shareCurrentStyle);

  /* ===========================================================================
     11. VISUAL CONTACT SHEET (GRID MODAL + CATEGORIES + SHUFFLE)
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
      b.type = "button"; b.className = "pg-tab" + (cat === activeCat ? " active" : "");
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
      tile.addEventListener("click", () => { closeContactSheet(); stopReel(false); SHELL.mountStyle(i, true); });
      pgGrid.appendChild(tile);
    });
  }

  function openContactSheet() {
    dismissNudge(); closeCmdPalette(); renderContactSheet();
    gridModal.classList.add("open"); gridModal.setAttribute("aria-hidden", "false");
    gridBtn.classList.add("active"); SHELL.SFX.tick(2);
  }
  function closeContactSheet() {
    gridModal.classList.remove("open"); gridModal.setAttribute("aria-hidden", "true");
    gridBtn.classList.remove("active");
  }

  gridBtn.addEventListener("click", () => gridModal.classList.contains("open") ? closeContactSheet() : openContactSheet());
  document.getElementById("pgCloseBtn").addEventListener("click", closeContactSheet);
  document.getElementById("pgBriefsBtn").addEventListener("click", () => { closeContactSheet(); openBriefDrawer("kvm"); });
  document.getElementById("pgShuffleBtn").addEventListener("click", () => {
    const engines = SHELL.getEngines(); if (engines.length < 2) return;
    let pick = SHELL.getActiveIndex();
    while (pick === SHELL.getActiveIndex()) pick = Math.floor(Math.random() * engines.length);
    closeContactSheet(); stopReel(false); SHELL.mountStyle(pick, true);
  });
  document.getElementById("pgReelBtn").addEventListener("click", () => { closeContactSheet(); startReel(); });

  /* ===========================================================================
     12. HANDS-FREE CINEMA SHOWREEL
     =========================================================================== */
  const reelBar = document.getElementById("proReelBar");
  const reelFill = document.getElementById("proReelFill");
  const REEL_DURATION_MS = 6000;
  let reelActive = false, reelPos = 0, reelStartTs = 0, reelRaf = null;

  function startReel() {
    if (reelActive) return;
    dismissNudge();
    reelActive = true; reelStartTs = performance.now();
    reelBar.classList.add("on"); reelBtn.classList.add("active"); reelBtn.textContent = "❚❚";
    showToast("Cinema Showreel active — scroll or click to take control");

    const step = (ts) => {
      if (!reelActive) return;
      const elapsed = ts - reelStartTs;
      reelFill.style.width = `${Math.min(100, (elapsed / REEL_DURATION_MS) * 100).toFixed(1)}%`;
      if (elapsed >= REEL_DURATION_MS) {
        reelStartTs = ts;
        const engines = SHELL.getEngines();
        const available = REEL_IDS.map((id) => engines.findIndex((e) => e.id === id)).filter((i) => i >= 0);
        if (available.length) { reelPos = (reelPos + 1) % available.length; SHELL.mountStyle(available[reelPos], true); }
      }
      reelRaf = requestAnimationFrame(step);
    };
    reelRaf = requestAnimationFrame(step);
  }

  function stopReel(notify = true) {
    if (!reelActive) return;
    reelActive = false; cancelAnimationFrame(reelRaf);
    reelBar.classList.remove("on"); reelFill.style.width = "0%";
    reelBtn.classList.remove("active"); reelBtn.textContent = "▶";
    if (notify) showToast("Showreel paused — manual control active");
  }

  reelBtn.addEventListener("click", (e) => { e.stopPropagation(); reelActive ? stopReel(true) : startReel(); });
  window.addEventListener("wheel", () => { if (reelActive) stopReel(true); }, { passive: true });
  window.addEventListener("pointerdown", (e) => {
    if (reelActive && !e.target.closest("#proReelBtn, #pgReelBtn")) stopReel(true);
  }, { passive: true });

  /* ===========================================================================
     13. UNIVERSAL CTRL+K COMMAND PALETTE
     =========================================================================== */
  const cmdBackdrop = document.getElementById("proCmdBackdrop");
  const cmdInput = document.getElementById("proCmdInput");
  const cmdResults = document.getElementById("proCmdResults");
  let cmdList = [], cmdSel = 0;

  function buildCmdIndex() {
    const out = [];
    // Prioritize lens-relevant actions first when Recruiter or Client lens is selected
    if (activeLens === "recruiter") {
      out.push(
        { label: "Download ATS Resume (PDF)", sub: "Avinaba Maity · B.Tech CSE (AI & ML)", badge: "CV", run: () => window.open(`${SHELL.DATA.OG}/avinaba_maity_cv.pdf`, "_blank", "noopener") },
        { label: "Inspect Architecture Brief: tiny-kvm-vmm", sub: "64-Bit Linux /dev/kvm Hypervisor in C11", badge: "BRIEF", run: () => openBriefDrawer("kvm") },
        { label: "Inspect Architecture Brief: OS & Systems Lab", sub: "VT-x/EPT, eBPF/Seccomp & Scheduling", badge: "BRIEF", run: () => openBriefDrawer("systems") }
      );
    } else if (activeLens === "client") {
      out.push(
        { label: "Open Client Studio & Instant Quote", sub: "USD/INR Estimator + Live Discord Bot Demo", badge: "CLIENT", run: () => window.open(`${SHELL.DATA.OG}/studio.html`, "_blank", "noopener") },
        { label: "Order via Fiverr Escrow", sub: "Custom Discord Bots, Scrapers & Figma UI/UX", badge: "CLIENT", run: () => window.open("https://www.fiverr.com/devilmonarch", "_blank", "noopener") },
        { label: "Inspect UI/UX Brief: Aurelia Swiss Fintech", sub: "Live Design System & Token Inspector", badge: "UI/UX", run: () => openBriefDrawer("ui-aurelia") }
      );
    }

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
        label: `Architecture Brief: ${it.title}`,
        sub: it.tags,
        badge: "BRIEF",
        run: () => openBriefDrawer(it.id)
      });
      out.push({
        label: it.title,
        sub: it.tags,
        badge: it.type === "uiux" ? "UI/UX PAGE" : "LAUNCH",
        run: () => SHELL.openItem(it)
      });
    });

    Object.entries(PALETTES).forEach(([k, p]) => {
      out.push({ label: `Palette Remix: ${p.name}`, sub: `Apply live ${p.name} grade & sync URL`, badge: "MIXER", run: () => setPalette(k, true) });
    });

    out.push(
      { label: "Capture Editorial Snapshot (1920×1080 PNG)", sub: "Export current WebGL frame with gallery stamp", badge: "PNG", run: () => captureEditorialSnapshot() },
      { label: audioMode === "synth" ? "Stop Ambient Synth" : "Play Generative Ambient Synth", sub: "Web Audio pad + audio-reactive stage pulse", badge: "AUDIO", run: () => audioMode === "synth" ? stopAllAudio() : startAmbientSynth() },
      { label: "About Me — Editorial Monochrome", sub: "Interactive me.jpeg WebGL ripple & Services", badge: "PAGE", run: () => SHELL.openOverlay("about") },
      { label: "Open Visual Style Contact Sheet", sub: "Browse all 21 styles by category (G)", badge: "GRID", run: () => openContactSheet() },
      { label: reelActive ? "Pause Cinema Showreel" : "Play Hands-Free Cinema Showreel", sub: "Auto-cycle signature WebGL styles", badge: "REEL", run: () => reelActive ? stopReel(true) : startReel() },
      { label: "Toggle Tech X-Ray & Shader Mixer", sub: "Live FPS, GitHub stats & palette controls", badge: "X-RAY", run: () => toggleXray() },
      { label: `Switch Graphics Quality (${SHELL.getQuality() === "eco" ? "ECO → ULTRA" : "ULTRA → ECO"})`, sub: "Adjust WebGL pixel ratio cap", badge: "GPU", run: () => toggleQuality() },
      { label: "Copy Share Link for Current Style", sub: "Deep-link with active style & palette", badge: "SHARE", run: () => shareCurrentStyle() },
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
      : `<div style="padding:18px;text-align:center;color:#64748b;font-family:'JetBrains Mono',monospace;font-size:0.72rem;">No matching style, brief, or action.</div>`;

    cmdResults.querySelectorAll(".pc-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = cmdList[Number(btn.dataset.ci)];
        closeCmdPalette();
        if (target) target.run();
      });
    });
  }

  function openCmdPalette() {
    dismissNudge(); closeContactSheet();
    cmdBackdrop.classList.add("open"); cmdBackdrop.setAttribute("aria-hidden", "false");
    cmdInput.value = ""; renderCmdResults("");
    setTimeout(() => cmdInput.focus(), 20);
  }
  function closeCmdPalette() { cmdBackdrop.classList.remove("open"); cmdBackdrop.setAttribute("aria-hidden", "true"); }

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
     14. </> TECH X-RAY LIVE FPS MONITOR + AUDIO REACTIVITY LOOP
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
    xrQualityBtn.textContent = SHELL.getQuality() === "eco" ? "ECO · 1× DPR" : "ULTRA · 2× DPR";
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

  function proFrameLoop(ts) {
    requestAnimationFrame(proFrameLoop);

    // Live Audio-Reactive Pulse
    if (audioMode !== "off" && analyser && freqBins) {
      analyser.getByteFrequencyData(freqBins);
      let bass = 0;
      for (let i = 0; i < 16; i++) bass += freqBins[i];
      const norm = Math.min(1, (bass / (16 * 255)) * 1.65);
      audioEnergy += (norm - audioEnergy) * 0.18;
      audioAura.style.opacity = (0.12 + audioEnergy * 0.65).toFixed(3);
      if (brandOrb) brandOrb.style.transform = `scale(${(1 + audioEnergy * 0.65).toFixed(2)})`;
      applyStageFilter();
    }

    // FPS Sparkline (only runs math while X-Ray panel is open)
    if (!xrayOpen) { lastFpsTs = ts; frames = 0; return; }
    frames++;
    if (ts - lastFpsTs >= 350) {
      const fps = Math.min(120, Math.round((frames * 1000) / (ts - lastFpsTs)));
      frames = 0; lastFpsTs = ts;
      xrFpsVal.textContent = String(fps);
      xrFpsVal.style.color = fps >= 50 ? "#6ee7b7" : fps >= 30 ? "#fde047" : "#fb7185";
      fpsHistory.push(fps);
      if (fpsHistory.length > 48) fpsHistory.shift();

      xrCtx.clearRect(0, 0, 290, 26);
      xrCtx.strokeStyle = PALETTES[activePalette]?.a || "#67e8f9";
      xrCtx.lineWidth = 1.6;
      xrCtx.beginPath();
      fpsHistory.forEach((v, i) => {
        const x = (i / (fpsHistory.length - 1)) * 290;
        const y = 24 - Math.min(1, v / 65) * 20;
        if (i === 0) xrCtx.moveTo(x, y); else xrCtx.lineTo(x, y);
      });
      xrCtx.stroke();
    }
  }
  requestAnimationFrame(proFrameLoop);

  /* ===========================================================================
     15. EVENTS & GLOBAL KEYBOARD SHORTCUTS
     =========================================================================== */
  window.addEventListener("monarch:stylechange", () => {
    syncXrayMeta();
    if (activePalette !== "cyan") setPalette(activePalette, false);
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
      if (briefBackdrop.classList.contains("open")) { closeBriefDrawer(); return; }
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
