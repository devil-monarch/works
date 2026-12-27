(() => {
  "use strict";

  window.STYLE_ENGINES = window.STYLE_ENGINES || [];

  const GL = () => window.MONARCH_GL || {
    disposeThree(sc, ren, txs = []) {
      try { (txs || []).forEach((t) => t && t.dispose()); if (ren) { ren.dispose(); ren.forceContextLoss && ren.forceContextLoss(); } } catch (_e) {}
    },
    applyThemeAndHash() {}
  };

  function injectPass2Styles() {
    if (document.getElementById("engines-b-v3-styles")) return;
    const style = document.createElement("style");
    style.id = "engines-b-v3-styles";
    style.textContent = `
      /* --- STYLE 07: 3D PRODUCT FLIP (FRONT + BACK PACKAGING) --- */
      .pf2-wrap { position: fixed; inset: 0; overflow: hidden; touch-action: none; transition: background 0.55s cubic-bezier(0.22,1,0.36,1); }
      .pf2-canvas { position: fixed; inset: 0; z-index: 4; }
      .pf2-art-layer { position: fixed; inset: 0; z-index: 2; pointer-events: none; overflow: hidden; }
      .pf2-float-art { position: absolute; will-change: transform, opacity; transition: opacity 0.45s ease, transform 0.65s cubic-bezier(0.22,1,0.36,1); }
      .pf2-ghost { position: fixed; top: 50%; left: 50%; transform: translate(-50%,-52%); z-index: 1; font-family: "Anton","Space Grotesk",sans-serif; font-size: clamp(6.5rem,23vw,21rem); line-height: 0.85; white-space: nowrap; opacity: 0.08; pointer-events: none; user-select: none; }
      .pf2-controls { position: fixed; left: 50%; bottom: 26px; transform: translateX(-50%); z-index: 25; display: flex; align-items: center; gap: 12px; flex-wrap: wrap; justify-content: center; }
      .pf2-circle-btn { width: 44px; height: 44px; border-radius: 50%; border: none; background: #fff; color: #090a0f; font-size: 1.15rem; font-weight: 800; cursor: pointer; box-shadow: 0 12px 30px rgba(0,0,0,0.14); display: inline-flex; align-items: center; justify-content: center; }
      .pf2-center-pill { padding: 12px 26px; border-radius: 999px; border: none; cursor: pointer; color: #fff; font-family: "Space Grotesk",sans-serif; font-size: 0.92rem; font-weight: 700; box-shadow: 0 16px 38px rgba(0,0,0,0.22); display: inline-flex; align-items: center; gap: 10px; }
      .pf2-sub-note { position: fixed; bottom: 84px; left: 50%; transform: translateX(-50%); z-index: 20; font-family: "JetBrains Mono",monospace; font-size: 0.64rem; letter-spacing: 0.12em; padding: 5px 14px; border-radius: 999px; background: rgba(255,255,255,0.72); color: #18181b; backdrop-filter: blur(8px); pointer-events: none; white-space: nowrap; }

      /* --- STYLE 08: HYPERSPACE TUNNEL --- */
      .ht2-wrap { position: fixed; inset: 0; background: #f8fafc; cursor: pointer; }
      .ht2-canvas { position: fixed; inset: 0; z-index: 2; }
      .ht2-warp-pill { position: fixed; top: 82px; left: 50%; transform: translateX(-50%); z-index: 20; padding: 6px 15px; border-radius: 999px; background: rgba(9,11,18,0.84); border: 1px solid rgba(255,255,255,0.2); backdrop-filter: blur(12px); font-family: "JetBrains Mono",monospace; font-size: 0.64rem; letter-spacing: 0.14em; color: #f8fafc; pointer-events: none; white-space: nowrap; }
      .ht2-hud { position: fixed; left: 50%; bottom: 22px; transform: translateX(-50%); z-index: 20; width: min(620px, calc(100vw - 28px)); padding: 13px 18px; border-radius: 18px; background: rgba(9,11,18,0.88); border: 1px solid rgba(255,255,255,0.2); backdrop-filter: blur(16px); color: #fff; display: flex; align-items: center; justify-content: space-between; gap: 12px; }

      /* --- STYLE 09: CLIP-PATH REVEAL --- */
      .cp2-scroller { position: fixed; inset: 0; overflow-y: auto; overflow-x: hidden; background: #06070c; }
      .cp2-stage-wrap { position: relative; height: 230vh; background: #f5f5f3; }
      .cp2-sticky { position: sticky; top: 0; height: 100vh; width: 100%; overflow: hidden; background: #f5f5f3; color: #0c0c0e; display: flex; align-items: center; justify-content: center; }
      .cp2-corner { position: absolute; z-index: 4; font-family: "JetBrains Mono",monospace; font-size: 0.64rem; letter-spacing: 0.14em; color: #52525b; pointer-events: none; }
      .cp2-serif-grid { position: relative; z-index: 3; width: min(1140px, 92vw); display: grid; grid-template-columns: 1fr 1fr; row-gap: clamp(32px,10vh,110px); font-family: "Cormorant Garamond",Georgia,serif; font-weight: 500; font-size: clamp(2.8rem,7.6vw,7.2rem); line-height: 0.92; color: #0b0b0e; pointer-events: none; user-select: none; }
      .cp2-portal { position: absolute; inset: 0; z-index: 6; background: #05060b; color: #fff; clip-path: inset(12% 37% 12% 37% round 14px); will-change: clip-path; display: flex; align-items: center; justify-content: center; overflow: hidden; }
      .cp2-shader { position: absolute; inset: 0; z-index: 1; }
      .cp2-shader canvas { width: 100% !important; height: 100% !important; display: block; }
      .cp2-portal-copy { position: relative; z-index: 3; text-align: center; padding: 24px; max-width: 720px; opacity: 0; transform: translateY(24px); will-change: opacity, transform; }
      .cp2-works { position: relative; z-index: 10; background: #06070c; color: #f8fafc; padding: 72px clamp(20px,5vw,60px) 96px; }
      .cp2-grid { max-width: 1180px; margin: 28px auto 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
      .cp2-card { padding: 22px; border-radius: 18px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.11); cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; transition: transform 0.2s ease, border-color 0.2s ease; }
      .cp2-card:hover { transform: translateY(-4px); border-color: #67e8f9; }

      /* --- STYLE 10: CYLINDER CAROUSEL --- */
      .cc2-wrap { position: fixed; inset: 0; background: #fafaf8; color: #09090b; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; }
      .cc2-hero { padding: 82px 20px 6px; text-align: center; position: relative; z-index: 15; }
      .cc2-eyebrow { font-family: "JetBrains Mono",monospace; font-size: 0.66rem; letter-spacing: 0.14em; color: #71717a; }
      .cc2-title { font-family: "Space Grotesk",sans-serif; font-size: clamp(1.7rem,4vw,3rem); font-weight: 700; letter-spacing: -0.03em; margin: 6px 0 12px; color: #09090b; }
      .cc2-cta { display: inline-flex; align-items: center; gap: 8px; padding: 9px 20px; border-radius: 8px; background: #09090b; color: #fff; font-family: "JetBrains Mono",monospace; font-size: 0.7rem; font-weight: 700; text-decoration: none; }
      .cc2-canvas-wrap { position: relative; flex: 1; min-height: 280px; cursor: grab; touch-action: none; }
      .cc2-canvas-wrap:active { cursor: grabbing; }
      .cc2-caption-bar { display: flex; justify-content: center; align-items: center; gap: 14px; flex-wrap: wrap; padding: 6px 20px 10px; position: relative; z-index: 15; font-family: "JetBrains Mono",monospace; font-size: 0.72rem; }
      .cc2-ctrl-btn { padding: 7px 14px; border-radius: 999px; border: 1.5px solid #18181b; background: #fff; color: #09090b; font-family: inherit; font-size: 0.68rem; font-weight: 700; cursor: pointer; }
      .cc2-logos { border-top: 1px solid #e4e4e7; padding: 12px 24px; display: flex; justify-content: center; gap: clamp(16px,4vw,48px); flex-wrap: wrap; font-family: "Space Grotesk",sans-serif; font-weight: 700; font-size: 0.84rem; color: #52525b; background: #fafaf8; }

      /* --- STYLE 11: AGENTIC BUILD (REAL BOX DRAWING + LIVE TERMINAL LOGS) --- */
      .ab2-scroller { position: fixed; inset: 0; overflow-y: auto; overflow-x: hidden; background: linear-gradient(rgba(239,68,68,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(239,68,68,0.06) 1px, transparent 1px), #09090c; background-size: 36px 36px; color: #f4f4f6; }
      .ab2-inner { max-width: 1180px; margin: 0 auto; padding: 84px 24px 145px; position: relative; }
      .ab2-masthead { font-family: "Anton","Space Grotesk",sans-serif; font-size: clamp(4.2rem,15.5vw,13.5rem); line-height: 0.84; color: transparent; -webkit-text-stroke: 1.8px rgba(239,68,68,0.55); text-align: center; margin-bottom: 18px; user-select: none; transition: all 0.5s ease; }
      .ab2-masthead.built { color: #dc2626; -webkit-text-stroke: 0px transparent; text-shadow: 0 14px 48px rgba(220,38,38,0.35); }
      .ab2-hero-grid { display: grid; grid-template-columns: 1.15fr 0.72fr 1.05fr; gap: 18px; margin-bottom: 24px; }
      .ab2-panel { position: relative; padding: 20px; border: 1.5px dashed rgba(239,68,68,0.32); background: rgba(14,14,20,0.75); transition: all 0.45s ease; }
      .ab2-panel.built { border-style: solid; border-color: rgba(239,68,68,0.65); background: rgba(16,16,22,0.92); }
      .ab2-dim-tag { position: absolute; top: -10px; right: 10px; padding: 2px 7px; background: #dc2626; color: #fff; font-family: "JetBrains Mono",monospace; font-size: 0.58rem; font-weight: 700; }
      .ab2-portrait-box { position: relative; aspect-ratio: 3 / 4; overflow: hidden; background: #dc2626; border: 2px solid #ef4444; }
      .ab2-portrait-box img { width: 100%; height: 100%; object-fit: cover; object-position: center 18%; filter: grayscale(1) contrast(1.25); mix-blend-mode: multiply; opacity: 0.92; }
      .ab2-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
      .ab2-card { position: relative; padding: 18px; min-height: 182px; border: 1.5px dashed rgba(255,255,255,0.16); background: rgba(12,13,19,0.55); cursor: pointer; opacity: 0.25; transform: scale(0.96); transition: all 0.42s cubic-bezier(0.22,1,0.36,1); }
      .ab2-card.built { opacity: 1; transform: scale(1); border-style: solid; border-color: rgba(255,255,255,0.16); background: rgba(16,17,25,0.92); }
      .ab2-card.built:hover { border-color: #ef4444; transform: translateY(-4px); }
      .ab2-draw-box {
        position: fixed; z-index: 42; pointer-events: none; opacity: 0;
        border: 1.5px dashed #ef4444; background: rgba(239, 68, 68, 0.08);
        transition: opacity 0.22s ease;
      }
      .ab2-draw-label {
        position: absolute; bottom: -18px; right: 0; padding: 1px 6px;
        background: #ef4444; color: #fff; font-family: "JetBrains Mono",monospace; font-size: 0.56rem; font-weight: 700;
      }
      .ab2-term-dock {
        position: fixed; left: 50%; bottom: 12px; transform: translateX(-50%); z-index: 35;
        width: min(820px, calc(100vw - 20px)); padding: 10px 16px; border-radius: 14px;
        background: rgba(8,9,14,0.95); border: 1px solid rgba(239,68,68,0.48);
        backdrop-filter: blur(14px); font-family: "JetBrains Mono",monospace; font-size: 0.64rem;
        display: flex; flex-direction: column; gap: 6px;
      }
      .ab2-term-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
      .ab2-term-logs { color: #94a3b8; font-size: 0.61rem; line-height: 1.45; max-height: 36px; overflow: hidden; }
      .ab2-agent-layer { position: fixed; inset: 0; z-index: 45; pointer-events: none; overflow: hidden; }
      .ab2-agent { position: absolute; top: 0; left: 0; will-change: transform; display: flex; align-items: flex-start; gap: 4px; }
      .ab2-agent-pill { margin-top: 14px; padding: 3px 9px; border-radius: 999px; font-family: "JetBrains Mono",monospace; font-size: 0.59rem; font-weight: 800; color: #fff; white-space: nowrap; }

      @media (max-width: 900px) { .cp2-grid, .ab2-grid, .ab2-hero-grid { grid-template-columns: 1fr; } }
    `;
    document.head.appendChild(style);
  }
  injectPass2Styles();

  const POSTER_THEMES = [
    { bg: "#e0f2fe", surface: "#0284c7", ink: "#082f49", pill: "#0369a1", art: "#f59e0b" },
    { bg: "#ffe4e6", surface: "#e11d48", ink: "#4c0519", pill: "#be123c", art: "#facc15" },
    { bg: "#f3e8ff", surface: "#7e22ce", ink: "#3b0764", pill: "#6b21a8", art: "#fb7185" },
    { bg: "#d1fae5", surface: "#059669", ink: "#064e3b", pill: "#047857", art: "#38bdf8" },
    { bg: "#ede9fe", surface: "#6d28d9", ink: "#2e1065", pill: "#5b21b6", art: "#f472b6" },
    { bg: "#dbeafe", surface: "#2563eb", ink: "#1e3a8a", pill: "#1d4ed8", art: "#34d399" },
    { bg: "#fae8ff", surface: "#a21caf", ink: "#4a044e", pill: "#86198f", art: "#38bdf8" },
    { bg: "#e4e4e7", surface: "#18181b", ink: "#09090b", pill: "#18181b", art: "#22d3ee" },
    { bg: "#cffafe", surface: "#0891b2", ink: "#164e63", pill: "#0e7490", art: "#f472b6" },
    { bg: "#e0e7ff", surface: "#4f46e5", ink: "#1e1b4b", pill: "#4338ca", art: "#10b981" },
    { bg: "#fef3c7", surface: "#d97706", ink: "#451a03", pill: "#b45309", art: "#0ea5e9" },
    { bg: "#fce7f3", surface: "#db2777", ink: "#500724", pill: "#be185d", art: "#f59e0b" }
  ];

  /* Bespoke Per-Project Architectural Illustration Drawer */
  function drawProjectGraphic(g, item, x, y, w, h, accent) {
    g.save();
    g.translate(x, y);
    g.strokeStyle = "rgba(255,255,255,0.82)";
    g.fillStyle = accent;
    g.lineWidth = 3;

    if (item.id === "ui-aurelia") {
      // Swiss Balance Curve & Titanium Card Mock
      g.fillStyle = "rgba(255,255,255,0.16)"; g.fillRect(0, 0, w, h);
      g.strokeStyle = accent; g.lineWidth = 5;
      g.beginPath(); g.moveTo(20, h - 40); g.lineTo(w * 0.3, h * 0.65); g.lineTo(w * 0.55, h * 0.72); g.lineTo(w * 0.85, 36); g.stroke();
      g.fillStyle = "#fff"; g.font = "700 22px monospace"; g.fillText("$48,920.50", 22, 42);
    } else if (item.id === "os") {
      // Overlapping Glass Desktop Windows
      g.strokeRect(10, 12, w * 0.65, h * 0.55);
      g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(w * 0.25, h * 0.34, w * 0.68, h * 0.58);
      g.strokeStyle = accent; g.strokeRect(w * 0.25, h * 0.34, w * 0.68, h * 0.58);
      g.fillStyle = "#fff"; g.font = "700 18px monospace"; g.fillText("eBPF GUARD: OK", w * 0.31, h * 0.66);
    } else if (item.id === "systems" || item.id === "kvm") {
      // 4-Level Page Table / Hypervisor Concentric Rings
      [0.44, 0.31, 0.18].forEach((f, i) => {
        g.strokeStyle = i === 1 ? accent : "#fff";
        g.beginPath(); g.arc(w * 0.5, h * 0.5, Math.min(w, h) * f, 0, Math.PI * 2); g.stroke();
      });
      g.fillStyle = "#fff"; g.font = "700 18px monospace"; g.textAlign = "center";
      g.fillText("CR3 → PML4 → GPA", w * 0.5, h * 0.53);
    } else if (item.id === "ai-lab") {
      // Multi-Layer Neural Graph
      const cols = [[w * 0.18, [0.25, 0.5, 0.75]], [w * 0.5, [0.2, 0.4, 0.6, 0.8]], [w * 0.82, [0.35, 0.65]]];
      g.strokeStyle = "rgba(255,255,255,0.45)"; g.lineWidth = 2;
      for (let c = 0; c < 2; c++) {
        cols[c][1].forEach((y1) => cols[c + 1][1].forEach((y2) => {
          g.beginPath(); g.moveTo(cols[c][0], y1 * h); g.lineTo(cols[c + 1][0], y2 * h); g.stroke();
        }));
      }
      cols.forEach(([cx, ys], ci) => ys.forEach((yf) => {
        g.fillStyle = ci === 2 ? accent : "#fff";
        g.beginPath(); g.arc(cx, yf * h, 10, 0, Math.PI * 2); g.fill();
      }));
    } else if (item.id === "ui-solstice") {
      // Spatial Audio Equalizer Bars
      for (let i = 0; i < 12; i++) {
        const bh = (0.28 + Math.abs(Math.sin(i * 0.85)) * 0.62) * h;
        g.fillStyle = i % 2 === 0 ? "#fff" : accent;
        g.fillRect(14 + i * ((w - 28) / 12), (h - bh) * 0.5, 14, bh);
      }
    } else if (item.id === "world") {
      // 9-Monolith Courtyard Radar
      const cx = w * 0.5, cy = h * 0.5, R = Math.min(w, h) * 0.42;
      g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(cx, cy, R * 0.55, 0, Math.PI * 2); g.stroke();
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2;
        g.fillStyle = i === 3 ? accent : "#fff";
        g.beginPath(); g.arc(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 7, 0, Math.PI * 2); g.fill();
      }
    } else if (item.id === "net-lab") {
      // TCP 3-Way Handshake Zigzag
      g.beginPath(); g.moveTo(28, 20); g.lineTo(28, h - 20); g.moveTo(w - 28, 20); g.lineTo(w - 28, h - 20); g.stroke();
      g.strokeStyle = accent; g.lineWidth = 4;
      g.beginPath(); g.moveTo(28, 40); g.lineTo(w - 28, h * 0.42); g.lineTo(28, h * 0.72); g.lineTo(w - 28, h - 30); g.stroke();
    } else if (item.id === "ide") {
      // Python WASM Terminal Block
      g.fillStyle = "rgba(0,0,0,0.38)"; g.fillRect(0, 0, w, h); g.strokeRect(0, 0, w, h);
      g.fillStyle = accent; g.font = "700 20px monospace";
      g.fillText(">>> import pyodide", 18, 48);
      g.fillStyle = "#fff";
      g.fillText("def dijkstra(G):", 18, 86);
      g.fillText("  return shortest", 18, 120);
      g.fillStyle = "#6ee7b7";
      g.fillText("STATUS: 0.4ms OK", 18, 168);
    } else {
      // Editorial Typography Grid / Arcade Wireframe
      g.strokeRect(12, 12, w - 24, h - 24);
      g.beginPath(); g.moveTo(12, h * 0.5); g.lineTo(w - 12, h * 0.5); g.moveTo(w * 0.5, 12); g.lineTo(w * 0.5, h - 12); g.stroke();
      g.fillStyle = accent; g.beginPath(); g.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.26, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }

  /* 1024x640 Rich Architectural Poster Texture (Tunnel + Curved Drum) */
  function createArchPosterTexture(item, idx, total) {
    const c = document.createElement("canvas"); c.width = 1024; c.height = 640;
    const g = c.getContext("2d");
    const th = POSTER_THEMES[idx % POSTER_THEMES.length];

    g.fillStyle = idx % 3 === 0 ? "#090c14" : th.surface;
    g.fillRect(0, 0, 1024, 640);

    // Subtle hairline editorial grid
    g.strokeStyle = "rgba(255,255,255,0.12)"; g.lineWidth = 2;
    for (let x = 64; x < 1024; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 640); g.stroke(); }

    // Right-side bespoke architectural project schematic
    drawProjectGraphic(g, item, 610, 86, 355, 290, th.art);

    // Left-side typography
    g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(54, 48, 360, 46);
    g.fillStyle = "#ffffff"; g.textAlign = "left";
    g.font = "700 21px 'JetBrains Mono', monospace";
    g.fillText(`${String(idx + 1).padStart(2, "0")}/${String(total).padStart(2, "0")} // ${item.badge.split("//")[0].trim()}`, 72, 79);

    const shortTitle = item.title.split("—")[0].split("(")[0].trim();
    g.font = "800 68px 'Space Grotesk', sans-serif";
    g.fillText(shortTitle.slice(0, 15), 54, 248);

    g.font = "500 26px 'Plus Jakarta Sans', sans-serif";
    g.fillStyle = "rgba(255,255,255,0.88)";
    g.fillText(item.desc.slice(0, 34), 54, 326);
    g.fillText(item.desc.slice(34, 68) + (item.desc.length > 68 ? "…" : ""), 54, 364);

    g.font = "700 20px 'JetBrains Mono', monospace";
    g.fillStyle = th.art;
    g.fillText(item.tags.slice(0, 38), 54, 444);

    g.fillStyle = "#ffffff"; g.fillRect(54, 510, 330, 68);
    g.fillStyle = "#090a0f"; g.font = "800 23px 'JetBrains Mono', monospace";
    g.fillText(item.cta.toUpperCase(), 80, 553);

    const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4; return tex;
  }

  /* 2048x768 Full 360° Can Packaging Texture (Front Hero + Back "System Specs" Table!) */
  function createCanWrapTexture(item, idx, total) {
    const c = document.createElement("canvas"); c.width = 2048; c.height = 768;
    const g = c.getContext("2d");
    const th = POSTER_THEMES[idx % POSTER_THEMES.length];

    g.fillStyle = th.surface; g.fillRect(0, 0, 2048, 768);

    // Subtle vertical studio stripes
    g.fillStyle = "rgba(255,255,255,0.06)";
    for (let x = 0; x < 2048; x += 96) g.fillRect(x, 0, 48, 768);

    // --- FRONT LABEL (Centered around x = 1024, facing +Z camera) ---
    const shortTitle = item.title.split("—")[0].split("(")[0].trim();
    g.textAlign = "center";
    g.fillStyle = "rgba(255,255,255,0.95)";
    g.font = "800 28px 'JetBrains Mono', monospace";
    g.fillText(`MONARCH EDITION // NO. ${String(idx + 1).padStart(2, "0")}`, 1024, 118);

    drawProjectGraphic(g, item, 824, 155, 400, 230, th.art);

    g.fillStyle = "#ffffff";
    g.font = "800 84px 'Anton', 'Space Grotesk', sans-serif";
    g.fillText(shortTitle.toUpperCase().slice(0, 15), 1024, 495);

    g.fillStyle = "rgba(0,0,0,0.32)"; g.fillRect(724, 534, 600, 60);
    g.fillStyle = "#ffffff"; g.font = "700 24px 'JetBrains Mono', monospace";
    g.fillText(item.badge, 1024, 573);

    g.fillStyle = th.art; g.fillRect(824, 636, 400, 56);
    g.fillStyle = "#090a0f"; g.font = "800 22px 'JetBrains Mono', monospace";
    g.fillText("LIVE INTERACTIVE BUILD", 1024, 672);

    // --- BACK LABEL ("SYSTEM NUTRITION FACTS" SPEC SHEET + BARCODE) ---
    // Drawn at x = 80..540 (visible mid-360° flip!)
    g.fillStyle = "rgba(9, 10, 16, 0.88)"; g.fillRect(76, 92, 470, 584);
    g.strokeStyle = "#ffffff"; g.lineWidth = 4; g.strokeRect(76, 92, 470, 584);
    g.textAlign = "left"; g.fillStyle = "#ffffff";
    g.font = "800 40px 'Anton', sans-serif"; g.fillText("SYSTEM SPECS", 104, 154);
    g.fillRect(104, 170, 414, 10);

    const rows = [
      ["MODULE ID", `${item.level} · #${String(idx + 1).padStart(2, "0")}/${total}`],
      ["RENDER TARGET", "60 FPS WEBGL / DOM"],
      ["BACKEND", "0ms ZERO-SERVER"],
      ["CORE STACK", item.tags.split("•")[0].trim()],
      ["AUTHOR", "AVINABA MAITY"],
      ["ORIGIN", "KOLKATA // INDIA"]
    ];
    g.font = "700 20px 'JetBrains Mono', monospace";
    rows.forEach(([k, v], ri) => {
      const ry = 224 + ri * 54;
      g.fillStyle = "#94a3b8"; g.fillText(k, 104, ry);
      g.textAlign = "right"; g.fillStyle = "#ffffff"; g.fillText(v, 518, ry);
      g.textAlign = "left";
      g.fillStyle = "rgba(255,255,255,0.22)"; g.fillRect(104, ry + 14, 414, 2);
    });

    // Stylized Barcode on Back
    g.fillStyle = "#ffffff";
    for (let bx = 104; bx < 514; bx += 11) {
      const bw = ((bx * 17) % 5) + 2;
      g.fillRect(bx, 558, bw, 68);
    }
    g.font = "600 18px 'JetBrains Mono', monospace";
    g.fillText("DEVIL-MONARCH.GITHUB.IO", 104, 654);

    // Right seam accent copy (x = 1540..1960)
    g.save();
    g.translate(1760, 384); g.rotate(-Math.PI / 2);
    g.textAlign = "center"; g.fillStyle = "rgba(255,255,255,0.55)";
    g.font = "700 24px 'JetBrains Mono', monospace";
    g.fillText(`AVINABA MAITY // ${item.tags}`, 0, 0);
    g.restore();

    const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4; return tex;
  }

  /* ===========================================================================
     STYLE 07: 3D PRODUCT FLIP (FRONT+BACK PACKAGING + MOBILE SWIPE)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "product-flip",
    name: "3D Product Flip",
    tagline: "Sculpted 3D Can with Back System Specs & Swipe",
    theme: "light",
    mount(host, api) {
      GL().applyThemeAndHash("light", "product-flip");
      const ITEMS = api.DATA.ITEMS;

      const makeCutoutSvg = (cA, cB, v) => v % 3 === 0
        ? `<svg width="165" height="165" viewBox="0 0 170 170"><circle cx="85" cy="85" r="56" fill="${cA}"/><circle cx="122" cy="48" r="24" fill="${cB}"/><path d="M22 128 Q85 68 148 128" fill="none" stroke="#090a0f" stroke-width="5"/></svg>`
        : v % 3 === 1
        ? `<svg width="175" height="175" viewBox="0 0 180 180"><path d="M90 14 L112 68 L168 90 L112 112 L90 166 L68 112 L12 90 L68 68 Z" fill="${cA}"/><circle cx="90" cy="90" r="22" fill="${cB}"/></svg>`
        : `<svg width="175" height="155" viewBox="0 0 180 160"><rect x="18" y="28" width="110" height="110" rx="28" fill="${cA}" transform="rotate(-14 73 83)"/><circle cx="132" cy="48" r="30" fill="${cB}"/></svg>`;

      let currIdx = 0, pendingIdx = 0, swapped = true;
      let spinAngle = 0, targetAngle = 0, mx = 0, my = 0, paused = false, rafId = null;

      host.innerHTML = `
        <div class="pf2-wrap" id="pf2Wrap" style="background:${POSTER_THEMES[0].bg};">
          <div class="pf2-ghost" id="pf2Ghost" style="color:${POSTER_THEMES[0].ink};">AURELIA</div>
          <div class="pf2-art-layer" id="pf2ArtLayer"></div>
          <div id="pf2Canvas" class="pf2-canvas"></div>
          <div class="pf2-sub-note" id="pf2SubNote">SCROLL OR SWIPE TO SPIN 360° &amp; VIEW BACK SPECS</div>
          <div class="pf2-controls">
            <button type="button" class="pf2-circle-btn" id="pf2Prev" aria-label="Previous">←</button>
            <button type="button" class="pf2-center-pill" id="pf2Pill" style="background:${POSTER_THEMES[0].pill};"><span id="pf2PillText">Aurelia Pay</span><span style="opacity:0.75;font-size:0.74rem;">↗</span></button>
            <button type="button" class="pf2-circle-btn" id="pf2Next" aria-label="Next">→</button>
          </div>
        </div>
      `;

      const wrap = host.querySelector("#pf2Wrap"), ghost = host.querySelector("#pf2Ghost");
      const artLayer = host.querySelector("#pf2ArtLayer"), canvasHost = host.querySelector("#pf2Canvas");
      const pillBtn = host.querySelector("#pf2Pill"), pillText = host.querySelector("#pf2PillText"), subNote = host.querySelector("#pf2SubNote");

      let scene, camera, renderer, canGroup, labelMat, shadowMesh, textures = [], artNodes = [];

      function renderArt(idx) {
        const th = POSTER_THEMES[idx % POSTER_THEMES.length];
        const slots = [{ l: "8%", t: "16%", s: 1.05, d: 26 }, { l: "74%", t: "14%", s: 0.92, d: 34 }, { l: "12%", t: "62%", s: 0.86, d: 22 }, { l: "76%", t: "60%", s: 1.1, d: 30 }];
        artLayer.innerHTML = "";
        artNodes = slots.map((sl, i) => {
          const d = document.createElement("div"); d.className = "pf2-float-art";
          d.style.left = sl.l; d.style.top = sl.t; d.style.opacity = "0"; d.style.transform = `scale(0.55) rotate(${i % 2 === 0 ? -18 : 18}deg)`;
          d.innerHTML = makeCutoutSvg(i % 2 === 0 ? th.surface : th.art, i % 2 === 0 ? th.art : th.ink, idx + i);
          artLayer.appendChild(d);
          requestAnimationFrame(() => { d.style.opacity = "0.92"; d.style.transform = `scale(${sl.s}) rotate(0deg)`; });
          return { el: d, sl, i };
        });
      }

      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 80);
        camera.position.set(0, 0.35, 10.6);
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        scene.add(new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 0.95));
        const key = new THREE.DirectionalLight(0xffffff, 1.35); key.position.set(6, 10, 12); scene.add(key);
        const rimL = new THREE.DirectionalLight(0xe0f2fe, 0.85); rimL.position.set(-9, 3, 4); scene.add(rimL);
        const rimR = new THREE.DirectionalLight(0xfef3c7, 0.75); rimR.position.set(8, -4, -6); scene.add(rimR);

        textures = ITEMS.map((it, i) => createCanWrapTexture(it, i, ITEMS.length));

        canGroup = new THREE.Group(); scene.add(canGroup);
        const aluMat = new THREE.MeshStandardMaterial({ color: 0xe5e7eb, roughness: 0.16, metalness: 0.92 });
        const lidMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.22, metalness: 0.85 });

        canGroup.add(new THREE.Mesh(new THREE.LatheGeometry([
          new THREE.Vector2(1.42, 1.72), new THREE.Vector2(1.42, 1.80), new THREE.Vector2(1.24, 2.08),
          new THREE.Vector2(1.18, 2.18), new THREE.Vector2(1.23, 2.24), new THREE.Vector2(1.16, 2.26),
          new THREE.Vector2(1.10, 2.16), new THREE.Vector2(0.01, 2.16)
        ], 56), aluMat));
        const tab = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.045, 8, 24), lidMat);
        tab.rotation.x = Math.PI / 2; tab.position.set(0, 2.20, 0.18); canGroup.add(tab);

        canGroup.add(new THREE.Mesh(new THREE.LatheGeometry([
          new THREE.Vector2(0.01, -2.02), new THREE.Vector2(1.08, -2.14), new THREE.Vector2(1.16, -2.14),
          new THREE.Vector2(1.42, -1.80), new THREE.Vector2(1.42, -1.72)
        ], 56), aluMat));

        labelMat = new THREE.MeshPhysicalMaterial({ map: textures[0], roughness: 0.22, metalness: 0.14, clearcoat: 0.9, clearcoatRoughness: 0.1 });
        const labelCyl = new THREE.Mesh(new THREE.CylinderGeometry(1.425, 1.425, 3.46, 64, 1, true), labelMat);
        labelCyl.rotation.y = Math.PI;
        canGroup.add(labelCyl);

        const shC = document.createElement("canvas"); shC.width = 256; shC.height = 256;
        const sg = shC.getContext("2d"), sGrad = sg.createRadialGradient(128, 128, 10, 128, 128, 120);
        sGrad.addColorStop(0, "rgba(0,0,0,0.34)"); sGrad.addColorStop(0.6, "rgba(0,0,0,0.12)"); sGrad.addColorStop(1, "rgba(0,0,0,0)");
        sg.fillStyle = sGrad; sg.fillRect(0, 0, 256, 256);
        const shTex = new THREE.CanvasTexture(shC); textures.push(shTex);
        shadowMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }));
        shadowMesh.rotation.x = -Math.PI / 2; shadowMesh.position.y = -2.75; scene.add(shadowMesh);
      }

      function applyState(i) {
        const it = ITEMS[i], th = POSTER_THEMES[i % POSTER_THEMES.length];
        wrap.style.background = th.bg; ghost.style.color = th.ink; ghost.textContent = it.title.split(" ")[0].toUpperCase();
        pillBtn.style.background = th.pill; pillText.textContent = it.title.split("—")[0].trim();
        subNote.textContent = `${String(i + 1).padStart(2, "0")}/${ITEMS.length} · ${it.badge} — SWIPE OR SCROLL TO SPIN 360°`;
        api.setAccent(th.surface, th.art);
        renderArt(i);
      }

      let lastFlipTs = 0;
      function flip(dir) {
        const now = performance.now(); if (now - lastFlipTs < 260) return;
        lastFlipTs = now; api.SFX.tick(pendingIdx + dir);
        pendingIdx = (pendingIdx + dir + ITEMS.length) % ITEMS.length;
        targetAngle += dir * Math.PI * 2; swapped = false;
      }

      host.querySelector("#pf2Prev").addEventListener("click", () => flip(-1));
      host.querySelector("#pf2Next").addEventListener("click", () => flip(1));
      pillBtn.addEventListener("click", () => api.openItem(ITEMS[currIdx]));

      let swipeStartX = null;
      const onWheel = (e) => { if (!paused && Math.abs(e.deltaY) >= 12) flip(e.deltaY > 0 ? 1 : -1); };
      const onMove = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2; };
      const onTS = (e) => { if (!paused && e.touches[0]) swipeStartX = e.touches[0].clientX; };
      const onTE = (e) => {
        if (paused || swipeStartX === null || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - swipeStartX;
        if (Math.abs(dx) > 36) flip(dx < 0 ? 1 : -1);
        swipeStartX = null;
      };
      const onKey = (e) => {
        if (paused) return;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") flip(1);
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") flip(-1);
        else if (e.key === "Enter") api.openItem(ITEMS[currIdx]);
      };
      const onResize = () => { if (!camera || !renderer) return; camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); };

      wrap.addEventListener("touchstart", onTS, { passive: true });
      wrap.addEventListener("touchend", onTE);
      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("keydown", onKey);
      window.addEventListener("resize", onResize);

      applyState(0);

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const t = ts * 0.001, diff = targetAngle - spinAngle;
        spinAngle += diff * 0.095;
        if (!swapped && Math.abs(diff) < Math.PI * 1.15) {
          swapped = true; currIdx = pendingIdx;
          if (labelMat && textures[currIdx]) { labelMat.map = textures[currIdx]; labelMat.needsUpdate = true; }
          applyState(currIdx);
        }
        if (canGroup) {
          canGroup.rotation.y = spinAngle + mx * 0.55;
          canGroup.rotation.x = 0.06 + my * 0.18;
          canGroup.rotation.z = -0.09 + Math.sin(t * 1.5) * 0.04 - diff * 0.04;
          const bob = Math.sin(t * 2.1) * 0.13;
          canGroup.position.y = 0.36 + bob;
          if (shadowMesh) shadowMesh.scale.setScalar(1 - bob * 0.35);
        }
        artNodes.forEach(({ el, sl, i }) => {
          el.style.transform = `translate3d(${(-mx * sl.d).toFixed(1)}px,${(-my * sl.d + Math.sin(t * 1.6 + i * 1.5) * 9).toFixed(1)}px,0) scale(${sl.s}) rotate(${(Math.sin(t + i) * 6).toFixed(1)}deg)`;
        });
        if (renderer && scene && camera) renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          wrap.removeEventListener("touchstart", onTS); wrap.removeEventListener("touchend", onTE);
          window.removeEventListener("wheel", onWheel); window.removeEventListener("mousemove", onMove);
          window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize);
          GL().disposeThree(scene, renderer, textures);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 08: HYPERSPACE TUNNEL (80-TILE BESPOKE ARCHITECTURAL MOSAIC)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "hyperspace-tunnel",
    name: "Hyperspace Tunnel",
    tagline: "80-Tile Architectural Mosaic Tunnel — Scroll to Warp",
    theme: "light",
    mount(host, api) {
      GL().applyThemeAndHash("light", "hyperspace-tunnel");
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#2563eb", "#ec4899");

      host.innerHTML = `
        <div class="ht2-wrap" id="ht2Wrap">
          <div id="ht2Canvas" class="ht2-canvas"></div>
          <div class="ht2-warp-pill" id="ht2WarpPill">WARP 1.0x • SCROLL FAST TO STRETCH • CLICK ANY TILE</div>
          <div class="ht2-hud">
            <div style="min-width:0;"><div style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#67e8f9;" id="ht2Badge">${ITEMS[0].badge}</div><div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" id="ht2Title">${ITEMS[0].title}</div></div>
            <button type="button" id="ht2OpenBtn" style="padding:9px 16px;border-radius:999px;border:none;background:#fff;color:#090a0f;font-family:'JetBrains Mono',monospace;font-size:0.68rem;font-weight:800;cursor:pointer;flex-shrink:0;">Open Tile →</button>
          </div>
        </div>
      `;

      const canvasHost = host.querySelector("#ht2Canvas"), warpPill = host.querySelector("#ht2WarpPill");
      const htBadge = host.querySelector("#ht2Badge"), htTitle = host.querySelector("#ht2Title");

      let scene, camera, renderer, textures = [], ringGroups = [], clickables = [], centerOrb;
      let lockedItem = ITEMS[0], zTarget = 0, zCurr = 0, mx = 0, my = 0, touchY = null, paused = false, rafId = null;
      const RINGS = 10, TILES = 8, SPACING = 6.2, LOOP_LEN = RINGS * SPACING;

      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene(); scene.background = new THREE.Color(0xf8fafc); scene.fog = new THREE.Fog(0xffffff, 18, 56);
        camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 100); camera.position.set(0, 0, 2);
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
        renderer.setSize(window.innerWidth, window.innerHeight); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0xffffff, 1.0));
        const dl = new THREE.DirectionalLight(0xffffff, 1.2); dl.position.set(4, 6, 8); scene.add(dl);

        textures = ITEMS.map((it, i) => createArchPosterTexture(it, i, ITEMS.length));
        const arcA = (Math.PI * 2) / TILES;
        const tileGeo = new THREE.CylinderGeometry(7.2, 7.2, SPACING - 0.35, 10, 1, true, 0, arcA - 0.055);
        tileGeo.rotateX(Math.PI / 2);

        let cIdx = 0;
        for (let r = 0; r < RINGS; r++) {
          const rg = new THREE.Group(); rg.userData = { baseZ: -r * SPACING - 4 }; rg.position.z = rg.userData.baseZ;
          for (let t = 0; t < TILES; t++) {
            const idx = cIdx++ % ITEMS.length;
            const tile = new THREE.Mesh(tileGeo, new THREE.MeshBasicMaterial({ map: textures[idx], side: THREE.BackSide }));
            tile.rotation.z = t * arcA + (r % 2) * (arcA * 0.5); tile.userData = { item: ITEMS[idx] };
            rg.add(tile); clickables.push(tile);
          }
          scene.add(rg); ringGroups.push(rg);
        }

        centerOrb = new THREE.Mesh(new THREE.SphereGeometry(0.95, 32, 32), new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.3, roughness: 0.14, metalness: 0.85 }));
        centerOrb.position.set(0, 0, -28); scene.add(centerOrb);
      }

      const raycaster = typeof THREE !== "undefined" ? new THREE.Raycaster() : null;
      const mouseNdc = typeof THREE !== "undefined" ? new THREE.Vector2() : null;

      host.querySelector("#ht2OpenBtn").addEventListener("click", () => { if (lockedItem) api.openItem(lockedItem); });
      const onClick = (e) => {
        if (paused || !raycaster || !camera || e.target.closest(".ht2-hud, .top-hud")) return;
        mouseNdc.x = (e.clientX / window.innerWidth) * 2 - 1; mouseNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(mouseNdc, camera);
        const hits = raycaster.intersectObjects(clickables);
        if (hits.length && hits[0].object.userData.item) api.openItem(hits[0].object.userData.item);
      };
      const onWheel = (e) => { if (!paused) zTarget += e.deltaY * 0.042; };
      const onMove = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2; };
      const onTS = (e) => { if (!paused && e.touches[0]) touchY = e.touches[0].clientY; };
      const onTM = (e) => { if (!paused && touchY !== null && e.touches[0]) { zTarget += (touchY - e.touches[0].clientY) * 0.14; touchY = e.touches[0].clientY; } };
      const onTE = () => { touchY = null; };
      const onResize = () => { if (!camera || !renderer) return; camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); };

      host.querySelector("#ht2Wrap").addEventListener("click", onClick);
      window.addEventListener("wheel", onWheel, { passive: true }); window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("touchstart", onTS, { passive: true }); window.addEventListener("touchmove", onTM, { passive: true });
      window.addEventListener("touchend", onTE); window.addEventListener("resize", onResize);

      let lastCycle = 0;
      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        zTarget += 0.028; const vel = zTarget - zCurr; zCurr += vel * 0.09;
        const speedAbs = Math.min(18, Math.abs(vel));
        if (camera) {
          camera.fov += ((68 + Math.min(38, speedAbs * 4.2)) - camera.fov) * 0.12; camera.updateProjectionMatrix();
          camera.position.x += (mx * 1.4 - camera.position.x) * 0.06; camera.position.y += (-my * 1.1 - camera.position.y) * 0.06;
          camera.lookAt(mx * 0.6, -my * 0.5, -28);
        }
        const zSt = 1 + Math.min(2.4, speedAbs * 0.24);
        ringGroups.forEach((rg, i) => {
          let rz = ((rg.userData.baseZ + zCurr) % LOOP_LEN);
          if (rz > 4) rz -= LOOP_LEN; if (rz < -LOOP_LEN + 4) rz += LOOP_LEN;
          rg.position.z = rz; rg.scale.z = zSt; rg.rotation.z = ts * 0.00018 * (i % 2 === 0 ? 1 : -1) + mx * 0.12;
        });
        if (centerOrb) { centerOrb.position.x = Math.sin(ts * 0.0014) * 0.55 + mx * 1.2; centerOrb.position.y = Math.cos(ts * 0.0018) * 0.45 - my * 0.9; }
        const idxNow = Math.abs(Math.floor(zCurr / SPACING)) % ITEMS.length;
        if (idxNow !== lastCycle) { lastCycle = idxNow; lockedItem = ITEMS[idxNow]; htBadge.textContent = lockedItem.badge; htTitle.textContent = lockedItem.title; }
        warpPill.textContent = `WARP ${(1 + speedAbs * 0.55).toFixed(1)}x • SCROLL TO STRETCH • CLICK ANY TILE`;
        if (renderer && scene && camera) renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          host.querySelector("#ht2Wrap")?.removeEventListener("click", onClick);
          window.removeEventListener("wheel", onWheel); window.removeEventListener("mousemove", onMove);
          window.removeEventListener("touchstart", onTS); window.removeEventListener("touchmove", onTM);
          window.removeEventListener("touchend", onTE); window.removeEventListener("resize", onResize);
          GL().disposeThree(scene, renderer, textures);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 09: CLIP-PATH REVEAL (LIQUID DARK-CHROME SHADER PORTAL + SERIF)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "clip-path-reveal",
    name: "Clip-Path Reveal",
    tagline: "Liquid-Chrome Vertical Portal Expanding Fullscreen",
    theme: "light",
    mount(host, api) {
      GL().applyThemeAndHash("light", "clip-path-reveal");
      api.setAccent("#67e8f9", "#a855f7");
      const ITEMS = api.DATA.ITEMS;

      host.innerHTML = `
        <div class="cp2-scroller" id="cp2Scroller">
          <div class="cp2-stage-wrap" id="cp2Stage">
            <div class="cp2-sticky">
              <div class="cp2-corner" style="top:84px;left:28px;">EST. 2026</div>
              <div class="cp2-corner" style="bottom:26px;left:28px;">KOLKATA, IN</div>
              <div class="cp2-corner" style="bottom:26px;right:28px;">0 → 1 · SCROLL ↓</div>
              <div class="cp2-serif-grid" aria-hidden="true">
                <span style="text-align:left;">Avinaba</span><span style="text-align:right;">Builds</span>
                <span style="text-align:left;font-style:italic;">Interfaces</span><span style="text-align:right;">&amp; Kernels</span>
              </div>
              <div class="cp2-portal" id="cp2Portal">
                <div class="cp2-shader" id="cp2Shader"></div>
                <div class="cp2-portal-copy" id="cp2Copy">
                  <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;letter-spacing:0.18em;color:#67e8f9;margin-bottom:10px;">PORTAL UNLOCKED // ALL 12 WORKS</div>
                  <h2 style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:clamp(2.4rem,5.5vw,4.5rem);line-height:0.98;">Systems precision.<br />Sculptural craft.</h2>
                  <p style="margin-top:14px;color:#cbd5e1;font-size:0.9rem;line-height:1.6;">Scroll below to explore every live engineering lab and interactive UI/UX showcase.</p>
                </div>
              </div>
            </div>
          </div>
          <section class="cp2-works">
            <div style="max-width:1180px;margin:0 auto;display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;">
              <div><div style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;letter-spacing:0.16em;color:#67e8f9;">INSIDE THE PORTAL // LIVE LINKS TO DEVIL-MONARCH.GITHUB.IO</div><h2 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(1.8rem,4vw,3rem);margin-top:6px;">Selected Works</h2></div>
              <button type="button" id="cp2AboutBtn" style="padding:10px 18px;border-radius:999px;border:none;background:#fff;color:#090a0f;font-family:'JetBrains Mono',monospace;font-size:0.7rem;font-weight:800;cursor:pointer;">Editorial About Me →</button>
            </div>
            <div class="cp2-grid" id="cp2Grid"></div>
          </section>
        </div>
      `;

      const scroller = host.querySelector("#cp2Scroller"), stageWrap = host.querySelector("#cp2Stage");
      const portal = host.querySelector("#cp2Portal"), copy = host.querySelector("#cp2Copy");
      const shaderHost = host.querySelector("#cp2Shader"), grid = host.querySelector("#cp2Grid");

      ITEMS.forEach((item, i) => {
        const el = document.createElement("article"); el.className = "cp2-card";
        el.innerHTML = `<div><div style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:${item.accentCss};">${String(i + 1).padStart(2, "0")} // ${item.badge}</div><h3 style="font-family:'Space Grotesk',sans-serif;font-size:1.18rem;margin:8px 0 6px;">${item.title}</h3><p style="font-size:0.82rem;color:#94a3b8;line-height:1.55;">${item.desc}</p></div><div style="display:flex;justify-content:space-between;padding-top:12px;border-top:1px solid rgba(255,255,255,0.09);font-family:'JetBrains Mono',monospace;font-size:0.68rem;"><span style="color:#64748b;">${item.level}</span><strong style="color:#fff;">${item.cta}</strong></div>`;
        el.addEventListener("click", () => api.openItem(item)); grid.appendChild(el);
      });
      host.querySelector("#cp2AboutBtn").addEventListener("click", () => api.openOverlay("about"));

      let pRenderer, pScene, pCam, pMat, rafId = null, paused = false;
      if (typeof THREE !== "undefined") {
        pScene = new THREE.Scene(); pCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        pRenderer = new THREE.WebGLRenderer({ antialias: true });
        pRenderer.setSize(window.innerWidth, window.innerHeight); pRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        shaderHost.appendChild(pRenderer.domElement);
        pMat = new THREE.ShaderMaterial({
          uniforms: { uTime: { value: 0 }, uRes: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) } },
          vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position,1.0); }`,
          fragmentShader: `uniform float uTime; uniform vec2 uRes; varying vec2 vUv; void main(){ vec2 p=(vUv-0.5)*vec2(uRes.x/uRes.y,1.0)*2.4; float t=uTime*0.55; for(int i=0;i<4;i++){ p.x+=0.42*sin(p.y*1.8+t+float(i)); p.y+=0.42*cos(p.x*1.6-t*0.8+float(i)); } float sp=pow(clamp(sin(p.x*3.0+p.y*2.5)*0.5+0.5,0.0,1.0),7.0); gl_FragColor=vec4(vec3(0.02,0.025,0.06)+vec3(0.45,0.36,0.92)*sp*1.1+vec3(0.75,0.92,1.0)*pow(sp,3.0)*1.4,1.0); }`
        });
        pScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), pMat));
      }

      const updateClip = () => {
        const p = Math.max(0, Math.min(1, scroller.scrollTop / Math.max(1, stageWrap.offsetHeight - window.innerHeight)));
        const ease = p * p * (3 - 2 * p), sX = window.innerWidth < 680 ? 25 : 37;
        portal.style.clipPath = `inset(${(12 * (1 - ease)).toFixed(2)}% ${(sX * (1 - ease)).toFixed(2)}% ${(12 * (1 - ease)).toFixed(2)}% ${(sX * (1 - ease)).toFixed(2)}% round ${Math.round(14 * (1 - ease))}px)`;
        const cp = Math.max(0, Math.min(1, (ease - 0.48) / 0.44));
        copy.style.opacity = cp.toFixed(3); copy.style.transform = `translateY(${((1 - cp) * 26).toFixed(1)}px)`;
        document.body.classList.toggle("theme-light", ease < 0.55);
      };
      const onResize = () => { updateClip(); if (pRenderer && pMat) { pRenderer.setSize(window.innerWidth, window.innerHeight); pMat.uniforms.uRes.value.set(window.innerWidth, window.innerHeight); } };

      scroller.addEventListener("scroll", updateClip, { passive: true });
      window.addEventListener("resize", onResize);
      updateClip();

      function loop(ts) { rafId = requestAnimationFrame(loop); if (!paused && pRenderer && pMat) { pMat.uniforms.uTime.value = ts * 0.001; pRenderer.render(pScene, pCam); } }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          scroller.removeEventListener("scroll", updateClip); window.removeEventListener("resize", onResize);
          GL().disposeThree(pScene, pRenderer);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 10: CYLINDER CAROUSEL (CURVED 3D WEBGL DRUM + BESPOKE CASE POSTERS)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "cylinder-carousel",
    name: "Cylinder Carousel",
    tagline: "Curved 3D WebGL Drum with Bespoke Case Posters",
    theme: "light",
    mount(host, api) {
      GL().applyThemeAndHash("light", "cylinder-carousel");
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#09090b", "#2563eb");

      host.innerHTML = `
        <div class="cc2-wrap">
          <div class="cc2-hero">
            <div class="cc2-eyebrow">AVINABA MAITY STUDIO // STYLE 10</div>
            <h1 class="cc2-title">The systems, AI &amp; design showcase</h1>
            <a href="${api.DATA.OG}" target="_blank" rel="noopener noreferrer" class="cc2-cta">Launch OG Studio ↗</a>
          </div>
          <div class="cc2-canvas-wrap" id="cc2CanvasWrap"></div>
          <div class="cc2-caption-bar">
            <button type="button" class="cc2-ctrl-btn" id="cc2Prev">←</button>
            <span id="cc2Caption" style="font-weight:700;color:#09090b;">01/12 · AURELIA PAY</span>
            <button type="button" class="cc2-ctrl-btn" id="cc2Open" style="background:#09090b;color:#fff;">Open ↗</button>
            <button type="button" class="cc2-ctrl-btn" id="cc2Next">→</button>
          </div>
          <div class="cc2-logos"><span>Linux /dev/kvm</span><span>eBPF · Seccomp</span><span>Pyodide WASM</span><span>Three.js</span><span>Discord.py</span><span>Figma UI/UX</span><span>Playwright</span></div>
        </div>
      `;

      const wrap = host.querySelector("#cc2CanvasWrap"), caption = host.querySelector("#cc2Caption");
      let scene, camera, renderer, drumGroup, textures = [], meshes = [];
      const count = ITEMS.length, stepRad = (Math.PI * 2) / count;
      let angleTarget = 0, angleCurr = 0, frontIdx = 0, dragging = false, dragStartX = 0, dragStartAng = 0, moved = false, paused = false, rafId = null;

      if (typeof THREE !== "undefined") {
        const rect = wrap.getBoundingClientRect();
        const w = Math.max(300, rect.width || window.innerWidth), h = Math.max(260, rect.height || window.innerHeight * 0.56);
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100); camera.position.set(0, 0.2, 16.5);
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.setSize(w, h); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        wrap.appendChild(renderer.domElement);

        drumGroup = new THREE.Group(); drumGroup.rotation.x = 0.06; drumGroup.rotation.z = -0.025; scene.add(drumGroup);
        textures = ITEMS.map((it, i) => createArchPosterTexture(it, i, count));
        const arcGeo = new THREE.CylinderGeometry(9.2, 9.2, 3.25, 18, 1, true, -(stepRad * 0.88) / 2, stepRad * 0.88);
        ITEMS.forEach((item, i) => {
          const m = new THREE.Mesh(arcGeo, new THREE.MeshBasicMaterial({ map: textures[i], side: THREE.DoubleSide }));
          m.rotation.y = i * stepRad; m.userData = { item, idx: i }; drumGroup.add(m); meshes.push(m);
        });
      }

      const raycaster = typeof THREE !== "undefined" ? new THREE.Raycaster() : null;
      const mouseNdc = typeof THREE !== "undefined" ? new THREE.Vector2() : null;

      host.querySelector("#cc2Prev").addEventListener("click", () => { angleTarget += stepRad; api.SFX.tick(1); });
      host.querySelector("#cc2Next").addEventListener("click", () => { angleTarget -= stepRad; api.SFX.tick(2); });
      host.querySelector("#cc2Open").addEventListener("click", () => api.openItem(ITEMS[frontIdx]));

      const onDown = (e) => { if (paused) return; dragging = true; moved = false; dragStartX = e.clientX !== undefined ? e.clientX : e.touches[0].clientX; dragStartAng = angleTarget; };
      const onMove = (e) => {
        if (!dragging || paused) return;
        const cx = e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0] ? e.touches[0].clientX : dragStartX);
        if (Math.abs(cx - dragStartX) > 6) moved = true;
        angleTarget = dragStartAng + (cx - dragStartX) * 0.0048;
      };
      const onUp = () => { dragging = false; };
      const onClick = (e) => {
        if (paused || moved || !raycaster || !camera) return;
        const r = wrap.getBoundingClientRect();
        mouseNdc.x = ((e.clientX - r.left) / r.width) * 2 - 1; mouseNdc.y = -((e.clientY - r.top) / r.height) * 2 + 1;
        raycaster.setFromCamera(mouseNdc, camera);
        const hits = raycaster.intersectObjects(meshes);
        if (hits.length && hits[0].object.userData.item) api.openItem(hits[0].object.userData.item);
      };
      const onWheel = (e) => { if (!paused) angleTarget -= e.deltaY * 0.0022; };
      const onResize = () => { if (!camera || !renderer) return; const r = wrap.getBoundingClientRect(); camera.aspect = Math.max(1, r.width) / Math.max(1, r.height); camera.updateProjectionMatrix(); renderer.setSize(r.width, r.height); };

      wrap.addEventListener("mousedown", onDown); wrap.addEventListener("touchstart", onDown, { passive: true }); wrap.addEventListener("click", onClick);
      window.addEventListener("mousemove", onMove, { passive: true }); window.addEventListener("touchmove", onMove, { passive: true });
      window.addEventListener("mouseup", onUp); window.addEventListener("touchend", onUp);
      window.addEventListener("wheel", onWheel, { passive: true }); window.addEventListener("resize", onResize);

      let lastRep = -1;
      function loop() {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        if (!dragging) angleTarget -= 0.0012;
        angleCurr += (angleTarget - angleCurr) * 0.095;
        if (drumGroup) drumGroup.rotation.y = angleCurr;
        let bestI = 0, bestCos = -2;
        for (let i = 0; i < count; i++) { const c = Math.cos(i * stepRad + angleCurr); if (c > bestCos) { bestCos = c; bestI = i; } }
        frontIdx = bestI;
        if (frontIdx !== lastRep) { lastRep = frontIdx; caption.textContent = `${String(frontIdx + 1).padStart(2, "0")}/${count} · ${ITEMS[frontIdx].title.toUpperCase()}`; }
        if (renderer && scene && camera) renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          wrap.removeEventListener("mousedown", onDown); wrap.removeEventListener("touchstart", onDown); wrap.removeEventListener("click", onClick);
          window.removeEventListener("mousemove", onMove); window.removeEventListener("touchmove", onMove);
          window.removeEventListener("mouseup", onUp); window.removeEventListener("touchend", onUp);
          window.removeEventListener("wheel", onWheel); window.removeEventListener("resize", onResize);
          GL().disposeThree(scene, renderer, textures);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 11: AGENTIC BUILD (LIVE SELECTION BOX DRAWING + REAL BUILD LOGS)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "agentic-build",
    name: "Agentic Build",
    tagline: "AI Swarm Drawing Wireframes & Streaming Build Logs",
    theme: "dark",
    mount(host, api) {
      GL().applyThemeAndHash("dark", "agentic-build");
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#ef4444", "#38bdf8");
      const HERO_TYPED = "SYSTEMS ARCHITECT & AI/ML ENGINEER";

      host.innerHTML = `
        <div class="ab2-scroller" id="ab2Scroller">
          <div class="ab2-inner">
            <div class="ab2-masthead" id="ab2Masthead">PORTFOLIO</div>
            <div class="ab2-hero-grid">
              <div class="ab2-panel" id="ab2BioPanel">
                <span class="ab2-dim-tag">420 × 260px</span>
                <div style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.5rem;color:#fca5a5;">Hello, I'm</div>
                <div style="font-family:'Anton',sans-serif;font-size:3rem;line-height:0.95;color:#fff;margin-bottom:10px;">AVINABA.</div>
                <div id="ab2TypedRole" style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;color:#67e8f9;min-height:1.2em;margin-bottom:12px;"></div>
                <p style="font-size:0.82rem;color:#a1a1aa;line-height:1.6;">Architecting 16/64-bit Linux <code>/dev/kvm</code> hypervisors, eBPF syscall guards, AI/ML labs, 15 browser games, and multi-style UI/UX design systems.</p>
              </div>
              <div class="ab2-panel" id="ab2PhotoPanel" style="padding:10px;"><span class="ab2-dim-tag">me.jpeg · 3:4</span><div class="ab2-portrait-box"><img src="${api.DATA.PORTRAIT}" alt="Avinaba Maity" /></div></div>
              <div class="ab2-panel" id="ab2SpecPanel">
                <span class="ab2-dim-tag">TELEMETRY // LIVE</span>
                <div style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:#ef4444;margin-bottom:10px;">// AUTONOMOUS CORE SPECS</div>
                <div style="display:flex;flex-direction:column;gap:9px;font-family:'JetBrains Mono',monospace;font-size:0.72rem;">
                  <div style="padding:9px;background:rgba(255,255,255,0.04);border-left:2px solid #ef4444;"><strong>tiny-kvm-vmm</strong> · 64-Bit Long Mode CI ✓</div>
                  <div style="padding:9px;background:rgba(255,255,255,0.04);border-left:2px solid #38bdf8;"><strong>15 Interactive Labs</strong> · Zero Backend</div>
                  <div style="padding:9px;background:rgba(255,255,255,0.04);border-left:2px solid #10b981;"><strong>MONARCH OS</strong> · eBPF + GitHub Pulse</div>
                  <div style="padding:9px;background:rgba(255,255,255,0.04);border-left:2px solid #f59e0b;"><strong>15 Browser Games</strong> · Offline PWA</div>
                </div>
              </div>
            </div>
            <div class="ab2-grid" id="ab2Grid"></div>
          </div>
        </div>

        <div class="ab2-draw-box" id="ab2DrawBox"><span class="ab2-draw-label" id="ab2DrawLabel">360 × 184px</span></div>

        <div class="ab2-term-dock">
          <div class="ab2-term-top">
            <div><strong style="color:#ef4444;">● 4 AGENTS</strong> · <span id="ab2Status">SCROLL OR CLICK AUTO-BUILD</span></div>
            <div style="display:flex;align-items:center;gap:10px;">
              <span id="ab2Pct" style="color:#6ee7b7;font-weight:700;">0%</span>
              <button type="button" id="ab2AutoBtn" style="padding:5px 13px;border-radius:999px;border:none;background:#ef4444;color:#fff;font-family:inherit;font-size:0.65rem;font-weight:800;cursor:pointer;">▶ Auto-Build</button>
            </div>
          </div>
          <div class="ab2-term-logs" id="ab2Logs">[Layout Agent] Initialized CSS Grid &amp; Crimson Blueprint tokens → OK</div>
        </div>
        <div class="ab2-agent-layer" id="ab2AgentLayer"></div>
      `;

      const scroller = host.querySelector("#ab2Scroller"), masthead = host.querySelector("#ab2Masthead");
      const bioPanel = host.querySelector("#ab2BioPanel"), photoPanel = host.querySelector("#ab2PhotoPanel"), specPanel = host.querySelector("#ab2SpecPanel");
      const typedRole = host.querySelector("#ab2TypedRole"), grid = host.querySelector("#ab2Grid");
      const statusEl = host.querySelector("#ab2Status"), pctEl = host.querySelector("#ab2Pct"), autoBtn = host.querySelector("#ab2AutoBtn");
      const logsEl = host.querySelector("#ab2Logs"), drawBox = host.querySelector("#ab2DrawBox"), drawLabel = host.querySelector("#ab2DrawLabel");
      const agentLayer = host.querySelector("#ab2AgentLayer"), cardEls = [];

      ITEMS.forEach((item, i) => {
        const el = document.createElement("article"); el.className = "ab2-card";
        el.innerHTML = `<span class="ab2-dim-tag" style="background:#18181b;border:1px solid rgba(255,255,255,0.2);">${item.level} · MOD ${String(i + 1).padStart(2, "0")}</span><div style="font-family:'JetBrains Mono',monospace;font-size:0.6rem;color:${item.accentCss};margin-bottom:6px;">${item.badge}</div><h3 style="font-family:'Space Grotesk',sans-serif;font-size:1.08rem;margin-bottom:6px;">${item.title}</h3><p style="font-size:0.78rem;color:#94a3b8;line-height:1.5;margin-bottom:12px;">${item.desc}</p><div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.64rem;border-top:1px solid rgba(255,255,255,0.08);padding-top:9px;"><span style="color:#64748b;">${item.tags.split("•")[0]}</span><strong style="color:#fff;">${item.cta}</strong></div>`;
        el.addEventListener("click", () => api.openItem(item));
        grid.appendChild(el); cardEls.push(el);
      });

      const AGENTS = [
        { name: "Layout Agent",  color: "#ef4444", x: 120, y: 180, tx: 220, ty: 220 },
        { name: "Systems Agent", color: "#10b981", x: 540, y: 240, tx: 460, ty: 260 },
        { name: "UI/UX Agent",   color: "#3b82f6", x: 340, y: 340, tx: 360, ty: 320 },
        { name: "Shader Agent",  color: "#f59e0b", x: 640, y: 180, tx: 580, ty: 240 }
      ];
      AGENTS.forEach((ag) => {
        const node = document.createElement("div"); node.className = "ab2-agent";
        node.innerHTML = `<svg width="18" height="20" viewBox="0 0 18 20"><path d="M1 1 L16 9 L9 11 L6 18 Z" fill="${ag.color}" stroke="#05070e" stroke-width="1.4"/></svg><span class="ab2-agent-pill" style="background:${ag.color};">${ag.name}</span>`;
        agentLayer.appendChild(node); ag.el = node;
      });

      const logLines = ["[Layout Agent] Initialized CSS Grid & Crimson Blueprint tokens → OK"];
      const pushLog = (agent, msg) => {
        logLines.unshift(`[${agent}] ${msg}`);
        if (logLines.length > 2) logLines.pop();
        logsEl.innerHTML = logLines.map((l, i) => `<div style="color:${i === 0 ? "#6ee7b7" : "#64748b"};">${l}</div>`).join("");
      };

      let buildP = 0.14, autoOn = false, lastBuilt = 0, drawPulse = 0, drawTargetEl = null, paused = false, rafId = null;

      autoBtn.addEventListener("click", () => {
        autoOn = !autoOn; autoBtn.textContent = autoOn ? "⏸ Pause" : "▶ Auto-Build";
        if (autoOn && buildP >= 0.98) { scroller.scrollTop = 0; buildP = 0.06; lastBuilt = 0; }
      });

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const t = ts * 0.001, maxS = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
        if (autoOn) { scroller.scrollTop += 3.0; if (scroller.scrollTop >= maxS - 2) { autoOn = false; autoBtn.textContent = "↻ Replay"; } }

        const targetP = Math.max(0.16, Math.min(1, 0.16 + (scroller.scrollTop / maxS) * 0.84));
        buildP += (targetP - buildP) * 0.12;

        masthead.classList.toggle("built", buildP > 0.18);
        bioPanel.classList.toggle("built", buildP > 0.20);
        photoPanel.classList.toggle("built", buildP > 0.25);
        specPanel.classList.toggle("built", buildP > 0.30);

        const chars = Math.min(HERO_TYPED.length, Math.floor(buildP * HERO_TYPED.length * 3.2));
        typedRole.textContent = HERO_TYPED.slice(0, chars) + (chars < HERO_TYPED.length ? "▌" : "");

        let built = 0;
        cardEls.forEach((c, i) => {
          const ok = buildP >= 0.32 + (i / cardEls.length) * 0.62;
          c.classList.toggle("built", ok);
          if (ok) built++;
        });

        if (built > lastBuilt) {
          api.SFX.tick(built);
          const item = ITEMS[built - 1];
          const agName = item.type === "uiux" ? "UI/UX Agent" : item.cat === "systems" ? "Systems Agent" : item.cat === "worlds" ? "Shader Agent" : "Layout Agent";
          pushLog(agName, `Synthesized ${item.title.split("—")[0].trim()} (${item.level}) → OK`);
          drawTargetEl = cardEls[built - 1];
          drawPulse = 1.0;
        }
        lastBuilt = built;

        // Live animated dashed selection box traced by the lead agent cursor!
        if (drawPulse > 0.02 && drawTargetEl) {
          drawPulse *= 0.92;
          const r = drawTargetEl.getBoundingClientRect();
          const grow = 1 - drawPulse * 0.45;
          drawBox.style.opacity = Math.min(1, drawPulse * 1.6).toFixed(2);
          drawBox.style.left = `${r.left}px`;
          drawBox.style.top = `${r.top}px`;
          drawBox.style.width = `${(r.width * grow).toFixed(0)}px`;
          drawBox.style.height = `${(r.height * grow).toFixed(0)}px`;
          drawLabel.textContent = `${Math.round(r.width * grow)} × ${Math.round(r.height * grow)}px`;
        } else {
          drawBox.style.opacity = "0";
        }

        const pct = Math.min(100, Math.round(buildP * 100));
        pctEl.textContent = `${pct}%`;
        statusEl.textContent = pct >= 99 ? "SYNTHESIS COMPLETE ✓ — CLICK ANY MODULE" : `BUILDING MODULE ${Math.min(ITEMS.length, built + 1)}/${ITEMS.length}…`;

        AGENTS.forEach((ag, idx) => {
          if (idx === 0 && drawPulse > 0.1 && drawTargetEl) {
            const r = drawTargetEl.getBoundingClientRect();
            const grow = 1 - drawPulse * 0.45;
            ag.tx = r.left + r.width * grow;
            ag.ty = r.top + r.height * grow;
          } else {
            const anchor = buildP < 0.32 ? [bioPanel, photoPanel, specPanel, masthead][idx % 4] : cardEls[Math.min(cardEls.length - 1, Math.max(0, built - 1 + (idx % 2)))];
            if (anchor) {
              const r = anchor.getBoundingClientRect();
              ag.tx = Math.max(20, Math.min(window.innerWidth - 130, r.left + r.width * 0.5 + Math.sin(t * (1.8 + idx * 0.4) + idx * 2) * Math.min(120, r.width * 0.35)));
              ag.ty = Math.max(76, Math.min(window.innerHeight - 84, r.top + r.height * 0.5 + Math.cos(t * (1.4 + idx * 0.3) + idx) * Math.min(55, r.height * 0.3)));
            }
          }
          ag.x += (ag.tx - ag.x) * 0.11; ag.y += (ag.ty - ag.y) * 0.11;
          ag.el.style.transform = `translate3d(${ag.x.toFixed(1)}px,${ag.y.toFixed(1)}px,0)`;
        });
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() { cancelAnimationFrame(rafId); host.innerHTML = ""; }
      };
    }
  });
})();
