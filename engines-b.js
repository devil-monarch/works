(() => {
  "use strict";

  window.STYLE_ENGINES = window.STYLE_ENGINES || [];

  /* Self-inject CSS for Styles 07–11 (zero edits needed in index.html) */
  function injectPass2Styles() {
    if (document.getElementById("engines-b-styles")) return;
    const style = document.createElement("style");
    style.id = "engines-b-styles";
    style.textContent = `
      /* --- STYLE 07: 3D PRODUCT FLIP --- */
      .pf-wrap {
        position: fixed; inset: 0; transition: background 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        overflow: hidden;
      }
      .pf-canvas { position: fixed; inset: 0; z-index: 2; }
      .pf-ghost-word {
        position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 1;
        font-family: "Anton", "Space Grotesk", sans-serif;
        font-size: clamp(6rem, 22vw, 20rem); line-height: 0.85; letter-spacing: -0.02em;
        white-space: nowrap; opacity: 0.08; pointer-events: none; user-select: none;
        transition: color 0.45s ease;
      }
      .pf-hud {
        position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); z-index: 20;
        width: min(720px, calc(100vw - 28px)); padding: 18px 22px; border-radius: 22px;
        background: rgba(10, 12, 20, 0.88); border: 1px solid rgba(255, 255, 255, 0.16);
        backdrop-filter: blur(16px); color: #fff;
        display: flex; align-items: center; justify-content: space-between; gap: 16px;
        box-shadow: 0 26px 65px rgba(0, 0, 0, 0.32);
      }
      .pf-kicker { font-family: "JetBrains Mono", monospace; font-size: 0.63rem; color: #67e8f9; letter-spacing: 0.12em; }
      .pf-title { font-family: "Space Grotesk", sans-serif; font-size: 1.2rem; margin: 3px 0 4px; }
      .pf-desc { font-size: 0.78rem; color: #cbd5e1; line-height: 1.45; }
      .pf-actions { display: flex; gap: 8px; flex-shrink: 0; align-items: center; }
      .pf-btn {
        padding: 9px 14px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.2);
        background: rgba(255, 255, 255, 0.08); color: #fff; font-family: "JetBrains Mono", monospace;
        font-size: 0.68rem; font-weight: 700; cursor: pointer; transition: all 0.16s ease;
      }
      .pf-btn:hover { background: rgba(255, 255, 255, 0.18); }
      .pf-btn.primary { background: #fff; color: #090a0f; border-color: #fff; }

      /* --- STYLE 08: HYPERSPACE TUNNEL --- */
      .ht-wrap { position: fixed; inset: 0; background: #03040a; cursor: grab; }
      .ht-canvas { position: fixed; inset: 0; z-index: 2; }
      .ht-reticle {
        position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 10;
        width: 46px; height: 46px; border-radius: 50%;
        border: 1px solid rgba(103, 232, 249, 0.35); pointer-events: none;
        box-shadow: 0 0 24px rgba(103, 232, 249, 0.18);
      }
      .ht-reticle::before, .ht-reticle::after {
        content: ""; position: absolute; background: rgba(103, 232, 249, 0.55);
      }
      .ht-reticle::before { top: 50%; left: -8px; right: -8px; height: 1px; }
      .ht-reticle::after  { left: 50%; top: -8px; bottom: -8px; width: 1px; }
      .ht-hud {
        position: fixed; left: 50%; bottom: 22px; transform: translateX(-50%); z-index: 20;
        width: min(640px, calc(100vw - 28px)); padding: 14px 18px; border-radius: 18px;
        background: rgba(6, 9, 18, 0.86); border: 1px solid rgba(103, 232, 249, 0.36);
        backdrop-filter: blur(14px); display: flex; align-items: center; justify-content: space-between; gap: 14px;
      }
      .ht-warp-badge {
        position: fixed; top: 82px; left: 50%; transform: translateX(-50%); z-index: 20;
        padding: 5px 14px; border-radius: 999px; background: rgba(6, 9, 18, 0.78);
        border: 1px solid rgba(103, 232, 249, 0.32); font-family: "JetBrains Mono", monospace;
        font-size: 0.65rem; letter-spacing: 0.14em; color: #67e8f9; pointer-events: none;
      }

      /* --- STYLE 09: CLIP-PATH REVEAL --- */
      .cp-scroller { position: fixed; inset: 0; overflow-y: auto; overflow-x: hidden; background: #07080e; }
      .cp-stage-wrap { position: relative; height: 225vh; background: #f3f2ec; }
      .cp-sticky {
        position: sticky; top: 0; height: 100vh; width: 100%; overflow: hidden;
        background: #f3f2ec; color: #0c0c0e; display: flex; align-items: center; justify-content: center;
      }
      .cp-bg-type {
        position: relative; z-index: 2; width: 100%; max-width: 1220px; padding: 0 28px;
        display: flex; flex-direction: column; justify-content: center; gap: 4px;
        pointer-events: none; user-select: none;
      }
      .cp-bg-row {
        font-family: "Anton", "Space Grotesk", sans-serif;
        font-size: clamp(4.2rem, 13.5vw, 12.5rem); line-height: 0.86; letter-spacing: -0.02em;
        display: flex; justify-content: space-between; color: #0b0b0e;
      }
      .cp-portal {
        position: absolute; inset: 0; z-index: 5; background: #060812; color: #fff;
        clip-path: inset(13% 38% 13% 38% round 160px);
        will-change: clip-path; display: flex; align-items: center; justify-content: center; overflow: hidden;
      }
      .cp-portal-img {
        position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
        object-position: center 20%; opacity: 0.38; filter: contrast(1.12) saturate(0.85);
        transform: scale(1.12); will-change: transform, opacity;
      }
      .cp-portal-glow {
        position: absolute; inset: 0;
        background:
          radial-gradient(circle at 30% 30%, rgba(103, 232, 249, 0.25), transparent 50%),
          radial-gradient(circle at 75% 70%, rgba(232, 121, 249, 0.25), transparent 52%),
          linear-gradient(180deg, rgba(6, 8, 18, 0.2), rgba(6, 8, 18, 0.86));
      }
      .cp-portal-copy {
        position: relative; z-index: 3; text-align: center; padding: 24px; max-width: 740px;
        opacity: 0; transform: translateY(24px); will-change: opacity, transform;
      }
      .cp-portal-copy h2 {
        font-family: "Space Grotesk", sans-serif; font-size: clamp(2rem, 5vw, 3.8rem); line-height: 1.04;
      }
      .cp-scroll-cue {
        position: absolute; bottom: 24px; left: 50%; transform: translateX(-50%); z-index: 6;
        font-family: "JetBrains Mono", monospace; font-size: 0.66rem; letter-spacing: 0.16em;
        color: #52525b; pointer-events: none;
      }
      .cp-works-band {
        position: relative; z-index: 10; background: #060812; color: #f8fafc;
        padding: 72px clamp(20px, 5vw, 60px) 96px;
      }
      .cp-grid {
        max-width: 1180px; margin: 28px auto 0;
        display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px;
      }
      .cp-card {
        padding: 22px; border-radius: 20px; background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.11); cursor: pointer;
        display: flex; flex-direction: column; justify-content: space-between; gap: 14px;
        transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
      }
      .cp-card:hover { transform: translateY(-4px); border-color: #67e8f9; background: rgba(103, 232, 249, 0.07); }

      /* --- STYLE 10: CYLINDER CAROUSEL --- */
      .cc-wrap {
        position: fixed; inset: 0; background: #f2f1ec; color: #0b0b0e;
        overflow: hidden; touch-action: none; cursor: grab;
      }
      .cc-wrap:active { cursor: grabbing; }
      .cc-crosshair {
        position: fixed; inset: 0; pointer-events: none; z-index: 1;
        background-image:
          linear-gradient(to right, rgba(12, 12, 14, 0.06) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(12, 12, 14, 0.06) 1px, transparent 1px);
        background-size: 72px 72px;
      }
      .cc-ghost {
        position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 2;
        font-family: "Anton", "Space Grotesk", sans-serif;
        font-size: clamp(5rem, 20vw, 18rem); color: rgba(12, 12, 14, 0.06);
        pointer-events: none; user-select: none; white-space: nowrap;
      }
      .cc-stage {
        position: fixed; inset: 0; z-index: 5; perspective: 1350px;
        display: flex; align-items: center; justify-content: center;
      }
      .cc-ring {
        position: relative; width: 0; height: 0; transform-style: preserve-3d;
        will-change: transform;
      }
      .cc-card {
        position: absolute; top: 50%; left: 50%;
        width: min(320px, 72vw); height: min(230px, 38vh);
        margin-left: calc(min(320px, 72vw) / -2); margin-top: calc(min(230px, 38vh) / -2);
        border-radius: 18px; padding: 20px; cursor: pointer;
        background: #ffffff; border: 1.5px solid rgba(12, 12, 14, 0.16);
        box-shadow: 0 26px 60px rgba(12, 12, 14, 0.14);
        display: flex; flex-direction: column; justify-content: space-between;
        backface-visibility: visible; will-change: transform, opacity;
        transition: border-color 0.2s ease, box-shadow 0.2s ease;
      }
      .cc-card.is-front {
        border-color: #09090b; box-shadow: 0 34px 75px rgba(12, 12, 14, 0.24);
      }
      .cc-footer-bar {
        position: fixed; left: 26px; right: 26px; bottom: 22px; z-index: 20;
        display: flex; justify-content: space-between; align-items: center; gap: 12px;
        font-family: "JetBrains Mono", monospace; font-size: 0.68rem; color: #3f3f46;
      }
      .cc-ctrl-btn {
        padding: 8px 15px; border-radius: 999px; border: 1.5px solid #18181b;
        background: #fff; color: #09090b; font-family: inherit; font-size: 0.68rem;
        font-weight: 700; cursor: pointer;
      }
      .cc-ctrl-btn:hover { background: #09090b; color: #fff; }

      /* --- STYLE 11: AGENTIC BUILD --- */
      .ab-scroller {
        position: fixed; inset: 0; overflow-y: auto; overflow-x: hidden;
        background:
          radial-gradient(rgba(103, 232, 249, 0.14) 1px, transparent 1px),
          #070910;
        background-size: 28px 28px;
        color: #f8fafc;
      }
      .ab-inner { max-width: 1140px; margin: 0 auto; padding: 92px 24px 120px; position: relative; }
      .ab-toolbar {
        display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px;
        padding: 12px 16px; border-radius: 14px; background: rgba(12, 16, 28, 0.88);
        border: 1px solid rgba(103, 232, 249, 0.25); font-family: "JetBrains Mono", monospace;
        font-size: 0.7rem; margin-bottom: 24px;
      }
      .ab-auto-btn {
        padding: 7px 14px; border-radius: 999px; border: none; cursor: pointer;
        background: linear-gradient(135deg, #22d3ee, #c084fc); color: #060812;
        font-family: inherit; font-size: 0.68rem; font-weight: 800;
      }
      .ab-wire-hero {
        position: relative; padding: 34px 30px; border-radius: 20px;
        border: 1.5px dashed rgba(103, 232, 249, 0.35); background: rgba(10, 14, 26, 0.65);
        transition: border-style 0.35s ease, border-color 0.35s ease, background 0.35s ease;
        margin-bottom: 22px;
      }
      .ab-wire-hero.built {
        border-style: solid; border-color: rgba(103, 232, 249, 0.6);
        background: linear-gradient(145deg, rgba(16, 24, 44, 0.9), rgba(8, 11, 20, 0.92));
      }
      .ab-metrics {
        display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 24px;
      }
      .ab-metric {
        padding: 16px; border-radius: 14px; border: 1px dashed rgba(255, 255, 255, 0.16);
        background: rgba(10, 13, 24, 0.55); opacity: 0.28; transform: translateY(14px);
        transition: all 0.45s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .ab-metric.built { opacity: 1; transform: translateY(0); border-style: solid; border-color: rgba(16, 185, 129, 0.45); }
      .ab-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
      .ab-card {
        position: relative; padding: 20px; border-radius: 18px; min-height: 190px;
        border: 1.5px dashed rgba(255, 255, 255, 0.16); background: rgba(9, 12, 22, 0.45);
        cursor: pointer; display: flex; flex-direction: column; justify-content: space-between;
        opacity: 0.24; transform: scale(0.95);
        transition: all 0.45s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .ab-card.built {
        opacity: 1; transform: scale(1); border-style: solid;
        border-color: rgba(255, 255, 255, 0.16); background: rgba(14, 19, 34, 0.88);
      }
      .ab-card.built:hover { border-color: #67e8f9; transform: translateY(-4px); }
      .ab-card-skeleton {
        position: absolute; inset: 18px; pointer-events: none; transition: opacity 0.35s ease;
        display: flex; flex-direction: column; gap: 10px;
      }
      .ab-card.built .ab-card-skeleton { opacity: 0; }
      .ab-card-real { opacity: 0; transition: opacity 0.4s ease 0.1s; display: flex; flex-direction: column; justify-content: space-between; height: 100%; gap: 10px; }
      .ab-card.built .ab-card-real { opacity: 1; }
      .ab-skel-bar { height: 12px; border-radius: 6px; background: rgba(103, 232, 249, 0.14); }

      /* Floating AI Agent Cursors */
      .ab-agent-layer { position: fixed; inset: 0; z-index: 45; pointer-events: none; overflow: hidden; }
      .ab-agent {
        position: absolute; top: 0; left: 0; will-change: transform;
        display: flex; align-items: flex-start; gap: 4px;
      }
      .ab-agent-pill {
        margin-top: 14px; padding: 3px 9px; border-radius: 999px;
        font-family: "JetBrains Mono", monospace; font-size: 0.6rem; font-weight: 800;
        color: #05070e; white-space: nowrap; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      }

      @media (max-width: 900px) {
        .cp-grid, .ab-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .ab-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }
      @media (max-width: 640px) {
        .pf-hud, .ht-hud { flex-direction: column; align-items: flex-start; }
        .cp-grid, .ab-grid { grid-template-columns: 1fr; }
      }
    `;
    document.head.appendChild(style);
  }

  injectPass2Styles();

  /* Helper: Generate Crisp CanvasTexture for 3D Objects */
  function createProjectTexture(item, idx, total, mode = "can") {
    const c = document.createElement("canvas");
    c.width = 1024; c.height = 512;
    const g = c.getContext("2d");

    const hexA = "#" + item.spineA.toString(16).padStart(6, "0");
    const hexB = "#" + item.spineB.toString(16).padStart(6, "0");

    const grad = g.createLinearGradient(0, 0, 1024, 512);
    if (mode === "can") {
      grad.addColorStop(0, "#0b0f1c");
      grad.addColorStop(0.5, "#11182c");
      grad.addColorStop(1, "#090d18");
    } else {
      grad.addColorStop(0, "#070b16");
      grad.addColorStop(1, "#11172a");
    }
    g.fillStyle = grad;
    g.fillRect(0, 0, 1024, 512);

    // Glow band
    const rg = g.createRadialGradient(512, 256, 30, 512, 256, 360);
    rg.addColorStop(0, hexA + "55");
    rg.addColorStop(0.6, hexB + "22");
    rg.addColorStop(1, "transparent");
    g.fillStyle = rg;
    g.fillRect(0, 0, 1024, 512);

    // Borders & Accent Stripes
    g.strokeStyle = hexA;
    g.lineWidth = mode === "can" ? 10 : 12;
    g.strokeRect(18, 18, 988, 476);

    g.fillStyle = hexA;
    g.fillRect(18, 18, 988, 14);
    g.fillStyle = hexB;
    g.fillRect(18, 480, 988, 14);

    // Centered Label Content (faces camera cleanly at u = 0.5)
    g.textAlign = "center";
    g.fillStyle = hexA;
    g.font = "700 24px 'JetBrains Mono', monospace";
    g.fillText(`${item.badge}   //   ${String(idx + 1).padStart(2, "0")}/${String(total).padStart(2, "0")}`, 512, 128);

    g.fillStyle = "#ffffff";
    g.font = "800 54px 'Space Grotesk', sans-serif";
    const shortTitle = item.title.length > 26 ? item.title.slice(0, 26) + "…" : item.title;
    g.fillText(shortTitle, 512, 234);

    g.fillStyle = "#cbd5e1";
    g.font = "600 24px 'JetBrains Mono', monospace";
    g.fillText(item.tags, 512, 316);

    g.fillStyle = "#ffffff";
    g.fillRect(362, 366, 300, 58);
    g.fillStyle = "#060812";
    g.font = "800 22px 'JetBrains Mono', monospace";
    g.fillText(item.cta.toUpperCase(), 512, 403);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  /* ===========================================================================
     STYLE 07: 3D PRODUCT FLIP (360° SPINNING CANISTER + MID-TURN LABEL SWAP)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "product-flip",
    name: "3D Product Flip",
    tagline: "360° Spinning Capsule & Backdrop Morph",
    theme: "light",
    mount(host, api) {
      const ITEMS = api.DATA.ITEMS;
      const BACKDROPS = [
        { bg: "#e0f2fe", ink: "#0c4a6e" }, { bg: "#ffe4e6", ink: "#881337" },
        { bg: "#fae8ff", ink: "#581c87" }, { bg: "#d1fae5", ink: "#064e3b" },
        { bg: "#ede9fe", ink: "#312e81" }, { bg: "#dbeafe", ink: "#1e3a8a" },
        { bg: "#f3e8ff", ink: "#4c1d95" }, { bg: "#e4e4e7", ink: "#18181b" },
        { bg: "#cffafe", ink: "#164e63" }, { bg: "#e0e7ff", ink: "#312e81" },
        { bg: "#fef3c7", ink: "#78350f" }, { bg: "#fce7f3", ink: "#831843" }
      ];

      let currIdx = 0, pendingIdx = 0, swapped = true;
      let spinAngle = 0, targetAngle = 0, mx = 0, my = 0, paused = false, rafId = null;

      host.innerHTML = `
        <div class="pf-wrap" id="pfWrap" style="background:${BACKDROPS[0].bg};">
          <div class="pf-ghost-word" id="pfGhost" style="color:${BACKDROPS[0].ink};">AURELIA</div>
          <div id="pfCanvas" class="pf-canvas"></div>
          <div class="pf-hud">
            <div>
              <div class="pf-kicker" id="pfKicker"></div>
              <h2 class="pf-title" id="pfTitle"></h2>
              <p class="pf-desc" id="pfDesc"></p>
            </div>
            <div class="pf-actions">
              <button type="button" class="pf-btn" id="pfPrevBtn">‹ Flip</button>
              <button type="button" class="pf-btn" id="pfNextBtn">Flip ›</button>
              <button type="button" class="pf-btn primary" id="pfOpenBtn">Open →</button>
            </div>
          </div>
        </div>
      `;

      const wrap = host.querySelector("#pfWrap");
      const ghost = host.querySelector("#pfGhost");
      const canvasHost = host.querySelector("#pfCanvas");

      let scene, camera, renderer, canGroup, labelMat, textures = [];

      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 80);
        camera.position.set(0, 0.4, 9.6);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0xffffff, 0.85));
        const key = new THREE.DirectionalLight(0xffffff, 1.35); key.position.set(6, 9, 10); scene.add(key);
        const rim = new THREE.DirectionalLight(0x93c5fd, 0.9); rim.position.set(-8, -4, 5); scene.add(rim);

        textures = ITEMS.map((it, i) => createProjectTexture(it, i, ITEMS.length, "can"));

        canGroup = new THREE.Group();
        scene.add(canGroup);

        labelMat = new THREE.MeshPhysicalMaterial({
          map: textures[0], roughness: 0.24, metalness: 0.18, clearcoat: 0.85, clearcoatRoughness: 0.12
        });
        const labelMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.62, 3.85, 56, 1, true), labelMat);
        labelMesh.rotation.y = Math.PI; // Center label facing +Z camera
        canGroup.add(labelMesh);

        const metalMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.92 });
        const topCap = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.63, 0.28, 48), metalMat);
        topCap.position.y = 2.06;
        canGroup.add(topCap);

        const botCap = new THREE.Mesh(new THREE.CylinderGeometry(1.63, 1.48, 0.28, 48), metalMat);
        botCap.position.y = -2.06;
        canGroup.add(botCap);

        const haloRing = new THREE.Mesh(
          new THREE.TorusGeometry(2.15, 0.025, 12, 64),
          new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.16 })
        );
        haloRing.rotation.x = Math.PI * 0.42;
        canGroup.add(haloRing);
      }

      function applyHud(i) {
        const it = ITEMS[i];
        const bd = BACKDROPS[i % BACKDROPS.length];
        wrap.style.background = bd.bg;
        ghost.style.color = bd.ink;
        ghost.textContent = it.title.split(" ")[0].toUpperCase();
        host.querySelector("#pfKicker").textContent = `${it.badge} • ${String(i + 1).padStart(2, "0")}/${ITEMS.length}`;
        host.querySelector("#pfTitle").textContent = it.title;
        host.querySelector("#pfDesc").textContent = it.desc;
        host.querySelector("#pfOpenBtn").textContent = it.cta;
        api.setAccent(it.accentCss, bd.ink);
      }

      let lastFlipTs = 0;
      function triggerFlip(dir) {
        const now = performance.now();
        if (now - lastFlipTs < 260) return;
        lastFlipTs = now;
        api.SFX.tick(pendingIdx + dir);
        pendingIdx = (pendingIdx + dir + ITEMS.length) % ITEMS.length;
        targetAngle += dir * Math.PI * 2;
        swapped = false;
      }

      host.querySelector("#pfPrevBtn").addEventListener("click", () => triggerFlip(-1));
      host.querySelector("#pfNextBtn").addEventListener("click", () => triggerFlip(1));
      host.querySelector("#pfOpenBtn").addEventListener("click", () => api.openItem(ITEMS[currIdx]));

      const onWheel = (e) => {
        if (paused || Math.abs(e.deltaY) < 12) return;
        triggerFlip(e.deltaY > 0 ? 1 : -1);
      };
      const onMove = (e) => {
        mx = (e.clientX / window.innerWidth - 0.5) * 2;
        my = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      const onKey = (e) => {
        if (paused) return;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") triggerFlip(1);
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") triggerFlip(-1);
        else if (e.key === "Enter") api.openItem(ITEMS[currIdx]);
      };
      const onResize = () => {
        if (!camera || !renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("keydown", onKey);
      window.addEventListener("resize", onResize);

      applyHud(0);

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const t = ts * 0.001;
        const diff = targetAngle - spinAngle;
        spinAngle += diff * 0.1;

        // Swap texture & backdrop cleanly at the midpoint of the 360° flip
        if (!swapped && Math.abs(diff) < Math.PI * 1.15) {
          swapped = true;
          currIdx = pendingIdx;
          if (labelMat && textures[currIdx]) {
            labelMat.map = textures[currIdx];
            labelMat.needsUpdate = true;
          }
          applyHud(currIdx);
        }

        if (canGroup) {
          canGroup.rotation.y = spinAngle + mx * 0.45;
          canGroup.rotation.x = 0.08 + my * 0.22;
          canGroup.rotation.z = Math.sin(t * 1.3) * 0.06 - diff * 0.04;
          canGroup.position.y = 0.42 + Math.sin(t * 2.0) * 0.14;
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
          window.removeEventListener("keydown", onKey);
          window.removeEventListener("resize", onResize);
          textures.forEach((tx) => tx.dispose());
          if (renderer) renderer.dispose();
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 08: HYPERSPACE TUNNEL (INFINITE 3D TUNNEL + DYNAMIC FOV WARP)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "hyperspace-tunnel",
    name: "Hyperspace Tunnel",
    tagline: "Scroll to Warp-Fly Through 3D Project Walls",
    theme: "dark",
    mount(host, api) {
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#67e8f9", "#a855f7");

      host.innerHTML = `
        <div class="ht-wrap" id="htWrap">
          <div id="htCanvas" class="ht-canvas"></div>
          <div class="ht-warp-badge" id="htWarpBadge">WARP 1.0x • SCROLL TO ACCELERATE • CLICK ANY WALL PANEL</div>
          <div class="ht-reticle"></div>
          <div class="ht-hud">
            <div>
              <div class="pf-kicker" id="htKicker">LOCKED TARGET</div>
              <div class="pf-title" id="htTitle" style="font-size:1.05rem;">${ITEMS[0].title}</div>
            </div>
            <button type="button" class="pf-btn primary" id="htLaunchBtn">Launch Target →</button>
          </div>
        </div>
      `;

      const canvasHost = host.querySelector("#htCanvas");
      const warpBadge = host.querySelector("#htWarpBadge");
      const htKicker = host.querySelector("#htKicker");
      const htTitle = host.querySelector("#htTitle");

      let scene, camera, renderer, textures = [], panelMeshes = [], rings = [], streaks;
      let lockedItem = ITEMS[0], zTarget = 0, zCurr = 0, mx = 0, my = 0, touchY = null, paused = false, rafId = null;
      const LOOP_LEN = ITEMS.length * 11; // 132 units

      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x03040a, 0.022);
        camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.1, 140);
        camera.position.set(0, 0, 0);

        renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        // Glowing Tunnel Ribs
        const ringGeo = new THREE.TorusGeometry(6.8, 0.035, 8, 42);
        for (let i = 0; i < 22; i++) {
          const mat = new THREE.MeshBasicMaterial({
            color: i % 2 === 0 ? 0x38bdf8 : 0xa855f7, transparent: true, opacity: 0.35
          });
          const ring = new THREE.Mesh(ringGeo, mat);
          ring.position.z = -i * 6;
          scene.add(ring);
          rings.push(ring);
        }

        // 12 Project Wall Panels spiraling along the tunnel cylinder
        const panelGeo = new THREE.PlaneGeometry(5.2, 2.6);
        ITEMS.forEach((item, i) => {
          const tex = createProjectTexture(item, i, ITEMS.length, "wall");
          textures.push(tex);
          const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
          const mesh = new THREE.Mesh(panelGeo, mat);
          const ang = i * 1.15;
          const R = 4.9;
          mesh.userData = { item, ang, baseZ: -(i * 11 + 14), R };
          mesh.position.set(Math.cos(ang) * R, Math.sin(ang) * R, mesh.userData.baseZ);
          mesh.lookAt(0, 0, mesh.position.z);
          scene.add(mesh);
          panelMeshes.push(mesh);
        });

        // Warp Star Streaks
        const S_COUNT = 320;
        const sPos = new Float32Array(S_COUNT * 3);
        for (let i = 0; i < S_COUNT; i++) {
          const a = Math.random() * Math.PI * 2;
          const r = 2.5 + Math.random() * 5.2;
          sPos[i * 3] = Math.cos(a) * r;
          sPos[i * 3 + 1] = Math.sin(a) * r;
          sPos[i * 3 + 2] = -Math.random() * 120;
        }
        const sGeo = new THREE.BufferGeometry();
        sGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
        streaks = new THREE.Points(
          sGeo,
          new THREE.PointsMaterial({ color: 0xe0f2fe, size: 0.14, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending })
        );
        scene.add(streaks);
      }

      const raycaster = typeof THREE !== "undefined" ? new THREE.Raycaster() : null;
      const mouseNdc = typeof THREE !== "undefined" ? new THREE.Vector2() : null;

      host.querySelector("#htLaunchBtn").addEventListener("click", () => { if (lockedItem) api.openItem(lockedItem); });

      const onClick = (e) => {
        if (paused || !raycaster || !camera || e.target.closest(".ht-hud, .top-hud")) return;
        mouseNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouseNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(mouseNdc, camera);
        const hits = raycaster.intersectObjects(panelMeshes);
        if (hits.length && hits[0].object.userData.item) {
          api.openItem(hits[0].object.userData.item);
        }
      };

      const onWheel = (e) => { if (!paused) zTarget += e.deltaY * 0.045; };
      const onMove = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2; };
      const onTouchStart = (e) => { if (!paused && e.touches[0]) touchY = e.touches[0].clientY; };
      const onTouchMove = (e) => {
        if (paused || touchY === null || !e.touches[0]) return;
        zTarget += (touchY - e.touches[0].clientY) * 0.14;
        touchY = e.touches[0].clientY;
      };
      const onTouchEnd = () => { touchY = null; };
      const onResize = () => {
        if (!camera || !renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      host.querySelector("#htWrap").addEventListener("click", onClick);
      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("touchend", onTouchEnd);
      window.addEventListener("resize", onResize);

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;

        // Gentle cruise drift + responsive scroll warp
        zTarget += 0.035;
        const vel = zTarget - zCurr;
        zCurr += vel * 0.085;
        const speedAbs = Math.min(18, Math.abs(vel));

        if (camera) {
          const wantFov = 64 + Math.min(34, speedAbs * 3.8);
          camera.fov += (wantFov - camera.fov) * 0.1;
          camera.updateProjectionMatrix();
          camera.position.x += (mx * 1.4 - camera.position.x) * 0.06;
          camera.position.y += (-my * 1.1 - camera.position.y) * 0.06;
          camera.rotation.z = -mx * 0.14 + Math.sin(ts * 0.0006) * 0.04;
          camera.lookAt(mx * 0.8, -my * 0.6, -24);
        }

        warpBadge.textContent = `WARP ${(1 + speedAbs * 0.45).toFixed(1)}x • SCROLL FOR HYPERSPACE • CLICK ANY PANEL`;

        // Wrap rings infinitely
        rings.forEach((r, i) => {
          let rz = ((-i * 6 + zCurr) % 132);
          if (rz > 4) rz -= 132;
          if (rz < -128) rz += 132;
          r.position.z = rz;
          r.rotation.z = ts * 0.0003 * (i % 2 === 0 ? 1 : -1);
        });

        // Wrap 12 project panels & detect nearest target ahead of camera
        let bestMesh = null, bestDist = Infinity;
        panelMeshes.forEach((m) => {
          let pz = ((m.userData.baseZ + zCurr) % LOOP_LEN);
          if (pz > 6) pz -= LOOP_LEN;
          if (pz < -LOOP_LEN + 6) pz += LOOP_LEN;
          m.position.z = pz;
          m.lookAt(0, 0, pz + 3.2);
          if (pz < -2 && Math.abs(pz) < bestDist) { bestDist = Math.abs(pz); bestMesh = m; }
        });

        if (bestMesh && bestMesh.userData.item !== lockedItem) {
          lockedItem = bestMesh.userData.item;
          htKicker.textContent = `LOCKED TARGET // ${lockedItem.badge}`;
          htTitle.textContent = lockedItem.title;
          api.setAccent(lockedItem.accentCss, "#" + lockedItem.spineB.toString(16).padStart(6, "0"));
        }

        if (streaks) {
          const arr = streaks.geometry.attributes.position.array;
          const step = 0.25 + speedAbs * 0.65;
          for (let i = 0; i < arr.length; i += 3) {
            arr[i + 2] += step;
            if (arr[i + 2] > 4) arr[i + 2] = -116;
          }
          streaks.geometry.attributes.position.needsUpdate = true;
        }

        if (renderer && scene && camera) renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          host.querySelector("#htWrap")?.removeEventListener("click", onClick);
          window.removeEventListener("wheel", onWheel);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("touchstart", onTouchStart);
          window.removeEventListener("touchmove", onTouchMove);
          window.removeEventListener("touchend", onTouchEnd);
          window.removeEventListener("resize", onResize);
          textures.forEach((tx) => tx.dispose());
          if (renderer) renderer.dispose();
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 09: CLIP-PATH REVEAL (PORTAL EXPANSION INTO FULL-SCREEN WORKS)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "clip-path-reveal",
    name: "Clip-Path Reveal",
    tagline: "Scroll to Expand Editorial Portal to Fullscreen",
    theme: "light",
    mount(host, api) {
      api.setAccent("#67e8f9", "#e879f9");
      const ITEMS = api.DATA.ITEMS;

      host.innerHTML = `
        <div class="cp-scroller" id="cpScroller">
          <div class="cp-stage-wrap" id="cpStageWrap">
            <div class="cp-sticky">
              <div class="cp-bg-type" aria-hidden="true">
                <div class="cp-bg-row"><span>AVINABA</span><span>MAITY</span></div>
                <div class="cp-bg-row"><span>BUILDS</span><span>SYSTEMS</span></div>
                <div class="cp-bg-row"><span>&amp; 3D</span><span>CRAFT</span></div>
              </div>

              <div class="cp-portal" id="cpPortal">
                <img src="${api.DATA.PORTRAIT}" alt="" class="cp-portal-img" id="cpPortalImg" />
                <div class="cp-portal-glow"></div>
                <div class="cp-portal-copy" id="cpPortalCopy">
                  <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;letter-spacing:0.18em;color:#67e8f9;margin-bottom:10px;">PORTAL UNLOCKED // ALL 12 WORKS</div>
                  <h2>Kernel Hypervisors to<br />Interactive 3D &amp; UI/UX.</h2>
                  <p style="margin-top:12px;color:#cbd5e1;font-size:0.92rem;line-height:1.6;">Keep scrolling below to inspect every live engineering build and full-page UI/UX showcase.</p>
                </div>
              </div>

              <div class="cp-scroll-cue" id="cpScrollCue">SCROLL DOWN TO EXPAND PORTAL ↓</div>
            </div>
          </div>

          <section class="cp-works-band">
            <div style="max-width:1180px;margin:0 auto;display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;">
              <div>
                <div style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;letter-spacing:0.16em;color:#67e8f9;">INSIDE THE PORTAL // LIVE LINKS TO DEVIL-MONARCH.GITHUB.IO</div>
                <h2 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(1.8rem,4vw,3rem);margin-top:6px;">Selected Engineering &amp; UI/UX</h2>
              </div>
              <button type="button" class="pf-btn primary" id="cpAboutBtn">Open Editorial About Me →</button>
            </div>
            <div class="cp-grid" id="cpGrid"></div>
          </section>
        </div>
      `;

      const scroller = host.querySelector("#cpScroller");
      const stageWrap = host.querySelector("#cpStageWrap");
      const portal = host.querySelector("#cpPortal");
      const portalImg = host.querySelector("#cpPortalImg");
      const portalCopy = host.querySelector("#cpPortalCopy");
      const scrollCue = host.querySelector("#cpScrollCue");
      const grid = host.querySelector("#cpGrid");

      ITEMS.forEach((item, i) => {
        const el = document.createElement("article");
        el.className = "cp-card";
        el.innerHTML = `
          <div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:${item.accentCss};letter-spacing:0.12em;">${String(i + 1).padStart(2, "0")} // ${item.badge}</div>
            <h3 style="font-family:'Space Grotesk',sans-serif;font-size:1.18rem;margin:8px 0 6px;">${item.title}</h3>
            <p style="font-size:0.82rem;color:#94a3b8;line-height:1.55;">${item.desc}</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid rgba(255,255,255,0.09);font-family:'JetBrains Mono',monospace;font-size:0.68rem;">
            <span style="color:#64748b;">${item.level}</span>
            <strong style="color:#fff;">${item.cta}</strong>
          </div>
        `;
        el.addEventListener("click", () => api.openItem(item));
        grid.appendChild(el);
      });

      host.querySelector("#cpAboutBtn").addEventListener("click", () => api.openOverlay("about"));

      const updateClip = () => {
        const maxStage = Math.max(1, stageWrap.offsetHeight - window.innerHeight);
        const p = Math.max(0, Math.min(1, scroller.scrollTop / maxStage));
        const ease = p * p * (3 - 2 * p); // smoothstep

        const isMob = window.innerWidth < 680;
        const startX = isMob ? 26 : 38;
        const startY = 13;
        const insX = (startX * (1 - ease)).toFixed(2);
        const insY = (startY * (1 - ease)).toFixed(2);
        const rad = Math.round(160 * (1 - ease));

        portal.style.clipPath = `inset(${insY}% ${insX}% ${insY}% ${insX}% round ${rad}px)`;
        portalImg.style.transform = `scale(${(1.18 - ease * 0.18).toFixed(3)})`;
        portalImg.style.opacity = (0.34 + ease * 0.24).toFixed(3);

        const copyP = Math.max(0, Math.min(1, (ease - 0.42) / 0.48));
        portalCopy.style.opacity = copyP.toFixed(3);
        portalCopy.style.transform = `translateY(${((1 - copyP) * 28).toFixed(1)}px)`;
        scrollCue.style.opacity = Math.max(0, 1 - ease * 3).toFixed(3);
      };

      scroller.addEventListener("scroll", updateClip, { passive: true });
      window.addEventListener("resize", updateClip);
      updateClip();

      return {
        pause() {},
        resume() {},
        destroy() {
          scroller.removeEventListener("scroll", updateClip);
          window.removeEventListener("resize", updateClip);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 10: CYLINDER CAROUSEL (TILTED 3D CARD DRUM ON SUNLIT GALLERY)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "cylinder-carousel",
    name: "Cylinder Carousel",
    tagline: "Tilted 3D Drum — Drag or Scroll to Spin",
    theme: "light",
    mount(host, api) {
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#09090b", "#6366f1");

      host.innerHTML = `
        <div class="cc-wrap" id="ccWrap">
          <div class="cc-crosshair"></div>
          <div class="cc-ghost" id="ccGhost">WORKS</div>
          <div class="cc-stage">
            <div class="cc-ring" id="ccRing"></div>
          </div>
          <div class="cc-footer-bar">
            <span id="ccStatus">STYLE 10 // CYLINDER CAROUSEL — DRAG OR SCROLL</span>
            <div style="display:flex;gap:8px;">
              <button type="button" class="cc-ctrl-btn" id="ccPrev">← Prev</button>
              <button type="button" class="cc-ctrl-btn" id="ccNext">Next →</button>
            </div>
          </div>
        </div>
      `;

      const wrap = host.querySelector("#ccWrap");
      const ring = host.querySelector("#ccRing");
      const ghost = host.querySelector("#ccGhost");
      const status = host.querySelector("#ccStatus");
      const count = ITEMS.length;
      const stepDeg = 360 / count;
      const cardEls = [];

      let angleTarget = 0, angleCurr = 0, lastSnapIdx = 0;
      let dragging = false, dragStartX = 0, dragStartAngle = 0, movedDuringDrag = false;
      let paused = false, rafId = null;

      ITEMS.forEach((item, i) => {
        const el = document.createElement("article");
        el.className = "cc-card";
        el.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#52525b;">
            <span style="padding:3px 8px;border-radius:999px;background:#f4f4f5;color:#18181b;font-weight:700;">${item.badge.split("//")[0].trim()}</span>
            <span>${String(i + 1).padStart(2, "0")}/${count}</span>
          </div>
          <div>
            <h3 style="font-family:'Space Grotesk',sans-serif;font-size:1.18rem;line-height:1.15;color:#09090b;">${item.title}</h3>
            <p style="font-size:0.76rem;color:#52525b;line-height:1.45;margin-top:6px;">${item.desc.slice(0, 96)}…</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid #e4e4e7;font-family:'JetBrains Mono',monospace;font-size:0.64rem;">
            <span style="color:#71717a;">${item.level}</span>
            <strong style="color:#09090b;">${item.cta}</strong>
          </div>
        `;
        el.addEventListener("click", () => {
          if (movedDuringDrag) return;
          if (el.classList.contains("is-front")) api.openItem(item);
          else {
            const desired = -i * stepDeg;
            const delta = ((((desired - angleTarget) % 360) + 540) % 360) - 180;
            angleTarget += delta;
          }
        });
        ring.appendChild(el);
        cardEls.push(el);
      });

      host.querySelector("#ccPrev").addEventListener("click", () => { angleTarget += stepDeg; api.SFX.tick(1); });
      host.querySelector("#ccNext").addEventListener("click", () => { angleTarget -= stepDeg; api.SFX.tick(2); });

      const onWheel = (e) => { if (!paused) angleTarget -= e.deltaY * 0.16; };
      const onDown = (e) => {
        if (paused || e.target.closest(".cc-ctrl-btn, .top-hud")) return;
        dragging = true; movedDuringDrag = false;
        dragStartX = e.clientX !== undefined ? e.clientX : e.touches[0].clientX;
        dragStartAngle = angleTarget;
      };
      const onMove = (e) => {
        if (!dragging || paused) return;
        const cx = e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0] ? e.touches[0].clientX : dragStartX);
        if (Math.abs(cx - dragStartX) > 6) movedDuringDrag = true;
        angleTarget = dragStartAngle + (cx - dragStartX) * 0.32;
      };
      const onUp = () => { dragging = false; };
      const onKey = (e) => {
        if (paused) return;
        if (e.key === "ArrowRight") angleTarget -= stepDeg;
        else if (e.key === "ArrowLeft") angleTarget += stepDeg;
      };

      wrap.addEventListener("mousedown", onDown);
      wrap.addEventListener("touchstart", onDown, { passive: true });
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("touchmove", onMove, { passive: true });
      window.addEventListener("mouseup", onUp);
      window.addEventListener("touchend", onUp);
      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("keydown", onKey);

      function loop() {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        angleCurr += (angleTarget - angleCurr) * 0.095;

        const isMob = window.innerWidth < 680;
        const radius = isMob ? 330 : Math.min(620, window.innerWidth * 0.44);
        ring.style.transform = `translateZ(-${radius * 0.55}px) rotateX(-7deg) rotateZ(-3.5deg) rotateY(${angleCurr.toFixed(2)}deg)`;

        let frontIdx = 0, bestCos = -2;
        cardEls.forEach((el, i) => {
          const itemAng = i * stepDeg;
          const totalRad = ((itemAng + angleCurr) * Math.PI) / 180;
          const cos = Math.cos(totalRad);
          if (cos > bestCos) { bestCos = cos; frontIdx = i; }

          el.style.transform = `rotateY(${itemAng}deg) translateZ(${radius}px)`;
          el.style.opacity = Math.max(0.18, 0.25 + (cos + 1) * 0.375).toFixed(3);
          el.style.zIndex = String(Math.round((cos + 1) * 100));
        });

        cardEls.forEach((el, i) => el.classList.toggle("is-front", i === frontIdx));

        if (frontIdx !== lastSnapIdx) {
          lastSnapIdx = frontIdx;
          const act = ITEMS[frontIdx];
          ghost.textContent = act.title.split(" ")[0].toUpperCase();
          status.textContent = `${String(frontIdx + 1).padStart(2, "0")}/${count} · ${act.title.toUpperCase()} — CLICK CARD TO OPEN`;
          api.SFX.tick(frontIdx);
        }
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          wrap.removeEventListener("mousedown", onDown);
          wrap.removeEventListener("touchstart", onDown);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("touchmove", onMove);
          window.removeEventListener("mouseup", onUp);
          window.removeEventListener("touchend", onUp);
          window.removeEventListener("wheel", onWheel);
          window.removeEventListener("keydown", onKey);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 11: AGENTIC BUILD (MULTI-AGENT CURSORS ASSEMBLING PORTFOLIO LIVE)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "agentic-build",
    name: "Agentic Build",
    tagline: "AI Agent Swarm Assembling Your Portfolio Live",
    theme: "dark",
    mount(host, api) {
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#67e8f9", "#10b981");

      const FULL_HERO_TEXT = "AVINABA MAITY // SYSTEMS, AI & MULTI-STYLE UI/UX";

      host.innerHTML = `
        <div class="ab-scroller" id="abScroller">
          <div class="ab-inner">
            <div class="ab-toolbar">
              <div><strong style="color:#67e8f9;">● 4 AGENTS ACTIVE</strong> · <span id="abStatusText">SCROLL DOWN OR CLICK AUTO-BUILD TO WATCH ASSEMBLY</span></div>
              <div style="display:flex;gap:8px;align-items:center;">
                <span id="abPct" style="color:#6ee7b7;font-weight:700;">0% BUILT</span>
                <button type="button" class="ab-auto-btn" id="abAutoBtn">▶ Auto-Build</button>
              </div>
            </div>

            <section class="ab-wire-hero" id="abHero">
              <div style="font-family:'JetBrains Mono',monospace;font-size:0.66rem;color:#67e8f9;letter-spacing:0.14em;margin-bottom:10px;">AGENTIC COMPILER // LIVE DOM SYNTHESIS</div>
              <h1 id="abTypedTitle" style="font-family:'Space Grotesk',sans-serif;font-size:clamp(1.7rem,4.2vw,3.1rem);min-height:1.2em;"></h1>
              <p id="abHeroSub" style="margin-top:10px;color:#94a3b8;font-size:0.9rem;max-width:680px;line-height:1.6;opacity:0;transition:opacity 0.5s ease;">
                Multi-agent workspace assembling live deep-links to MONARCH OS, 7-Module Systems Lab, 64-bit Linux KVM hypervisor, AI Lab v2, 3D Cyber-Sanctuary, and 4 interactive UI/UX pages.
              </p>
            </section>

            <div class="ab-metrics" id="abMetrics">
              <div class="ab-metric"><div style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#67e8f9;">HYPERVISOR</div><strong style="font-size:1.15rem;">64-Bit KVM</strong></div>
              <div class="ab-metric"><div style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#6ee7b7;">INTERACTIVE LABS</div><strong style="font-size:1.15rem;">15 Simulators</strong></div>
              <div class="ab-metric"><div style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#e879f9;">UI/UX PAGES</div><strong style="font-size:1.15rem;">4 Live Styles</strong></div>
              <div class="ab-metric"><div style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#fbbf24;">BROWSER ARCADE</div><strong style="font-size:1.15rem;">15 PWA Games</strong></div>
            </div>

            <div class="ab-grid" id="abGrid"></div>
          </div>
        </div>

        <div class="ab-agent-layer" id="abAgentLayer"></div>
      `;

      const scroller = host.querySelector("#abScroller");
      const heroEl = host.querySelector("#abHero");
      const typedEl = host.querySelector("#abTypedTitle");
      const heroSub = host.querySelector("#abHeroSub");
      const statusText = host.querySelector("#abStatusText");
      const pctEl = host.querySelector("#abPct");
      const autoBtn = host.querySelector("#abAutoBtn");
      const metricEls = Array.from(host.querySelectorAll(".ab-metric"));
      const grid = host.querySelector("#abGrid");
      const agentLayer = host.querySelector("#abAgentLayer");
      const cardEls = [];

      ITEMS.forEach((item, i) => {
        const el = document.createElement("article");
        el.className = "ab-card";
        el.innerHTML = `
          <div class="ab-card-skeleton">
            <div class="ab-skel-bar" style="width:45%;"></div>
            <div class="ab-skel-bar" style="width:82%;height:18px;"></div>
            <div class="ab-skel-bar" style="width:94%;"></div>
            <div class="ab-skel-bar" style="width:60%;margin-top:auto;"></div>
          </div>
          <div class="ab-card-real">
            <div>
              <div style="font-family:'JetBrains Mono',monospace;font-size:0.6rem;color:${item.accentCss};letter-spacing:0.1em;">${String(i + 1).padStart(2, "0")} // ${item.badge}</div>
              <h3 style="font-family:'Space Grotesk',sans-serif;font-size:1.08rem;margin:6px 0 5px;">${item.title}</h3>
              <p style="font-size:0.78rem;color:#94a3b8;line-height:1.5;">${item.desc}</p>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid rgba(255,255,255,0.08);font-family:'JetBrains Mono',monospace;font-size:0.65rem;">
              <span style="color:#64748b;">${item.level}</span>
              <strong style="color:#fff;">${item.cta}</strong>
            </div>
          </div>
        `;
        el.addEventListener("click", () => api.openItem(item));
        grid.appendChild(el);
        cardEls.push(el);
      });

      // Spawn 4 Labeled AI Agent Cursors
      const AGENTS = [
        { name: "Layout Agent",  color: "#67e8f9", x: 140, y: 180, tx: 200, ty: 200, task: "GRID" },
        { name: "Systems Agent", color: "#34d399", x: 520, y: 240, tx: 460, ty: 280, task: "KVM" },
        { name: "UI/UX Agent",   color: "#e879f9", x: 340, y: 360, tx: 380, ty: 320, task: "STYLE" },
        { name: "Shader Agent",  color: "#fbbf24", x: 640, y: 180, tx: 600, ty: 260, task: "WEBGL" }
      ];

      AGENTS.forEach((ag) => {
        const node = document.createElement("div");
        node.className = "ab-agent";
        node.innerHTML = `
          <svg width="18" height="20" viewBox="0 0 18 20"><path d="M1 1 L16 9 L9 11 L6 18 Z" fill="${ag.color}" stroke="#05070e" stroke-width="1.4"/></svg>
          <span class="ab-agent-pill" style="background:${ag.color};">${ag.name}</span>
        `;
        agentLayer.appendChild(node);
        ag.el = node;
      });

      let buildProgress = 0.08;
      let autoBuilding = false;
      let lastBuiltCards = 0;
      let paused = false, rafId = null;

      autoBtn.addEventListener("click", () => {
        autoBuilding = !autoBuilding;
        autoBtn.textContent = autoBuilding ? "⏸ Pause Build" : "▶ Auto-Build";
        if (autoBuilding && buildProgress >= 0.98) {
          scroller.scrollTop = 0;
          buildProgress = 0.05;
        }
      });

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const t = ts * 0.001;

        const maxScroll = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
        if (autoBuilding) {
          scroller.scrollTop += 3.2;
          if (scroller.scrollTop >= maxScroll - 2) {
            autoBuilding = false;
            autoBtn.textContent = "↻ Replay Build";
          }
        }

        // Progress advances both via scroll and minimal baseline so page isn't blank on arrival
        const scrollP = scroller.scrollTop / maxScroll;
        const targetP = Math.max(0.14, Math.min(1, 0.14 + scrollP * 0.86));
        buildProgress += (targetP - buildProgress) * 0.12;

        // 1. Live Typing Headline
        const charCount = Math.min(FULL_HERO_TEXT.length, Math.floor(buildProgress * FULL_HERO_TEXT.length * 3.2));
        typedEl.textContent = FULL_HERO_TEXT.slice(0, charCount) + (charCount < FULL_HERO_TEXT.length ? "▌" : "");
        heroEl.classList.toggle("built", buildProgress > 0.2);
        heroSub.style.opacity = buildProgress > 0.24 ? "1" : "0";

        // 2. Metrics Materialize
        metricEls.forEach((m, i) => {
          m.classList.toggle("built", buildProgress > 0.24 + i * 0.05);
        });

        // 3. Project Cards Assemble One by One
        let builtCount = 0;
        cardEls.forEach((c, i) => {
          const threshold = 0.32 + (i / cardEls.length) * 0.62;
          const isBuilt = buildProgress >= threshold;
          c.classList.toggle("built", isBuilt);
          if (isBuilt) builtCount++;
        });

        if (builtCount > lastBuiltCards) {
          api.SFX.tick(builtCount);
          lastBuiltCards = builtCount;
        } else if (builtCount < lastBuiltCards) {
          lastBuiltCards = builtCount;
        }

        const pct = Math.min(100, Math.round(buildProgress * 100));
        pctEl.textContent = `${pct}% BUILT`;
        statusText.textContent = pct >= 99
          ? "BUILD COMPLETE ✓ — CLICK ANY CARD TO LAUNCH"
          : `ASSEMBLING MODULE ${Math.min(ITEMS.length, builtCount + 1)} OF ${ITEMS.length}…`;

        // 4. Steer the 4 AI Agent Cursors smoothly toward active elements being built
        AGENTS.forEach((ag, idx) => {
          const targetCard = cardEls[Math.min(cardEls.length - 1, Math.max(0, builtCount - 1 + (idx % 2)))];
          const anchor = buildProgress < 0.26 ? heroEl : targetCard;
          if (anchor) {
            const r = anchor.getBoundingClientRect();
            const ox = Math.sin(t * (1.8 + idx * 0.45) + idx * 2.1) * Math.min(140, r.width * 0.36);
            const oy = Math.cos(t * (1.5 + idx * 0.35) + idx * 1.4) * Math.min(60, r.height * 0.32);
            ag.tx = Math.max(20, Math.min(window.innerWidth - 130, r.left + r.width * 0.5 + ox));
            ag.ty = Math.max(76, Math.min(window.innerHeight - 50, r.top + r.height * 0.5 + oy));
          }
          ag.x += (ag.tx - ag.x) * 0.075;
          ag.y += (ag.ty - ag.y) * 0.075;
          ag.el.style.transform = `translate3d(${ag.x.toFixed(1)}px, ${ag.y.toFixed(1)}px, 0)`;
        });
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          host.innerHTML = "";
        }
      };
    }
  });
})();
