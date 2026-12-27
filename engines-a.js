(() => {
  "use strict";

  window.STYLE_ENGINES = window.STYLE_ENGINES || [];

  /* ===========================================================================
     SHARED WEBGL TEARDOWN GUARD, ADAPTIVE THEME, SHUTTER & TOUCH BRIDGE
     =========================================================================== */
  function disposeThree(scene, renderer, extraTextures = []) {
    try {
      if (scene) {
        scene.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((m) => {
              if (!m) return;
              ["map", "alphaMap", "emissiveMap", "roughnessMap", "metalnessMap", "normalMap"].forEach((k) => {
                if (m[k] && typeof m[k].dispose === "function") m[k].dispose();
              });
              if (typeof m.dispose === "function") m.dispose();
            });
          }
        });
      }
      (extraTextures || []).forEach((t) => { if (t && typeof t.dispose === "function") t.dispose(); });
      if (renderer) {
        renderer.dispose();
        if (typeof renderer.forceContextLoss === "function") renderer.forceContextLoss();
        if (renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
    } catch (_err) {}
  }

  function triggerShutter() {
    let sh = document.getElementById("monarchShutter");
    if (!sh) {
      sh = document.createElement("div");
      sh.id = "monarchShutter";
      document.body.appendChild(sh);
    }
    sh.classList.remove("flash");
    void sh.offsetWidth;
    sh.classList.add("flash");
  }

  function applyThemeAndHash(theme, id) {
    document.body.classList.toggle("theme-light", theme === "light");
    triggerShutter();
    const ov = document.getElementById("pageOverlay");
    if (!ov || !ov.classList.contains("open")) {
      try { history.replaceState(null, "", `#style=${id}`); } catch (_e) {}
    }
  }

  window.MONARCH_GL = { disposeThree, applyThemeAndHash };

  /* Mobile touch -> mouse bridge for About Me WebGL portrait ripple */
  if (!window.__monarchTouchBridgeBound) {
    window.__monarchTouchBridgeBound = true;
    document.addEventListener("touchmove", (e) => {
      const card = e.target && e.target.closest && e.target.closest("#echoPortraitCard");
      if (!card || !e.touches[0]) return;
      const t = e.touches[0];
      card.dispatchEvent(new MouseEvent("mousemove", { clientX: t.clientX, clientY: t.clientY, bubbles: true }));
    }, { passive: true });
    document.addEventListener("touchend", (e) => {
      const card = e.target && e.target.closest && e.target.closest("#echoPortraitCard");
      if (card) card.dispatchEvent(new MouseEvent("mouseleave", { bubbles: true }));
    }, { passive: true });

    /* Deep-link support: #style=hyperspace-tunnel on initial load */
    window.addEventListener("load", () => {
      const h = (window.location.hash || "").trim();
      if (!h.startsWith("#style=")) return;
      const wanted = h.slice(7).toLowerCase();
      const idx = (window.STYLE_ENGINES || []).findIndex((e) => e.id === wanted);
      if (idx > 0) {
        const items = document.querySelectorAll("#swMenu .sw-menu-item");
        if (items[idx]) items[idx].click();
      }
    });
  }

  function injectPass1Styles() {
    if (document.getElementById("engines-a-v3-styles")) return;
    const s = document.createElement("style");
    s.id = "engines-a-v3-styles";
    s.textContent = `
      /* --- 280ms GLASS SHUTTER & ADAPTIVE LIGHT NAVBAR --- */
      #monarchShutter {
        position: fixed; inset: 0; z-index: 55; pointer-events: none; opacity: 0;
        background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.16), rgba(5,7,14,0.68));
        backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
      }
      #monarchShutter.flash { animation: mShutter 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
      @keyframes mShutter { 0% { opacity: 0.92; } 100% { opacity: 0; } }

      body.theme-light .brand-mark,
      body.theme-light .style-switcher,
      body.theme-light .nav-pill {
        background: rgba(255, 255, 255, 0.78) !important;
        border-color: rgba(12, 12, 14, 0.16) !important;
        color: #09090b !important;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08) !important;
      }
      body.theme-light .sw-label-btn,
      body.theme-light .nav-pill button,
      body.theme-light .nav-pill a { color: #18181b !important; }
      body.theme-light .sw-arrow { background: rgba(12, 12, 14, 0.08) !important; color: #09090b !important; }
      body.theme-light .sw-idx { color: #2563eb !important; }
      body.theme-light .nav-pill .studio-link { background: #09090b !important; color: #fff !important; border-color: #09090b !important; }

      /* --- STYLE 02: WEBGL METABALL LIQUID REVEAL --- */
      .lq2-wrap { position: fixed; inset: 0; cursor: crosshair; background: #040711; touch-action: none; }
      .lq2-canvas { position: fixed; inset: 0; z-index: 2; }
      .lq2-corner {
        position: fixed; z-index: 20; font-family: "JetBrains Mono", monospace;
        font-size: 0.62rem; letter-spacing: 0.16em; color: rgba(255,255,255,0.78);
        pointer-events: none; text-shadow: 0 2px 12px rgba(0,0,0,0.85);
      }

      /* --- STYLE 03: 3D PAGE FLYTHROUGH --- */
      .ft2-wrap { position: fixed; inset: 0; overflow: hidden; background: radial-gradient(circle at 50% 14%, #10193f 0%, #050712 58%, #020308 100%); }
      .ft2-bg { position: fixed; inset: 0; z-index: 1; pointer-events: none; }
      .ft2-sidebar { position: fixed; left: 26px; top: 50%; transform: translateY(-50%); z-index: 25; display: flex; flex-direction: column; gap: 10px; max-width: 190px; }
      .ft2-ch-btn { background: transparent; border: none; text-align: left; cursor: pointer; font-family: "JetBrains Mono", monospace; font-size: 0.66rem; letter-spacing: 0.1em; color: rgba(148,163,184,0.72); padding: 4px 0; transition: all 0.16s ease; display: flex; align-items: center; gap: 7px; }
      .ft2-ch-btn:hover, .ft2-ch-btn.active { color: #fff; transform: translateX(4px); }
      .ft2-ch-btn.active::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: #818cf8; box-shadow: 0 0 12px #818cf8; }
      .ft2-viewport { position: fixed; inset: 0; z-index: 5; perspective: 1050px; perspective-origin: 50% 42%; display: flex; justify-content: center; align-items: center; overflow: hidden; -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 14%, #000 84%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0%, #000 14%, #000 84%, transparent 100%); }
      .ft2-highway { width: min(820px, 86vw); height: 110vh; position: relative; transform-style: preserve-3d; transform-origin: 50% 54%; will-change: transform; }
      .ft2-ribbon { position: absolute; inset: -600px -36px -3400px -36px; z-index: 0; pointer-events: none; background: linear-gradient(180deg, rgba(37,99,235,0.52) 0%, rgba(67,56,202,0.62) 38%, rgba(126,34,206,0.68) 72%, rgba(168,85,247,0.45) 100%); border-left: 1.5px solid rgba(147,197,253,0.45); border-right: 1.5px solid rgba(192,132,252,0.45); box-shadow: 0 0 90px rgba(79,70,229,0.28); }
      .ft2-conveyor { position: relative; z-index: 2; padding: 140px 18px 420px; will-change: transform; transform-style: preserve-3d; }
      .ft2-hero-card { padding: 34px 32px; border-radius: 22px; margin-bottom: 28px; background: rgba(8,12,30,0.72); border: 1px solid rgba(191,219,254,0.35); backdrop-filter: blur(10px); }
      .ft2-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
      .ft2-card { padding: 22px; border-radius: 18px; cursor: pointer; background: rgba(9,13,28,0.84); border: 1px solid rgba(191,219,254,0.24); transition: transform 0.2s ease, border-color 0.2s ease; }
      .ft2-card:hover { transform: translateZ(22px); border-color: #67e8f9; }
      .ft2-hud-bot { position: fixed; left: 26px; right: 26px; bottom: 20px; z-index: 25; display: flex; justify-content: space-between; font-family: "JetBrains Mono", monospace; font-size: 0.65rem; letter-spacing: 0.14em; color: #93c5fd; pointer-events: none; }

      /* --- STYLE 04: OBJECT CLICK MOMENTUM --- */
      .om2-wrap { position: fixed; inset: 0; background: #f4f4f2; color: #0b0b0e; padding: 78px clamp(14px, 3vw, 34px) 20px; display: flex; flex-direction: column; gap: 14px; }
      .om2-header { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; padding: 0 6px; }
      .om2-stage { position: relative; flex: 1; border-radius: 24px; overflow: hidden; cursor: pointer; touch-action: none; box-shadow: 0 28px 70px rgba(0,0,0,0.18); transition: background 0.45s ease; }
      .om2-canvas { position: absolute; inset: 0; z-index: 2; }
      .om2-overlay-card { position: absolute; left: 20px; right: 20px; bottom: 18px; z-index: 10; padding: 16px 20px; border-radius: 18px; background: rgba(9,11,18,0.86); border: 1px solid rgba(255,255,255,0.16); backdrop-filter: blur(14px); color: #fff; cursor: default; display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap; }

      /* --- STYLE 05: PARTICLE DISINTEGRATION (3D PORTRAIT + SHATTER) --- */
      .pd2-wrap { position: fixed; inset: 0; background: radial-gradient(circle at 50% 42%, #8c96a6 0%, #3a4352 38%, #10151f 78%, #07090f 100%); touch-action: none; }
      .pd2-canvas { position: fixed; inset: 0; z-index: 2; cursor: crosshair; }
      .pd2-top { position: fixed; top: 80px; left: 50%; transform: translateX(-50%); z-index: 20; display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .pd2-shapes { display: flex; gap: 5px; padding: 4px; border-radius: 999px; background: rgba(8,11,18,0.72); border: 1px solid rgba(255,255,255,0.2); backdrop-filter: blur(12px); flex-wrap: wrap; justify-content: center; }
      .pd2-shape-btn { padding: 6px 13px; border-radius: 999px; border: none; background: transparent; color: #cbd5e1; font-family: "JetBrains Mono", monospace; font-size: 0.65rem; font-weight: 700; cursor: pointer; white-space: nowrap; }
      .pd2-shape-btn.active { background: #fff; color: #090b12; }
      .pd2-plinth-hud { position: fixed; left: 50%; bottom: 72px; transform: translateX(-50%); z-index: 15; padding: 6px 16px; border: 1px solid rgba(255,255,255,0.28); background: rgba(10,14,22,0.5); backdrop-filter: blur(8px); font-family: "JetBrains Mono", monospace; font-size: 0.63rem; letter-spacing: 0.14em; color: #e2e8f0; pointer-events: none; white-space: nowrap; }

      /* --- STYLE 06: GENIE SCROLL --- */
      .gn2-root { position: fixed; inset: 0; background: #070709; color: #f4f4f2; overflow: hidden; }
      .gn2-side-left, .gn2-side-right { position: fixed; top: 94px; z-index: 25; font-family: "JetBrains Mono", monospace; font-size: 0.66rem; letter-spacing: 0.12em; line-height: 1.75; color: #a1a1aa; }
      .gn2-side-left { left: 26px; max-width: 170px; }
      .gn2-side-right { right: 26px; text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 5px; }
      .gn2-side-right button { background: none; border: none; color: #d4d4d8; font: inherit; cursor: pointer; }
      .gn2-side-right button:hover { color: #fff; text-decoration: underline; }
      .gn2-scroller { position: fixed; inset: 0; overflow-y: auto; overflow-x: hidden; padding: 88px 16px 110px; }
      .gn2-column { width: min(560px, 90vw); margin: 0 auto; display: flex; flex-direction: column; gap: 22px; }
      .gn2-poster { background: #f4f4f1; color: #0a0a0c; border: 2px solid #0a0a0c; padding: 20px 22px 26px; cursor: pointer; transform-origin: center center; will-change: transform, clip-path; box-shadow: 0 28px 65px rgba(0,0,0,0.55); }
      .gn2-poster-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
      .gn2-art-box { width: 54%; aspect-ratio: 4 / 3; background: #101014; overflow: hidden; position: relative; border: 1px solid #18181b; display: flex; align-items: center; justify-content: center; }
      .gn2-num { font-family: "Space Grotesk", sans-serif; font-size: clamp(2rem, 4.5vw, 3.4rem); font-weight: 500; line-height: 0.9; }
      .gn2-serif-title { font-family: "Cormorant Garamond", Georgia, serif; font-style: italic; font-weight: 600; font-size: clamp(2.5rem, 6vw, 4.3rem); line-height: 0.92; text-align: center; margin: 22px 0 18px; color: #09090b; }
      .gn2-copy { max-width: 360px; margin: 0 auto; font-family: "JetBrains Mono", monospace; font-size: 0.62rem; line-height: 1.65; letter-spacing: 0.06em; text-transform: uppercase; color: #27272a; }
      .gn2-poster-foot { margin-top: 18px; padding-top: 12px; border-top: 1px solid rgba(10,10,12,0.22); display: flex; justify-content: space-between; font-family: "JetBrains Mono", monospace; font-size: 0.64rem; font-weight: 700; }

      @media (max-width: 960px) {
        .ft2-sidebar, .gn2-side-left, .gn2-side-right { display: none; }
        .ft2-grid { grid-template-columns: 1fr; }
      }
    `;
    document.head.appendChild(s);
  }
  injectPass1Styles();

  /* ===========================================================================
     STYLE 01: ACTION SPIRAL (3D TRANSLUCENT HUMAN SPINE + SYNAPTIC TETHER)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "action-spiral",
    name: "Action Spiral",
    tagline: "3D Translucent Spine & Helical Works",
    theme: "dark",
    mount(host, api) {
      applyThemeAndHash("dark", "action-spiral");
      const ITEMS = api.DATA.ITEMS;
      host.innerHTML = `
        <div class="sp-canvas-wrap" id="spCanvasWrap"></div>
        <div class="sp-mist"></div>
        <aside class="sp-filter-hud">
          <div class="sp-filter-head">What are you looking for?</div>
          <div class="sp-filter-list">
            <button type="button" class="sp-filter-btn active" data-cat="all"><span>→</span> All Works (${ITEMS.length})</button>
            <button type="button" class="sp-filter-btn" data-cat="uiux"><span>→</span> UI/UX Pages (4)</button>
            <button type="button" class="sp-filter-btn" data-cat="systems"><span>→</span> Systems &amp; KVM</button>
            <button type="button" class="sp-filter-btn" data-cat="ai"><span>→</span> AI &amp; ML Labs</button>
            <button type="button" class="sp-filter-btn" data-cat="worlds"><span>→</span> 3D, OS &amp; Arcade</button>
          </div>
          <button type="button" class="sp-about-cta" id="spAboutBtn">About Me →</button>
        </aside>
        <div class="sp-rail" aria-hidden="true">
          <div class="sp-vert-badge" id="spRailVert">C3</div>
          <span id="spRailCurr">01</span>
          <div class="sp-rail-track"><div class="sp-rail-fill" id="spRailFill"></div></div>
          <span id="spRailTotal">${String(ITEMS.length).padStart(2, "0")}</span>
        </div>
        <div class="sp-scroll-hint">SCROLL OR DRAG TO SPIRAL ↓</div>
        <div class="sp-stage" id="spStage"></div>
      `;

      const wrap = host.querySelector("#spCanvasWrap"), stage = host.querySelector("#spStage");
      const railVert = host.querySelector("#spRailVert"), railCurr = host.querySelector("#spRailCurr");
      const railTotal = host.querySelector("#spRailTotal"), railFill = host.querySelector("#spRailFill");

      let scene, camera, renderer, spineGroup, dustMesh, boneMat, cordMat, nerveMat, sheathMat;
      let tetherLine, tetherLinePos, tetherBeads, tetherBeadPos, tetherMat, lightA, lightB;
      const vertebraRefs = [], discRefs = [];
      const targetA = new THREE.Color(0x67e8f9), targetB = new THREE.Color(0xf472b6);
      const currA = new THREE.Color(0x67e8f9), currB = new THREE.Color(0xf472b6);

      let filteredItems = [...ITEMS], cardNodes = [];
      let scrollTarget = 0, scrollCurrent = 0, lastScrollTs = 0, lastFrontIdx = -1;
      let pointerX = 0, pointerY = 0, touchY = null, rafId = null, paused = false;

      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x05070e, 0.03);
        camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 120);
        camera.position.set(0, 0.35, 14.5);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        wrap.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0x94a3b8, 0.65));
        lightA = new THREE.PointLight(0x67e8f9, 3.2, 46); lightA.position.set(-7, 7, 10); scene.add(lightA);
        lightB = new THREE.PointLight(0xf472b6, 3.2, 46); lightB.position.set(7, -5, 9); scene.add(lightB);

        spineGroup = new THREE.Group(); scene.add(spineGroup);

        boneMat = new THREE.ShaderMaterial({
          uniforms: { uTime: { value: 0 }, uPulseY: { value: 0 }, uBaseCol: { value: new THREE.Color(0xdbe8f7) }, uRimA: { value: new THREE.Color(0x67e8f9) }, uRimB: { value: new THREE.Color(0xf472b6) } },
          vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vY=w.y; vec4 mv=viewMatrix*w; vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
          fragmentShader: `uniform float uTime,uPulseY; uniform vec3 uBaseCol,uRimA,uRimB; varying vec3 vN,vV; varying float vY; void main(){ vec3 N=normalize(vN),V=normalize(vV); float ndv=clamp(abs(dot(N,V)),0.0,1.0); float fr=pow(1.0-ndv,1.95), mr=pow(ndv,2.4)*0.28; vec3 L=normalize(vec3(0.45,0.72,0.55)); float sp=pow(max(dot(reflect(-L,N),V),0.0),22.0), lm=max(dot(N,L),0.0)*0.38; float pulse=exp(-pow(vY-uPulseY,2.0)*0.16); vec3 rc=mix(uRimA,uRimB,0.5+0.5*sin(vY*0.26-uTime*0.9)); vec3 col=uBaseCol*(0.30+lm)+rc*(fr*1.08+mr*0.7+pulse*0.65)+vec3(1.0)*(sp*0.75+pow(1.0-ndv,3.6)*0.42); gl_FragColor=vec4(col,clamp(0.13+fr*0.72+sp*0.25+pulse*0.18,0.0,0.94)); }`,
          transparent: true, depthWrite: false
        });

        cordMat = new THREE.ShaderMaterial({
          uniforms: { uTime: { value: 0 }, uPulseY: { value: 0 }, uColA: { value: new THREE.Color(0x67e8f9) }, uColB: { value: new THREE.Color(0xf472b6) } },
          vertexShader: `varying float vY; varying vec3 vN,vV; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vY=w.y; vec4 mv=viewMatrix*w; vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
          fragmentShader: `uniform float uTime,uPulseY; uniform vec3 uColA,uColB; varying float vY; varying vec3 vN,vV; void main(){ float core=pow(clamp(abs(dot(normalize(vN),normalize(vV))),0.0,1.0),0.65); float wave=0.5+0.5*sin(vY*1.45-uTime*3.8); float pulse=exp(-pow(vY-uPulseY,2.0)*0.2); vec3 col=mix(uColA,uColB,wave*0.55)+vec3(0.75,0.96,1.0)*pulse*0.95; gl_FragColor=vec4(col,clamp(0.36+core*0.52+pulse*0.32,0.0,0.96)); }`,
          transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
        });

        const curvePts = [], cordPts = [];
        for (let i = 0; i <= 48; i++) {
          const u = i / 48;
          const p = new THREE.Vector3(Math.sin(u * Math.PI * 1.4) * 0.12, (0.5 - u) * 23, Math.sin(u * Math.PI * 2.15 - 0.35) * 0.95 - Math.sin(u * Math.PI) * 0.25);
          curvePts.push(p); cordPts.push(new THREE.Vector3(p.x, p.y, p.z - 0.62));
        }
        const spineCurve = new THREE.CatmullRomCurve3(curvePts), cordCurve = new THREE.CatmullRomCurve3(cordPts);
        spineGroup.add(new THREE.Mesh(new THREE.TubeGeometry(cordCurve, 120, 0.16, 14, false), cordMat));
        sheathMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.13, depthWrite: false, blending: THREE.AdditiveBlending });
        spineGroup.add(new THREE.Mesh(new THREE.TubeGeometry(cordCurve, 100, 0.30, 14, false), sheathMat));

        const bodyGeo = new THREE.LatheGeometry([
          new THREE.Vector2(0.01, -0.25), new THREE.Vector2(0.56, -0.25), new THREE.Vector2(0.59, -0.19),
          new THREE.Vector2(0.49, 0.0), new THREE.Vector2(0.59, 0.19), new THREE.Vector2(0.56, 0.25), new THREE.Vector2(0.01, 0.25)
        ], 18); bodyGeo.scale(1.18, 1.0, 0.92);
        const pedGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.56, 10); pedGeo.rotateX(Math.PI / 2);
        const lamGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.58, 10);
        const trGeo = new THREE.CylinderGeometry(0.075, 0.14, 0.88, 10); trGeo.rotateZ(Math.PI / 2);
        const spGeo = new THREE.ConeGeometry(0.135, 1.04, 8); spGeo.rotateX(-Math.PI / 2);
        const facGeo = new THREE.CylinderGeometry(0.075, 0.085, 0.34, 8);
        const discGeo = new THREE.CylinderGeometry(0.57, 0.57, 0.14, 18); discGeo.scale(1.16, 1.0, 0.90);
        nerveMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.26, depthWrite: false, blending: THREE.AdditiveBlending });

        const N = 26, upVec = new THREE.Vector3(0, 1, 0);
        for (let i = 0; i < N; i++) {
          const u = 0.04 + (i / (N - 1)) * 0.92;
          const pos = spineCurve.getPoint(u), tan = spineCurve.getTangent(u).normalize();
          const s = u < 0.25 ? 0.72 + (u / 0.25) * 0.18 : u < 0.72 ? 0.90 + ((u - 0.25) / 0.47) * 0.28 : u < 0.90 ? 1.18 + ((u - 0.72) / 0.18) * 0.14 : 1.32 - ((u - 0.90) / 0.10) * 0.48;
          const vg = new THREE.Group();
          vg.position.copy(pos); vg.quaternion.setFromUnitVectors(upVec, tan.clone().negate()); vg.scale.setScalar(s);
          vg.add(new THREE.Mesh(bodyGeo, boneMat));

          const pL = new THREE.Mesh(pedGeo, boneMat); pL.position.set(-0.36, 0.02, -0.44); pL.rotation.y = 0.26; vg.add(pL);
          const pR = new THREE.Mesh(pedGeo, boneMat); pR.position.set( 0.36, 0.02, -0.44); pR.rotation.y = -0.26; vg.add(pR);
          const lL = new THREE.Mesh(lamGeo, boneMat); lL.position.set(-0.22, -0.02, -0.82); lL.rotation.set(Math.PI / 2, 0, -0.78); vg.add(lL);
          const lR = new THREE.Mesh(lamGeo, boneMat); lR.position.set( 0.22, -0.02, -0.82); lR.rotation.set(Math.PI / 2, 0,  0.78); vg.add(lR);
          const ws = (u > 0.22 && u < 0.85) ? 1.12 : 0.78;
          const tL = new THREE.Mesh(trGeo, boneMat); tL.position.set(-0.78 * ws, 0.04, -0.58); tL.rotation.y = -0.34; tL.rotation.z = 0.12; tL.scale.x = ws; vg.add(tL);
          const tR = new THREE.Mesh(trGeo, boneMat); tR.position.set( 0.78 * ws, 0.04, -0.58); tR.rotation.y =  0.34; tR.rotation.z = -0.12; tR.scale.x = ws; vg.add(tR);
          const sp = new THREE.Mesh(spGeo, boneMat); sp.position.set(0, -0.16, -1.26); sp.rotation.x = -((u > 0.25 && u < 0.72) ? 0.44 : 0.24); vg.add(sp);
          const fL = new THREE.Mesh(facGeo, boneMat); fL.position.set(-0.34, 0.22, -0.60); vg.add(fL);
          const fR = new THREE.Mesh(facGeo, boneMat); fR.position.set( 0.34, 0.22, -0.60); vg.add(fR);
          spineGroup.add(vg); vertebraRefs.push({ group: vg, idx: i });

          if (i < N - 1) {
            const uM = 0.04 + ((i + 0.5) / (N - 1)) * 0.92, mP = spineCurve.getPoint(uM), mT = spineCurve.getTangent(uM).normalize();
            const dMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.24, depthWrite: false, blending: THREE.AdditiveBlending });
            const disc = new THREE.Mesh(discGeo, dMat); disc.position.copy(mP); disc.quaternion.setFromUnitVectors(upVec, mT.clone().negate()); disc.scale.setScalar(s * 0.96);
            spineGroup.add(disc); discRefs.push({ mat: dMat, y: mP.y, idx: i });
            [-1, 1].forEach((side) => {
              spineGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
                new THREE.Vector3(mP.x, mP.y, mP.z - 0.60),
                new THREE.Vector3(mP.x + side * 0.95 * s, mP.y - 0.16, mP.z - 0.54),
                new THREE.Vector3(mP.x + side * 1.95 * s, mP.y - 0.58, mP.z - 0.15)
              ]), 10, 0.018, 5, false), nerveMat));
            });
          }
        }

        tetherLinePos = new Float32Array(28 * 3);
        const tGeo = new THREE.BufferGeometry(); tGeo.setAttribute("position", new THREE.BufferAttribute(tetherLinePos, 3));
        tetherMat = new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.68, blending: THREE.AdditiveBlending });
        tetherLine = new THREE.Line(tGeo, tetherMat); scene.add(tetherLine);

        tetherBeadPos = new Float32Array(12 * 3);
        const bGeo = new THREE.BufferGeometry(); bGeo.setAttribute("position", new THREE.BufferAttribute(tetherBeadPos, 3));
        tetherBeads = new THREE.Points(bGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.22, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending }));
        scene.add(tetherBeads);

        const posArr = new Float32Array(220 * 3);
        for (let i = 0; i < 220; i++) { posArr[i * 3] = (Math.random() - 0.5) * 30; posArr[i * 3 + 1] = (Math.random() - 0.5) * 32; posArr[i * 3 + 2] = (Math.random() - 0.5) * 18; }
        const dGeo = new THREE.BufferGeometry(); dGeo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
        dustMesh = new THREE.Points(dGeo, new THREE.PointsMaterial({ color: 0xbaf3ff, size: 0.085, transparent: true, opacity: 0.58 }));
        scene.add(dustMesh);
      }

      function buildCards() {
        stage.innerHTML = ""; cardNodes = []; lastFrontIdx = -1;
        const total = filteredItems.length;
        railTotal.textContent = String(total).padStart(2, "0");
        filteredItems.forEach((item, idx) => {
          const el = document.createElement("article");
          el.className = "spiral-card";
          el.style.setProperty("--card-accent", item.accentCss);
          el.style.setProperty("--card-glow", item.glowCss);
          el.innerHTML = `
            <div class="spiral-card-bg" style="background:${item.bg};"></div>
            <div class="card-motif">${item.motif || ""}</div>
            <div class="card-glare"></div>
            <div class="card-top"><span class="card-badge ${item.type === "uiux" ? "ui-badge" : ""}">${item.badge}</span><span class="card-index">${item.level} · ${String(idx + 1).padStart(2, "0")}/${String(total).padStart(2, "0")}</span></div>
            <div class="card-mid"><h2 class="card-title">${item.title}</h2><p class="card-desc">${item.desc}</p></div>
            <div class="card-foot"><span class="card-tags">${item.tags}</span><span class="card-action">${item.cta}</span></div>
          `;
          const node = { item, el, idx, hoverX: 0, hoverY: 0, hovering: false };
          el.addEventListener("mousemove", (e) => {
            if (!el.classList.contains("is-front")) return;
            const r = el.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width, ny = (e.clientY - r.top) / r.height;
            el.style.setProperty("--gx", `${(nx * 100).toFixed(1)}%`);
            el.style.setProperty("--gy", `${(ny * 100).toFixed(1)}%`);
            node.hoverX = (nx - 0.5) * 14; node.hoverY = (0.5 - ny) * 10; node.hovering = true;
          });
          el.addEventListener("mouseleave", () => { node.hoverX = 0; node.hoverY = 0; node.hovering = false; });
          el.addEventListener("click", () => {
            if (Math.abs(idx - scrollCurrent) > 0.35) { scrollTarget = idx; lastScrollTs = performance.now(); }
            else api.openItem(item);
          });
          stage.appendChild(el); cardNodes.push(node);
        });
        scrollTarget = 0; scrollCurrent = 0;
      }

      host.querySelectorAll(".sp-filter-btn").forEach((btn) => btn.addEventListener("click", () => {
        const cat = btn.dataset.cat;
        filteredItems = cat === "all" ? [...ITEMS] : ITEMS.filter((it) => it.cat === cat);
        host.querySelectorAll(".sp-filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
        buildCards();
      }));
      host.querySelector("#spAboutBtn").addEventListener("click", () => api.openOverlay("about"));

      const onWheel = (e) => { if (!paused) { scrollTarget += e.deltaY * 0.0028; lastScrollTs = performance.now(); } };
      const onMove = (e) => { pointerX = (e.clientX / window.innerWidth) * 2 - 1; pointerY = (e.clientY / window.innerHeight) * 2 - 1; };
      const onResize = () => { if (!camera || !renderer) return; camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); };
      const onKey = (e) => {
        if (paused) return;
        if (e.key === "ArrowDown") { scrollTarget = Math.round(scrollTarget + 1); lastScrollTs = performance.now(); }
        else if (e.key === "ArrowUp") { scrollTarget = Math.round(scrollTarget - 1); lastScrollTs = performance.now(); }
        else if (e.key === "Enter") { const cur = filteredItems[Math.round(scrollCurrent)]; if (cur) api.openItem(cur); }
      };
      const onTS = (e) => { if (!paused && e.touches[0]) touchY = e.touches[0].clientY; };
      const onTM = (e) => { if (!paused && touchY !== null && e.touches[0]) { scrollTarget += (touchY - e.touches[0].clientY) * 0.0075; touchY = e.touches[0].clientY; lastScrollTs = performance.now(); } };
      const onTE = () => { touchY = null; lastScrollTs = performance.now(); };

      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("resize", onResize);
      window.addEventListener("keydown", onKey);
      stage.addEventListener("touchstart", onTS, { passive: true });
      stage.addEventListener("touchmove", onTM, { passive: true });
      stage.addEventListener("touchend", onTE);

      const vTmp = new THREE.Vector3(), tS = new THREE.Vector3(), tC = new THREE.Vector3(), tE = new THREE.Vector3(0, 0, 5.4);

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const timeSec = ts * 0.001, maxIdx = Math.max(0, filteredItems.length - 1);
        if (performance.now() - lastScrollTs > 150 && touchY === null) scrollTarget += (Math.round(scrollTarget) - scrollTarget) * 0.085;
        scrollTarget = Math.max(0, Math.min(maxIdx, scrollTarget));
        const vel = scrollTarget - scrollCurrent; scrollCurrent += vel * 0.1;

        const isMob = window.innerWidth < 760;
        const rX = isMob ? window.innerWidth * 0.34 : Math.min(415, window.innerWidth * 0.29), rZ = isMob ? 215 : 355;
        const frontIdx = Math.max(0, Math.min(maxIdx, Math.round(scrollCurrent)));
        const velTiltX = Math.max(-10, Math.min(10, vel * 9.5));

        if (frontIdx !== lastFrontIdx && filteredItems[frontIdx]) {
          const act = filteredItems[frontIdx];
          if (lastFrontIdx !== -1) api.SFX.tick(frontIdx);
          lastFrontIdx = frontIdx;
          targetA.setHex(act.spineA); targetB.setHex(act.spineB);
          api.setAccent(act.accentCss, "#" + act.spineB.toString(16).padStart(6, "0"));
          railVert.textContent = act.level || "T4";
        }

        cardNodes.forEach((node) => {
          const { el, idx } = node, rel = idx - scrollCurrent, absRel = Math.abs(rel);
          if (absRel > 4.2) { el.style.opacity = "0"; el.style.pointerEvents = "none"; return; }
          const ang = rel * 0.88, isFront = idx === frontIdx && absRel < 0.45;
          const x = Math.sin(ang) * rX, y = rel * (isMob ? 165 : 196) + Math.sin(timeSec * 1.4 + idx) * 5, z = (Math.cos(ang) - 1) * rZ;
          const sc = Math.max(0.62, 1 - absRel * 0.14) * (isFront && node.hovering ? 1.025 : 1);
          const op = Math.max(0, 1 - absRel * 0.34);
          const blur = isFront ? 0 : Math.min(5.2, Math.max(0, (absRel - 0.45) * 2.2));
          el.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px) brightness(${(1 - absRel * 0.12).toFixed(2)})` : "none";
          el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateX(${(velTiltX + (isFront ? node.hoverY : 0)).toFixed(1)}deg) rotateY(${(-Math.sin(ang) * 26 + (isFront ? node.hoverX : 0)).toFixed(1)}deg) rotateZ(${(Math.sin(ang) * 2.4).toFixed(1)}deg) scale(${sc.toFixed(3)})`;
          el.style.opacity = op.toFixed(3); el.style.zIndex = String(Math.round(500 + z));
          el.style.pointerEvents = op > 0.18 ? "auto" : "none"; el.classList.toggle("is-front", isFront);
        });

        railCurr.textContent = String(frontIdx + 1).padStart(2, "0");
        const frac = maxIdx > 0 ? scrollCurrent / maxIdx : 0;
        railFill.style.top = `${frac * 80}%`;
        currA.lerp(targetA, 0.06); currB.lerp(targetB, 0.06);

        if (spineGroup) {
          spineGroup.rotation.y = 0.55 + scrollCurrent * 0.72 + timeSec * 0.16;
          spineGroup.position.y = (frac - 0.5) * 4.4;
          const pulseY = (0.5 - frac) * 14 + Math.sin(timeSec * 1.8) * 3.2;
          boneMat.uniforms.uTime.value = timeSec; boneMat.uniforms.uPulseY.value = pulseY; boneMat.uniforms.uRimA.value.copy(currA); boneMat.uniforms.uRimB.value.copy(currB);
          cordMat.uniforms.uTime.value = timeSec; cordMat.uniforms.uPulseY.value = pulseY; cordMat.uniforms.uColA.value.copy(currA); cordMat.uniforms.uColB.value.copy(currB);
          nerveMat.color.copy(currA); sheathMat.color.copy(currA); lightA.color.copy(currA); lightB.color.copy(currB); tetherMat.color.copy(currA);
          discRefs.forEach((d) => { d.mat.opacity = 0.16 + Math.exp(-Math.pow((d.y + spineGroup.position.y) - pulseY, 2) * 0.18) * 0.48; d.mat.color.copy(d.idx % 2 === 0 ? currA : currB); });

          spineGroup.updateMatrixWorld();
          let bestV = vertebraRefs[12], bestDy = Infinity;
          for (const v of vertebraRefs) { v.group.getWorldPosition(vTmp); if (Math.abs(vTmp.y) < bestDy) { bestDy = Math.abs(vTmp.y); bestV = v; } }
          bestV.group.getWorldPosition(tS);
          tE.set(Math.sin(timeSec * 1.4) * 0.45, Math.cos(timeSec * 1.1) * 0.25, 5.4);
          tC.set((tS.x + tE.x) * 0.5 + Math.sin(timeSec * 2.2) * 1.4, (tS.y + tE.y) * 0.5 + 0.85, (tS.z + tE.z) * 0.5 + 0.6);
          for (let i = 0; i < 28; i++) { const t = i / 27, iv = 1 - t; tetherLinePos[i * 3] = iv * iv * tS.x + 2 * iv * t * tC.x + t * t * tE.x; tetherLinePos[i * 3 + 1] = iv * iv * tS.y + 2 * iv * t * tC.y + t * t * tE.y; tetherLinePos[i * 3 + 2] = iv * iv * tS.z + 2 * iv * t * tC.z + t * t * tE.z; }
          tetherLine.geometry.attributes.position.needsUpdate = true;
          for (let i = 0; i < 12; i++) { const t = ((i / 12) + timeSec * 0.65) % 1, iv = 1 - t; tetherBeadPos[i * 3] = iv * iv * tS.x + 2 * iv * t * tC.x + t * t * tE.x; tetherBeadPos[i * 3 + 1] = iv * iv * tS.y + 2 * iv * t * tC.y + t * t * tE.y; tetherBeadPos[i * 3 + 2] = iv * iv * tS.z + 2 * iv * t * tC.z + t * t * tE.z; }
          tetherBeads.geometry.attributes.position.needsUpdate = true;
        }
        if (camera) { camera.position.x += (pointerX * 1.15 - camera.position.x) * 0.05; camera.position.y += (-pointerY * 0.85 + 0.35 - camera.position.y) * 0.05; camera.lookAt(0, 0, 0); }
        if (dustMesh) dustMesh.rotation.y = timeSec * 0.035 + scrollCurrent * 0.07;
        if (renderer && scene && camera) renderer.render(scene, camera);
      }

      buildCards();
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          window.removeEventListener("wheel", onWheel); window.removeEventListener("mousemove", onMove);
          window.removeEventListener("resize", onResize); window.removeEventListener("keydown", onKey);
          stage.removeEventListener("touchstart", onTS); stage.removeEventListener("touchmove", onTM); stage.removeEventListener("touchend", onTE);
          disposeThree(scene, renderer);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 02: LIQUID CURSOR REVEAL (TRUE WEBGL METABALL SHADER + SMART FRAMING)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "liquid-reveal",
    name: "Liquid Cursor Reveal",
    tagline: "True GPU Metaballs over me.jpeg → Cyber-Blueprint",
    theme: "dark",
    mount(host, api) {
      applyThemeAndHash("dark", "liquid-reveal");
      api.setAccent("#38bdf8", "#a3e635");
      host.innerHTML = `
        <div class="lq2-wrap" id="lq2Wrap">
          <div id="lq2Canvas" class="lq2-canvas"></div>
          <div class="lq2-corner" style="top:84px;left:24px;">AVINABA MAITY // METABALL SURFACE</div>
          <div class="lq2-corner" style="top:84px;right:24px;">SWEEP OR TAP TO MELT ✦</div>
          <div class="lq-hero-copy">
            <div class="lq-kicker">STYLE 02 // REAL-TIME WEBGL METABALL REVEAL</div>
            <h1 class="lq-title">AVINABA MAITY</h1>
            <p class="lq-sub">Fluid mercury metaballs fuse as you sweep, revealing the live Linux KVM / eBPF / AI schematic underneath.</p>
          </div>
          <div class="mode-project-dock" id="lq2Dock"></div>
        </div>
      `;

      const canvasHost = host.querySelector("#lq2Canvas");
      const dock = host.querySelector("#lq2Dock");
      api.DATA.ITEMS.forEach((item) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "dock-pill";
        b.textContent = item.title.split("—")[0].trim();
        b.addEventListener("click", () => api.openItem(item));
        dock.appendChild(b);
      });

      // Offscreen animated cyber-blueprint canvas fed into WebGL texture
      const bpCanvas = document.createElement("canvas");
      bpCanvas.width = 1024; bpCanvas.height = 640;
      const bpCtx = bpCanvas.getContext("2d");

      function drawBlueprintTex(t) {
        const W = 1024, H = 640;
        const g = bpCtx.createRadialGradient(512, 300, 30, 512, 320, 620);
        g.addColorStop(0, "#12325c"); g.addColorStop(0.55, "#07162c"); g.addColorStop(1, "#030712");
        bpCtx.fillStyle = g; bpCtx.fillRect(0, 0, W, H);

        bpCtx.strokeStyle = "rgba(163, 230, 53, 0.18)"; bpCtx.lineWidth = 1;
        const ox = (t * 20) % 40;
        bpCtx.beginPath();
        for (let x = -40 + ox; x < W + 40; x += 40) { bpCtx.moveTo(x, 0); bpCtx.lineTo(x, H); }
        for (let y = 0; y < H; y += 40) { bpCtx.moveTo(0, y); bpCtx.lineTo(W, y); }
        bpCtx.stroke();

        bpCtx.save(); bpCtx.translate(512, 310);
        [210, 152, 94].forEach((r, idx) => {
          bpCtx.save(); bpCtx.rotate(t * (idx % 2 === 0 ? 0.35 : -0.45));
          bpCtx.strokeStyle = idx === 1 ? "#a3e635" : "#38bdf8";
          bpCtx.globalAlpha = 0.72; bpCtx.lineWidth = 2.2;
          bpCtx.setLineDash(idx === 0 ? [16, 10] : [5, 7]);
          bpCtx.beginPath(); bpCtx.arc(0, 0, r, 0, Math.PI * 2); bpCtx.stroke();
          bpCtx.restore();
        });
        bpCtx.setLineDash([]);
        bpCtx.fillStyle = "#a3e635"; bpCtx.font = "700 15px 'JetBrains Mono', monospace";
        bpCtx.fillText("CR3=0x2000 → PML4 → PDPT → PD → PT[32]", -320, -145);
        bpCtx.fillStyle = "#38bdf8";
        bpCtx.fillText("eBPF / SECCOMP RING-0 FILTER :: ACTIVE", 40, -105);
        bpCtx.fillStyle = "#f472b6";
        bpCtx.fillText("THREE.JS + PYODIDE WASM + 15 GAMES", -290, 175);
        bpCtx.fillStyle = "#ffffff"; bpCtx.font = "800 28px 'Space Grotesk', sans-serif"; bpCtx.textAlign = "center";
        bpCtx.fillText("CYBER-BLUEPRINT // DEVIL-MONARCH", 0, 10);
        bpCtx.restore();
      }

      const MAX_DROPS = 18;
      const drops = Array.from({ length: MAX_DROPS }, () => ({ x: 0.5, y: 0.5, vx: 0, vy: 0, r: 0, life: 0 }));
      const dropVecs = Array.from({ length: MAX_DROPS }, () => new THREE.Vector4(0.5, 0.5, 0, 0));
      let dPtr = 0, lastNx = 0.5, lastNy = 0.5, paused = false, rafId = null;

      function spawnDrop(nx, ny, vx, vy, boost = 1) {
        const spd = Math.min(1, Math.hypot(vx, vy) * 16);
        drops[dPtr] = { x: nx, y: ny, vx: vx * 0.22, vy: vy * 0.22, r: (0.068 + spd * 0.055) * boost, life: 1.0 };
        dPtr = (dPtr + 1) % MAX_DROPS;
      }

      let scene, camera, renderer, mat, photoTex, bpTex;
      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        drawBlueprintTex(0);
        bpTex = new THREE.CanvasTexture(bpCanvas);
        bpTex.minFilter = THREE.LinearFilter;

        // Placeholder studio gradient until me.jpeg decodes
        const phC = document.createElement("canvas"); phC.width = 64; phC.height = 64;
        const phG = phC.getContext("2d"); phG.fillStyle = "#12151f"; phG.fillRect(0, 0, 64, 64);
        photoTex = new THREE.CanvasTexture(phC);

        mat = new THREE.ShaderMaterial({
          uniforms: {
            uPhoto: { value: photoTex },
            uBlue: { value: bpTex },
            uHasPhoto: { value: 0 },
            uImgAspect: { value: 1.0 },
            uViewAspect: { value: window.innerWidth / window.innerHeight },
            uTime: { value: 0 },
            uDrops: { value: dropVecs }
          },
          vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }`,
          fragmentShader: `
            uniform sampler2D uPhoto, uBlue;
            uniform float uHasPhoto, uImgAspect, uViewAspect, uTime;
            uniform vec4 uDrops[18];
            varying vec2 vUv;

            void main() {
              // Smart Portrait Framing: fit full portrait cleanly on wide desktops with studio vignette border
              vec2 pUv = vUv;
              vec3 topCol = vec3(0.06, 0.07, 0.10);
              if (uHasPhoto > 0.5) {
                float scaleX = uViewAspect / uImgAspect;
                vec2 framed = vec2((vUv.x - 0.5) * max(1.0, scaleX * 0.72) + 0.5, vUv.y);
                if (scaleX < 1.0) {
                  framed = vec2(vUv.x, (vUv.y - 0.5) * (1.0 / max(0.5, scaleX)) + 0.5);
                }
                float inBounds = step(0.0, framed.x) * step(framed.x, 1.0) * step(0.0, framed.y) * step(framed.y, 1.0);
                vec3 imgC = texture2D(uPhoto, clamp(framed, 0.001, 0.999)).rgb;
                // Soft feather at portrait edges into dark editorial canvas
                float edgeFade = smoothstep(0.0, 0.08, framed.x) * smoothstep(1.0, 0.92, framed.x);
                vec3 studioBg = vec3(0.055, 0.062, 0.085) * (1.15 - length(vUv - 0.5) * 0.5);
                topCol = mix(studioBg, imgC * 0.92, inBounds * edgeFade);
              }

              // True Mathematical Metaball Field (liquid drops fuse seamlessly!)
              float field = 0.0;
              vec2 grad = vec2(0.0);
              for (int i = 0; i < 18; i++) {
                vec4 d = uDrops[i];
                if (d.w > 0.01) {
                  vec2 diff = vUv - d.xy;
                  diff.x *= uViewAspect;
                  float dist2 = dot(diff, diff) + 0.0006;
                  float r = d.z * pow(d.w, 0.45);
                  float contrib = (r * r) / dist2;
                  field += contrib;
                  grad += diff * (contrib / dist2);
                }
              }

              // Organic surface ripple along metaball threshold
              float wobble = sin(vUv.x * 26.0 + uTime * 3.5) * cos(vUv.y * 22.0 - uTime * 2.8) * 0.04;
              float f = field + wobble * smoothstep(0.3, 1.0, field);

              float mask = smoothstep(0.88, 1.12, f);
              float rim  = smoothstep(0.70, 0.98, f) * (1.0 - smoothstep(0.98, 1.28, f));

              vec2 refractUv = clamp(vUv - normalize(grad + vec2(0.0001)) * rim * 0.025, 0.001, 0.999);
              vec3 blueCol = texture2D(uBlue, refractUv).rgb;

              vec3 rimGlow = mix(vec3(0.22, 0.74, 0.98), vec3(0.64, 0.90, 0.21), 0.5 + 0.5 * sin(uTime * 2.5 + vUv.y * 6.0));
              vec3 finalCol = mix(topCol, blueCol, mask) + rimGlow * rim * 1.15;
              gl_FragColor = vec4(finalCol, 1.0);
            }
          `
        });
        scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));

        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          if (!mat) return;
          const realTex = new THREE.Texture(img);
          realTex.needsUpdate = true; realTex.minFilter = THREE.LinearFilter;
          photoTex.dispose(); photoTex = realTex;
          mat.uniforms.uPhoto.value = photoTex;
          mat.uniforms.uHasPhoto.value = 1;
          mat.uniforms.uImgAspect.value = (img.naturalWidth || 4) / (img.naturalHeight || 5);
        };
        img.src = api.DATA.PORTRAIT;
      }

      // Seed welcoming metaball puddle
      spawnDrop(0.5, 0.52, 0.01, 0.005, 1.45);

      const handlePt = (cx, cy, boost = 1) => {
        const nx = cx / window.innerWidth, ny = 1 - cy / window.innerHeight;
        spawnDrop(nx, ny, nx - lastNx, ny - lastNy, boost);
        lastNx = nx; lastNy = ny;
      };
      const onMove = (e) => { if (!paused) handlePt(e.clientX, e.clientY, 1.0); };
      const onDown = (e) => {
        if (paused || e.target.closest(".mode-project-dock, .top-hud")) return;
        api.SFX.tick(4);
        const nx = e.clientX / window.innerWidth, ny = 1 - e.clientY / window.innerHeight;
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2;
          spawnDrop(nx + Math.cos(a) * 0.03, ny + Math.sin(a) * 0.04, Math.cos(a) * 0.02, Math.sin(a) * 0.02, 1.35);
        }
      };
      const onTouchMove = (e) => { if (!paused && e.touches[0]) handlePt(e.touches[0].clientX, e.touches[0].clientY, 1.25); };
      const onResize = () => {
        if (!renderer || !mat) return;
        renderer.setSize(window.innerWidth, window.innerHeight);
        mat.uniforms.uViewAspect.value = window.innerWidth / window.innerHeight;
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("mousedown", onDown);
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("resize", onResize);

      let frameN = 0;
      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const t = ts * 0.001;
        if (frameN++ % 2 === 0 && bpTex) { drawBlueprintTex(t); bpTex.needsUpdate = true; }
        for (let i = 0; i < MAX_DROPS; i++) {
          const d = drops[i];
          if (d.life > 0) {
            d.x += d.vx; d.y += d.vy; d.vx *= 0.93; d.vy *= 0.93; d.life = Math.max(0, d.life - 0.011);
          }
          dropVecs[i].set(d.x, d.y, d.r, d.life);
        }
        if (mat) mat.uniforms.uTime.value = t;
        if (renderer && scene && camera) renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mousedown", onDown);
          window.removeEventListener("touchmove", onTouchMove);
          window.removeEventListener("resize", onResize);
          disposeThree(scene, renderer, [photoTex, bpTex]);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 03: 3D PAGE FLYTHROUGH (FIXED SCALE COBALT-TO-PURPLE HIGHWAY)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "page-flythrough",
    name: "3D Page Flythrough",
    tagline: "Receding Cobalt-to-Purple 3D Highway",
    theme: "dark",
    mount(host, api) {
      applyThemeAndHash("dark", "page-flythrough");
      api.setAccent("#818cf8", "#c084fc");
      const ITEMS = api.DATA.ITEMS;

      host.innerHTML = `
        <div class="ft2-wrap">
          <div id="ft2Bg" class="ft2-bg"></div>
          <aside class="ft2-sidebar">
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.6rem;letter-spacing:0.18em;color:#64748b;margin-bottom:4px;">CHAPTERS</div>
            <button type="button" class="ft2-ch-btn active" data-jump="0">01 // OVERVIEW</button>
            <button type="button" class="ft2-ch-btn" data-jump="260">02 // UI &amp; OS</button>
            <button type="button" class="ft2-ch-btn" data-jump="780">03 // SYSTEMS &amp; AI</button>
            <button type="button" class="ft2-ch-btn" data-jump="1320">04 // KVM &amp; 3D</button>
            <button type="button" class="ft2-ch-btn" data-jump="1820">05 // NET &amp; ARCADE</button>
          </aside>
          <div class="ft2-viewport">
            <div class="ft2-highway" id="ft2Highway">
              <div class="ft2-ribbon"></div>
              <div class="ft2-conveyor" id="ft2Conveyor">
                <div class="ft2-hero-card">
                  <div style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;letter-spacing:0.18em;color:#93c5fd;">STYLE 03 // 3D PERSPECTIVE FLYTHROUGH</div>
                  <h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(2rem,4.4vw,3.4rem);line-height:1.02;margin-top:8px;">EXPONENTIAL SYSTEMS</h1>
                  <p style="color:#cbd5e1;font-size:0.88rem;line-height:1.55;margin-top:10px;max-width:580px;">Scroll smoothly along the tilted 3D runway—cards maintain consistent architectural scale as they glide toward the horizon.</p>
                </div>
                <div class="ft2-grid" id="ft2Grid"></div>
              </div>
            </div>
          </div>
          <div class="ft2-hud-bot"><span>STYLE 03 // 3D PAGE FLYTHROUGH</span><span id="ft2HudDepth">RUNWAY PROGRESS: 0%</span></div>
        </div>
      `;

      const bgHost = host.querySelector("#ft2Bg"), highway = host.querySelector("#ft2Highway");
      const conveyor = host.querySelector("#ft2Conveyor"), grid = host.querySelector("#ft2Grid"), hudDepth = host.querySelector("#ft2HudDepth");

      ITEMS.forEach((item, idx) => {
        const card = document.createElement("article");
        card.className = "ft2-card";
        card.innerHTML = `
          <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:${item.accentCss};margin-bottom:8px;"><span>${item.badge}</span><span>${String(idx + 1).padStart(2, "0")}</span></div>
          <h3 style="font-family:'Space Grotesk',sans-serif;font-size:1.2rem;margin-bottom:6px;">${item.title}</h3>
          <p style="font-size:0.8rem;color:#cbd5e1;line-height:1.5;margin-bottom:14px;">${item.desc}</p>
          <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.64rem;color:#c4b5fd;border-top:1px solid rgba(255,255,255,0.1);padding-top:10px;"><span>${item.level}</span><strong>${item.cta}</strong></div>
        `;
        card.addEventListener("click", () => api.openItem(item));
        grid.appendChild(card);
      });

      let scene, camera, renderer, gridA, gridB, wireGroup;
      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0x050712, 0.025);
        camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 140);
        camera.position.set(0, 7.5, 14); camera.lookAt(0, -1, -26);
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        bgHost.appendChild(renderer.domElement);

        gridA = new THREE.GridHelper(110, 44, 0x3b82f6, 0x17203a); gridA.position.y = -3.5; scene.add(gridA);
        gridB = new THREE.GridHelper(110, 44, 0x9333ea, 0x1a1536); gridB.position.set(0, -3.5, -110); scene.add(gridB);

        wireGroup = new THREE.Group();
        const boxMat = new THREE.MeshBasicMaterial({ color: 0x6366f1, wireframe: true, transparent: true, opacity: 0.22 });
        for (let i = 0; i < 16; i++) {
          const m = new THREE.Mesh(new THREE.BoxGeometry(2.2 + (i % 3), 2.2 + (i % 4), 2.2), boxMat);
          m.position.set((i % 2 === 0 ? -1 : 1) * (12 + (i % 4) * 3.5), (i % 3) * 2.4 - 1, -i * 7.5 - 6);
          wireGroup.add(m);
        }
        scene.add(wireGroup);
      }

      let flyTarget = 0, flyCurr = 0, mx = 0, my = 0, touchY = null, paused = false, rafId = null;
      const getMaxFly = () => Math.max(800, conveyor.scrollHeight - 460);
      const chBtns = Array.from(host.querySelectorAll(".ft2-ch-btn"));
      chBtns.forEach((b) => b.addEventListener("click", () => { flyTarget = Math.min(getMaxFly(), Number(b.dataset.jump)); api.SFX.tick(2); }));

      const onWheel = (e) => { if (!paused) flyTarget = Math.max(0, Math.min(getMaxFly(), flyTarget + e.deltaY * 0.95)); };
      const onMove = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2; };
      const onTS = (e) => { if (!paused && e.touches[0]) touchY = e.touches[0].clientY; };
      const onTM = (e) => { if (!paused && touchY !== null && e.touches[0]) { flyTarget = Math.max(0, Math.min(getMaxFly(), flyTarget + (touchY - e.touches[0].clientY) * 2.0)); touchY = e.touches[0].clientY; } };
      const onTE = () => { touchY = null; };
      const onResize = () => { if (!camera || !renderer) return; camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); };

      window.addEventListener("wheel", onWheel, { passive: true }); window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("touchstart", onTS, { passive: true }); window.addEventListener("touchmove", onTM, { passive: true });
      window.addEventListener("touchend", onTE); window.addEventListener("resize", onResize);

      function loop() {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const maxF = getMaxFly();
        flyCurr += (flyTarget - flyCurr) * 0.095;
        highway.style.transform = `translate3d(0, 12px, -90px) rotateX(${(44 + my * 2.5).toFixed(2)}deg) rotateY(${(mx * 4.2).toFixed(2)}deg)`;
        conveyor.style.transform = `translate3d(0, ${(-flyCurr).toFixed(1)}px, 0)`;
        hudDepth.textContent = `RUNWAY PROGRESS: ${Math.min(100, Math.round((flyCurr / maxF) * 100))}% • SCROLL TO FLY`;

        let activeCh = 0;
        chBtns.forEach((b, i) => { if (flyCurr >= Number(b.dataset.jump) - 90) activeCh = i; });
        chBtns.forEach((b, i) => b.classList.toggle("active", i === activeCh));

        if (renderer && scene && camera) {
          const zS = (flyCurr * 0.04) % 110;
          gridA.position.z = zS; gridB.position.z = zS - 110;
          if (wireGroup) wireGroup.position.z = (flyCurr * 0.035) % 45;
          camera.position.x += (mx * 2.2 - camera.position.x) * 0.05;
          camera.lookAt(0, -1, -26);
          renderer.render(scene, camera);
        }
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          window.removeEventListener("wheel", onWheel); window.removeEventListener("mousemove", onMove);
          window.removeEventListener("touchstart", onTS); window.removeEventListener("touchmove", onTM);
          window.removeEventListener("touchend", onTE); window.removeEventListener("resize", onResize);
          disposeThree(scene, renderer);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 04: OBJECT CLICK MOMENTUM (MOBILE TOUCH PARITY + CLEAN DISPOSAL)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "object-momentum",
    name: "Object Click Momentum",
    tagline: "3D Collision Cluster — Drag/Touch to Knock, Tap to Blast",
    theme: "light",
    mount(host, api) {
      applyThemeAndHash("light", "object-momentum");
      const PALETTES = [
        { bg: "#101214", c1: 0x84cc16, c2: 0xf4f4f5, c3: 0x1e2024, cssA: "#84cc16", cssB: "#18181b" },
        { bg: "#120c24", c1: 0xa855f7, c2: 0xf4f4f5, c3: 0x1d1b29, cssA: "#a855f7", cssB: "#38bdf8" },
        { bg: "#18140a", c1: 0xeab308, c2: 0xf4f4f5, c3: 0x1c1917, cssA: "#eab308", cssB: "#18181b" },
        { bg: "#08141a", c1: 0x22d3ee, c2: 0xf4f4f5, c3: 0x16222a, cssA: "#22d3ee", cssB: "#f472b6" },
        { bg: "#1a0a10", c1: 0xf43f5e, c2: 0xf4f4f5, c3: 0x22141a, cssA: "#f43f5e", cssB: "#fbbf24" }
      ];
      let palIdx = 0, itemIdx = 0;
      const ITEMS = api.DATA.ITEMS;

      host.innerHTML = `
        <div class="om2-wrap">
          <div class="om2-header">
            <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem;letter-spacing:0.12em;">AVINABA STUDIO</div>
            <div style="font-size:0.82rem;color:#3f3f46;max-width:340px;line-height:1.4;">Swipe or move cursor to knock pieces. <strong>Click or tap stage to blast.</strong></div>
          </div>
          <div class="om2-stage" id="om2Stage" style="background:${PALETTES[0].bg};">
            <div id="om2Canvas" class="om2-canvas"></div>
            <div class="om2-overlay-card">
              <div style="min-width:0;flex:1;"><div class="om-kicker" id="om2Kicker"></div><div class="om-title" id="om2Title"></div></div>
              <div class="om-actions"><button type="button" class="om-btn" id="om2Blast">⚡ Blast</button><button type="button" class="om-btn primary" id="om2Open">Open →</button></div>
            </div>
          </div>
        </div>
      `;

      const stage = host.querySelector("#om2Stage"), canvasHost = host.querySelector("#om2Canvas");
      const updateHud = () => {
        const it = ITEMS[itemIdx], pal = PALETTES[palIdx];
        stage.style.background = pal.bg;
        host.querySelector("#om2Kicker").textContent = `${it.badge} • ${String(itemIdx + 1).padStart(2, "0")}/${ITEMS.length}`;
        host.querySelector("#om2Title").textContent = it.title;
        host.querySelector("#om2Open").textContent = it.cta;
        api.setAccent(pal.cssA, pal.cssB);
      };

      let scene, camera, renderer, bodies = [], mats = [], paused = false, rafId = null;
      const mouse3D = new THREE.Vector3(99, 99, 0);

      if (typeof THREE !== "undefined") {
        const rect = stage.getBoundingClientRect();
        const w = Math.max(300, rect.width || window.innerWidth - 40), h = Math.max(300, rect.height || window.innerHeight - 140);
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100); camera.position.set(0, 0, 13.5);
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(w, h); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0xffffff, 0.65));
        const key = new THREE.DirectionalLight(0xffffff, 1.5); key.position.set(8, 12, 11); scene.add(key);
        const fill = new THREE.DirectionalLight(0xcbd5e1, 0.7); fill.position.set(-10, -5, 6); scene.add(fill);
        const rim = new THREE.PointLight(0xffffff, 1.1, 30); rim.position.set(0, 4, -8); scene.add(rim);

        mats = [
          new THREE.MeshStandardMaterial({ color: PALETTES[0].c1, roughness: 0.32, metalness: 0.12 }),
          new THREE.MeshStandardMaterial({ color: PALETTES[0].c2, roughness: 0.25, metalness: 0.08 }),
          new THREE.MeshStandardMaterial({ color: PALETTES[0].c3, roughness: 0.36, metalness: 0.22 })
        ];
        const boreMat = new THREE.MeshBasicMaterial({ color: 0x050507 });
        const cylX = new THREE.CylinderGeometry(0.32, 0.32, 2.05, 18); cylX.rotateZ(Math.PI / 2);
        const cylY = new THREE.CylinderGeometry(0.32, 0.32, 2.05, 18);
        const cylZ = new THREE.CylinderGeometry(0.32, 0.32, 2.05, 18); cylZ.rotateX(Math.PI / 2);
        const sph = new THREE.SphereGeometry(0.46, 16, 16);
        const boreY = new THREE.CylinderGeometry(0.14, 0.14, 2.08, 12);
        const boreX = boreY.clone(); boreX.rotateZ(Math.PI / 2);
        const boreZ = boreY.clone(); boreZ.rotateX(Math.PI / 2);

        for (let i = 0; i < 18; i++) {
          const g = new THREE.Group(), m = mats[i % 3];
          g.add(new THREE.Mesh(cylX, m), new THREE.Mesh(cylY, m), new THREE.Mesh(cylZ, m), new THREE.Mesh(sph, m));
          g.add(new THREE.Mesh(boreX, boreMat), new THREE.Mesh(boreY, boreMat), new THREE.Mesh(boreZ, boreMat));
          const a = (i / 18) * Math.PI * 2;
          g.position.set(Math.cos(a) * 3.4, Math.sin(a) * 2.2, (Math.random() - 0.5) * 3.2);
          g.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
          scene.add(g);
          bodies.push({ mesh: g, vel: new THREE.Vector3((Math.random() - 0.5) * 0.04, (Math.random() - 0.5) * 0.04, 0), rot: new THREE.Vector3((Math.random() - 0.5) * 0.025, (Math.random() - 0.5) * 0.025, 0), radius: 1.15 });
        }
      }

      const blast = () => {
        api.SFX.tick(palIdx + 2);
        palIdx = (palIdx + 1) % PALETTES.length; itemIdx = (itemIdx + 1) % ITEMS.length;
        updateHud();
        if (mats.length) { mats[0].color.setHex(PALETTES[palIdx].c1); mats[1].color.setHex(PALETTES[palIdx].c2); mats[2].color.setHex(PALETTES[palIdx].c3); }
        bodies.forEach((b) => {
          const dir = b.mesh.position.clone().normalize().add(new THREE.Vector3((Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.4));
          b.vel.addScaledVector(dir, 0.44 + Math.random() * 0.24);
          b.rot.set((Math.random() - 0.5) * 0.22, (Math.random() - 0.5) * 0.22, (Math.random() - 0.5) * 0.22);
        });
      };

      const setPointer = (cx, cy) => {
        const r = stage.getBoundingClientRect();
        mouse3D.set((((cx - r.left) / Math.max(1, r.width)) * 2 - 1) * 7.5, (-(((cy - r.top) / Math.max(1, r.height)) * 2 - 1)) * 4.5, 0);
      };

      let touchMoved = false;
      host.querySelector("#om2Blast").addEventListener("click", (e) => { e.stopPropagation(); blast(); });
      host.querySelector("#om2Open").addEventListener("click", (e) => { e.stopPropagation(); api.openItem(ITEMS[itemIdx]); });

      const onStageClick = (e) => { if (!paused && !touchMoved && !e.target.closest(".om2-overlay-card")) blast(); touchMoved = false; };
      const onMove = (e) => { if (!paused) setPointer(e.clientX, e.clientY); };
      const onTS = (e) => { touchMoved = false; if (!paused && e.touches[0]) setPointer(e.touches[0].clientX, e.touches[0].clientY); };
      const onTM = (e) => { if (!paused && e.touches[0]) { touchMoved = true; setPointer(e.touches[0].clientX, e.touches[0].clientY); } };
      const onTE = () => { mouse3D.set(99, 99, 0); };
      const onResize = () => { if (!camera || !renderer) return; const r = stage.getBoundingClientRect(); camera.aspect = Math.max(1, r.width) / Math.max(1, r.height); camera.updateProjectionMatrix(); renderer.setSize(r.width, r.height); };

      stage.addEventListener("click", onStageClick);
      stage.addEventListener("touchstart", onTS, { passive: true });
      stage.addEventListener("touchmove", onTM, { passive: true });
      stage.addEventListener("touchend", onTE);
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("resize", onResize);

      const diff = new THREE.Vector3();
      function loop() {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        for (let i = 0; i < bodies.length; i++) {
          const a = bodies[i];
          a.vel.x += (0 - a.mesh.position.x) * 0.0085; a.vel.y += (0.35 - a.mesh.position.y) * 0.0085; a.vel.z += (0 - a.mesh.position.z) * 0.01;
          diff.subVectors(a.mesh.position, mouse3D);
          const md = diff.length();
          if (md < 2.8 && md > 0.001) { const p = (2.8 - md) * 0.072; a.vel.addScaledVector(diff.normalize(), p); a.rot.x += p * 0.14; a.rot.y += p * 0.14; }
          for (let j = i + 1; j < bodies.length; j++) {
            const b = bodies[j]; diff.subVectors(a.mesh.position, b.mesh.position);
            const d = diff.length(), minD = a.radius + b.radius;
            if (d < minD && d > 0.001) { const ov = (minD - d) * 0.5; diff.normalize(); a.mesh.position.addScaledVector(diff, ov); b.mesh.position.addScaledVector(diff, -ov); a.vel.addScaledVector(diff, ov * 0.18); b.vel.addScaledVector(diff, -ov * 0.18); }
          }
          a.vel.multiplyScalar(0.935); a.rot.multiplyScalar(0.972);
          a.mesh.position.add(a.vel); a.mesh.rotation.x += a.rot.x + 0.004; a.mesh.rotation.y += a.rot.y + 0.006; a.mesh.rotation.z += a.rot.z;
        }
        if (renderer && scene && camera) renderer.render(scene, camera);
      }

      updateHud();
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          stage.removeEventListener("click", onStageClick);
          stage.removeEventListener("touchstart", onTS); stage.removeEventListener("touchmove", onTM); stage.removeEventListener("touchend", onTE);
          window.removeEventListener("mousemove", onMove); window.removeEventListener("resize", onResize);
          disposeThree(scene, renderer);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 05: PARTICLE DISINTEGRATION (3D FACE DEPTH LIGHTING + CLICK SHATTER)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "particle-disintegrate",
    name: "Particle Disintegration",
    tagline: "3D Depth-Lit Portrait from me.jpeg — Click to Shatter",
    theme: "dark",
    mount(host, api) {
      applyThemeAndHash("dark", "particle-disintegrate");
      api.setAccent("#e2e8f0", "#67e8f9");
      host.innerHTML = `
        <div class="pd2-wrap" id="pd2Wrap">
          <div id="pd2Canvas" class="pd2-canvas"></div>
          <div class="pd2-top">
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;letter-spacing:0.16em;color:#e2e8f0;text-shadow:0 2px 10px rgba(0,0,0,0.6);">SWEEP TO SLICE • CLICK OR TAP TO SHATTER &amp; REFORM</div>
            <div class="pd2-shapes">
              <button type="button" class="pd2-shape-btn active" data-shape="0">My 3D Portrait</button>
              <button type="button" class="pd2-shape-btn" data-shape="1">Sculptural Knot</button>
              <button type="button" class="pd2-shape-btn" data-shape="2">Neural Core</button>
              <button type="button" class="pd2-shape-btn" data-shape="3">Double Helix</button>
            </div>
          </div>
          <div class="pd2-plinth-hud" id="pd2PlinthHud">[ AVINABA_3D_RELIEF.OBJ // DEPTH-LIT FROM me.jpeg ]</div>
          <div class="mode-project-dock" id="pd2Dock"></div>
        </div>
      `;

      const wrap = host.querySelector("#pd2Wrap"), canvasHost = host.querySelector("#pd2Canvas");
      const plinthHud = host.querySelector("#pd2PlinthHud"), dock = host.querySelector("#pd2Dock");
      api.DATA.ITEMS.forEach((item) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "dock-pill";
        b.textContent = item.title.split("—")[0].trim();
        b.addEventListener("click", () => api.openItem(item));
        dock.appendChild(b);
      });

      let scene, camera, renderer, mat, geo, paused = false, rafId = null;
      const mouseTarget = new THREE.Vector3(99, 99, 0), mouseCurr = new THREE.Vector3(99, 99, 0);
      let scatterEnergy = 0, shatterVel = 0, shatterVal = 0, shapeTarget = 0, shapeCurr = 0, pointerX = 0, pointerY = 0;
      const COUNT = 28000;

      function buildPortraitAttributes(img) {
        const outPos = new Float32Array(COUNT * 3);
        const outCol = new Float32Array(COUNT * 3);
        const outNrm = new Float32Array(COUNT * 3);

        const cw = 180, ch = 200;
        const off = document.createElement("canvas"); off.width = cw; off.height = ch;
        const ctx = off.getContext("2d"); ctx.drawImage(img, 0, 0, cw, ch);
        const data = ctx.getImageData(0, 0, cw, ch).data;

        const lumAt = (x, y) => {
          const cx = Math.max(0, Math.min(cw - 1, x)), cy = Math.max(0, Math.min(ch - 1, y));
          const i = (cy * cw + cx) * 4;
          return (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
        };

        const depthAt = (x, y) => {
          const u = x / cw, v = y / ch, lum = lumAt(x, y);
          const dxH = (u - 0.49) / 0.20, dyH = (v - 0.21) / 0.19, rH = dxH * dxH + dyH * dyH;
          const headVol = rH < 1.0 ? Math.sqrt(1.0 - rH) * 1.55 : 0;
          const dxT = (u - 0.47) / 0.34, dyT = (v - 0.74) / 0.42, rT = dxT * dxT + dyT * dyT;
          const torsoVol = rT < 1.0 ? Math.sqrt(1.0 - rT) * 1.15 : 0;
          return Math.max(headVol, torsoVol) + lum * 0.62 - 0.65;
        };

        const validPts = [];
        for (let y = 2; y < ch - 2; y++) {
          for (let x = 2; x < cw - 2; x++) {
            const lum = lumAt(x, y), u = x / cw, v = y / ch;
            const isOuter = (u < 0.15 || u > 0.85) || (v < 0.34 && Math.abs(u - 0.50) > 0.27);
            if ((isOuter && lum > 0.72) || lum > 0.84) continue;

            const dzx = depthAt(x + 1, y) - depthAt(x - 1, y);
            const dzy = depthAt(x, y + 1) - depthAt(x, y - 1);
            const nx = -dzx * 4.5, ny = dzy * 4.5, nz = 1.0;
            const nLen = Math.hypot(nx, ny, nz) || 1;
            const edge = Math.min(1, (Math.abs(lumAt(x + 1, y) - lumAt(x - 1, y)) + Math.abs(lumAt(x, y + 1) - lumAt(x, y - 1))) * 3.4);

            validPts.push({
              wx: (u - 0.5) * 6.4, wy: (0.52 - v) * 7.2 + 0.35, wz: depthAt(x, y) + edge * 0.25,
              nx: nx / nLen, ny: ny / nLen, nz: nz / nLen,
              shade: Math.min(1.0, 0.24 + lum * 0.78 + edge * 0.4), edge
            });
          }
        }
        if (!validPts.length) return null;

        for (let i = 0; i < COUNT; i++) {
          const p = validPts[Math.floor((i / COUNT) * validPts.length + Math.random() * 1.8) % validPts.length];
          outPos[i * 3] = p.wx + (Math.random() - 0.5) * 0.032;
          outPos[i * 3 + 1] = p.wy + (Math.random() - 0.5) * 0.032;
          outPos[i * 3 + 2] = p.wz + (Math.random() - 0.5) * 0.07;
          outNrm[i * 3] = p.nx; outNrm[i * 3 + 1] = p.ny; outNrm[i * 3 + 2] = p.nz;
          outCol[i * 3] = Math.min(1, p.shade * 0.90 + p.edge * 0.14);
          outCol[i * 3 + 1] = Math.min(1, p.shade * 0.96 + p.edge * 0.18);
          outCol[i * 3 + 2] = Math.min(1, p.shade * 1.08 + 0.08);
        }
        return { outPos, outCol, outNrm };
      }

      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 0.4, 11.4);
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        // Frosted Glass Display Pedestal
        const plinth = new THREE.Group(); plinth.position.set(0, -3.55, 0);
        plinth.add(new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.8, 0.24, 56), new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.45 })));
        const r1 = new THREE.Mesh(new THREE.RingGeometry(3.1, 3.45, 64), new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.55, side: THREE.DoubleSide }));
        r1.rotation.x = -Math.PI / 2; r1.position.y = 0.14; plinth.add(r1);
        const r2 = new THREE.Mesh(new THREE.RingGeometry(4.2, 4.26, 64), new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
        r2.rotation.x = -Math.PI / 2; r2.position.y = 0.12; plinth.add(r2);
        scene.add(plinth);

        const pos0 = new Float32Array(COUNT * 3), pos1 = new Float32Array(COUNT * 3), pos2 = new Float32Array(COUNT * 3), pos3 = new Float32Array(COUNT * 3);
        const col0 = new Float32Array(COUNT * 3), nrm0 = new Float32Array(COUNT * 3), seed = new Float32Array(COUNT * 3);

        for (let i = 0; i < COUNT; i++) {
          const t = (i / COUNT) * Math.PI * 2 * 17, r = 2.3 + Math.cos(3 * t) * 0.95;
          pos1[i * 3] = r * Math.cos(2 * t) + (Math.random() - 0.5) * 0.55; pos1[i * 3 + 1] = r * Math.sin(2 * t) + (Math.random() - 0.5) * 0.55 + 0.2; pos1[i * 3 + 2] = Math.sin(3 * t) * 1.4 + (Math.random() - 0.5) * 0.55;
          const u = Math.random() * Math.PI * 2, v = Math.acos(2 * Math.random() - 1), rad = 2.9 + Math.sin(v * 10) * 0.32 + (Math.random() - 0.5) * 0.14;
          pos2[i * 3] = rad * Math.sin(v) * Math.cos(u); pos2[i * 3 + 1] = rad * Math.cos(v) + 0.2; pos2[i * 3 + 2] = rad * Math.sin(v) * Math.sin(u);
          const hT = (i / COUNT) * 15 - 7.5, st = i % 2 === 0 ? 0 : Math.PI;
          pos3[i * 3] = Math.cos(hT * 1.15 + st) * 1.9 + (Math.random() - 0.5) * 0.25; pos3[i * 3 + 1] = hT * 0.44 + 0.2; pos3[i * 3 + 2] = Math.sin(hT * 1.15 + st) * 1.9 + (Math.random() - 0.5) * 0.25;

          pos0[i * 3] = pos2[i * 3]; pos0[i * 3 + 1] = pos2[i * 3 + 1]; pos0[i * 3 + 2] = pos2[i * 3 + 2];
          col0[i * 3] = 0.85; col0[i * 3 + 1] = 0.91; col0[i * 3 + 2] = 0.98;
          nrm0[i * 3] = 0; nrm0[i * 3 + 1] = 0; nrm0[i * 3 + 2] = 1;
          seed[i * 3] = (Math.random() - 0.5) * 2; seed[i * 3 + 1] = (Math.random() - 0.5) * 2; seed[i * 3 + 2] = (Math.random() - 0.5) * 2;
        }

        geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(pos0, 3));
        geo.setAttribute("aPos1", new THREE.BufferAttribute(pos1, 3));
        geo.setAttribute("aPos2", new THREE.BufferAttribute(pos2, 3));
        geo.setAttribute("aPos3", new THREE.BufferAttribute(pos3, 3));
        geo.setAttribute("aColor", new THREE.BufferAttribute(col0, 3));
        geo.setAttribute("aNormal", new THREE.BufferAttribute(nrm0, 3));
        geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 3));

        mat = new THREE.ShaderMaterial({
          uniforms: { uTime: { value: 0 }, uMouse: { value: new THREE.Vector3(99, 99, 0) }, uEnergy: { value: 0 }, uShatter: { value: 0 }, uShape: { value: 0 }, uRotY: { value: 0 } },
          vertexShader: `
            attribute vec3 aPos1, aPos2, aPos3, aColor, aNormal, aSeed;
            uniform float uTime, uEnergy, uShatter, uShape, uRotY;
            uniform vec3 uMouse;
            varying float vScatter; varying vec3 vColor;

            void main() {
              vec3 basePos = uShape <= 1.0 ? mix(position, aPos1, clamp(uShape, 0.0, 1.0))
                           : uShape <= 2.0 ? mix(aPos1, aPos2, clamp(uShape - 1.0, 0.0, 1.0))
                           : mix(aPos2, aPos3, clamp(uShape - 2.0, 0.0, 1.0));
              float isAbs = smoothstep(0.0, 0.85, uShape);
              float ang = mix(uRotY, uTime * 0.34, isAbs);
              float c = cos(ang), s = sin(ang);
              vec3 p = vec3(basePos.x * c - basePos.z * s, basePos.y, basePos.x * s + basePos.z * c);
              vec3 n = normalize(vec3(aNormal.x * c - aNormal.z * s, aNormal.y, aNormal.x * s + aNormal.z * c));

              // Real directional studio key + icy cyan rim shading on 3D face relief
              vec3 keyDir = normalize(vec3(0.55, 0.65, 0.85));
              vec3 rimDir = normalize(vec3(-0.75, 0.25, 0.35));
              float diffLight = 0.58 + max(dot(n, keyDir), 0.0) * 0.62;
              float rimLight  = pow(max(dot(n, rimDir), 0.0), 2.5) * 0.45;

              // Local cursor slice + global Click-to-Shatter 3D shockwave
              float d = distance(p.xy, uMouse.xy);
              float slice = exp(-d * d * 0.26) * (0.55 + uEnergy * 3.1);
              vec3 curl = vec3(sin(p.y * 1.9 + uTime * 3.0 + aSeed.x * 6.0), cos(p.z * 1.9 - uTime * 2.4 + aSeed.y * 6.0), sin(p.x * 1.9 + uTime * 2.8 + aSeed.z * 6.0));
              vec3 radial = normalize(p + aSeed * 0.6 + vec3(0.001));
              p += (normalize(vec3(p.xy - uMouse.xy, aSeed.z * 0.7) + vec3(0.001)) * 2.4 + curl * 1.7 + aSeed * 1.35) * slice;
              p += (radial * 4.8 + curl * 2.4 + aSeed * 2.2) * uShatter;

              vScatter = clamp(slice + uShatter * 1.2, 0.0, 1.0);
              vec3 litPortrait = aColor * diffLight + vec3(0.45, 0.88, 1.0) * rimLight;
              vColor = mix(litPortrait, vec3(0.74, 0.91, 1.0), isAbs * 0.65);

              vec4 mv = modelViewMatrix * vec4(p, 1.0);
              gl_PointSize = clamp((16.5 + vScatter * 15.0) / -mv.z, 1.5, 5.4);
              gl_Position = projectionMatrix * mv;
            }
          `,
          fragmentShader: `
            varying float vScatter; varying vec3 vColor;
            void main() {
              float dist = length(gl_PointCoord - vec2(0.5));
              if (dist > 0.5) discard;
              float soft = smoothstep(0.5, 0.08, dist);
              gl_FragColor = vec4(mix(vColor, vec3(0.62, 0.94, 1.0), vScatter * 0.78), soft * (0.88 + vScatter * 0.12));
            }
          `,
          transparent: true, depthWrite: false
        });
        scene.add(new THREE.Points(geo, mat));

        const img = new Image(); img.crossOrigin = "anonymous";
        img.onload = () => {
          try {
            const res = buildPortraitAttributes(img);
            if (res && geo) {
              geo.attributes.position.array.set(res.outPos); geo.attributes.position.needsUpdate = true;
              geo.attributes.aColor.array.set(res.outCol); geo.attributes.aColor.needsUpdate = true;
              geo.attributes.aNormal.array.set(res.outNrm); geo.attributes.aNormal.needsUpdate = true;
              plinthHud.textContent = `[ AVINABA_3D_RELIEF.OBJ // ${COUNT.toLocaleString()} DEPTH-LIT PARTICLES ]`;
            }
          } catch (_e) {}
        };
        img.src = api.DATA.PORTRAIT;
      }

      const LABELS = [
        "[ AVINABA_3D_RELIEF.OBJ // 28,000 DEPTH-LIT PARTICLES ]",
        "[ SCULPTURAL_KNOT.OBJ // TORUS TOPOLOGY ]",
        "[ NEURAL_CORE.OBJ // RIBBED SPHERE ]",
        "[ DOUBLE_HELIX.OBJ // DUAL STRAND ]"
      ];
      host.querySelectorAll(".pd2-shape-btn").forEach((btn) => btn.addEventListener("click", (e) => {
        e.stopPropagation();
        host.querySelectorAll(".pd2-shape-btn").forEach((b) => b.classList.remove("active")); btn.classList.add("active");
        shapeTarget = Number(btn.dataset.shape); plinthHud.textContent = LABELS[shapeTarget];
        shatterVel = 0.24; api.SFX.tick(shapeTarget + 1);
      }));

      let lastX = 0, lastY = 0, movedTouch = false;
      const updatePointer = (cx, cy) => {
        const spd = Math.hypot(cx - lastX, cy - lastY); lastX = cx; lastY = cy;
        pointerX = (cx / window.innerWidth) * 2 - 1; pointerY = -(cy / window.innerHeight) * 2 + 1;
        mouseTarget.set(pointerX * 5.8, pointerY * 4.2, 0);
        scatterEnergy = Math.min(2.3, scatterEnergy + spd * 0.02);
      };
      const triggerShatter = (e) => {
        if (paused || e.target.closest(".pd2-shapes, .mode-project-dock, .top-hud")) return;
        shatterVel = 0.34;
        api.SFX.swell();
      };
      const onMove = (e) => { if (!paused) updatePointer(e.clientX, e.clientY); };
      const onTS = (e) => { movedTouch = false; if (!paused && e.touches[0]) { lastX = e.touches[0].clientX; lastY = e.touches[0].clientY; updatePointer(lastX, lastY); } };
      const onTM = (e) => { if (!paused && e.touches[0]) { movedTouch = true; updatePointer(e.touches[0].clientX, e.touches[0].clientY); } };
      const onTE = (e) => { mouseTarget.set(99, 99, 0); if (!movedTouch) triggerShatter(e); };
      const onLeave = () => { mouseTarget.set(99, 99, 0); };
      const onResize = () => { if (!camera || !renderer) return; camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); };

      wrap.addEventListener("click", triggerShatter);
      wrap.addEventListener("touchstart", onTS, { passive: true });
      wrap.addEventListener("touchmove", onTM, { passive: true });
      wrap.addEventListener("touchend", onTE);
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("mouseleave", onLeave);
      window.addEventListener("resize", onResize);

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const t = ts * 0.001;
        mouseCurr.lerp(mouseTarget, 0.15);
        scatterEnergy *= 0.915;
        shapeCurr += (shapeTarget - shapeCurr) * 0.07;

        // Spring-damped Click-to-Shatter shockwave
        shatterVal += shatterVel;
        shatterVel += (0 - shatterVal) * 0.045;
        shatterVel *= 0.84;
        if (shatterVal < 0) { shatterVal = 0; shatterVel = 0; }

        if (mat) {
          mat.uniforms.uTime.value = t; mat.uniforms.uMouse.value.copy(mouseCurr);
          mat.uniforms.uEnergy.value = scatterEnergy; mat.uniforms.uShatter.value = Math.min(1.6, shatterVal);
          mat.uniforms.uShape.value = shapeCurr;
          mat.uniforms.uRotY.value += ((pointerX * 0.36 + Math.sin(t * 0.8) * 0.14) - mat.uniforms.uRotY.value) * 0.06;
        }
        if (camera) { camera.position.y += (0.4 + pointerY * 0.45 - camera.position.y) * 0.05; camera.lookAt(0, 0.1, 0); }
        if (renderer && scene && camera) renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          wrap.removeEventListener("click", triggerShatter);
          wrap.removeEventListener("touchstart", onTS); wrap.removeEventListener("touchmove", onTM); wrap.removeEventListener("touchend", onTE);
          window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseleave", onLeave); window.removeEventListener("resize", onResize);
          disposeThree(scene, renderer);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 06: GENIE SCROLL (BLACK EDITORIAL POSTERS + GENIE HOURGLASS PINCH)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "genie-scroll",
    name: "Genie Scroll",
    tagline: "Monochrome Editorial Posters with Genie Pinch",
    theme: "dark",
    mount(host, api) {
      applyThemeAndHash("dark", "genie-scroll");
      api.setAccent("#ffffff", "#a1a1aa");
      const ITEMS = api.DATA.ITEMS;

      host.innerHTML = `
        <div class="gn2-root">
          <div class="gn2-side-left"><strong style="color:#fff;">AVINABA MAITY</strong><br />DIGITAL STUDIO<br />KOLKATA, IN<br /><br /><span id="gn2Vel" style="color:#67e8f9;">GENIE: 0.00x</span></div>
          <div class="gn2-side-right"><button type="button" id="gn2About">ABOUT</button><button type="button" id="gn2Ui">UI/UX PAGES</button><button type="button" id="gn2Og">OG STUDIO ↗</button><span style="margin-top:8px;opacity:0.5;">ARCHIVE · 12</span></div>
          <div class="gn2-scroller" id="gn2Scroller"><div class="gn2-column" id="gn2Col"></div></div>
        </div>
      `;

      const scroller = host.querySelector("#gn2Scroller"), col = host.querySelector("#gn2Col"), velEl = host.querySelector("#gn2Vel");
      const posters = [];
      host.querySelector("#gn2About").addEventListener("click", () => api.openOverlay("about"));
      host.querySelector("#gn2Ui").addEventListener("click", () => api.openOverlay("ui-aurelia"));
      host.querySelector("#gn2Og").addEventListener("click", () => window.open(api.DATA.OG, "_blank", "noopener"));

      ITEMS.forEach((item, idx) => {
        const el = document.createElement("article"); el.className = "gn2-poster";
        const shortName = item.title.split("—")[0].split("(")[0].trim();
        const art = idx === 0
          ? `<img src="${api.DATA.PORTRAIT}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;filter:grayscale(1) contrast(1.18);" />`
          : `<div style="position:absolute;inset:0;background:${item.bg};filter:grayscale(1) contrast(1.3);opacity:0.85;"></div><div style="position:relative;z-index:2;width:100%;height:100%;opacity:0.9;">${item.motif || ""}</div>`;
        el.innerHTML = `<div class="gn2-poster-top"><div class="gn2-art-box">${art}</div><div class="gn2-num">${idx + 1}</div></div><h2 class="gn2-serif-title">${shortName}</h2><p class="gn2-copy">${item.desc}</p><div class="gn2-poster-foot"><span>${item.badge}</span><span>${item.cta}</span></div>`;
        el.addEventListener("click", () => api.openItem(item));
        col.appendChild(el); posters.push(el);
      });

      let lastTop = 0, vel = 0, smoothVel = 0, paused = false, rafId = null;
      function loop() {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const rawV = scroller.scrollTop - lastTop; lastTop = scroller.scrollTop;
        vel += (rawV - vel) * 0.22; smoothVel += (vel - smoothVel) * 0.16;
        const norm = Math.max(-1, Math.min(1, smoothVel / 42)), mag = Math.abs(norm);
        velEl.textContent = `GENIE: ${(mag * 4.0).toFixed(2)}x`;
        const tP = norm > 0 ? mag * 18 : mag * 3, bP = norm < 0 ? mag * 18 : mag * 3, mP = mag * 8;
        const clip = `polygon(${tP.toFixed(1)}% 0%, ${(100 - tP).toFixed(1)}% 0%, ${(100 - mP).toFixed(1)}% 50%, ${(100 - bP).toFixed(1)}% 100%, ${bP.toFixed(1)}% 100%, ${mP.toFixed(1)}% 50%)`;
        posters.forEach((p) => {
          p.style.clipPath = mag > 0.018 ? clip : "none";
          p.style.transform = mag > 0.018 ? `perspective(950px) rotateX(${(-norm * 16).toFixed(2)}deg) scale(${(1 - mag * 0.05).toFixed(3)},${(1 + mag * 0.13).toFixed(3)})` : "none";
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
